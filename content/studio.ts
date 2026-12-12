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

export const facilities = [
  { id: "3d-printing", name: "3D Printing", line: "FDM and SLA printing for fast, precise prototypes, from biodegradable plastics to engineering-grade resins." },
  { id: "coworking", name: "Co-working and brainstorming", line: "A space for teams of engineers, clinicians, designers and researchers to think out loud together." },
  { id: "design", name: "Design studio", line: "Sketching tools, industry-standard CAD software and powerful workstations for every stage of product design." },
  { id: "electronics", name: "Electrical and electronics lab", line: "Oscilloscopes, microcontrollers and circuit design software for electronic and biomedical systems." },
  { id: "metalworking", name: "Metalworking", line: "Milling machines, welding stations and expert staff to make custom metal parts." },
  { id: "woodworking", name: "Woodworking", line: "Concept models and structural pieces, made by hand in one of design's most versatile materials." },
  { id: "cnc-laser", name: "CNC machining and laser cutting", line: "Computer-controlled precision across wood, metal, acrylic and engineering plastics." },
  { id: "robotics", name: "Robotics", line: "Where mechanics, electronics and software meet to build and program working robotic systems." },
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
