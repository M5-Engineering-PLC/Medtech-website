# MedTech website: build plan

Repository: M5-Engineering-PLC/Medtech-website
Date: 2026-12-04
Status: draft for approval at Gate 0

## 1. Goals

The team agreed six recommendations after the site review of 30 November and
2 December 2026:

1. Move the site to Next.js on Vercel, the platform cdie.co.ke uses. This
   removes the hacked WordPress install completely.
2. Make every page fast, also on mobile data.
3. Remove the demo text, the "photo pending" notes and the closed 2025 call.
4. A new look, with a homepage dashboard of figures: people trained,
   prototypes built, cohorts and partners.
5. A virtual 3D tour of the space, and a new photo session of the facilities.
6. Fix the search and share previews on Google, WhatsApp and LinkedIn.

## 2. What CDIE already proves

cdie.co.ke is M5's own build, in M5-Engineering-PLC/CDIE, deployed from the
M5 Vercel team. This plan reuses its patterns rather than buying new tools.

| Goal | How CDIE does it | Where in the CDIE repository |
|---|---|---|
| Platform | Next.js 16 App Router, React 19, TypeScript strict, Tailwind v4, on Vercel with a preview per pull request | `package.json`, `README.md` |
| Speed | `next/image` serves every picture resized as WebP or AVIF; `next/font` self-hosts fonts; the 3D model warms up only when needed | `components/studio/warmStudio3D.ts`, `app/layout.tsx` |
| No placeholder text | Claim-safety rule: a fact without a source goes in a `pending` array and renders as an enquiry line | `AGENTS.md`, `components/primitives/Pending.tsx` |
| Figures and editable content | An admin dashboard at `/admin` writes to a Google Sheet; an hourly workflow copies the sheet into a committed snapshot the site falls back on | `lib/admin/sheets.ts`, `.github/workflows/sync-cms.yml` |
| Visitor numbers | Vercel Web Analytics, shown back inside the admin overview | `components/chrome/SiteAnalytics.tsx`, `lib/admin/visitors.ts` |
| 3D tour | A Three.js room model written in the repo: guided tour camera, 3D or photographs toggle, numbered stations, deep links `?service=` | `components/studio/design-studio-3js/`, `components/studio/atc-3js/` |
| Search and share previews | One `pageMetadata()` helper gives every page a title, description, canonical link, Open Graph and Twitter card; `robots.ts` and `sitemap.ts` are generated | `lib/seo.ts`, `app/robots.ts`, `app/sitemap.ts` |
| Old links keep working | A redirect table for retired WordPress URLs | `lib/legacy-redirects.ts` |
| Security | Security headers (HSTS, frame, CSP base rules), `/admin` noindex and no-store, form honeypots and throttling | `next.config.ts`, `lib/security/throttle.ts` |
| Contact form | Web3Forms, Google Apps Script or Resend, whichever is configured | `lib/enquiry/deliver.ts`, `docs/SECRETS_CHECKLIST.md` |

## 3. Safeguards and workflow carried over

From M5-Engineering-PLC/INTERNAL and the CDIE repository:

- Branch rules from `BRANCHING.md`: `main` only, short `type/topic` branches,
  no named approver (removed 2026-12-10), branches deleted on
  merge, large binaries in Releases.
- `protect-main.sh` (from CDIE) adds the ruleset: pull request, passing
  `checks` job, branch up to date, no force push, no deletion. GitHub refuses
  rulesets on a private repository on the free plan, so main has no
  protection until the organisation moves to GitHub Team.
- CI runs lint, typecheck, tests and build on every pull request. Nothing
  merges red.
- Claim safety and source authority, as in `AGENTS.md`.
- Secrets checklist with one owner per credential; nothing committed.
- Plain-text style for `.md` and `.txt` files.
- Work is split by the M5 orchestrator rules: one brief per task with owner,
  write scope, acceptance test and evidence; status BLOCKED, READY,
  IN_PROGRESS, REVIEW, APPROVED or FROZEN. A missing source is BLOCKED, not a
  reason to guess.
