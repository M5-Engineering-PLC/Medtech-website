// SEO pass, 2026-12-15: share cards, structured data, crawl rules and the client's naming rule. Read as text: no build needed.

import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const read = (file) => readFileSync(file, "utf8");
const routes = ["app/(site)/page.tsx", "app/(site)/about/page.tsx", "app/(site)/studio/page.tsx", "app/(site)/media/page.tsx", "app/(site)/contact/page.tsx", "app/(site)/media/[slug]/page.tsx"];

test("every public page passes a share photograph to its metadata", () => {
  for (const route of routes) assert.match(read(route), /pageMetadata\(\{[^)]*image: /, route);
});

test("every share photograph and newsletter photograph has its 1200 by 630 card", () => {
  const sources = [...read("content/seo.ts").matchAll(/src: "([^"]+)"/g)].map((m) => m[1]);
  const news = read("content/newsletter.ts");
  sources.push(...[...news.matchAll(/src: "([^"]+)"/g)].map((m) => m[1]));
  sources.push(...[...news.matchAll(/image\("([^"]+)"/g)].map((m) => `/newsletter/${m[1]}`));
  for (const src of sources) {
    const card = path.join("public", "share", `${path.basename(src, path.extname(src))}.jpg`);
    assert.ok(existsSync(card), `${card} missing: run node scripts/make-share-images.mjs`);
  }
});

test("inner pages carry breadcrumbs and posts carry article data", () => {
  for (const route of routes.slice(1)) assert.match(read(route), /breadcrumbs\(\[/, route);
  assert.match(read("app/(site)/media/[slug]/page.tsx"), /article\(\{/);
  assert.match(read("app/(site)/layout.tsx"), /<JsonLd data=\{organisationData\} \/>/);
});

test("structured data escapes the closing script tag", () => {
  assert.match(read("components/seo/JsonLd.tsx"), /replace\(\/<\/g, "\\\\u003c"\)/);
});

test("crawlers stay out of the admin area and the API", () => {
  const robots = read("app/robots.ts");
  assert.match(robots, /"\/api\/"/);
  assert.match(robots, /"\/admin"/);
  assert.match(read("app/admin/layout.tsx"), /index: false/);
  assert.doesNotMatch(read("app/sitemap.ts"), /\/admin|\/api/);
});

test("a post's date is its month, never a made-up day", () => {
  const seo = read("lib/seo.ts");
  assert.match(seo, /padStart\(2, "0"\)\}`;/);
  assert.doesNotMatch(read("app/sitemap.ts"), /lastModified:/);
});

test("no search text names or links CDIE (client rule)", () => {
  const files = ["content/seo.ts", "lib/seo.ts", "lib/structured-data.ts", "app/manifest.ts", "app/robots.ts", "app/sitemap.ts", "app/layout.tsx"];
  for (const file of files) assert.doesNotMatch(read(file), /cdie/i, file);
  for (const file of readdirSync("public/share")) assert.doesNotMatch(file, /cdie/i);
});
