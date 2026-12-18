// Checks for the visual revamp (docs/VISUAL_REVAMP_PLAN.md): the design config is implemented as given. Read as text.

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import sharp from "sharp";

const read = (file) => readFileSync(file, "utf8");
const design = read("content/design.ts");
const css = read("app/globals.css");

// The config exactly as given on 2026-12-10. A change needs Munene's approval.
const GIVEN = {
  navStyle: '"island"', navInd: '"lens"', navShrink: "true", navCta: "true", navSearch: "true", navOpen: "false",
  navTone: '"light"', mobileNav: '"sheet"', heroStyle: '"bleed"', heroGlass: "false", parallax: "false",
  galLayout: '"film"', galFilter: "true", galHover: '"tilt"', galCaption: '"hover"', galLightbox: "true", galGap: "9",
  tourMode: '"guided"', tourAuto: "true", tourPin: '"pulse"', tourCard: '"side"',
  blur: "18", sat: "180", tint: "32", edge: "60", refract: "false", specular: "true", blobs: "false",
  accent: '"green"', radius: "22", font: '"jakarta"', mode: '"system"', motion: '"calm"',
};

test("content/design.ts holds every key of the given config, with its given value", () => {
  for (const [key, value] of Object.entries(GIVEN)) {
    assert.match(design, new RegExp(`\\n  ${key}: ${value.replace(/"/g, '"')},`), key);
  }
});

test("the CSS mirrors the config numbers", () => {
  const want = { "--glass-blur": "18px", "--glass-sat": "180%", "--glass-tint": "32%", "--glass-edge": "60%", "--gallery-gap": "9px", "--radius-xl": "1.375rem" };
  for (const [name, value] of Object.entries(want)) assert.match(css, new RegExp(`${name}: ${value.replace(".", "\\.")};`), name);
  assert.match(css, /--radius-card: var\(--radius-xl\);/, "cards use the 22 px radius");
});

test("mode and motion are set on the root element, and Plus Jakarta Sans is the one face", () => {
  const layout = read("app/layout.tsx");
  assert.match(layout, /data-theme=\{design\.mode\}/);
  assert.match(layout, /data-motion=\{design\.motion\}/);
  assert.match(layout, /Plus_Jakarta_Sans/);
  assert.doesNotMatch(layout, /Nunito/);
});

test("the logo spin respects reduced motion", () => {
  for (const name of ["logo-turn"]) {
    const at = css.indexOf(`animation: ${name}`);
    assert.ok(at > 0, name);
    const guard = css.lastIndexOf("@media (prefers-reduced-motion: no-preference)", at);
    assert.ok(guard > 0 && !css.slice(guard, at).includes("@keyframes"), `${name} runs only where motion is welcome`);
  }
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\n  \.logo-spin \{\n    animation: none !important;/);
});

test("the logo spins in place, around its centre", () => {
  assert.match(css, /\.logo-spin \{\n    transform: rotate\(var\(--logo-turn, 0deg\)\);\n    transform-origin: center;/);
  assert.match(read("components/chrome/Wordmark.tsx"), /logo-spin/);
  assert.ok(existsSync("public/brand/medtech-mark.png"));
});

test("the curtain pour starts full width at the logo line and reveals downward", () => {
  assert.match(css, /@keyframes theme-curtain \{\n  from \{ clip-path: inset\(var\(--pour-y\) 0 100% 0\); \}\n  to \{ clip-path: inset\(0\); \}/);
  assert.match(css, /@keyframes theme-circle \{\n  from \{ clip-path: circle\(0 at var\(--pour-x\) var\(--pour-y\)\); \}/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});

// M5, 2026-12-12: the hero uses the client's "Hero page" folder; its Medtech Article 3 is 2048 px, so the hero floor is 2048.
test("hero photographs are at least 2048 px wide and studio photographs at least 1600 px", async () => {
  const home = read("content/home.ts");
  const slides = home.slice(home.indexOf("slides: ["), home.indexOf("] satisfies Photo[]"));
  for (const [, src] of slides.matchAll(/src: "([^"]+)"/g)) {
    const { width } = await sharp(`public${src}`).metadata();
    assert.ok(width >= 2048, `${src} is ${width} px`);
  }
  const studio = read("content/studio.ts");
  const facilities = studio.slice(studio.indexOf("const facilityPhotos"), studio.indexOf("const facilityCopy"));
  for (const [, src] of facilities.matchAll(/src: "([^"]+)"/g)) {
    const { width } = await sharp(`public${src}`).metadata();
    assert.ok(width >= 1600, `${src} is ${width} px`);
  }
});
