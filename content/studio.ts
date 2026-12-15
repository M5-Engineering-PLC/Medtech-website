// Launchpad Design Studio. Facility list retyped from the old /accelerator-facilities/ page, 2026-12-04.
/*
  Work order 2026-12-04: the studio will become a 3D tour like CDIE's. The
  assets are not ready, so that work is pending and tracked in the progress
  document. Until then this page lists the facilities in words, with no
  "photo coming soon" notes, and offers a visit.
*/

import type { Photo } from "./types";

/*
  2026-12-12 (client review, via M5): this page is the Launchpad Design
  Studio, so the old "Facility Launchpad" text is the page's own description
  and Launchpad is no longer an item in the facility list.
*/
export const studioHero = {
  eyebrow: "Launchpad Design Studio",
  title: "From sketch to working prototype",
  image: { src: "/photos/revamp/workstations.webp", alt: "Workstations and storage shelves ready for design sessions" },
  standfirst:
    "Launchpad, our design studio, is where imagination meets intention. Equipped with a comprehensive range of sketching tools, industry-standard computer-aided design software, and high-powered workstations, it's built to support innovators at every stage of their product journey, from the first rough concept to a refined, market-ready design.",
};

export const studioMeta = {
  description:
    "Launchpad, the MedTech Accelerator design studio at Kenyatta University, and its specialist spaces for taking a medical technology idea from first sketch to a working prototype.",
};

export const studioIntro = {
  eyebrow: "Inside Launchpad",
  title: "Good design doesn't happen by accident. Ours is built for it.",
  standfirst:
    "Whether you're working solo or alongside a cross-disciplinary team, the space is designed to encourage the kind of collaborative thinking that produces well-rounded, thoughtful solutions. Here, engineers, creatives, and healthcare thinkers share the same room, and the results speak for themselves.",
  action: "Talk to us about Launchpad access, then come sketch, model, and refine.",
};

/*
  2026-12-12 (M5): the facility copy is the client's final document, section
  5.3, verbatim: its paragraphs, its closing line and, where it gives one, its
  call to action. Names are fixed by section 9. The document's photo
  placeholders are not rendered.
*/
/*
  2026-12-12 (M5): each facility shows with its matching photograph, as the
  final document assigns them: the co-working room and
  the workshop benches (_RSL5462) as the document's interim Woodworking image.
  The Launchpad workstations photograph sits in the gallery below the list.
  2026-12-14 (M5): 3D printing, metalworking, robotics, and CNC and laser
  cutting take M5's photographs of that day (docs/PHOTO_MAP.md).
*/
export type Facility = { id: string; name: string; paragraphs: string[]; tagline: string; action?: string; photo?: Photo };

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

export const facilityActionHref = "/contact?topic=facilities";

