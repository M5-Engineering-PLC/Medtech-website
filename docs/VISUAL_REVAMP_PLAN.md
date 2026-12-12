# MedTech website: visual revamp plan

Repository: M5-Engineering-PLC/Medtech-website
Date: 2026-12-10
Status: steps 1 to 6 done on 2026-12-10, step 7 in review. See section 10.
Next date: client review on Saturday 12 December 2026, 14:00 EAT.

## 1. Goal

Keep the current page structure. Change the look to the M5 modernist style.
Use the client's own photographs from Google Drive at high resolution.
Then move the site to a live deployment for final polish.

## 2. Current state (checked on 2026-12-10)

| Item | State |
|---|---|
| Vercel project | `medtech-website` in the nenemwanikis-projects team |
| Production URL | https://medtech-website-delta.vercel.app (public). Note: medtech-website.vercel.app belongs to another Vercel account and is not this site. |
| PR #3 preview | Protected. The URL answers 302 (sign-in). Do not send it to the client. |
| Old site | https://medtech.co.ke still answers 200 |
| PR #2 | First iteration of the new site |
| PR #3 | Home hero slider with the new Drive photos |

Open review findings from the Codex bot. Fix these before the visual work:

- PR #3, slider: hover and keyboard focus share one `held` flag. Moving the
  pointer away restarts autoplay while a control still has focus. Track hover
  and focus separately. Pause while either is active.
- PR #2, contact route: the route declares its own grid and spacing. This
  breaks the `AGENTS.md` rule that `app/` declares no styles. Move the wrapper
  into a section component. Do the same for the site layout, the studio route
  and the not-found route.
- PR #2, wordmark: the nav logo uses `priority` on every page and has no
  `sizes`. Remove `priority`. Add a `sizes` value for each logo variant.
- PR #2, enquiry API: messages over 5000 characters are cut without a warning.
  Reject over-limit input. Show the limit in the form (`maxLength`).

## 3. Design config to implement as given

Implement these values exactly. Map each key to a design token or a component
prop. Do not change a value without approval from Munene.

```json
{
  "navStyle": "island",
  "navInd": "lens",
  "navShrink": true,
  "navCta": true,
  "navSearch": true,
  "navOpen": true,
  "navTone": "light",
  "mobileNav": "dock",
  "heroStyle": "bleed",
  "heroGlass": true,
  "parallax": true,
  "galLayout": "film",
  "galFilter": true,
  "galHover": "tilt",
  "galCaption": "hover",
  "galLightbox": true,
  "galGap": 9,
  "tourMode": "guided",
  "tourAuto": true,
  "tourPin": "pulse",
  "tourCard": "side",
  "blur": 18,
  "sat": 180,
  "tint": 32,
  "edge": 60,
  "refract": false,
  "specular": true,
  "blobs": true,
  "accent": "green",
  "radius": 22,
  "font": "jakarta",
  "mode": "dark",
  "motion": "calm"
}
```

Notes for the build:

- hackcessible-website has a liquid-glass nav, and CDIE has a guided 3D tour.
  Check if their components accept these keys. If they do, reuse them. Do not
  write new ones without that check.
- Put the values in one config file, for example `content/design.ts`. Put the
  CSS variables in `app/globals.css`, as `AGENTS.md` requires.
- Font: load Plus Jakarta Sans with `next/font`.
- `motion: calm` and parallax must obey `prefers-reduced-motion`.
- Keep the dark mode contrast tests on `main` passing.

## 4. Logo spin on scroll

The logo turns in place while the visitor scrolls. It does not move across the
page.

- Link the rotation angle to the scroll position (CSS scroll-driven animation,
  `animation-timeline: scroll()`, with a small JS fallback).
- Rotate around the center of the logo only (`transform-origin: center`).
- Stop the rotation when `prefers-reduced-motion: reduce` is set.
- This needs a logo file that can turn cleanly. See section 6.

## 5. Photographs

Drive folder: "MedTech Revamp 2026", owner blaze.w215, shared on 2026-12-10.
Folder ID `1yuZLFChcZIlG83MHDkq7nzmbvlF-vByZ`.

High-resolution originals. Use these first:

| Folder | Files | Size each |
|---|---|---|
| Images to use / Launchpad design studio captures | `_RSL5433` to `_RSL5480` | 3 to 8 MB |
| Images to use / More photos here | `7I4A0067` to `7I4A0414`, `FRA_4848`, `FRA_4858` | 15 to 25 MB |
| Images to use / Hero page | `7I4A0365 (1)`, `FRA_4851`, `_RSL5446` | 7 to 15 MB |

Low-resolution files. Do not use these full width. Ask the client for the
originals:

- All of "Revamp images" (20 to 480 KB): graduation, Stanford, externship,
  facility and fellows photographs.
- In "Hero page": `grad-full-group.jpg` (58 KB), `stanford-tour-collage.jpg`
  (134 KB), `Medtech Article 3.jpg` (478 KB).
- "Medtech Article" scans and WhatsApp images in "More photos here".

Rules for the import:

1. Only the first 100 images were listed on 2026-12-10. List the rest of the
   folder first.
2. Measure the pixel size of each chosen file. The Drive listing gave file
   sizes only.
3. A hero image must be at least 2400 px wide. A gallery image must be at
   least 1600 px wide.
4. Export from the originals to WebP or AVIF. Serve them through `next/image`.
5. Do not commit the raw camera files. Keep large binaries in Releases, as
   `BRANCHING.md` requires.

## 6. Copy

The source document is "Medtech Final Website Revamp Document (Use this).docx"
in the folder root. It was last edited on 2026-12-10.

Other copy files in the folder:

- "The Team Page" (Google Doc) in "The Team"
- "Medtech Newsletter- Events Articles for Website.docx"
- "Medtech_Website_Upgraded_Content.docx"
- "Slider suggestion" (Google Doc) in "Hero page"

Next step: read the final document. Compare it page by page with `content/`.
List each missing or changed item. Keep the claim-safety rule: a fact without
a source goes into `pending`.

## 7. Items needed from the client

- The logo as SVG, or as PNG of at least 1024 px with a transparent background.
  Only "Medtech - KU LOGOs.pdf" is in Drive now.
- The originals of the low-resolution photographs in section 5.
- Names and alt text for people in the photographs, or approval to use
  general alt text.
- Confirmation that the final document is the complete copy.

## 8. Order of work for the next session

1. Fix the four review findings in section 2. Merge PR #3.
2. Read the final copy document. Write the copy gap list.
3. Add the design config, the tokens and the reused glass components.
4. Add the logo spin.
5. Import the high-resolution photographs.
6. Run lint, typecheck, tests and build. Check mobile and desktop in a browser.
7. Deploy a preview. Make it public or send the production URL for the review
   on 12 December.

## 9. Network note

On 2026-12-10 the office network blocked GitHub (ports 443 and 22 timed out).
Other sites worked. Use a different network to push. Do not tunnel around the
block.

## 10. Progress, 2026-12-10

| Step | State | Where |
|---|---|---|
| 1. Review findings, merge PR #3 | Done. All four findings were already fixed (PR #2 commit 0379994, PR #3 commit ae4a546). PR #3 merged with Munene's approval | main |
| 2. Copy gap list | Done | `docs/COPY_GAP_LIST.md` |
| 3. Design config and tokens | Done. The glass nav and CDIE tour could not be checked from this session: hackcessible-website and CDIE are outside its repository access. The existing island nav, lens, palette and lightbox were reused | `content/design.ts`, `app/globals.css`, `tests/design-config.test.mjs` |
| 4. Logo spin | Done with the round mark cut from the current logo. Swap in the client's SVG when it arrives | `public/brand/medtech-mark.png`, `.logo-spin` |
| 5. High-resolution photos | Partly done. Eight frames exported from the 6000 px originals already in the project folder. The Drive folder has 48 frames (_RSL5433 to _RSL5480, 2.9 to 8.4 MB each, listed 2026-12-10); the other frames, including _RSL5441, _RSL5443, _RSL5465 and _RSL5470 named in the final document, still need copying into the project folder | `scripts/import-revamp-photos.mjs`, `public/photos/revamp/` |
| 6. Checks | Done. Lint, typecheck, 23 unit tests, build, 32 browser tests, screenshots at 1366 and 375 px | |
| 7. Preview | See the pull request | |

The tour keys (`tourMode`, `tourAuto`, `tourPin`, `tourCard`) are stored but not rendered: the 3D tour is on hold until its assets exist (decision D2).
