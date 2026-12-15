# Home page redesign: spec v0

Branch: feat/home-showcase-redesign, local only, from main b8f81d7.
Model: the Liquid landing sample at http://127.0.0.1:3120/
(design/liquid-landing-sample, 713be25). Content, pages and photos stay
the team's.

## 1. What is wrong with the live home page

- Photos are boxed in. The hero photo sits behind a glass text card and crop
  marks, the lab photos are small rounded tiles, and the fellowship photo is
  inside a card.
- Two visual languages: the drawing-sheet marks (grid, crop marks, mono
  labels, numbers) and glass.
- The hero is a timed dot carousel. Text and photo compete, and the visitor
  does not control it.
- The lab mosaic stays invisible until it is scrolled into view
  (scroll-linked).
- The site opens dark, and the light mode has no character.
- The phone has two navigations: the top island and the bottom dock.

## 2. What we take from the Liquid sample

- The hero photo runs edge to edge, with the headline set directly on the
  photo over a soft scrim. No card.
- The white glass nav island. A lens follows the pointer.
- A light-first palette: ground #f6f8f7, ink #0e1311, green lead #0b6b47,
  blue and gold as accents. This is the light mode. Dark follows the system.
- Pill buttons with spring easing. Large Plus Jakarta Sans display type.
- The three "What we do" cards: Prototype, Train, Fellowship.

Dropped: both carousels, the drifting colour blobs, the drawing-sheet marks,
and the gradient news cards.

## 3. Picture showcase (replaces the carousel)

- Hero: one large photograph, chosen by the visitor. A strip of 4
  thumbnails of real photos sits under the actions. Tapping one grows it
  into the hero through a shared-element view transition. There is no
  timer and there are no dots. On a phone the strip snap-scrolls in the
  thumb zone.
- Inside the lab: three or four full-width photo chapters (Need, Studio,
  Prototype, People), each with one sentence, leading to Studio and Media.
  This replaces the 11-tile mosaic. Fewer photos, larger.

## 4. Motion system

- Two curves: glide cubic-bezier(.22,.61,.36,1) and spring
  cubic-bezier(.34,1.56,.64,1).
- Four durations: 180 ms press, 320 ms hover and UI, 550 ms entrance,
  700 ms page.
- Text as a story. The headline enters line by line: each line rises 12 px
  and fades in, 60 ms apart. The standfirst follows the last line, then
  the buttons. Every section hands off in the same order: heading, body,
  media. Nothing appears all at once. It plays once, when the section
  arrives. It is never tied to scroll position.
- Buttons. Hover: the fill sweeps in from the left and the arrow nudges
  4 px. Press: scale to 0.97 on the spring. Focus: the ring draws on.
  Text links: the underline draws from left to right.
- Page to page: view transitions. The nav island stays put. The photo of
  the clicked card morphs into the next page's hero. The old content sinks
  and the new content rises.
- Under reduced motion everything is shown at once and nothing stays
  hidden.
- This changes the BUILD_PLAN rule "nothing reveals on scroll": a one-time
  entrance replaces it. The change is recorded there.

## 5. Phone-first order

1. Hero: the photo fills the screen, then the headline, two pills and the
   thumbnail strip.
2. What we do: three short cards.
3. Inside the lab: the photo chapters.
4. Fellowship: a full-bleed photo, its text and two actions.
5. Partners: one row of logos.
6. Footer.

## 6. Who does what

- Opus 5.5 (this thread): this spec, integration and review.
- Astra 6.3 medium: the sample "check" screens, one per section.
- Sonnet low: reanimate iterations on the chosen references. Luna is not on
  this account.
- Haiku: screenshots and link checks.

## 7. Decisions (owner, 2026-12-14)

- Phone navigation: the bottom dock goes. The top glass island stays, and
  its Menu opens a bottom sheet within thumb reach.
- The logo keeps turning with scroll. It is the one scroll-linked motion.

## 8. Next steps

1. Research: three to five Awwwards Sites of the Day or nominees for the
   showcase hero, story text and page transitions. For each: what we take
   and where it goes.
2. Check 1: the hero and the showcase, as a sample screen at 390 and 1440
   px, light and dark.

## 9. Ledger: what the owner approved, rejected and changed

### Check 1, reviewed 2026-12-14

Approved
- The direction: the photo edge to edge, the headline straight on the
  photo, the glass nav island and the turning logo.

Changed
- The hero carries the headline only. The standfirst goes. The about
  section and below give the detail.
- No visible thumbnail strip. In its place, a hub of state dots shows which
  photo is on. On desktop, hovering a dot previews that photo. Nothing shows
  when not hovered.
