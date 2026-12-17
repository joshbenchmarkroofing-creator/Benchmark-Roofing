import type { NextConfig } from "next";

/**
 * STATIC_PREVIEW=1 builds a static, API-less copy of the site used only for
 * shareable design previews (see scripts/build-preview.mjs). Normal builds
 * (`npm run build`) produce the full site with the lead-capture API.
 */
const isStaticPreview = process.env.STATIC_PREVIEW === "1";

const nextConfig: NextConfig = {
  ...(isStaticPreview
    ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
    : {
        images: {
          formats: ["image/avif", "image/webp"],
        },
      }),
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
