/**
 * Builds Villa-Palladio-Brochure.pdf from print/brochure.html.
 *
 * Chrome embeds images losslessly (FlateDecode) when given WebP/PNG, which
 * ballooned the PDF to 19 MB on the first listing. Feeding it JPEG lets Chrome
 * use DCTDecode, so the JPEG derivatives below are generated first on purpose.
 */
import { mkdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const SRC = path.join(root, "public", "media");
const OUT = path.join(root, "print", "img");
const PDF = path.join(root, "Villa-Palladio-Brochure.pdf");
const HTML = path.join(root, "print", "brochure.html");

const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];

const CHROME = CHROME_CANDIDATES.find((p) => existsSync(p));

if (!CHROME) {
  console.error("Neither Chrome nor Edge was found; cannot print the brochure.");
  process.exit(1);
}

// slug -> [width, jpeg quality, source width]
const IMAGES = {
  pp010: [1600, 84], // cover
  pp009: [1400, 82], // page 2 band
  pp011: [1200, 82], // page 3 band
  pp007: [1400, 82], // page 5 band
  pp008: [1200, 82], // page 6 endband
  pp004: [800, 80],
  pp006: [800, 80],
  pp001: [800, 80],
  pp003: [800, 80],
  pp005: [800, 80],
  pp012: [800, 80],
  pp002: [800, 80],
};

await mkdir(OUT, { recursive: true });

for (const [slug, [width, quality, srcWidth = 2000]] of Object.entries(IMAGES)) {
  await sharp(path.join(SRC, `${slug}-${srcWidth}.webp`))
    .resize({ width })
    .jpeg({ quality, mozjpeg: true })
    .toFile(path.join(OUT, `${slug}.jpg`));
}

// Plans are optional: this listing's have not been delivered yet.
for (const slug of ["floor-ground", "floor-first"]) {
  const src = path.join(SRC, `${slug}-3000.webp`);
  if (!existsSync(src)) continue;
  await sharp(src)
    .trim({ threshold: 12 })
    .resize({ width: 1800 })
    .flatten({ background: "#ffffff" })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(path.join(OUT, `${slug}.jpg`));
}

const uri = `file:///${HTML.replace(/\\/g, "/")}`;
execFileSync(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--allow-file-access-from-files",
    "--virtual-time-budget=14000",
    "--no-pdf-header-footer",
    `--print-to-pdf=${PDF}`,
    uri,
  ],
  { stdio: "ignore" },
);

console.log(`Brochure written: ${PDF}`);