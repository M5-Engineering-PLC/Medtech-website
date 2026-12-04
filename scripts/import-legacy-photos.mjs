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

const MAP = {
  "hero.jpg": "photos/hero.jpg",
  "prototype.avif": "photos/prototype.jpg",
  "train.jpg": "photos/train.jpg",
  "fellowship.jpg": "photos/fellowship.jpg",
  "logo.jpg": "brand/medtech-logo.png",
  "eab-logo.png": "partners/east-africa-biodesign.png",
  "partner-ku.png": "partners/kenyatta-university.png",
  "partner-ur.jpg": "partners/university-of-rwanda.png",
  "partner-stanford.png": "partners/stanford-biodesign.png",
  "partner-ughe.png": "partners/ughe.png",
  "otieno-graduates.png": "newsletter/otieno-graduates.png",
  "otieno-starts.png": "newsletter/otieno-starts.png",
  "stanford-visit.png": "newsletter/stanford-visit.png",
  "invention-bootcamp.png": "newsletter/invention-bootcamp.png",
  "clinical-immersions.png": "newsletter/clinical-immersions.png",
  "first-bootcamp.png": "newsletter/first-bootcamp.png",
  "fellowship-launch.png": "newsletter/fellowship-launch.png",
  "lisa-externship.png": "newsletter/lisa-externship.png",
  "susan-externship.png": "newsletter/susan-externship.png",
};

const source = process.argv[2];
if (!source) {
  console.error("Usage: node scripts/import-legacy-photos.mjs <folder>");
  process.exit(1);
}

for (const [file, target] of Object.entries(MAP)) {
  const from = path.join(source, file);
  if (!existsSync(from)) {
    console.log(`skip  ${file} (not in folder)`);
    continue;
  }
  const to = path.join("public", target);
  mkdirSync(path.dirname(to), { recursive: true });
  const image = sharp(from).rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true });
  const out = target.endsWith(".png") ? image.png({ compressionLevel: 9, palette: target.startsWith("newsletter/") }) : image.jpeg({ quality: 80, mozjpeg: true });
  const info = await out.toFile(to);
  console.log(`saved ${to} (${Math.round(info.size / 1024)} KB)`);
}