- The phone is not a compressed desktop. It has no hover states at all and
  uses compositions made for a vertical screen. Its hero photo is the
  building with the MED TECH sign (hero-building-front). The group photo is
  cut on a portrait screen and stays desktop only.
- Dark-mode logo: the mark reads as a cat in dark mode because of the PNG
  ground. Extract the mark and give dark mode its own version so it reads
  correctly.

Scope, restated by the owner
- Rebuild the live main build (medtech-website-delta.vercel.app) in the
  Liquid flow. Keep the nav's structure as on main (About Us, Launchpad
  Design Studio, Media, Contact, Book a visit), restyled in the Liquid flow.
  Remove clutter as much as add. Improve; do not scrap.
- Home page only for now. Other pages follow once the home page is
  approved, using this ledger.
- Every carousel and photo showcase on the home page is to be re-imagined.
  The owner dislikes the standard carousel that moves and stops.

Working rules
- Effort is medium at most. Design work goes to Astra 6.3 and Opus 5.5.
  Groundwork goes to cheaper models.

### Home v1, built

2026-12-14, local review

- The Liquid sample and Check 1 set the framing. The headline and two
  actions sit on the photo. The group opens on desktop. The building and
  its MED TECH sign open in portrait. Four desktop choices become three
  portrait choices. Only desktop pointer hover or keyboard focus shows a
  preview. Visitors choose when to change the photo.
- The white glass island keeps the main links, visit action, pointer lens
  and turning bicycle mark. A white disc keeps the strokes distinct in
  dark mode. The phone has Menu and a search of navigation destinations
  in a bottom sheet. The system sets the colour scheme.
- What we do uses the three About records. Inside the lab and Fellowship
  each have one marked photo slot. Partners appear once before the footer.
- PDA Architecture informed the masked headline lines. They rise for 480 ms,
  108 ms apart. Body and media enter once on arrival. Odyssee informed
  the short curtain between pages, dot on button hover and drawn links.
  The island stays put. Reduced motion skips these effects.
- Removed from main: the splash, dock, hero card and standfirst, timed
  slider, parallax, decorative blobs, home drawing marks, repeated home
  footer logos and scroll-linked lab mosaic. Inner page content stays put.

Open questions
- Which showcase treatments should replace the two photo slots, and which
  photos should stay in the final hero set?
- Should What we do keep its existing About destination or jump to the
  new section on this page?
- Before publication, confirm photo consent and partner permissions,
  including the replacement artwork noted in the content record.

### Home v2

2026-12-15, local review

- The owner found the hero controls too large. The dots rest in a slim
  capsule. Desktop hover and keyboard focus enlarge them and preview the
  photo. Each phone target still measures 44 by 44 px.
- The owner wanted the headline higher, as in Check 1. Extra space above
  the actions lifts it on phones, tablets and desktops. The standfirst
  stays out.
- The owner rejected the single lab photo and the four strips. All 11
  photos in the branch now fill a four-column grid with portrait and wide
  frames. Phones pair portraits with smaller scenes between full-width
  photos. The grid is visible immediately. Hover zooms a photo to 1.03
  inside its frame unless the visitor prefers reduced motion.
- The owner requested light and dark controls. The desktop island and phone
  menu now offer the same sun and moon button. The system sets the default.
  A head script restores the saved choice before paint.
- The second control previews the Liquid sample palettes in the footer.
  Remove Lab green, Clinic teal and Ink and green controls before launch.
- The owner requested a comparison. The local comparison page pairs live
  main and Home v2 at 1440 and 390 px in both themes. The live captures
  use reduced motion to show the complete grid.

### Whole-site review

- Base the local alternative on live main at 32f82b1. Use its four hero
  photographs, with the existing sign photograph as the phone crop for
  the first slide. Use all twelve live lab photographs.
- Use a short opacity blend for desktop hero selections and route changes.
  Remove below-the-fold entrance effects and the phone route curtain.
  Emil Kowalski's emil-design-eng skill joins Taste and Brief to Design
  for motion decisions. Use motion for feedback and orientation.
- Keep the desktop lab mosaic. On phones, use a horizontal strip with a
  visible next photo and a pause control. Glide while the row is in view,
  pause on interaction, and keep reduced-motion browsing manual.
- Ahead of East Africa Biodesign, show what MedTech does and where ideas
  get built. The lab heading stands on its own without duplicate nav.
- Keep the live public routes, redirects, content, forms and photos.
  Use one liquid page rhythm. Open Studio descriptions on demand and use
  photo rails for Media. The fellowship destination remains the live link.
- Keep all five partner links in a still Home grid. On phones the footer
  keeps the page links, email and social links. Contact provides the
  location, numbers and opening hours.
