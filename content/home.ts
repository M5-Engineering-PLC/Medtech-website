// Home page copy. Text retyped from the old medtech.co.ke home page, 2026-12-04.
/*
  Work order 2026-12-04, Main Page:
  - The hero loads one photograph, server-rendered, with priority. No slider.
  - The Prototype, Train and Fellowship cards move to About Us ("What we do").
  - The About Us and Our Studio bands are removed from the home page.
  - The East Africa Biodesign Fellowship sits in its own container. The 2025
    call is closed, so its button is never the main action; the 2026 button
    leads to an enquiry until the team supplies the application link.
*/

import type { Partner, Photo } from "./types";

export const homeHero = {
  title: "We don't just imagine the future of African healthcare. We build it.",
  standfirst:
    "The MedTech Accelerator at Kenyatta University gives East Africa's innovators training, mentorship and well-equipped facilities to turn unmet clinical needs into medical technologies.",
  image: { src: "/photos/hero.jpg", alt: "Inside the MedTech Accelerator at Kenyatta University" } satisfies Photo,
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
    The 2026 application link and dates are not yet supplied. Until they are,
    the button asks for an enquiry rather than claiming the call is open.
    Set `applyHref` to the live form and `applyLabel` to "Apply for 2026" once
    the call opens.
  */
  applyLabel: "2026 applications: register interest",
  applyHref: "/contact?topic=fellowship",
  siteLabel: "Visit eabiodesign.org",
  siteHref: "https://eabiodesign.org/",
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
