/**
 * Builds ONE self-contained HTML file (demo/benchmark-roofing-demo.html) with every
 * page, script, style, font and photo inlined. Use it to show the site to the
 * client anywhere a normal website can't run (email attachment, artifact, USB).
 * Navigation is handled in-page; forms validate but do not send.
 *
 * Requires a prior `npm run build` (it reuses the compiled Tailwind CSS).
 */
import { build } from "esbuild";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const demoDir = path.join(root, "scripts/demo");
const outDir = path.join(root, "demo");
fs.mkdirSync(outDir, { recursive: true });

// 1. Photos → compact data URIs
const imgDir = path.join(root, "public/images");
const photos = {};
for (const f of fs.readdirSync(imgDir).filter((f) => f.endsWith(".jpg"))) {
  const buf = await sharp(path.join(imgDir, f)).resize({ width: 1100, withoutEnlargement: true }).jpeg({ quality: 60, mozjpeg: true }).toBuffer();
  photos[f] = "data:image/jpeg;base64," + buf.toString("base64");
}
fs.writeFileSync(path.join(demoDir, "photos.generated.ts"), "const photos: Record<string, string> = " + JSON.stringify(photos) + ";\nexport default photos;\n");

// 2. Compiled CSS from the Next build, with fonts inlined (latin subsets only)
const cssDir = [".next/static/chunks", ".next/static/css"].map((d) => path.join(root, d)).find((d) => fs.existsSync(d) && fs.readdirSync(d).some((f) => f.endsWith(".css")));
if (!cssDir) throw new Error("Run `npm run build` first.");
let css = fs.readdirSync(cssDir).filter((f) => f.endsWith(".css")).map((f) => fs.readFileSync(path.join(cssDir, f), "utf8")).join("\n");
const mediaDir = path.join(root, ".next/static/media");
css = css.replace(/@font-face\{[^}]*\}/g, (block) => {
  const m = block.match(/url\(([^)]+\.woff2)\)/);
  if (!m) return block;
  const file = path.basename(m[1]);
  if (!/-latin-(wdth|wght)-normal/.test(file)) return ""; // drop latin-ext / vietnamese subsets
  const data = fs.readFileSync(path.join(mediaDir, file)).toString("base64");
  return block.replace(m[0], `url(data:font/woff2;base64,${data})`);
});

// 3. Bundle the app with Next.js modules swapped for in-page shims
const result = await build({
  entryPoints: [path.join(demoDir, "main.tsx")],
  bundle: true,
  write: false,
  minify: !process.env.DEMO_DEV,
  format: "iife",
  target: "es2020",
  jsx: "automatic",
  charset: "utf8",
  tsconfig: path.join(root, "tsconfig.json"),
  alias: {
    "next/link": path.join(demoDir, "next-link.tsx"),
    "next/image": path.join(demoDir, "next-image.tsx"),
    "next/navigation": path.join(demoDir, "next-navigation.ts"),
    "next/script": path.join(demoDir, "next-script.tsx"),
    "server-only": path.join(demoDir, "server-only.ts"),
  },
  define: {
    "process.env.NODE_ENV": process.env.DEMO_DEV ? '"development"' : '"production"',
    "process.env.NEXT_PUBLIC_PREVIEW_MODE": '"1"',
    "process.env.NEXT_PUBLIC_SITE_URL": "undefined",
    "process.env.NEXT_PUBLIC_SHOW_PLACEHOLDER_NOTICE": "undefined",
    "process.env.NEXT_PUBLIC_GA_ID": "undefined",
  },
  logLevel: "warning",
});
// Keep the script safe inside an inline <script> tag and free of raw U+FFFD.
const js = result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script").replace(/�/g, "\\uFFFD");

const html = `<!DOCTYPE html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Benchmark Roofing</title>
<meta name="claude:search" content="A clickable website demo for a North Georgia roofing company, with pages for services, service areas, a project photo gallery, reviews, a cost estimator and free-inspection request forms. Copper, black and gray design with a before-and-after drag slider and a scroll-driven roof teardown illustration. Also called a contractor website mockup or roofing company homepage.">
<meta name="description" content="Benchmark Roofing website demo — roofing in Clayton, Clarkesville and North Georgia.">
<meta name="claude:viewport-fit-sides" content="cover">
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>${js}</script>
</body>
</html>
`;
const file = path.join(outDir, "benchmark-roofing-demo.html");
fs.writeFileSync(file, html);
console.log(`Wrote ${path.relative(root, file)} (${(html.length / 1024 / 1024).toFixed(1)} MB)`);
