// Launchpad Design Studio. Facility list retyped from the old /accelerator-facilities/ page, 2026-12-04.
/*
  Work order 2026-12-04: the studio will become a 3D tour like CDIE's. The
  assets are not ready, so that work is pending and tracked in the progress
  document. Until then this page lists the facilities in words, with no
  "photo coming soon" notes, and offers a visit.
*/

import type { Photo } from "./types";

export const studioHero = {
  eyebrow: "Launchpad Design Studio",
  title: "From sketch to working prototype",
  standfirst:
    "Eight equipped spaces where East African innovators take a medical technology idea from first sketch to a working prototype.",
};

/*
  2026-12-12: names fixed by the client's final document (section 9). Each line
  condenses that document's facility copy (section 5.3) to its equipment, its
  use and the staff help, per the old-site text review (REPORT.md). Slogans and
  claims such as "eliminates the margin for error" are left out.
*/
export const facilities = [
  { id: "3d-printing", name: "3D Printing", line: "FDM and SLA printers for iterating on medical device prototypes, from concept to a physical part, fast. Our team builds practical skills with materials from biodegradable plastics to engineering-grade resins." },
  { id: "coworking", name: "Co-Working & Brainstorming Space", line: "A room for interdisciplinary teams. Engineers, clinicians, designers and researchers meet here for group discussions and brainstorming, to challenge assumptions and shape solutions for African healthcare." },
  { id: "design", name: "Launchpad Design Studio", line: "Sketching tools, industry-standard computer-aided design software and high-powered workstations, for every stage from the first rough concept to a refined design. Engineers, creatives and healthcare thinkers share the same room." },
  { id: "electronics", name: "Electrical & Electronics Lab", line: "Oscilloscopes, microcontrollers, circuit design software and signal processing modules to prototype, test and refine electronic systems, whether for a biomedical device, telecommunications or robotics." },
  { id: "metalworking", name: "Metalworking", line: "Milling machines, welding stations, hacksaws and more to cut, shape and assemble metal components. Our staff bring expertise in mechanical systems design and guide you from concept to a durable, working part." },
  { id: "woodworking", name: "Woodworking Workshop", line: "Equipped for wood-based components, concept models and prototypes, from early-stage models to refined structural pieces, on their own or as part of a multi-material project." },
  { id: "cnc-laser", name: "CNC Machining & Laser Cutting", line: "Computer-controlled cutting, engraving and machining in wood, metal, acrylic and engineering-grade plastics. Our team guides you from a digital design file to a finished component." },
  { id: "robotics", name: "Robotics", line: "Where mechanical engineering, electronics and software meet to design, build and program robotic systems. It works alongside the electronics lab and the Launchpad Design Studio, so a concept drawn in CAD can be wired, coded and set in motion." },
] as const;

export const studioVisit = {
  title: "See it for yourself",
  body: "Book a walk-through of the studio or ask to use a facility. Tell us which space you need and what you plan to make.",
  action: { label: "Book a visit", href: "/contact?topic=facilities" },
};

/*
  Visual revamp 2026-12-10: high-resolution frames from the Drive folder
  "Launchpad design studio captures", exported by scripts/import-revamp-photos.mjs.
  Frames whose desks carry another organisation's sign are left out.
*/
export const studioPhotos: Photo[] = [
  { src: "/photos/revamp/coworking.webp", alt: "The co-working room with long timber tables and a screen", group: "spaces" },
  { src: "/photos/revamp/workstations.webp", alt: "Workstations and storage shelves ready for design sessions", group: "spaces" },
  { src: "/photos/revamp/workshop-benches.webp", alt: "Workshop benches with mounted tools and bar stools", group: "making" },
  { src: "/photos/revamp/high-bench.webp", alt: "A high timber bench with a bench drill and tools", group: "making" },
  { src: "/photos/revamp/lounge.webp", alt: "The brainstorming lounge, with sofas and low round tables", group: "spaces" },
  { src: "/photos/revamp/meeting-room.webp", alt: "A meeting room with a long timber table and chairs", group: "spaces" },
  { src: "/photos/revamp/sign.webp", alt: "The MED TECH sign on the front wall of the building", group: "spaces" },
  { src: "/photos/prototype.jpg", alt: "A workshop bench with a bench drill, tools and a pallet truck", group: "making" },
  /*
    Meeting review 2026-12-12: the studio frames show rooms and tool benches,
    not work in progress, so "Making" read the same as "Spaces". The filters
    are now Workshop (tool benches), Rooms and People (event photographs from
    the Drive folder "More photos here"). Photos of making in progress are
    requested from the client.
  */
  { src: "/photos/lab/cohort-certificates.webp", alt: "Fellows holding their certificates with faculty behind them", group: "people" },
  { src: "/photos/lab/conference-team.webp", alt: "A group in conference lanyards in front of a Transforming African MedTech backdrop", group: "people" },
  { src: "/photos/lab/ceremony-stage.webp", alt: "Faculty and partners on stage with an East Africa Biodesign banner", group: "people" },
  { src: "/photos/lab/ceremony-front-row.webp", alt: "Guests seated in the front row at the ceremony", group: "people" },
];
