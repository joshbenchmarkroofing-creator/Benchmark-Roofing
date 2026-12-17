/**
 * Builds a static, shareable design preview into ./out.
 * Static hosting can't run the lead API, so the API folder is set aside during
 * the build and forms switch to "preview mode" (they validate but don't send).
 * Use `npm run build` + `npm start` (or deploy to Vercel) for the real site.
 */
import { execSync } from "node:child_process";
import { existsSync, renameSync } from "node:fs";

const api = "src/app/api";
const parked = ".api-parked";
if (existsSync(api)) renameSync(api, parked);
try {
  execSync("next build", {
    stdio: "inherit",
    env: { ...process.env, STATIC_PREVIEW: "1", NEXT_PUBLIC_PREVIEW_MODE: "1" },
  });
} finally {
  if (existsSync(parked)) renameSync(parked, api);
}
