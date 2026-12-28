import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const outDir = resolve(root, "dist");

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

for (const entry of ["index.html", "robots.txt", "sitemap.xml", "assets", "news"]) {
  await cp(resolve(root, entry), resolve(outDir, entry), { recursive: true });
}

console.log("Staged static site into dist/");