- Before launch, the de-vibecode check (30 tells of an AI-made page) and the
  frontier-ui-design rule that the site must stay smooth on a low-end phone.
- Copy is checked against the simple-english skill.

## 4. Performance budget

| Measure | Target, mobile on 4G |
|---|---|
| Homepage first load | Under 1 MB before the 3D tour is opened (today 39 MB) |
| Largest contentful paint | Under 2.5 s (today 9.2 s first paint) |
| Any single image | Under 300 KB as delivered |
| 3D tour | Loads only after a tap, with a photo alternative |
| Lighthouse mobile | 90 or more for performance, accessibility, SEO |

Checked on every preview with Speed Insights and a Lighthouse run.

## 5. Search and share previews

- Title pattern "Page | MedTech Accelerator", one H1 per page.
- A description of 150 to 160 characters per page.
- Open Graph image 1200 x 630 JPEG under 300 KB on an absolute https address,
  so WhatsApp shows it; `og:locale` en_KE; `twitter:card` summary_large_image.
- JSON-LD for the organisation (EducationalOrganization, part of Kenyatta
  University).
- After cut-over: verify in Search Console, submit the sitemap, request a
  security review, and remove the spam URLs. Check each page in LinkedIn Post
  Inspector and the Facebook Sharing Debugger.

## 6. Retiring the hacked site safely

1. Take a full backup of the WordPress files and database for evidence. Keep
   it offline. Do not import any of it.
2. Copy the words that are still good into the Actual Copy document by hand.
3. Map every old URL to its new page in the redirect table, including
   `/contacts/` to `/contact`.
4. Check MX records first, so email survives the DNS change.
5. Point the domain at Vercel, check HTTPS, then shut the WordPress host down.
6. Rotate every password the old site touched.

## 7. Phases and gates

| Gate | Phase | Done when | Rough time |
|---|---|---|---|
| 0 | Approve this plan and collect access | Repository, Vercel project, DNS access, Drive folder and the MedTech and CDIE decision are in place | Week 1 |
| 1 | Site map and copy | Site map approved; Actual Copy document approved; dashboard figures sourced | Weeks 1 to 2 |
| 2 | Scaffold | Next.js app with tokens, nav, footer, SEO helper, headers, redirects, CI green, preview live | Week 2 |
| 3 | Pages | Home with figures dashboard, programmes, facilities, about, contact, news | Weeks 3 to 5 |
| 4 | Photo session | Photos shot, consent signed, selection placed | Weeks 3 to 4, in parallel |
| 5 | 3D tour | Room model from the plan and videos, guided tour, photo alternative | Weeks 4 to 6 |
| 6 | Admin and content | Dashboard on the sheet, sign-in on, team trained | Week 6 |
| 7 | Launch | Performance budget met, de-vibecode pass, previews checked, DNS cut over, WordPress shut down | Week 7 |

## 8. Open decisions

| Id | Question | Needed by |
|---|---|---|
| D1 | How do MedTech and CDIE relate: merge, two linked sites, or point facility pages to CDIE | Gate 0 |
| D2 | 3D tour as a Three.js model like CDIE, or a photo-real 360 tour | Gate 4 |
| D3 | Does MedTech have a brand guide, or is a new look part of this work | Gate 1 |
| D4 | Who owns the site after launch and updates the figures | Gate 6 |

## 9. Source conflicts and decisions recorded

