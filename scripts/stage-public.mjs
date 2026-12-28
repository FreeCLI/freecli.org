import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const outDir = resolve(root, "public");

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

for (const entry of ["assets", "news", "robots.txt", "sitemap.xml"]) {
  await cp(resolve(root, entry), resolve(outDir, entry), { recursive: true });
}

console.log("Staged static assets, news, robots.txt, and sitemap.xml into public/");
