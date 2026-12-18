// Checks for the work order of 2026-12-04 and the code rules in AGENTS.md. Read as text: no build needed.

import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const read = (file) => readFileSync(file, "utf8");
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

const site = read("content/site.ts");
const home = read("content/home.ts");
const about = read("content/about.ts");

// Post-meeting 2026-12-12 (M5): the bar gains "EAB Fellowship", which leads straight to eabiodesign.org through the redirect.
test("the bar has no What we do, an EAB Fellowship item through the redirect, and keeps the studio", () => {
  const nav = site.slice(site.indexOf("export const nav"), site.indexOf("];", site.indexOf("export const nav")));
  assert.doesNotMatch(nav, /What we do/);
  assert.match(nav, /label: "EAB Fellowship", href: "\/east-africa-biodesign"/);
  assert.match(nav, /label: "Launchpad Studio", href: "\/studio", short: "Studio"/);
  assert.doesNotMatch(nav, /label: "Launchpad Design Studio"/);
});

test("the Studio route ends with its visit section and has no photo carousel", () => {
  const route = read("app/(site)/studio/page.tsx");
  assert.match(route, /<FacilityList[\s\S]*visit=\{studioVisit\}/);
  assert.doesNotMatch(route, /StudioPhotos|studioPhotos|studioDetails/);
  assert.equal(statSync("components/sections/StudioPhotos.tsx", { throwIfNoEntry: false }), undefined);
});

test("the home page has the fellowship container and no About or studio band", () => {
  const page = read("app/(site)/page.tsx");
  assert.match(page, /FellowshipPanel/);
  assert.doesNotMatch(page, /ServiceCards|TeamGrid|Gallery/);
  assert.match(read("components/sections/HomeStories.tsx"), /<ServiceCards items=\{services\}/);
  assert.match(home, /eabiodesign\.org/);
});

test("no closed call is the main action", () => {
  const label = home.match(/applyLabel: "([^"]+)"/)[1];
  assert.doesNotMatch(label, /closed|2025/i);
});

test("About lists all six core values and moves What we do in", () => {
  for (const value of ["Inclusivity", "Diligence", "Integrity", "Innovation", "Commitment", "Sustainability"]) {
    assert.match(about, new RegExp(`name: "${value}"`));
  }
  const page = read("app/(site)/about/page.tsx");
  assert.match(page, /id="what-we-do"/);
  assert.doesNotMatch(page, /PartnerStrip/);
});

test("the three CDIE portraits are in place", () => {
  for (const id of ["june-madete", "kenneth-iloka", "jacqueline-muitungu"]) {
    assert.ok(statSync(`public/team/${id}.jpg`).size < 300_000);
  }
});

test("newsletters page carries no events label", () => {
  assert.doesNotMatch(read("content/newsletter.ts"), /title: ".*Events/);
});

test("contact page drops the separate support blocks and Get started band", () => {
  const page = read("app/(site)/contact/page.tsx") + read("content/contact.ts");
  assert.doesNotMatch(page, /"Technical Support"|"Get started"|Book A Demo|ContactCards/);
});

test("there is no Turnstile anywhere", () => {
  for (const file of [...walk("app"), ...walk("components")]) assert.doesNotMatch(read(file), /challenges\.cloudflare\.com|cf-turnstile/i);
});

test("no component file is over 150 lines", () => {
  for (const file of walk("components")) assert.ok(read(file).split("\n").length <= 150, file);
});

test("no hex colour outside globals.css", () => {
  for (const file of [...walk("app"), ...walk("components")].filter((f) => /\.(tsx?|css)$/.test(f) && !f.endsWith("globals.css"))) {
    assert.doesNotMatch(read(file), /#[0-9a-f]{3,8}\b(?![\w-])/i, file);
  }
});

test("no component imports content directly, except types", () => {
  for (const file of walk("components")) {
    for (const line of read(file).split("\n").filter((l) => l.includes("@/content/"))) {
      assert.match(line, /^import type /, `${file}: ${line}`);
    }
  }
});

test("old WordPress addresses redirect", () => {
  const redirects = read("lib/legacy-redirects.ts");
  for (const old of ["/about-us", "/contact-us", "/contacts", "/newsletter-events", "/accelerator-facilities"]) {
    assert.match(redirects, new RegExp(`source: "${old}"`));
  }
  // 2026-12-12 (client review): the old East Africa Biodesign page goes to the programme's own site.
  assert.match(redirects, /source: "\/east-africa-biodesign", destination: "https:\/\/eabiodesign\.org\/"/);
});

test("Launchpad is the studio page's own description, not an item in its facility list", () => {
  const studio = read("content/studio.ts");
  assert.doesNotMatch(studio, /id: "design"/);
  assert.match(studio, /standfirst:\s*"Launchpad, our design studio/);
  assert.doesNotMatch(studio, /name: "Facility /);
});

// M5, 2026-12-14: the logos leave the footer; the Home partner section keeps them.
test("the partner logos are on Home, not in the footer", () => {
  assert.doesNotMatch(read("components/chrome/SiteFooter.tsx"), /partners/i);
  assert.match(read("app/(site)/page.tsx"), /<HomePartners /);
  assert.match(read("components/sections/HomeStories.tsx"), /<PartnerStrip /);
  const home = read("content/home.ts");
  for (const href of ["https://www.ku.ac.ke/", "https://eabiodesign.org/", "https://med.stanford.edu/biodesign.html", "https://ughe.org/", "https://ur.ac.rw/"]) {
    assert.ok(home.includes(`href: "${href}"`), href);
  }
});

test("every newsletter post has its text and a read-more page, and old post addresses redirect", () => {
  const newsletter = read("content/newsletter.ts");
  const ids = [...newsletter.matchAll(/\{ id: "([a-z0-9-]+)", oldSlug: "([a-z0-9-]+)"/g)];
  assert.equal(ids.length, 13);
  for (const [, id] of ids) {
    const text = read(`content/posts/${id}.md`);
    assert.match(text, /^## Text/m, id);
    assert.doesNotMatch(text, /casino|hacklink/i, id);
  }
  assert.match(read("lib/legacy-redirects.ts"), /oldPostSlugs/);
});

test("no held-back stock or product photo is used", () => {
  for (const file of walk("public")) assert.doesNotMatch(file, /prusa|train__962/i);
});

test("app/ declares no styles of its own", () => {
  for (const file of walk("app").filter((f) => f.endsWith(".tsx") && f !== path.join("app", "layout.tsx"))) {
    assert.doesNotMatch(read(file), /className=/, file);
  }
});

test("only the hero image gets priority", () => {
  for (const file of walk("components").filter((f) => !f.endsWith("HomeHero.tsx") && !f.endsWith("PageHero.tsx") && !f.endsWith("PhotoFrame.tsx"))) {
    assert.doesNotMatch(read(file), /\bpriority\b(?!\?)(?=[\s=}])/, file);
  }
});

test("the home hero keeps a responsive opening photo and uses the approved slideshow timing", () => {
  const hero = read("components/sections/HomeHero.tsx");
  assert.match(hero, /<source media=\{portraitQuery\}/);
  assert.match(hero, /fetchPriority=\{index === 0 \? "high" : "auto"\}/);
  assert.match(hero, /const slideInterval = 6500/);
  assert.match(read("app/globals.css"), /--hero-slide-duration: 6500ms/);
  assert.match(read("app/globals.css"), /@media \(prefers-reduced-motion: no-preference\) \{\s*\.hero-photo\[data-fading\]/);
});