| Date | Item | What was found | What the site does now |
|---|---|---|---|
| 2026-12-04 | Contact email | The old site showed stanfordbiodesignproject@ku.ac.ke, but its mail link sent to sales@medtech.co.ke | Shows and links stanfordbiodesignproject@ku.ac.ke. The team confirms which inbox is right |
| 2026-12-04 | Phone numbers | Two numbers in use, +254 723 525 361 and +254 725 385 688, one marked enquiries and one technical support | Both shown once, in the footer and on Contact |
| 2026-12-04 | News dates | Every post was dated 10 September 2026; the posts themselves name months in 2025 | Shows the month written inside each post |
| 2026-12-04 | Ken Iloka LinkedIn | The old link pointed to Noel Waithaka's profile | Link left out |
| 2026-12-04 | East Africa Biodesign in the bar | It opened eabiodesign.org, a separate site | Removed from the bar; linked from the home page fellowship container |
| 2026-12-04 | Cloudflare Turnstile | The old site put it on every page with the newsletter box | Not used. The one form has a honeypot and a rate limit, as on CDIE |
| 2026-12-04 | Branch name | BRANCHING.md asks for `type/topic` | The first iteration was pushed from `claude/project-thread-3p1ion`, the branch the Claude session was allowed to push |
| 2026-12-08 | Site domain | The design review brief names `medtech.ca.ke`. The repository guide and canonical fallback use `medtech.co.ke` | The canonical stays `medtech.co.ke` pending confirmation from the site owner |
| 2026-12-08 | Site Lab preview | The configurable preview combines About and Studio sections on the homepage and shows its own wording and navigation controls. The 4 December work order gives those sections separate pages | Use the preview to assess visual options. The site map and Actual Copy will govern site structure and wording once approved |
| 2026-12-08 | Search palette on open | The design audit asked the palette to hide enquiry and contact entries until a query matches. Three existing browser tests open the palette with an empty query and need the general enquiry (on `/contact` and `/studio`) and the last phone number (on `/`) | With an empty query the palette shows the five pages, Book a visit, the general enquiry, the email and both phones: 10 entries, down from 15. The five specific enquiry topics appear only when the query matches them. Hiding the rest needs those tests changed first |
| 2026-12-10 | Home hero slider | The 4 December work order asked for one hero photograph and no slider, for speed. The Drive folder shared on 10 December (Hero page, note "Slider suggestion") asks for a slider and supplies photos | The hero is a slider. The first photograph still loads alone and preloaded; the others load once the page is idle. Autoplay is off for reduced motion and can be paused. Two new photos are used: `_RSL5446.JPG` (building front) and `Medtech Article 3.jpg` (laptop demonstration). The group photo (603 px) and the Stanford collage (800 px) are too small for a full-width hero. `7I4A0365 (1).JPG` and `FRA_4851.jpg` are over the Drive connector's 10 MB limit and were not seen. The team confirms consent for the people in the demonstration photo |
| 2026-12-10 | Revamp approach | The client's final copy document ("Medtech Final Website Revamp Document (Use this).docx") says to fix the WordPress site in place, not rebuild | The rebuild continues as approved on 2026-12-04. Raised with Munene in `docs/COPY_GAP_LIST.md` (C1) |
| 2026-12-10 | MedTech and CDIE | The final copy document rules that CDIE is a separate entity: no page may name it, link to it or imply MedTech belongs to it. This answers D1 from the client's side | No page names CDIE. D1 stays open until Munene confirms (C2) |
| 2026-12-10 | Colour scheme | The revamp config sets `mode: "dark"`. Section 10 said the site follows the system scheme | The root element carries `data-theme="dark"`, so the site is dark under both system schemes. The contrast tests run in both and pass |
| 2026-12-10 | Radius and motion | The revamp config sets radius 22, gallery tilt, parallax and a scroll-linked logo spin. Section 10 asked for small radii and no decorative motion | The config wins, as the plan says. Every motion is off under reduced motion |
| 2026-12-10 | Third hero photo | "Medtech Article 3.jpg" is 2048 px wide, under the 2400 px hero minimum | Replaced by the co-working room (_RSL5448) until the original arrives |
| 2026-12-10 | Studio frames with another sign | _RSL5471, _RSL5475 and _RSL5477 show a blue "GAIDI" sign on the desks. The partner list is closed | Left out of the gallery |
| 2026-12-12 | Facility copy | The final document (section 5.3) gives two paragraphs, a closing line and a call to action per facility, to publish verbatim. The old-site text review (`REPORT.md` in the project files) recommended dropping the slogans and unbacked claims such as "eliminates the margin for error" | M5 chose the final document (2026-12-12). Studio shows each facility's copy verbatim, with the fixed names. Woodworking, CNC and Robotics have no call to action in the document, so none is shown; the list ends with the "See it for yourself" discover link |
| 2026-12-12 | About "What we do" paragraph | The old second mission paragraph dated the programme (2024, "2 and a half-year") and the final document says not to carry that forward; it gives no replacement | M5 approved the new paragraph for the site (2026-12-12). The client verifies it: listed in `docs/COPY_GAP_LIST.md`, section 3.3 |
| 2026-12-12 | Fellowship detail | The final document puts it on an East Africa Biodesign page (C3, open). The 12 December meeting keeps one line on Home | About carries the overview, the Nairobi and Kigali teams, and Identify, Invent, Implement, with the same two actions as Home. No application dates |
| 2026-12-12 | Susan's surname | The final document misspells the surname. The old EAB page writes "Susan Njeri Gitau", and her own post mentions meeting her namesake, Dr. Njeri Gitau | M5 confirmed Gitau (2026-12-12). Every instance in the repository now reads Gitau |
| 2026-12-12 | Social links (C6) | The final document hides the X, Instagram and Facebook icons until real URLs arrive and gives a different Facebook URL | M5 decided the footer keeps all five links copied from the old site; M5 verifies each account from the links |
| 2026-12-12 | Items left out | The old site had Train programme paragraphs, a "Trainer of Trainers" label and a "Become a Partner" line. The final document does not include them. EAB fellows, faculty and How to Apply wait on C3 | M5 decided to leave them out (2026-12-12) |
| 2026-12-12 | Open or closed state | The revamp config `navOpen: true` put an open-now pill in the bar and footer | M5 removed it everywhere (2026-12-12). `navOpen` is now false, the component is gone, and the footer shows the plain hours |
| 2026-12-12 | Newsletters and Media | Two pages: Newsletters and Media (which showed the latest three stories) | M5 merged them into Media (2026-12-12). Every newsletter shows first on /media, then the galleries; posts live at /media/<id>. /newsletter and each /newsletter/<id> redirect, listed one by one because /newsletter/ also serves the post images |
| 2026-12-12 | Hero slider controls | Arrows, a "1 of 4" counter and pause | M5 asked for dots only (2026-12-12). One dot per photograph; pause stays because the slides move on their own (WCAG 2.2.2). Which photographs to use is on the client list, `docs/MEETING_2026-12-12.md` 3.1 |
| 2026-12-12 | Hero photographs | The hero mixed one Drive "Hero page" photo with older ones | M5: use the Hero page folder only. Slides are `_RSL5446` (building) and `Medtech Article 3.jpg` (2048 px, under the 2400 px floor, accepted by M5). `FRA_4851` and `7I4A0365` added the same day (M5 shared the copies by link); the group photo and Stanford collage are too small |
| 2026-12-12 | Fellowship in the menu | The 4 December work order kept eabiodesign.org out of the bar | Client meeting (M5): add "EAB Fellowship" (name not final), leading straight to eabiodesign.org through `/east-africa-biodesign` |
| 2026-12-12 | Inside the lab captions | Each tile had a short generated caption | Client meeting (M5): no captions; photographs from different events, not only the graduation and the studio |
| 2026-12-12 | Instagram and TikTok | The footer linked accounts from the old site | Client meeting (M5): MedTech has neither; links removed |
| 2026-12-12 | Arrows on buttons | Buttons and read-more links ended in an arrow | M5 removed them (2026-12-12). Lightbox previous and next keep theirs, as they are the control itself |
| 2026-12-12 | LinkedIn and contact email | The footer's LinkedIn link was the old site's personal profile; the old site's mail link sent to sales@medtech.co.ke | M5: LinkedIn links to linkedin.com/in/medtech-kenyattauniversity. Every mail link and the contact form go to stanfordbiodesignproject@ku.ac.ke, the final document's single working address. The form sends only once a delivery key is set in Vercel (docs/SECRETS_CHECKLIST.md) |
| 2026-12-12 | Site search | The revamp config `navSearch: true` put a search button and a Ctrl+K command palette in the bar | M5 removed it (2026-12-12): unnecessary on a site of four pages. `navSearch` is now false and the palette component is gone |
| 2026-12-12 | Studio layout | Photographs in a gallery above a text-only facility index | M5: each facility sits beside its matching photograph, as the final document assigns them (Launchpad, co-working, and the workshop benches as interim Woodworking); the five without one show a styled brand panel. The remaining photographs follow the list |
| 2026-12-12 | Media events | Events were a photo gallery | M5: events are cards with a short description, linking to the social post. LinkedIn refuses automated reading, so post addresses are entered by hand (meeting item 23) |
| 2026-12-12 | Fellows and How to Apply | The final document asks for a Meet the Fellows strip and an always-present How to Apply block with window dates on an East Africa Biodesign page (C3, open) | M5 decided: the four Class of 2025 Kenya-based fellows show on About with the portraits the old EAB page showed; M5 ruled that the consent given for the old site carries over. How to Apply stays off. Both are on the client review list, `docs/MEETING_2026-12-12.md` |
| 2026-12-15 | Home lab photos | The live comparison shows 12 images. The owner requested the 11 tiles in this branch | Home v2 uses all 11 records in `content/home.ts`. No additional live images were imported |
| 2026-12-17 | Media event links | The 12 December decision sent event cards to social posts. The Launchpad specification calls for reading in place | Event photographs and captions open the shared Media reader. It shows the stored summary and opens the LinkedIn post in the same tab |
| 2026-12-18 | Studio review, round 3 | Owner-directed review changes the facility spine labels and Studio action | The labels are one word: "CNC & Laser" becomes "CNC" and "3D Printing" becomes "Printing". Studio ends with the "See it for yourself" discover link; it has no Book a visit action |
| 2026-12-18 | Home hero dots and autoplay | The review branch used manual dots; the live MedTech site used an active pill with progress, a 6.5-second timer, and a pause control | The owner chose the live controls. Autoplay holds on hover, on keyboard focus, and while the tab is hidden. Play clears the keyboard hold. Reduced motion disables autoplay. The responsive building photo opens the hero |
| 2026-12-18 | Fellowship card summary | The longer approved summary occupied more lines than Prototype and Train | The owner asked to shorten it on Home and About. Both cards read "An intensive ten-month programme to identify, invent and implement solutions to real clinical needs." |
| 2026-12-18 | What we do card photos, round 3 | The three Home cards use separate photographs | Prototype uses `3d-print-detail.webp`, Train uses `bootcamp-room.webp`, and Fellowship uses `park-standing.webp` |
| 2026-12-18 | Media description, round 3 | The Studio gallery is on Studio | Remove "and the studio" from the Media description |
| 2026-12-18 | Media hero, round 3 | The owner asked for a one-word headline, one line of approved copy and a textured background | "Media" with "Read the newsletters and browse photographs from MedTech events." and `bootcamp-room.webp` |
| 2026-12-18 | Studio hero, round 3 | The owner asked for the same headline and copy format on Studio | "Studio" with the existing lead, "Launchpad, our design studio: sketching tools and CAD workstations at Kenyatta University." and `externship-lab.webp` |
| 2026-12-18 | Contact hero, round 3 | The owner asked for the same headline and copy format above the form | "Contact" with the first sentence of the existing standfirst, "Every enquiry comes through this form." and `meeting-discussion.webp` |

