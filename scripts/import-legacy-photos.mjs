// Resize the photographs saved from the old site into public/, ready for next/image.
/*
  Usage: node scripts/import-legacy-photos.mjs <folder>

  <folder> holds the files listed in the project's legacy-photos/WANTED.md,
  checked by hand first (no spam, real MedTech photographs). Each is resized
  to at most 2400 px on the long edge and saved as JPEG or PNG under the path
  the content files expect. A page shows a photo as soon as its file exists.
*/

import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";

import sharp from "sharp";

// Source file in the legacy-photos folder -> path under public/. As run on 2026-12-04.
// prototype.avif, fellowship.jpg and train.jpg were held back: product and stock shots.
const MAP = {
  "hero.jpg": "photos/hero.jpg",
  "studio-RSL5462.jpg": "photos/prototype.jpg",
  "studio-RSL5453.jpg": "photos/train.jpg",
  "clinical-immersions.png": "photos/fellowship.jpg",
  "studio-RSL5448.jpg": "photos/studio-coworking.jpg",
  "studio-RSL5460.jpg": "photos/studio-workbench.jpg",
  "studio-RSL5469.jpg": "photos/studio-lounge.jpg",
  "studio-RSL5471.jpg": "photos/studio-design-desks.jpg",
  "studio-RSL5478.jpg": "photos/studio-office.jpg",
  "studio-RSL5445.jpg": "photos/studio-sign.jpg",
  "eab-logo.png": "partners/east-africa-biodesign.png",
  "partner-ku.png": "partners/kenyatta-university.png",
  "partner-ur.jpg": "partners/university-of-rwanda.png",
  "otieno-graduates.png": "newsletter/otieno-graduates.jpg",
  "otieno-starts.png": "newsletter/otieno-starts.jpg",
  "stanford-visit.png": "newsletter/stanford-visit.jpg",
  "invention-bootcamp.png": "newsletter/invention-bootcamp.jpg",
  "clinical-immersions.png#news": "newsletter/clinical-immersions.jpg",
  "fellowship-launch.png": "newsletter/fellowship-launch.jpg",
  "lisa-externship.png": "newsletter/lisa-externship.jpg",
  "susan-externship.png": "newsletter/susan-externship.jpg",
  "graduation.png": "newsletter/graduation.jpg",
  "stanford-meeting.png": "newsletter/stanford-meeting.jpg",
  "externship.png": "newsletter/externship.jpg",
};
// The logo is trimmed separately: sharp("logo.jpg").trim({ threshold: 30 }) -> brand/medtech-logo.png.

const source = process.argv[2];
if (!source) {
  console.error("Usage: node scripts/import-legacy-photos.mjs <folder>");
  process.exit(1);
}

for (const [file, target] of Object.entries(MAP)) {
  const from = path.join(source, file.split("#")[0]);
  if (!existsSync(from)) {
    console.log(`skip  ${file} (not in folder)`);
    continue;
  }
  const to = path.join("public", target);
  mkdirSync(path.dirname(to), { recursive: true });
  const image = sharp(from).rotate().resize({ width: target.startsWith("photos/hero") ? 2400 : 1600, withoutEnlargement: true });
  const out = target.endsWith(".png") ? image.png({ compressionLevel: 9 }) : image.flatten({ background: "#ffffff" }).jpeg({ quality: 76, mozjpeg: true });
  const info = await out.toFile(to);
  console.log(`saved ${to} (${Math.round(info.size / 1024)} KB)`);
}
