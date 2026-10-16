// Shrinks images in public/assets before they are committed, so the repo and
// the Vercel deployment stay small. The site is a static export, so Vercel's
// on-demand image optimizer is not used; images ship pre-optimized instead.
//   node scripts/optimize-images.mjs          rewrite files in place
//   node scripts/optimize-images.mjs --dry    report savings only
// A file is only replaced when the re-encoded version is smaller.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import sharp from "sharp";

const ROOT = "public/assets";
const MAX_WIDTH = 1920;
const OG = { width: 1200, height: 630 };
const dry = process.argv.includes("--dry");

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) yield* files(full);
    else yield full;
  }
}

let before = 0;
let after = 0;

for (const file of files(ROOT)) {
  const ext = extname(file).toLowerCase();
  if (![".webp", ".jpg", ".jpeg", ".png"].includes(ext)) continue;

  const input = readFileSync(file);
  const isOg = file.includes(`${join(ROOT, "og")}`);
  let img = sharp(input).rotate();
  img = isOg
    ? img.resize({ ...OG, fit: "cover", withoutEnlargement: true })
    : img.resize({ width: MAX_WIDTH, withoutEnlargement: true });

  if (ext === ".webp") img = img.webp({ quality: 72, effort: 6 });
  else if (ext === ".png") img = img.png({ compressionLevel: 9, palette: true });
  else img = img.jpeg({ quality: 78, mozjpeg: true });

  const output = await img.toBuffer();
  before += input.length;
  if (output.length < input.length) {
    after += output.length;
    if (!dry) writeFileSync(file, output);
    console.log(`${file}  ${(input.length / 1024) | 0}KB -> ${(output.length / 1024) | 0}KB`);
  } else {
    after += input.length;
  }
}

const mb = (n) => (n / 1048576).toFixed(2);
console.log(`\nTotal ${mb(before)}MB -> ${mb(after)}MB${dry ? " (dry run)" : ""}`);