## 10. Design system v2

Owner decision, 2026-12-14: Liquid replaces the drawing-sheet motif on the
home page and shared chrome. The following earlier rules remain a record
for inner pages. System colour preference replaces forced dark mode. The
phone sheet and search replace the dock. What we do returns to the home
page as well as About. The hero was manual in this round. The 18 December
decision in section 9 restores autoplay.
Headings, body and media enter once on arrival, not in proportion to scroll.
Only the logo turns with scroll. Reduced motion shows everything at once.

Updated 2026-12-10 by the visual revamp: the values in `content/design.ts`
now lead (dark mode, glass, radius 22, Plus Jakarta Sans for all text, film
gallery, phone dock, logo spin). The drawing-sheet marks below stay.

The tokens live in `app/globals.css`. The drawing-sheet motif was added on 2026-12-08, after a design audit called the glass capsule nav, the oversized photo slogan and the gradient panels a recognisable preset.

### The motif

MedTech is an engineering and prototyping studio: CAD, 3D printing, CNC, electronics and the Biodesign need-driven process. The site uses the marks of a technical drawing in place of the gloss of a launch page.

- Spec labels. Eyebrows and meta lines are set in monospace capitals and start with a registration mark (a circle crossed by two hairlines).
- Sheet headers. Each section header carries its own number (01, 02, ...), counted by CSS within the page, and a dimension line with end ticks.
- Registration frames. Photographs that lead a section (the home hero, the fellowship photo, the service cards) carry four corner marks, like crop marks on a print.
- Figure labels. Gallery photos are numbered "Fig. 01" and keep their number when a filter hides others. Service cards carry their index.
- Blueprint grid. A 1 rem minor grid and a 5 rem major grid on dark brand grounds only, faded by a mask. Under body text (footer, contact panel, closing call to action) only the faint major lines remain. The grid never sits on paper.
- Edges and depth. Radii are small (4 to 20 px, larger only on larger surfaces). Buttons, chips and the nav island have machined corners. One shadow level for cards.
- Motion. Motion explains an action: the menu sheet, the search palette, the lightbox, the arrow on a link, the nav lens. Nothing lifts, zooms, pulses or reveals on scroll for decoration.
- Numbers in the marks are derived from position or count. They are never invented copy.

