/**
 * Rebuilds _source/photos from the photographer's zip.
 *
 * The masters are gitignored (1.26 GB of 20 MB originals), so the only durable
 * record of which supplied file became which slug is scripts/photo-manifest.json.
 * This script reads that manifest, pulls the named members out of the zip, and
 * checks every byte against the recorded SHA-256 before writing — so a corrupted
 * download fails loudly instead of silently producing different photographs.
 *
 * Usage: node scripts/restore-photos.mjs "<path to updatedimages.zip>"
 * Then:   npm run images
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import os from "node:os";

const root = process.cwd();
const manifestPath = path.join(root, "scripts", "photo-manifest.json");
const zipPath = process.argv[2];

if (!zipPath) {
  console.error('Usage: node scripts/restore-photos.mjs "<path to updatedimages.zip>"');
  process.exit(1);
}

if (!existsSync(zipPath)) {
  console.error(`Zip not found: ${zipPath}`);
  process.exit(1);
}

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const dest = path.join(root, "_source", "photos");
const staging = path.join(os.tmpdir(), `vp-photos-${Date.now()}`);

await mkdir(staging, { recursive: true });
await mkdir(dest, { recursive: true });

console.log(`Extracting ${manifest.photos.length} members from ${path.basename(zipPath)}`);
execFileSync("tar", ["-xf", zipPath, "-C", staging], { stdio: "inherit" });

const byName = new Map();
const walk = async (dir) => {
  const { readdir } = await import("node:fs/promises");
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full);
    } else {
      byName.set(entry.name, full);
    }
  }
};
await walk(staging);

const sha256 = (buffer) => createHash("sha256").update(buffer).digest("hex");

let written = 0;
const missing = [];
const corrupt = [];

for (const photo of manifest.photos) {
  const source = byName.get(photo.original);

  if (!source) {
    missing.push(photo.original);
    continue;
  }

  const bytes = await readFile(source);

  if (sha256(bytes) !== photo.sha256) {
    corrupt.push(photo.original);
    continue;
  }

  await writeFile(path.join(dest, photo.file), bytes);
  written += 1;
}

console.log(`Restored ${written} of ${manifest.photos.length} masters into _source/photos`);

if (missing.length) {
  console.error(`Missing from the zip (${missing.length}): ${missing.slice(0, 5).join(", ")}`);
}
if (corrupt.length) {
  console.error(`Failed hash check (${corrupt.length}): ${corrupt.slice(0, 5).join(", ")}`);
}

process.exit(missing.length || corrupt.length ? 1 : 0);
