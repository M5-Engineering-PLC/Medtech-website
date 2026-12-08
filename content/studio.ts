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

/* Photographs from the 2026 shoot on the old site, checked by hand on 2026-12-04. */
export const studioPhotos: Photo[] = [
  { src: "/photos/studio-coworking.jpg", alt: "The co-working room with long timber tables and a screen", group: "spaces" },
  { src: "/photos/studio-workbench.jpg", alt: "Workbenches and machines in the prototyping space", group: "making" },
  { src: "/photos/studio-design-desks.jpg", alt: "Design desks with workstations", group: "making" },
  { src: "/photos/studio-lounge.jpg", alt: "The brainstorming lounge", group: "spaces" },
  { src: "/photos/train.jpg", alt: "The training room", group: "spaces" },
  { src: "/photos/studio-office.jpg", alt: "An office in the studio", group: "spaces" },
];