const facilityCopy: Facility[] = [
  {
    id: "3d-printing",
    name: "3D Printing",
    paragraphs: [
      "At the MedTech Accelerator, we put cutting-edge 3D printing technology in the hands of innovators ready to solve real-world problems. Whether you're iterating on a medical device prototype or engineering a solution for product development, our FDM and SLA printing capabilities give you the precision and speed to move from concept to creation, fast.",
      "We go beyond the machine. Our focus is on building deep, practical skills, from working with biodegradable plastics to mastering engineering-grade resins, equipping our users to design responsibly and innovate meaningfully across healthcare, manufacturing, and beyond.",
    ],
    tagline: "Your idea deserves a physical form. We help you get there.",
    action: "Book a session with our team and print your first prototype.",
  },
  {
    id: "coworking",
    name: "Co-Working & Brainstorming Space",
    paragraphs: [
      "Our Co-Working and Brainstorming Space, at the heart of the MedTech Accelerator, is built for the kind of thinking that changes things. Thoughtfully designed to spark creativity and fuel collaboration, it's where problem-solvers come to think out loud and build something together.",
      "From dynamic group discussions to deep-dive brainstorming sessions, the space is purpose-built for interdisciplinary teams. Engineers, clinicians, designers, and researchers converge here to share perspectives, challenge assumptions, and develop solutions that speak directly to the realities of African healthcare.",
    ],
    tagline: "Because the most pressing challenges facing our hospitals and health facilities deserve more than one point of view.",
    action: "Reserve a desk or book the space for your team.",
  },
  {
    id: "electronics",
    name: "Electrical & Electronics Lab",
    paragraphs: [
      "Our Electrical & Electronics Lab is equipped for innovators working at the intersection of hardware and impact. From oscilloscopes and microcontrollers to advanced circuit design software and signal processing modules, we provide the tools needed to prototype, test, and refine electronic systems with precision and confidence.",
      "Whether you're developing a biomedical device, exploring telecommunications, or pushing the boundaries of robotics, our electronics lab meets you where your ambition is. Every component, every signal, every iteration brings your concept closer to a functioning, field-ready solution.",
    ],
    tagline: "Because in the world of medical equipment and intelligent devices, the details are everything.",
    action: "Bring your circuit and we'll help you bring it to life.",
  },
  {
    id: "metalworking",
    name: "Metalworking",
    paragraphs: [
      "Our Metalworking facility is where precision engineering meets hands-on fabrication. Equipped with milling machines, welding stations, hacksaws, and more, the space gives innovators everything they need to cut, shape, and assemble metal components that meet real industrial standards.",
      "But it's more than just machinery. Our skilled staff bring deep expertise in mechanical systems design, guiding innovators through the process of fabricating custom metal parts, from concept to durable, functional prototype.",
    ],
    tagline: "Where raw material becomes refined possibility.",
    action: "Whether you're building a component for a medical device or engineering a structural solution, our team is ready to work alongside you.",
  },
  {
    id: "woodworking",
    name: "Woodworking Workshop",
    paragraphs: [
      "Wood remains one of the most versatile and accessible materials in design and fabrication, and our Woodworking Workshop is built to make the most of it. Guided by the principles of innovation and precision, the space is equipped for designing and developing a wide range of wood-based components, models, and prototypes.",
      "From early-stage concept models to refined structural pieces, our workshop empowers innovators to work with their hands and bring ideas to life with accuracy and craft. Whether as a standalone solution or part of a larger, multi-material project, wood has a place in the future of design, and so does your idea.",
    ],
    tagline: "Crafted by hand. Measured to the millimetre.",
  },
  {
    id: "cnc-laser",
    name: "CNC Machining & Laser Cutting",
    paragraphs: [
      "Our CNC Machining and Laser Cutting facility brings computer-controlled accuracy to the fabrication process, enabling innovators to produce intricate, highly precise components across a wide range of materials, from wood and metal to acrylic and engineering-grade plastics.",
      "Whether you're cutting complex geometries, engraving detailed patterns, or machining custom parts for a medical device prototype, our equipment eliminates the margin for error that manual fabrication cannot. Paired with the expertise of the MedTech Accelerator team, users are guided through every stage, from digital design file to finished, production-quality component.",
    ],
    tagline: "Where millimetres matter, we deliver.",
  },
  {
    id: "robotics",
    name: "Robotics",
    paragraphs: [
      "Our Robotics space is where mechanical engineering, electronics, and software converge, giving innovators the environment and tools to design, build, and program robotic systems that solve real-world challenges. From automated mechanisms to sensor-integrated prototypes, the space supports projects across medical device development, assistive technology, and industrial automation.",
      "Working alongside our Electrical & Electronics Lab and Launchpad Design Studio, the Robotics space is built for cross-disciplinary collaboration, where a concept developed on a CAD workstation can be wired, coded, and set in motion, all within the same innovation ecosystem.",
    ],
    tagline: "At the MedTech Accelerator, we don't just imagine the future of African healthcare. We build it.",
  },
];

export const facilities: Facility[] = facilityCopy.map((facility) => ({ ...facility, photo: facilityPhotos[facility.id] }));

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
  { src: "/photos/revamp/coworking.webp", alt: "The co-working room with long timber tables and a screen" },
  { src: "/photos/studio/3d-print-detail.webp", alt: "A freshly printed orange pelvis model on the bed of a 3D printer" },
  { src: "/photos/revamp/workstations.webp", alt: "Workstations and storage shelves ready for design sessions" },
  { src: "/photos/studio/laser-front.webp", alt: "The laser cutting machine with its lid raised" },
  { src: "/photos/revamp/workshop-benches.webp", alt: "Workshop benches with mounted tools and bar stools" },
  { src: "/photos/studio/cnc-spindle.webp", alt: "The spindle of a CNC router above timber pieces" },
  { src: "/photos/revamp/high-bench.webp", alt: "A high timber bench with a bench drill and tools" },
  { src: "/photos/revamp/lounge.webp", alt: "The brainstorming lounge, with sofas and low round tables" },
  { src: "/photos/studio/laser-head.webp", alt: "A laser head above letters cut from blue acrylic" },
  { src: "/photos/revamp/meeting-room.webp", alt: "A meeting room with a long timber table and chairs" },
  { src: "/photos/revamp/sign.webp", alt: "The MED TECH sign on the front wall of the building" },
  { src: "/photos/studio/oscilloscope-bench.webp", alt: "An oscilloscope, multimeter and hand tools on a bench" },
  { src: "/photos/revamp/building-corner.webp", alt: "The stone MedTech building seen from the corner, beside a tree" },
  { src: "/photos/revamp/meeting-table.webp", alt: "A long timber table on wheels ringed with black chairs" },
  { src: "/photos/revamp/electronics-stools.webp", alt: "Tall stools along the electronics bench under a window" },
  { src: "/photos/studio/electronics-desk.webp", alt: "A desk with a digital microscope, a robot kit and an oscilloscope" },
];
