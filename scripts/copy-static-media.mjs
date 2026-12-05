import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const distDir = process.env.NEXT_DIST_DIR || ".next";
const srcDir = join(root, "public", "images");
const destDir = join(root, distDir, "static", "media");

if (!existsSync(srcDir)) {
  console.log("copy-static-media: no public/images, skip");
  process.exit(0);
}

mkdirSync(destDir, { recursive: true });

for (const name of readdirSync(srcDir)) {
  if (name === "README.txt") continue;
  cpSync(join(srcDir, name), join(destDir, name));
}

console.log(`copy-static-media: copied into ${destDir}`);