### Kept from the Site Lab preset

- Brand colours: green lead, blue for information, gold for mission and vision.
- Nav behaviour: the floating island, the lens that follows the pointer, the condensed state on scroll, Book a visit, and Ctrl K for search.
- Plus Jakarta Sans for display and Nunito Sans for reading. The monospace face is the system one, so no font file is added.

### Accessibility rules the motif must keep

- The footer has its own colour roles (`--color-footer-*`). Each was measured against the lightest pixel under it: 7.4:1 or more for every line.
- Anything a finger presses has a hit area of at least 44 by 44 px (`--spacing-hit`). The visible icon can stay smaller.
- On 320 and 375 px wide phones both home hero actions sit inside the first screen with room to spare.
- `tests/browser/design-audit.spec.ts` checks these four rules and the palette's first list.

### Dark mode

The site follows the system colour scheme. Setting `data-theme` to `light`
or `dark` on the root forces that scheme.

- Green-black is the page ground. Raised surfaces get lighter, with the same shadow weights.
- Mint and pale blue carry links and controls. Filled green and blue controls use `on-accent` for their labels. White `on-dark` text sits on photo scrims and brand panels. Mission and vision keep gold grounds with `on-gold` text.
- Photographs dim slightly. The blueprint grid and crop marks take on a green tint. Field and control outlines use `border`, while `border-soft` is reserved for decorative rules and dividers.
- Check text at 4.5:1, or 3:1 for large text. Check control boundaries and focus indicators at 3:1. Composite scrims and grid crossings with their background before measuring.

