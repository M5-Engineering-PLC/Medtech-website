import type { Photo } from "./types";

export const studioHero = {
  title: "Launchpad Design Studio",
  standfirst: "Launchpad, our design studio at Kenyatta University, has sketching tools and workstations with computer-aided design software.",
};

export const studioMeta = {
  description: "Explore Launchpad Design Studio at Kenyatta University, from electronics and robotics to 3D printing and laser cutting. Book a visit or ask to use a facility.",
};

// Equipment and activities condensed from section 5.3 of the approved copy.
// Keep the section 9 names and legacy redirect targets.
const facilityPhotos: Record<string, Photo> = {
  "3d-printing": { src: "/photos/studio/3d-printer.webp", alt: "An enclosed 3D printer holding a red printed pelvis model" },
  metalworking: { src: "/photos/studio/drill-press.webp", alt: "A bench drill press on a timber bench" },
  robotics: { src: "/photos/studio/robot-kits.webp", alt: "Boxed robot car and robot arm kits on a table" },
  "cnc-laser": { src: "/photos/studio/laser-cutter.webp", alt: "A laser cutter with its lid open over cut blue acrylic" },
  // The final document names _RSL5465 for the co-working space. _RSL5458 is the electronics bench (drill press, soldering station, oscilloscope).
  coworking: { src: "/photos/revamp/coworking-lounge.webp", alt: "Black sofas and low round tables beside a kitchenette" },
  electronics: { src: "/photos/studio/scope-multimeter.webp", alt: "An oscilloscope and a multimeter beside hand tools on a bench" },
  woodworking: { src: "/photos/studio/cnc-router.webp", alt: "A CNC router with timber on its bed, in front of a window" },
};

const facilityCopy = [
  { id: "electronics", name: "Electrical & Electronics Lab", summary: "Oscilloscopes, microcontrollers and circuit design software" },
  { id: "metalworking", name: "Metalworking", summary: "Milling machines, welding stations and hacksaws" },
  { id: "cnc-laser", name: "CNC Machining & Laser Cutting", summary: "Custom parts, intricate cuts and engraving" },
  { id: "robotics", name: "Robotics", summary: "Robot programming, sensors and automated mechanisms" },
  { id: "3d-printing", name: "3D Printing", summary: "FDM and SLA printing with plastics and resins" },
  { id: "woodworking", name: "Woodworking Workshop", summary: "Wooden components, models and prototypes" },
  { id: "coworking", name: "Co-Working & Brainstorming Space", summary: "Individual desks and space for team discussions" },
];

export const facilities = facilityCopy.map((item) => ({ ...item, photo: facilityPhotos[item.id] }));

export const studioVisit = {
  title: "See it for yourself",
  body: "Tour the studio or ask to use a facility.",
  action: { label: "Book a visit", href: "/contact?topic=facilities" },
};

export const studioPhotos: Photo[] = [
  { src: "/photos/revamp/workstations.webp", alt: "Workstations and storage shelves ready for design sessions" },
  { src: "/photos/studio/3d-print-detail.webp", alt: "A freshly printed orange pelvis model on the bed of a 3D printer" },
  { src: "/photos/revamp/high-bench.webp", alt: "A high timber bench with a bench drill and tools" },
  { src: "/photos/revamp/lounge.webp", alt: "The brainstorming lounge, with sofas and low round tables" },
  { src: "/photos/studio/laser-head.webp", alt: "A laser head above letters cut from blue acrylic" },
  { src: "/photos/studio/electronics-desk.webp", alt: "A desk with a digital microscope, a robot kit and an oscilloscope" },
];

// Additional close-ups are available only in the full-screen viewer.
export const studioDetails: Photo[] = [
  { src: "/photos/studio/laser-front.webp", alt: "The laser cutting machine with its lid raised" },
  { src: "/photos/studio/cnc-spindle.webp", alt: "The spindle of a CNC router above timber pieces" },
  { src: "/photos/studio/oscilloscope-bench.webp", alt: "An oscilloscope, multimeter and hand tools on a bench" },
];
