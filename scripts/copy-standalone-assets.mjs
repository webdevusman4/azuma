// Runs after `npm run build`. Next.js's standalone output (started by server.js on Hostinger) leaves out
// public/ and .next/static/, so without this copy the site would load without its CSS, scripts and images.
// Netlify builds without standalone output, so there is nothing to copy there.
import { cpSync, existsSync } from "node:fs";

const out = ".next/standalone";
if (existsSync(out)) {
  cpSync("public", `${out}/public`, { recursive: true });
  cpSync(".next/static", `${out}/.next/static`, { recursive: true });
  console.log("Copied public/ and .next/static/ into the standalone build.");
}
