// Media page content, 2026-12-12 (drafted by Astra, after the CDIE media page). Alt text names no people.

import { bootcampRoom, conferenceLawn, externshipColleagues, externshipCourtyard, externshipLab, fellowsPark, fellowsSet, gardenGroup, meetingDiscussion, stanfordBanner, worldMapGroup } from "./photos";
import type { EventCard, Photo } from "./types";

export const mediaCopy = {
  eyebrow: "MedTech",
  title: "Media",
  description: "Read the newsletters and browse photographs from MedTech events and the studio.",
  /* 2026-12-12 (M5): the Newsletters page merged into Media. */
  stories: "Newsletters",
  events: "Events",
  eventsStandfirst: "The latest from the MedTech LinkedIn page.",
  back: "All newsletters",
};

function photographs(folder: string, entries: [string, string][]): Photo[] {
  return entries.map(([file, alt]) => ({ src: `/photos/${folder}/${file}.webp`, alt }));
}

/* `layout` (M5, 2026-12-14): `strip` runs edge to edge; `cover` stacks each photograph over the last. */
export const mediaGroups = [
  {
    title: "Studio",
    layout: "strip" as const,
    photos: photographs("revamp", [
      ["building", "A stone building under a blue sky"],
      ["sign", "Blue MED TECH letters on a stone wall"],
      ["coworking", "Shared wooden tables facing a wall screen"],
      ["high-bench", "Tall stools along a wooden bench"],
      ["lounge", "A dark sofa and round tables"],
      ["meeting-room", "Black chairs around a long table"],
      ["workshop-benches", "Tools on a bench beneath a window"],
      ["workstations", "Desks with laptops and shelves"],
      ["building-corner", "A stone building and a tree under a blue sky"],
      ["electronics-bench", "A bench drill and instruments on a timber bench"],
      ["coworking-lounge", "Sofas and round tables beside a sink"],
    ]),
  },
  {
    title: "East Africa Biodesign Fellowship",
    lockup: ["EAST AFRICA", "BIODESIGN", "FELLOWSHIP"],
    layout: "cover" as const,
    photos: [fellowsPark, ...fellowsSet, externshipLab, externshipCourtyard, externshipColleagues],
  },
  {
    title: "Events and visits",
    layout: "strip" as const,
    photos: [conferenceLawn, stanfordBanner, worldMapGroup, gardenGroup, meetingDiscussion, bootcampRoom],
  },
];

/*
  Events as cards. M5, 2026-12-14: the last ten posts and reposts on the MedTech LinkedIn page, collected by hand that day
  (newest first). Captions are cut from each post, without emoji or hashtags; dates are the month of the linked post.
  This list is not a feed: a newer post has to be added here.
*/

const post = (id: string, title: string, date: string, summary: string, src: string, alt: string, urn: string): EventCard => ({
  id, title, date, summary, image: { src, alt }, href: `https://www.linkedin.com/feed/update/urn:li:${urn}/`, source: "LinkedIn",
});

export const events: EventCard[] = [
  post(
    "industry-seminar",
    "Industry seminar with Isaiah Okoth",
    "November 2026",
    "Isaiah Okoth of Xenopia Group joined the MSc Medical Device Innovation students at Kenyatta University to talk about starting from the problem and its root cause.",
    "/photos/events/li-industry-seminar.webp",
    "Students and staff standing together in a classroom",
    "ugcPost:7526282565478125570",
  ),
  post(
    "faculty-brown",
    "Meet a faculty member: Dr. Cyan Brown",
    "September 2026",
    "Dr. Cyan Brown serves as faculty for East Africa Biodesign, coaching and teaching teams and supporting two startups spun out of the program.",
    "/photos/events/li-faculty-brown.webp",
    "Three people beside a Stanford Biodesign banner",
    "ugcPost:7504210097577807872",
  ),
  post(
    "esidai-butaro",
    "EsidAI at the Butaro Dialogues",
    "July 2026",
    "U-von Health showcased EsidAI, a clinical decision support tool in development for earlier assessment of obstructed labour risk, at the Butaro Dialogues in Rwanda.",
    "/photos/events/li-esidai.webp",
    "A presenter with a conference lanyard standing beside a screen",
    "share:7485978710387519488",
  ),
  post(
    "innoheza-butaro",
    "InnoHeza at the Butaro Dialogues",
    "July 2026",
    "The InnoHeza team joined the Butaro Dialogues on maternal and newborn health and reaffirmed its work towards ending preventable maternal deaths.",
    "/photos/events/li-butaro-panel.webp",
    "A panel on stage in front of a maternal and newborn health backdrop",
    "ugcPost:7486311762753945600",
  ),
  post(
    "innoheza-pph",
    "Acting fast on postpartum haemorrhage",
    "July 2026",
    "\"PPH doesn't wait, so we've got to act now and fast.\" East Africa Biodesign on InnoHeza's work to end postpartum haemorrhage in East Africa.",
    "/photos/events/li-innoheza.webp",
    "MedTech logo",
    "ugcPost:7485371852027080704",
  ),
  post(
    "hello-april",
    "Hello April",
    "April 2026",
    "A new month to innovate, design and create solutions that matter.",
    "/photos/events/li-hello-april.webp",
    "A graphic reading Happy New Month",
    "activity:7445020277283094528",
  ),
  post(
    "imnhc-sessions",
    "Sessions for mothers and babies at IMNHC 2026",
    "March 2026",
    "Sessions for mothers and their babies at the International Maternal Newborn Health Conference, with a visit to Phoenix Medical Systems.",
    "/photos/events/li-imnhc-booth.webp",
    "Visitors and exhibitors at a conference stand with newborn care equipment",
    "ugcPost:7442609137332682752",
  ),
  post(
    "imnhc-reflection",
    "Need-driven innovation for better outcomes",
    "March 2026",
    "At the IMNHC 2026 conference: better outcomes for mothers and newborns need need-driven innovation, strong clinical partnerships and solutions designed for adoption from the start.",
    "/photos/events/li-imnhc-banner.webp",
    "A delegate beside an International Maternal Newborn Health Conference banner",
    "ugcPost:7444368550133133314",
  ),
  post(
    "innovator-faces",
    "Meet the faces behind the innovation",
    "March 2026",
    "East Africa Biodesign introduces the people behind health innovation for mothers and children, through their childhood photographs.",
    "/photos/events/li-faces.webp",
    "Two childhood photographs with captions about the innovators",
    "ugcPost:7444495501393145856",
  ),
  post(
    "faculty-wanyoro",
    "Meet a faculty member: Prof. Anthony Wanyoro",
    "March 2026",
    "Prof. Anthony Wanyoro works with fellows on clinical immersion and needs research, which he considers the DNA of any innovation.",
    "/photos/events/li-faculty-wanyoro.webp",
    "A clinician in a white coat talking with a visitor at a desk",
    "ugcPost:7442602356799844352",
  ),
];
