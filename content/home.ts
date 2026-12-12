// Home page copy. Text retyped from the old medtech.co.ke home page, 2026-12-04.
/*
  Work order 2026-12-04, Main Page:
  - The hero loads one photograph, server-rendered, with priority. No slider.
    Superseded 2026-12-10 by the Drive "Hero page" folder, which suggests a
    slider: the first photograph still loads alone and with priority; the
    others join after the page is idle. Conflict recorded in BUILD_PLAN.md.
  - The Prototype, Train and Fellowship cards move to About Us ("What we do").
  - The About Us and Our Studio bands are removed from the home page.
  - The East Africa Biodesign Fellowship sits in its own container. The 2025
    call is closed and is never shown; the main button sends readers to
    eabiodesign.org to check the 2026 application status.
*/

import type { LabTile, Partner, Photo } from "./types";

export const homeHero = {
  title: "We don't just imagine the future of African healthcare. We build it.",
  // Meeting 2026-12-12: the landing page carries less text. The full sentence moves to About.
  standfirst: "Training, mentorship and a hands-on studio for East Africa's medtech innovators.",
  /*
    Slider photographs, in order. The first one paints first. The second and
    third come from the Drive "Hero page" folder (2026-12-10): _RSL5446.JPG
    and "Medtech Article 3.jpg". Visual revamp 2026-12-10: "Medtech Article
    3.jpg" is 2048 px wide, under the 2400 px hero minimum, so the co-working
    room (_RSL5448) replaces it until the original arrives. The folder's group photo and Stanford collage
    are 603 and 800 px wide, too small for a full-width hero, and two more
    files are over the connector's 10 MB limit; see BUILD_PLAN.md.
  */
  slides: [
    // M5, 2026-12-12: the hero uses only the Drive "Hero page" folder. _RSL5446 (building front, legacy-photos hero.jpg), FRA_4851, 7I4A0365 and Medtech Article 3.
    { src: "/photos/revamp/building.webp", alt: "The MedTech Accelerator building on the Kenyatta University campus" },
    { src: "/photos/revamp/hero-fra4851.webp", alt: "Innovators celebrating in front of a Transforming African MedTech backdrop" },
    { src: "/photos/revamp/hero-7i4a0365.webp", alt: "A speaker at a lectern beside an East Africa Biodesign banner" },
    { src: "/photos/revamp/laptop-demo.webp", alt: "MedTech innovators demonstrating a project on a laptop to visiting guests" },
  ] satisfies Photo[],
  primary: { label: "What we do", href: "/about#what-we-do" },
  secondary: { label: "Visit the studio", href: "/studio" },
};

export const fellowship = {
  eyebrow: "Fellowship",
  title: "East Africa Biodesign Fellowship",
  // Meeting 2026-12-12: one line on the landing page; the detail stays on eabiodesign.org and About.
  body: [
    "Ten months of need-driven innovation with the Stanford Mussallem Center for Biodesign, the University of Global Health Equity and the University of Rwanda.",
  ],
  image: { src: "/photos/lab/ceremony-stage.webp", alt: "Faculty, partners and a fellow on stage in front of an East Africa Biodesign banner" } satisfies Photo,
  /*
    Decision 2026-12-04 (M5): eabiodesign.org carries the application status
    and details. This site does not repeat them; its main action sends the
    reader there to check, and the second action opens an enquiry.
  */
  applyLabel: "Check 2026 application status",
  applyHref: "https://eabiodesign.org/",
  siteLabel: "Ask us about the fellowship",
  siteHref: "/contact?topic=fellowship",
};

/*
  Home "inside the lab" mosaic, meeting 2026-12-12. Camera originals from the
  Drive folder "Images to use / More photos here" (7I4A*, FRA_*), exported to
  WebP at 2400 px (landscape) or 1600 px (portrait).
*/
export const labCopy = {
  eyebrow: "Inside the lab",
  title: "Where ideas get built",
};

/*
  Post-meeting 2026-12-12 (M5): the mosaic shows different events, not only
  the graduation and the studio, and carries no captions. The newsletter
  photographs are the old site's small copies (470 to 836 px); they sit in
  single tiles until the originals arrive (meeting list I14 to I21).
*/
export const labTiles: LabTile[] = [
  { src: "/photos/lab/cohort-certificates.webp", alt: "Fellows holding their certificates with faculty behind them", span: "big" },
  { src: "/newsletter/fellowship-launch.webp", alt: "Three fellows in black T-shirts at the launch of the 2025 fellowship", span: "tall" },
  { src: "/newsletter/clinical-immersions.webp", alt: "Fellows in white coats outside Moi-Voi County Referral Hospital during clinical immersions" },
  { src: "/newsletter/invention-bootcamp.webp", alt: "Fellows working at laptops during the invention bootcamp" },
  { src: "/photos/lab/conference-team.webp", alt: "A group in conference lanyards in front of a Transforming African MedTech backdrop", span: "wide" },
  { src: "/newsletter/otieno-starts.webp", alt: "A group holding mugs at the start of the Stanford GFIT programme", span: "wide" },
  { src: "/photos/lab/ceremony-guest-smile.webp", alt: "A fellow in a red dress smiles from the front row, holding an East Africa Biodesign folder", span: "tall" },
  { src: "/newsletter/stanford-meeting.webp", alt: "Visitors on a tour of the Stanford Mussallem Center for Biodesign" },
  { src: "/newsletter/externship.webp", alt: "Fellows and hosts sharing a meal during the externship" },
  { src: "/newsletter/otieno-graduates.webp", alt: "Faculty and colleagues on a campus lawn after the Stanford GFIT programme" },
  { src: "/photos/revamp/workshop-benches.webp", alt: "Workshop benches with tools in the studio" },
  { src: "/photos/lab/ceremony-podium.webp", alt: "Faculty and partners on stage beside a podium", span: "wide" },
];

export const partnersCopy = {
  eyebrow: "Partners",
  title: "Working together",
};

/*
  The five partners the old site linked from every page. The work order notes
  the list may need updating; that is tracked in the progress document. Logos
  render only when the file is in public/partners/. 2026-12-12 (M5): the
  Stanford and UGHE logos are stand-ins M5 supplied; the official files, with
  each partner's permission, are on the meeting list (I28).
*/
export const partners: Partner[] = [
  { id: "ku", name: "Kenyatta University", href: "https://www.ku.ac.ke/", logo: { src: "/partners/kenyatta-university.png", alt: "Kenyatta University" } },
  { id: "eab", name: "East Africa Biodesign", href: "https://eabiodesign.org/", logo: { src: "/partners/east-africa-biodesign.png", alt: "East Africa Biodesign" } },
  { id: "stanford", name: "Stanford Biodesign", href: "https://med.stanford.edu/biodesign.html", logo: { src: "/partners/stanford-biodesign.png", alt: "Stanford Mussallem Center for Biodesign" } },
  { id: "ughe", name: "University of Global Health Equity", href: "https://ughe.org/", logo: { src: "/partners/ughe.png", alt: "University of Global Health Equity" } },
  { id: "ur", name: "University of Rwanda", href: "https://ur.ac.rw/", logo: { src: "/partners/university-of-rwanda.png", alt: "University of Rwanda" } },
];
