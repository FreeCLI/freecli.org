import { cp, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const srcAssets = resolve(root, "assets");
const distAssets = resolve(root, "dist", "assets");

await mkdir(distAssets, { recursive: true });
for (const file of ["theme.js", "themed-svg.js"]) {
  await cp(resolve(srcAssets, file), resolve(distAssets, file));
}

console.log("Ensured assets/theme.js and assets/themed-svg.js exist in dist/assets/");