### Local Liquid Glass alternative, 2026-12-15

| Source | Conflict | Decision |
|---|---|---|
| Live main and Home v2 | The older draft uses a different hero set and eleven lab photographs | Use the live set of four hero and twelve lab photographs. Keep the approved phone opening crop of the same building |
| Drawing-sheet plan and owner review | The earlier plan prescribes section marks and full-height motion | Use the reviewed Liquid Glass layout and short feedback motion across the public pages. The phone showcase glides in view with pause and reduced-motion support |

### Branch refinement after the 2026-12-15 live rollback

The production branch returned to the prior homepage. The following
choices apply to the refinement branch for team review.

| Source | Conflict | Decision |
|---|---|---|
| Hero review | The previous treatment uses whole-frame fits and a page-wide transition | Fill the hero with the four approved photos. Keep the portrait building opening. Leave the heading and controls fixed while the loaded photo fades in |
| Gallery motion | Home and Studio both had moving rows | Keep Home's desktop mosaic and phone swipe row. Studio has the single continuous photo loop |
| Earlier navigation design | The bar narrows, drops the wordmark, then hides on scroll | Keep the header and mark visible. Let the shell contract through its spacing with a small scroll threshold |
| Drawing-sheet design | The earlier plan allows blueprint grid backgrounds | Remove the grids from the refinement. Use a light white-to-grey-green gradient and existing dark-mode colours |
| Approved Studio document and latest owner review | The document called for verbatim facility paragraphs and taglines | Use existing facility names and photos, with one line per facility and a shared booking action. The approved document retains the full source copy |
| Previous Media layout | Newsletters, events, the social feed and galleries share moving rails | Use separate editorial layouts for newsletters and events. Let visitors advance the flagship photographs without starting a feed |
| EAB handoff | Some EAB links open a new tab | Open the fellowship in the current tab. Show progress while MedTech is still visible and hand off to the external site immediately |
| Contact and footer review | Contact leads with a separate introduction and the footer shows a text wordmark | Put the name and email fields directly under the heading. Show the existing MedTech mark in the footer |
| Launchpad owner review, 17 December 2026 | The earlier refinement limits each facility to one line and keeps a Studio photo loop | Replace the loop with the facility list. Open one facility at a time, using a lead and up to three trimmed facts from section 5.3. Keep the shared visit action |
| Newsletter review, 17 December 2026 | The earlier shelf stops at its ends and turns a cover while moving | Loop the 4:3 covers with green arrows. Open the full reader on the first activation and keep the desktop photo stationary |
| Fellowship storyboard, 17 December 2026 | The immediate bar and the green curtain with a traced lane both precede the revised owner direction | Navigate immediately. After 150 ms show the MedTech mark and a single status line on a neutral light or dark background. Reduced motion shows the same view without animation |
| About owner review, 2026-12-18 | The former headline was "MedTech Accelerator, Kenyatta University" with "About us" above it | Use "About" as the headline and the former headline as the lead. Move the original introduction below mission and vision. Omit the "Our aim" paragraph because it repeats the introduction and the fellowship and service details below. Use the opening EAB photograph from `https://eabiodesign.org/images/photo-team.jpg?v=c272f5d4` for the fellowship panel |
| Studio gallery accessibility | The review option advances automatically and previously offered no controls | Show quiet previous and next controls, plus pause while motion is allowed. Reduced motion keeps photo changes manual |
| About leadership photo, 2026-12-18 | Kilonzo's card showed initials | Use the owner-selected third Home showcase photo of Kilonzo at the EAB lectern |
| Round 3 owner annotations, 2026-12-20 | About, Studio and Media used split photos. Contact still showed a meeting photo | Use one static full-width photo with the existing title and lead on the first three pages. Keep Contact text only, close to the form, and restore the email example `name@gmail.com` |
| Round 3 page order | The 18 December decision placed the introduction after mission and vision. Home repeated the About service cards | Lead with the unchanged introduction and emphasise key phrases. Keep What we do on About and retain the Home link to it |
| Round 3 gallery and events | Studio pushed tiles sideways. Older events sat outside the stack | Use the Home photo fade in the Studio grid, retain manual controls and remove the visit panel surface. Expand the whole event list together, newest first |
