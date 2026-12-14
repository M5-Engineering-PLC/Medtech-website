// The one site record: name, navigation, contact and social links. Every page reads from here.
/*
  Work order 2026-12-04:
  - "What we do" leaves the bar and becomes a section of About Us.
  - East Africa Biodesign leaves the bar: it opened a different website
    (eabiodesign.org). It now sits on the home page, in the fellowship
    container, beside the application button.
  - The studio keeps its place in the bar.
  - The top contact strip is gone. Contact details live once, in the footer,
    and on the contact page.
*/

import type { NavItem, Photo } from "./types";

export const site = {
  name: "MedTech",
  longName: "MedTech Accelerator",
  institution: "Kenyatta University",
  logo: {
    src: "/brand/medtech-logo.png",
    alt: "MedTech Accelerator, Kenyatta University",
  } satisfies Photo,
  /* The round symbol cut from the logo above (no text), so it can turn in the bar. Replace with the client's SVG when supplied. */
  mark: {
    src: "/brand/medtech-mark.png",
    alt: "MedTech Accelerator, Kenyatta University",
  } satisfies Photo,
} as const;

export const nav: NavItem[] = [
  { label: "About Us", href: "/about", short: "About" },
  { label: "Launchpad Design Studio", href: "/studio", short: "Studio" },
  { label: "Media", href: "/media", short: "Media" },
  // Post-meeting 2026-12-12 (M5): the fellowship gets a menu item that leads straight to eabiodesign.org (via the /east-africa-biodesign redirect). Name not final; "EAB Fellowship" for now.
  { label: "EAB Fellowship", href: "/east-africa-biodesign", short: "EAB", newTab: true },
  { label: "Contact", href: "/contact", short: "Contact" },
];

/** The phone dock: home first, then the bar's pages. */
// 2026-12-12: six pages no longer fit a phone dock; Home leaves it (the logo goes home).
export const dock: NavItem[] = nav;

/*
  Two numbers were in use on the old site; both are kept until the team names
  one. The email shown on the old site was stanfordbiodesignproject@ku.ac.ke,
  but its mail link sent to sales@medtech.co.ke. The visible address is used;
  the conflict is recorded in docs/BUILD_PLAN.md. 2026-12-12 (M5): every mail
  link and the contact form go to this one working address, as the final
  document asks; sales@medtech.co.ke is not used anywhere.
*/
export const contact = {
  email: "stanfordbiodesignproject@ku.ac.ke",
  phones: [
    { label: "+254 723 525 361", href: "tel:+254723525361" },
    { label: "+254 725 385 688", href: "tel:+254725385688" },
  ],
  hours: "Monday to Friday, 8 am to 5 pm",
  location: "Kenyatta University, Main Campus, Thika Road, Nairobi",
  mapHref: "https://www.google.com/maps/search/?api=1&query=Kenyatta+University+Main+Campus",
} as const;

export type SocialId = "linkedin" | "instagram" | "facebook" | "x" | "tiktok";

// Post-meeting 2026-12-12 (M5): MedTech has no Instagram or TikTok account; both links removed.
export const socialAccounts: { id: SocialId; label: string; href: string }[] = [
  { id: "linkedin", label: "MedTech on LinkedIn", href: "https://www.linkedin.com/in/medtech-kenyattauniversity/" }, // 2026-12-12 (M5)
  { id: "facebook", label: "MedTech on Facebook", href: "https://www.facebook.com/profile.php?id=61560257332727" },
  { id: "x", label: "MedTech on X", href: "https://x.com/eak_med62812" },
];
