// The visual revamp's design config (docs/VISUAL_REVAMP_PLAN.md, section 3), as given by Munene on 2026-12-10.
/*
  Every value below is implemented as given. Do not change one without
  approval from Munene. The numbers are mirrored as CSS variables in
  app/globals.css ("Design config" block); tests/design-config.test.mjs fails
  if the two drift apart.

  Where each key lands:
  - nav*: components/chrome/SiteNav.tsx, the island, its lens and its tone.
  - mobileNav: components/chrome/MobileDock.tsx.
  - hero*, parallax: components/sections/HomeHero.tsx and the hero CSS.
  - gal*: components/sections/PhotoGrid.tsx.
  - tour*: kept for the 3D tour, which is on hold until its assets exist.
  - blur, sat, tint, edge, refract, specular: the glass recipe in globals.css.
  - blobs: components/chrome/Backdrop.tsx.
  - accent, radius, font: tokens in globals.css and the font in app/layout.tsx.
  - mode, motion: attributes on the root element, set in app/layout.tsx.
*/

export const design = {
  navStyle: "island",
  navInd: "lens",
  navShrink: true,
  navCta: true,
  navSearch: false, // 2026-12-12 (M5): no site search; the site is small.
  navOpen: false, // 2026-12-12 (M5): no open or closed state anywhere on the site.
  navTone: "light",
  mobileNav: "dock",
  heroStyle: "bleed",
  heroGlass: true,
  parallax: true,
  galLayout: "film",
  galFilter: true,
  galHover: "tilt",
  galCaption: "hover",
  galLightbox: true,
  galGap: 9,
  tourMode: "guided",
  tourAuto: true,
  tourPin: "pulse",
  tourCard: "side",
  blur: 18,
  sat: 180,
  tint: 32,
  edge: 60,
  refract: false,
  specular: true,
  blobs: true,
  accent: "green",
  radius: 22,
  font: "jakarta",
  mode: "dark",
  motion: "calm",
} as const;

export type Design = typeof design;

/** The gallery settings a route passes to the studio gallery. */
export const galleryDesign = {
  layout: design.galLayout,
  filter: design.galFilter,
  hover: design.galHover,
  caption: design.galCaption,
  lightbox: design.galLightbox,
};

/** The nav settings a route passes to the bar. */
export const navDesign = {
  indicator: design.navInd,
  shrink: design.navShrink,
  cta: design.navCta,
  tone: design.navTone,
  mobile: design.mobileNav,
};

/** The home hero settings. */
export const heroDesign = {
  style: design.heroStyle,
  glass: design.heroGlass,
  parallax: design.parallax,
};
