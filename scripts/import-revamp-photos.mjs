// Export the high-resolution studio photographs for the visual revamp as WebP, ready for next/image.
/*
  Usage: node scripts/import-revamp-photos.mjs <folder>

  <folder> holds the camera originals from the Drive folder "Images to use /
  Launchpad design studio captures" (_RSL*.JPG, 6000 x 4000), saved as
  studio-RSL<number>.jpg. The project copy is medtech-rebuild/legacy-photos/.

  Rules from docs/VISUAL_REVAMP_PLAN.md, section 5:
  - A hero photograph is at least 2400 px wide, a gallery photograph at least
    1600 px. A source below its minimum is refused, never upscaled.
  - Export to WebP. Raw camera files are never committed.

  Left out on purpose: _RSL5433 and _RSL5437 (marked "do not use" in the final
  copy document), and _RSL5471, _RSL5475, _RSL5477, whose desks carry another
  organisation's sign (the partner list is closed).
*/

import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";

import sharp from "sharp";

const HERO = 2400;
const GALLERY = 1600;
const EXPORT = 2400;

// Source file -> [path under public/, minimum source width].
const MAP = {
  "hero.jpg": ["photos/revamp/building.webp", HERO],
  "studio-RSL5448.jpg": ["photos/revamp/coworking.webp", HERO],
  "studio-RSL5445.jpg": ["photos/revamp/sign.webp", GALLERY],
  "studio-RSL5453.jpg": ["photos/revamp/meeting-room.webp", GALLERY],
  "studio-RSL5460.jpg": ["photos/revamp/high-bench.webp", GALLERY],
  "studio-RSL5462.jpg": ["photos/revamp/workshop-benches.webp", GALLERY],
  "studio-RSL5469.jpg": ["photos/revamp/lounge.webp", GALLERY],
  "studio-RSL5478.jpg": ["photos/revamp/workstations.webp", GALLERY],
};

const source = process.argv[2];
if (!source) {
  console.error("Usage: node scripts/import-revamp-photos.mjs <folder>");
  process.exit(1);
}

for (const [file, [target, minimum]] of Object.entries(MAP)) {
  const from = path.join(source, file);
  if (!existsSync(from)) {
    console.log(`skip  ${file} (not in folder)`);
    continue;
  }
  const { width = 0, height = 0 } = await sharp(from).metadata();
  if (Math.max(width, height) < minimum) {
    console.log(`refuse ${file}: ${width} x ${height}, needs ${minimum} px`);
    continue;
  }
  const to = path.join("public", target);
  mkdirSync(path.dirname(to), { recursive: true });
  const info = await sharp(from).rotate().resize({ width: EXPORT, withoutEnlargement: true }).webp({ quality: 74, effort: 6 }).toFile(to);
  console.log(`saved ${to} (${info.width} x ${info.height}, ${Math.round(info.size / 1024)} KB, from ${width} x ${height})`);
}
