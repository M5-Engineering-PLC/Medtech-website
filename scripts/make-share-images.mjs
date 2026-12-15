// Makes the 1200 by 630 share cards in public/share/ from the photographs named in content/seo.ts and content/newsletter.ts.
/*
  Run: node scripts/make-share-images.mjs
  Each card shows the whole photograph, never cropped, over a blurred copy
  of itself that fills the frame, so group photographs keep every face.
  The file name is the photograph's own name, so lib/seo.ts can find it.
*/

import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";

import sharp from "sharp";

const width = 1200;
const height = 630;
const root = process.cwd();
const out = path.join(root, "public", "share");

function sources() {
  const found = new Set();
  const seo = readFileSync(path.join(root, "content", "seo.ts"), "utf8");
  for (const [, src] of seo.matchAll(/src: "([^"]+)"/g)) found.add(src);
  const news = readFileSync(path.join(root, "content", "newsletter.ts"), "utf8");
  for (const [, src] of news.matchAll(/src: "([^"]+)"/g)) found.add(src);
  for (const [, file] of news.matchAll(/image\("([^"]+)"/g)) found.add(`/newsletter/${file}`);
  return [...found];
}

async function card(src) {
  const input = path.join(root, "public", src);
  if (!existsSync(input)) return console.warn(`missing ${src}`);
  const backdrop = await sharp(input).resize(width, height, { fit: "cover" }).blur(40).modulate({ brightness: 0.7 }).toBuffer();
  const photo = await sharp(input).resize(width, height, { fit: "inside", withoutEnlargement: false }).toBuffer();
  const name = `${path.basename(src, path.extname(src))}.jpg`;
  await sharp(backdrop)
    .composite([{ input: photo, gravity: "centre" }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(out, name));
  console.log(`share/${name} from ${src}`);
}

mkdirSync(out, { recursive: true });
const list = sources();
const names = list.map((src) => path.basename(src, path.extname(src)));
const clash = names.find((name, index) => names.indexOf(name) !== index);
if (clash) throw new Error(`Two photographs share the name ${clash}; rename one.`);
for (const src of list) await card(src);
