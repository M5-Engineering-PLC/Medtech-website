// Checks that the site is ready for medtech.co.ke (docs/DOMAIN_TRANSFER.md). Read as text: no build needed.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (file) => readFileSync(file, "utf8");

test("the canonical address is the real domain, never the .vercel.app one", () => {
  const seo = read("lib/seo.ts");
  assert.match(seo, /fallback = "https:\/\/medtech\.co\.ke"/);
  assert.doesNotMatch(seo, /process\.env\.VERCEL_/);
});

test("the sitemap lists every newsletter post and robots points at it", () => {
  assert.match(read("app/sitemap.ts"), /posts\.map\(\(post\) => \(\{ route: `\/media\/\$\{post\.id\}`/);
  assert.match(read("app/robots.ts"), /new URL\("\/sitemap\.xml", siteUrl\)/);
});

test("old facility and team pages redirect", () => {
  const redirects = read("lib/legacy-redirects.ts");
  for (const old of ["/3d-printing", "/cnc-machining", "/co-working-space", "/electrical-electronics", "/metalworking", "/design", "/our-team", "/faqs", "/blog", "/home-2"]) {
    assert.ok(redirects.includes(`source: "${old}"`), old);
  }
  // Every facility anchor used by a redirect exists on the studio page.
  const studio = read("content/studio.ts");
  for (const [, id] of redirects.matchAll(/destination: "\/studio#([a-z0-9-]+)"/g)) {
    assert.ok(studio.includes(`id: "${id}"`), id);
  }
});
