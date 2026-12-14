// Photographs used on more than one page. docs/PHOTO_MAP.md lists every client photograph and where it went. Alt text names no people.

import type { Photo } from "./types";

/*
  The four fellows in different places: one set. No university officials appear
  in these frames. `focus` keeps the faces in the 4:3 gallery crop.
*/
export const fellowsPark: Photo = { src: "/photos/fellows/park-standing.webp", alt: "Four fellows in black T-shirts standing together in a park", focus: "50% 20%" };

export const fellowsSet: Photo[] = [
  { src: "/photos/fellows/park-group.webp", alt: "Four fellows in black T-shirts with arms folded, in a park", focus: "50% 5%" },
  { src: "/photos/fellows/university-sign.webp", alt: "Four fellows in front of the Kenyatta University Arts Complex sign", focus: "50% 80%" },
  { src: "/photos/fellows/thika-hospital.webp", alt: "Four fellows in white coats outside Thika Level 5 Hospital", focus: "50% 66%" },
  { src: "/photos/fellows/voi-hospital.webp", alt: "Four fellows in white coats outside Moi-Voi County Referral Hospital", focus: "50% 58%" },
];

export const externshipLab: Photo = { src: "/photos/events/externship-lab.webp", alt: "Two visitors and a host examining components at a lab bench", focus: "50% 35%" };
export const externshipCourtyard: Photo = { src: "/photos/events/externship-courtyard.webp", alt: "A visitor and a host beside a garlanded statue in a courtyard", focus: "50% 55%" };
export const externshipColleagues: Photo = { src: "/photos/events/externship-colleagues.webp", alt: "A visitor with hosts in front of a wall of framed portraits", focus: "50% 45%" };
export const bootcampRoom: Photo = { src: "/photos/events/bootcamp-room.webp", alt: "Teams working around tables in a training room with a screen" };
export const meetingDiscussion: Photo = { src: "/photos/events/meeting-discussion.webp", alt: "A discussion around a long table with a screen showing slides" };
export const conferenceLawn: Photo = { src: "/photos/events/conference-lawn.webp", alt: "A group on a red carpet beside a Transforming African MedTech conference wall" };
export const stanfordBanner: Photo = { src: "/photos/events/stanford-banner.webp", alt: "A group beside a Biodesign banner in an open workspace" };
export const worldMapGroup: Photo = { src: "/photos/events/world-map.webp", alt: "A group in front of a world map decorated with flags" };
export const gardenGroup: Photo = { src: "/photos/events/garden-group.webp", alt: "A group lined up outdoors in front of green trees" };
