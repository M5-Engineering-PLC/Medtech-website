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

import { externshipColleagues, externshipLab } from "./photos";
import type { Person, ServiceCard, Value } from "./types";

export const aboutHero = {
  eyebrow: "About us",
  title: "MedTech Accelerator, Kenyatta University",
  image: externshipLab,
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
  /*
    2026-12-12 (old-site text review, REPORT.md): replaces the old second
    "What is our mission?" paragraph. Drafted for review; not yet in the
    client's final document. The "2.5-year" and "2024" phrasing is dropped,
    as the final document asks.
  */
  standfirst:
    "Our aim is a lasting health technology innovation ecosystem in East Africa. With Stanford Biodesign, the University of Global Health Equity and the University of Rwanda, we bring academic, local and international partners together to train the people who teach innovation, run the East Africa Biodesign Fellowship, and give innovators the space and tools to turn ideas into working devices, in service of global health equity.",
};

export const services: ServiceCard[] = [
  {
    id: "prototype",
    title: "Prototype",
    summary: "Eight specialist facilities, from 3D printing to CNC machining, to take your device from sketch to field-ready prototype.",
    image: { src: "/photos/prototype.jpg", alt: "A workshop bench with a bench drill and tools in the MedTech studio" },
    href: "/studio",
    action: "See the studio",
  },
  {
    id: "train",
    title: "Train",
    summary: "Practical, hands-on training that builds local capacity in design, fabrication and the Biodesign method.",
    image: { src: "/photos/train.jpg", alt: "Two trainees working together at a laptop" },
    href: "/contact?topic=training",
    action: "Ask about training",
  },
  {
    id: "fellowship",
    title: "Fellowship",
    summary: "An intensive ten-month programme with Stanford Biodesign, the University of Global Health Equity and the University of Rwanda that trains innovators to identify, invent and implement solutions to real clinical needs.",
    image: externshipColleagues,
    href: "/about#fellowship",
    action: "About the fellowship",
  },
];

/*
  2026-12-12: the fellowship detail lives here (meeting 2026-12-12: home keeps
  one line). Overview from the old /east-africa-biodesign/ page and the final
  document, section 5.4, trimmed per REPORT.md; the three steps from the old
  /program-fellowship/ page. No application dates or status: eabiodesign.org
  carries those (decision 2026-12-04).
*/
export const fellowshipDetail = {
  eyebrow: "Fellowship",
  title: "East Africa Biodesign Fellowship",
  body: [
    "The East Africa Biodesign Fellowship is a Kenyatta University initiative delivered with the Stanford Mussallem Center for Biodesign, the University of Global Health Equity and the University of Rwanda.",
    "Over ten months, fellows learn the Biodesign process of need-driven innovation through project-based learning, classroom teaching, hands-on practice and mentorship. They learn to find unmet clinical needs, test them with research, and design, prototype and plan solutions that advance equitable healthcare.",
    "Fellows work in two teams, at Kenyatta University in Nairobi and the University of Global Health Equity in Kigali, immersed in the East African healthcare system.",
    "Identify: fellows work inside clinical settings to find and validate unmet needs. Invent: needs become concepts, prototyped in the Accelerator's facilities. Implement: fellows plan the path to adoption, from regulation and business to reaching patients.",
  ],
  image: externshipLab,
};

/*
  2026-12-12 (M5): the Class of 2025 Kenya-based fellows, named as in the
  final document, section 5.4 (Susan's surname is Gitau, per M5).
  Portraits are the ones the old site's East Africa Biodesign page showed
  (M5, 2026-12-12: the consent given for the old site carries over), padded
  to 4:5. The How to Apply block stays off (M5).
*/
const fellowPortrait = (id: string, name: string) => ({ src: `/team/${id}.webp`, alt: `Portrait of ${name}` });
export const fellowsCopy = {
  eyebrow: "Meet the Fellows",
  title: "Class of 2025",
  standfirst: "Kenyatta University's first cohort of Kenya-based fellows, Class of 2025.",
};

export const fellows: Person[] = [
  { id: "susan-gitau", name: "Susan Gitau", role: "East Africa Biodesign Fellow, Class of 2025", portrait: fellowPortrait("susan-gitau", "Susan Gitau"), linkedin: "https://www.linkedin.com/in/susan-gitau-212b0a133/" },
  { id: "longinus-okumu", name: "Longinus Okumu", role: "East Africa Biodesign Fellow, Class of 2025", portrait: fellowPortrait("longinus-okumu", "Longinus Okumu"), linkedin: "https://www.linkedin.com/in/longinus-o-okumu-40b652130/" },
  { id: "edwin-lubanga", name: "Edwin Lubanga", role: "East Africa Biodesign Fellow, Class of 2025", portrait: fellowPortrait("edwin-lubanga", "Edwin Lubanga"), linkedin: "https://www.linkedin.com/in/edwinlubanga/" },
  { id: "lisa-nzau", name: "Lisa Nzau", role: "East Africa Biodesign Fellow, Class of 2025", portrait: fellowPortrait("lisa-nzau", "Lisa Nzau"), linkedin: "https://www.linkedin.com/in/lisa-nzau-profile/" },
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
  { id: "fidelis-kilonzo", name: "Dr. Eng. Fidelis Kilonzo", role: "Principal Investigator" },
  { id: "june-madete", name: "Dr. June Madete", role: "Principal Investigator", portrait: portrait("june-madete", "Dr. June Madete"), linkedin: "https://www.linkedin.com/in/junemadete/" },
  { id: "anthony-wanyoro", name: "Prof. Anthony Wanyoro", role: "East Africa Biodesign Fellowship Faculty", portrait: portrait("anthony-wanyoro", "Prof. Anthony Wanyoro"), linkedin: "https://www.linkedin.com/in/anthony-wanyoro-37839512a/" },
  { id: "kenneth-iloka", name: "Dr. Kenneth Iloka", role: "East Africa Biodesign Fellowship Faculty", portrait: portrait("kenneth-iloka", "Dr. Kenneth Iloka"), linkedin: "https://www.linkedin.com/in/kenneth-iloka-phd-b781a416/" },
  { id: "george-otieno", name: "Prof. George Otieno", role: "East Africa Biodesign Fellowship Faculty" },
  { id: "jacqueline-muitungu", name: "Jacqueline Muitungu", role: "Project Administrator", portrait: portrait("jacqueline-muitungu", "Jacqueline Muitungu"), linkedin: "https://www.linkedin.com/in/wambuimuitungu/" },
  { id: "noel-waithaka", name: "Noel Waithaka", role: "Design Studio Manager", portrait: portrait("noel-waithaka", "Noel Waithaka"), linkedin: "https://www.linkedin.com/in/noel-waithaka/" },
];
