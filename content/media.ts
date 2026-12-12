// Media page content, 2026-12-12 (drafted by Astra, after the CDIE media page). Alt text names no people.

import type { Photo } from "./types";

export const mediaCopy = {
  eyebrow: "MedTech",
  title: "Media",
  description: "Read the newsletters and browse photographs from MedTech events and the studio.",
  /* 2026-12-12 (M5): the Newsletters page merged into Media. */
  stories: "Newsletters",
  back: "All newsletters",
};

function photographs(folder: string, entries: [string, string][]): Photo[] {
  return entries.map(([file, alt]) => ({ src: `/photos/${folder}/${file}.webp`, alt }));
}

export const mediaGroups = [
  {
    title: "Events",
    photos: photographs("lab", [
      ["ceremony-stage", "A group holds a framed certificate on stage"],
      ["ceremony-front-row", "Guests seated in the front row"],
      ["ceremony-podium", "A group beside the lectern"],
      ["cohort-certificates", "Rows of people holding certificates"],
      ["conference-crossed-arms", "A group with arms crossed on a red carpet"],
      ["conference-team", "An outdoor portrait with the front row kneeling"],
      ["ceremony-guest-blue", "A seated guest in a blue checked jacket"],
      ["ceremony-guest-pinstripe", "A seated guest in a dark blue suit"],
      ["ceremony-guest-print", "A guest in a yellow patterned dress"],
      ["ceremony-guest-smile", "A smiling guest in a red top"],
    ]),
  },
  {
    title: "Studio",
    photos: photographs("revamp", [
      ["building", "A stone building under a blue sky"],
      ["sign", "Blue MED TECH letters on a stone wall"],
      ["coworking", "Shared wooden tables facing a wall screen"],
      ["high-bench", "Tall stools along a wooden bench"],
      ["lounge", "A dark sofa and round tables"],
      ["meeting-room", "Black chairs around a long table"],
      ["workshop-benches", "Tools on a bench beneath a window"],
      ["workstations", "Desks with laptops and shelves"],
    ]),
  },
];
