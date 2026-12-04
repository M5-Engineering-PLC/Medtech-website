// About Us copy. Text retyped from the old /about-us/ page, 2026-12-04.
/*
  Work order 2026-12-04, About Us:
  - Mission and vision sit in their own gold cards; headings in black.
  - Core values become a wheel graphic with all six values. The old block
    talked mostly about the Biodesign programme and its buttons led nowhere,
    so it is gone.
  - Leadership photos for June Madete, Kenneth Iloka and Jacqueline Muitungu
    come from the CDIE site. Others show initials until a photo with consent
    is supplied.
  - The partner strip and the studio gallery are removed from this page.
  - "What we do" moves here from the navigation and the home page.
*/

import type { Person, ServiceCard, Value } from "./types";

export const aboutHero = {
  eyebrow: "About us",
  title: "MedTech Accelerator, Kenyatta University",
  standfirst:
    "MedTech Accelerator is a Kenyatta University project building East Africa's capacity to design, develop and deliver its own medical technologies. We work with Stanford Biodesign, the University of Global Health Equity and the University of Rwanda to train innovators, incubate ideas and open our facilities.",
};

export const mission = {
  title: "Our mission",
  body: "To foster invention and innovation in health technology through training, mentorship and access to well-equipped prototyping facilities.",
};

export const vision = {
  title: "Our vision",
  body: "A generation of East African innovators solving Africa's healthcare challenges, with technologies designed for, and by, the communities that need them.",
};

export const whatWeDo = {
  eyebrow: "What we do",
  title: "Prototype, train, and grow innovators",
};

export const services: ServiceCard[] = [
  {
    id: "prototype",
    title: "Prototype",
    summary: "Eight specialist facilities, from 3D printing to CNC machining, to take your device from sketch to field-ready prototype.",
    image: { src: "/photos/prototype.jpg", alt: "A 3D printer in the MedTech prototyping studio" },
    href: "/studio",
    action: "See the studio",
  },
  {
    id: "train",
    title: "Train",
    summary: "Practical, hands-on training that builds local skill in design, fabrication and the Biodesign method.",
    image: { src: "/photos/train.jpg", alt: "Two trainees working together at a laptop" },
    href: "/contact?topic=training",
    action: "Ask about training",
  },
  {
    id: "fellowship",
    title: "Fellowship",
    summary: "A ten-month innovator training programme with Stanford Biodesign, the University of Global Health Equity and the University of Rwanda.",
    image: { src: "/photos/fellowship.jpg", alt: "East Africa Biodesign fellows at work" },
    href: "/#fellowship",
    action: "About the fellowship",
  },
];

export const valuesCopy = {
  eyebrow: "Core values",
  title: "What guides our work",
};

/* Icons are drawn in components/blocks/ValueIcon.tsx, keyed by `icon`. */
export const values: Value[] = [
  { id: "inclusivity", name: "Inclusivity", line: "Open to every innovator, whatever their background.", icon: "people" },
  { id: "diligence", name: "Diligence", line: "Careful, thorough work at every stage of a design.", icon: "check" },
  { id: "integrity", name: "Integrity", line: "Honest and ethical in how we work and report.", icon: "shield" },
  { id: "innovation", name: "Innovation", line: "New answers to real clinical needs.", icon: "bulb" },
  { id: "commitment", name: "Commitment", line: "We stay with each project and each person.", icon: "target" },
  { id: "sustainability", name: "Sustainability", line: "Solutions and skills that last in the region.", icon: "leaf" },
];

export const leadershipCopy = {
  eyebrow: "Leadership",
  title: "Our leadership team",
};

const portrait = (id: string, name: string) => ({ src: `/team/${id}.jpg`, alt: `Portrait of ${name}` });

/*
  Names and roles as listed on the old site. The old LinkedIn link for Dr. Ken
  Iloka pointed to Noel Waithaka's profile, so it is left out.
*/
export const leadership: Person[] = [
  { id: "fidelis-kilonzo", name: "Dr. Eng. Fidelis Kilonzo", role: "Principal Investigator", linkedin: "https://www.linkedin.com/in/kilonzo-fidelis-a8522410/" },
  { id: "june-madete", name: "Dr. June Madete", role: "Principal Investigator", portrait: portrait("june-madete", "Dr. June Madete"), linkedin: "https://www.linkedin.com/in/junemadete/" },
  { id: "anthony-wanyoro", name: "Prof. Anthony Wanyoro", role: "East Africa Biodesign Fellowship Faculty" },
  { id: "kenneth-iloka", name: "Dr. Kenneth Iloka", role: "East Africa Biodesign Fellowship Faculty", portrait: portrait("kenneth-iloka", "Dr. Kenneth Iloka") },
  { id: "george-otieno", name: "Prof. George Otieno", role: "East Africa Biodesign Fellowship Faculty" },
  { id: "jacqueline-muitungu", name: "Jacqueline Muitungu", role: "Project Administrator", portrait: portrait("jacqueline-muitungu", "Jacqueline Muitungu"), linkedin: "https://www.linkedin.com/in/wambuimuitungu/" },
  { id: "noel-waithaka", name: "Noel Waithaka", role: "Design Studio Manager", linkedin: "https://www.linkedin.com/in/noel-waithaka/" },
];
