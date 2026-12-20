import { externshipLab } from "./photos";
import type { Photo } from "./types";

export const studioHero = {
  title: "Studio",
  standfirst: "Launchpad, our design studio: sketching tools and CAD workstations at Kenyatta University.",
  image: { ...externshipLab, focus: "50% 4%", focusNarrow: externshipLab.focus },
};

export const studioMeta = {
  title: "Launchpad Design Studio",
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
  {
    id: "electronics", name: "Electrical & Electronics Lab", word: "Electronics",
    summary: "Prototype, test, and refine electronic systems.",
    highlights: ["Oscilloscopes and microcontrollers", "Circuit design software", "Signal processing modules"],
    emphasis: ["Oscilloscopes", "microcontrollers"],
  },
  {
    id: "metalworking", name: "Metalworking", word: "Metalwork",
    summary: "Cut, shape, and assemble metal components.",
    highlights: ["Milling machines", "Welding stations", "Hacksaws"],
    emphasis: ["Milling machines", "Welding stations"],
  },
  {
    id: "cnc-laser", name: "CNC Machining & Laser Cutting", word: "CNC",
    summary: "Produce intricate, highly precise components.",
    highlights: ["Cutting complex geometries", "Engraving detailed patterns", "Machining custom parts"],
    emphasis: ["custom parts"],
  },
  {
    id: "robotics", name: "Robotics", word: "Robotics",
    summary: "Design, build, and program robotic systems.",
    highlights: ["Automated mechanisms", "Sensor-integrated prototypes"],
    emphasis: ["Sensor-integrated prototypes"],
  },
  {
    id: "3d-printing", name: "3D Printing", word: "Printing",
    summary: "Iterating on a medical device prototype.",
    highlights: ["FDM and SLA printing", "Biodegradable plastics", "Engineering-grade resins"],
    emphasis: ["prototype", "FDM", "SLA"],
  },
  {
    id: "woodworking", name: "Woodworking Workshop", word: "Woodwork",
    summary: "From early-stage concept models to refined structural pieces.",
    highlights: ["Wood-based components", "Prototypes"],
    emphasis: ["Wood-based components"],
  },
  {
    id: "coworking", name: "Co-Working & Brainstorming Space", word: "Co-working",
    summary: "The space is purpose-built for interdisciplinary teams.",
    highlights: ["Group discussions", "Deep-dive brainstorming sessions"],
    emphasis: ["interdisciplinary teams"],
  },
];

export const facilities = facilityCopy.map((item) => ({ ...item, photo: facilityPhotos[item.id] }));

export const studioVisit = {
  title: "See it for yourself",
  body: "Tour the studio or ask to use a facility.",
  action: { href: "/contact?topic=facilities" },
};

export const studioGallery = {
  title: "Studio",
  controls: { previous: "Previous photos", next: "Next photos", pause: "Pause gallery", play: "Play gallery" },
  photos: [
    { src: "/photos/revamp/building.webp", alt: "A stone building under a blue sky" },
    { src: "/photos/revamp/sign.webp", alt: "Blue MED TECH letters on a stone wall" },
    { src: "/photos/revamp/coworking.webp", alt: "Shared wooden tables facing a wall screen" },
    { src: "/photos/revamp/high-bench.webp", alt: "Tall stools along a wooden bench" },
    { src: "/photos/revamp/lounge.webp", alt: "A dark sofa and round tables" },
    { src: "/photos/revamp/meeting-room.webp", alt: "Black chairs around a long table" },
    { src: "/photos/revamp/workshop-benches.webp", alt: "Tools on a bench beneath a window" },
    { src: "/photos/revamp/workstations.webp", alt: "Desks with laptops and shelves" },
    { src: "/photos/revamp/building-corner.webp", alt: "A stone building and a tree under a blue sky" },
    { src: "/photos/revamp/electronics-bench.webp", alt: "A bench drill and instruments on a timber bench" },
    { src: "/photos/revamp/coworking-lounge.webp", alt: "Sofas and round tables beside a sink" },
    { src: "/photos/studio/3d-print-detail.webp", alt: "Detail of a 3D print" },
    { src: "/photos/studio/cnc-spindle.webp", alt: "The CNC router spindle" },
    { src: "/photos/studio/electronics-desk.webp", alt: "Equipment on the electronics workbench" },
    { src: "/photos/studio/laser-front.webp", alt: "Front view of the laser cutter" },
    { src: "/photos/studio/laser-head.webp", alt: "The cutting head inside the laser cutter" },
    { src: "/photos/studio/oscilloscope-bench.webp", alt: "An oscilloscope on the electronics bench" },
  ] satisfies Photo[],
};
