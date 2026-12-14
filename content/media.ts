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
  eventsStandfirst: "Moments from MedTech events, as shared on our social channels.",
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
    title: "Fellowship",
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
  Events as cards, 2026-12-12 (M5): "cards pulled from LinkedIn or their
  socials with a small description". Each card links to its social post once
  M5 supplies the post address (`href`); until then it links to the matching
  newsletter, or to nothing. Descriptions repeat only what the newsletter or
  the photograph itself shows.
*/

export const events: EventCard[] = [
  {
    id: "graduation-2025",
    title: "East Africa Biodesign graduation",
    date: "October 2025",
    summary: "The first East Africa Biodesign fellows, including the first Kenya-based cohort, received their certificates.",
    image: { src: "/photos/lab/ceremony-stage.webp", alt: "Faculty, partners and a fellow on stage in front of an East Africa Biodesign banner" },
    href: "/media/graduation-2025",
    source: "Newsletter",
  },
  {
    id: "transforming-african-medtech",
    title: "Transforming African MedTech conference",
    summary: "The MedTech team and fellow innovators at the Transforming African MedTech conference.",
    image: { src: "/photos/lab/conference-team.webp", alt: "A group in conference lanyards in front of a Transforming African MedTech backdrop" },
  },
];
