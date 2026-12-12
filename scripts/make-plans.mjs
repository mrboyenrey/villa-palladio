import sharp from "sharp";
import { existsSync } from "node:fs";
import path from "node:path";

const src = path.join(process.cwd(), "_source", "plans");
const out = path.join(process.cwd(), "public", "media");

/**
 * Each entry crops the architect's sheet to the drawn area plus a small margin.
 * Fractions are of the original raster, so regenerating at a different scale is
 * safe. Missing sources are skipped: not every listing has plans yet.
 */
const plans = [
  {
    file: "DOC-20260925-WA0030-p1.png",
    slug: "floor-ground",
    crop: { left: 0.266, top: 0.341, right: 0.882, bottom: 0.874 },
  },
  {
    file: "DOC-20261205-WA0030-p1.png",
    slug: "floor-first",
    crop: { left: 0.343, top: 0.338, right: 0.846, bottom: 0.858 },
  },
];

let built = 0;

for (const { file, slug, crop } of plans) {
  const input = path.join(src, file);
  if (!existsSync(input)) {
    console.log(`${slug}: no source (${file}) — skipped`);
    continue;
  }
  const meta = await sharp(input).metadata();
  const box = {
    left: Math.round(crop.left * meta.width),
    top: Math.round(crop.top * meta.height),
    width: Math.round((crop.right - crop.left) * meta.width),
    height: Math.round((crop.bottom - crop.top) * meta.height),
  };
  const cropped = path.join(src, `${slug}-cropped.png`);
  await sharp(input).flatten({ background: "#ffffff" }).extract(box).toFile(cropped);

  for (const w of [900, 1500, 2200, 3000]) {
    await sharp(cropped)
      .grayscale()
      .linear(2.2, -280)
      .resize({ width: w, withoutEnlargement: true, kernel: "lanczos3" })
      .sharpen({ sigma: 0.8 })
      .webp({ quality: 88, effort: 6 })
      .toFile(path.join(out, `${slug}-${w}.webp`));
  }
  console.log(`${slug}: ${box.width}x${box.height} → ${[900, 1500, 2200, 3000].join(", ")}`);
  built++;
}

if (built === 0) console.log("No floor plans for this listing — section shows the on-request note.");