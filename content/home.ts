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

import type { Partner, Photo } from "./types";

export const homeHero = {
  title: "We don't just imagine the future of African healthcare. We build it.",
  standfirst:
    "The MedTech Accelerator at Kenyatta University gives East Africa's innovators training, mentorship and well-equipped facilities to turn unmet clinical needs into medical technologies.",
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
    { src: "/photos/revamp/building.webp", alt: "The MedTech Accelerator building on the Kenyatta University campus" },
    { src: "/photos/hero-building-front.jpg", alt: "The front of the MedTech Accelerator building, with its MED TECH sign and blue gate" },
    { src: "/photos/revamp/coworking.webp", alt: "The co-working room with long timber tables and a screen" },
  ] satisfies Photo[],
  primary: { label: "What we do", href: "/about#what-we-do" },
  secondary: { label: "Visit the studio", href: "/studio" },
};

export const fellowship = {
  eyebrow: "Fellowship",
  title: "East Africa Biodesign Fellowship",
  body: [
    "The fellowship is a Kenyatta University initiative run with the Stanford Mussallem Center for Biodesign and the University of Global Health Equity.",
    "Over ten months, fellows learn the Biodesign process of need-driven innovation through project-based learning, classroom teaching, hands-on practice and mentorship.",
  ],
  image: { src: "/photos/fellowship.jpg", alt: "East Africa Biodesign fellows at work" } satisfies Photo,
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

export const partnersCopy = {
  eyebrow: "Partners",
  title: "Working together",
};

/*
  The five partners the old site linked from every page. The work order notes
  the list may need updating; that is tracked in the progress document. Logos
  render only when the file is in public/partners/.
*/
export const partners: Partner[] = [
  { id: "ku", name: "Kenyatta University", href: "https://www.ku.ac.ke/", logo: { src: "/partners/kenyatta-university.png", alt: "Kenyatta University" } },
  { id: "eab", name: "East Africa Biodesign", href: "https://eabiodesign.org/", logo: { src: "/partners/east-africa-biodesign.png", alt: "East Africa Biodesign" } },
  { id: "stanford", name: "Stanford Biodesign", href: "https://med.stanford.edu/biodesign.html", logo: { src: "/partners/stanford-biodesign.png", alt: "Stanford Biodesign" } },
  { id: "ughe", name: "University of Global Health Equity", href: "https://ughe.org/", logo: { src: "/partners/ughe.png", alt: "University of Global Health Equity" } },
  { id: "ur", name: "University of Rwanda", href: "https://ur.ac.rw/", logo: { src: "/partners/university-of-rwanda.png", alt: "University of Rwanda" } },
];
