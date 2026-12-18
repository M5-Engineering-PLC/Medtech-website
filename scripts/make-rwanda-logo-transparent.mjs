import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const original = new URL("../public/partners/university-of-rwanda.png", import.meta.url);
const destination = new URL("../public/partners/university-of-rwanda-transparent.png", import.meta.url);
const input = await sharp(await readFile(original))
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { data, info: { width, height, channels } } = input;
const queue = [];
const isWhiteMatte = (offset) => {
  const [red, green, blue] = data.subarray(offset, offset + 3);
  return Math.min(red, green, blue) >= 231 && Math.max(red, green, blue) - Math.min(red, green, blue) <= 24;
};

function removeMatteAt(x, y) {
  const index = y * width + x;
  const offset = index * channels;
  if (data[offset + 3] === 0 || !isWhiteMatte(offset)) return;
  data[offset + 3] = 0;
  queue.push(index);
}

for (let x = 0; x < width; x++) {
  removeMatteAt(x, 0);
  removeMatteAt(x, height - 1);
}
for (let y = 0; y < height; y++) {
  removeMatteAt(0, y);
  removeMatteAt(width - 1, y);
}

// The seal contains white artwork. Only remove its border-connected matte.
for (let head = 0; head < queue.length; head++) {
  const x = queue[head] % width;
  const y = Math.floor(queue[head] / width);
  if (x > 0) removeMatteAt(x - 1, y);
  if (x + 1 < width) removeMatteAt(x + 1, y);
  if (y > 0) removeMatteAt(x, y - 1);
  if (y + 1 < height) removeMatteAt(x, y + 1);
}

// The lettering to the right of the seal also encloses white matte.
const wordmarkStart = 122;
for (let y = 0; y < height; y++) {
  for (let x = wordmarkStart; x < width; x++) removeMatteAt(x, y);
}

// Unblend the original white matte from the antialiased blue edges.
for (let y = 1; y < height - 1; y++) {
  for (let x = 1; x < width - 1; x++) {
    const offset = (y * width + x) * channels;
    if (data[offset + 3] === 0) continue;
    const nextToMatte = [-width, -1, 1, width].some((step) => data[offset + step * channels + 3] === 0);
    if (x < wordmarkStart && !nextToMatte) continue;
    const matte = data[offset];
    if (matte === 255) continue;
    const alpha = 255 - matte;
    for (let channel = 0; channel < 3; channel++) {
      data[offset + channel] = Math.max(0, Math.round((data[offset + channel] - matte) * 255 / alpha));
    }
    data[offset + 3] = alpha;
  }
}

await writeFile(destination, await sharp(data, { raw: { width, height, channels } }).png().toBuffer());
