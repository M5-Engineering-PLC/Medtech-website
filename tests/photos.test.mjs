import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const at = (path) => new URL(`../${path}`, import.meta.url);
const content = ["home", "studio", "media", "about", "photos"].map((name) => read(`content/${name}.ts`)).join("\n");
const exported = ["revamp", "fellows", "events", "studio"].flatMap((dir) => readdirSync(at(`public/photos/${dir}`)).map((file) => `public/photos/${dir}/${file}`));

test("every new client photo is used and stays web-sized", () => {
  const removedStudioCarouselPhotos = [
    "public/photos/studio/3d-print-detail.webp",
    "public/photos/studio/cnc-spindle.webp",
    "public/photos/studio/electronics-desk.webp",
    "public/photos/studio/laser-front.webp",
    "public/photos/studio/laser-head.webp",
    "public/photos/studio/oscilloscope-bench.webp",
  ];
  for (const file of exported.filter((path) => !path.startsWith("public/photos/revamp/") && !removedStudioCarouselPhotos.includes(path))) {
    assert.ok(content.includes(file.replace("public", "")), `${file} is not referenced`);
  }
  const added = ["building-corner", "meeting-table", "electronics-bench", "electronics-stools", "coworking-lounge"];
  const fresh = exported.filter((path) => !path.startsWith("public/photos/revamp/") || added.some((name) => path.includes(name)));
  for (const file of fresh) assert.ok(statSync(at(file)).size < 300 * 1024, `${file} is over 300 KB`);
});

test("every photograph path in the content files exists", () => {
  for (const [, path] of content.matchAll(/"(\/(?:photos|newsletter)\/[^"]+\.(?:webp|jpg|png))"/g)) {
    assert.ok(existsSync(at(`public${path}`)), `${path} is missing`);
  }
});

test("the photo map covers the client folders and keeps the excluded frames off", () => {
  const rows = read("docs/PHOTO_MAP.md").split(/\r?\n/).filter((line) => /^\| .+ \| `[\w-]+` \|/.test(line));
  assert.equal(rows.length, 122);
  for (const frame of [5433, 5437, 5470, 5471, 5472, 5473, 5474, 5475, 5476, 5477]) {
    const row = rows.find((line) => line.startsWith(`| _RSL${frame}.`));
    assert.match(row, /Not placed:/, `_RSL${frame} must stay off the site`);
  }
});

test("the home fellowship panel shows the fellows photograph", () => {
  assert.match(read("content/home.ts"), /image: fellowsPark/);
});
