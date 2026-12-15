// Search and share settings: the photograph each page shows when its link is shared, and the search descriptions that differ from on-page copy.
/*
  2026-12-15 (SEO pass). Share cards are 1200 by 630 JPEG copies of these
  photographs, made by scripts/make-share-images.mjs into public/share/.
  Run it again after changing a photograph here or a newsletter photograph.
  The descriptions below are search snippets only, never shown on the page,
  and are put together from facts already on the site.
*/

import type { Photo } from "./types";

export const sharePhotos = {
  home: { src: "/photos/revamp/building.webp", alt: "The MedTech Accelerator building on the Kenyatta University campus" },
  about: { src: "/photos/lab/cohort-certificates.webp", alt: "Fellows holding their certificates with faculty behind them" },
  studio: { src: "/photos/revamp/workshop-benches.webp", alt: "Workshop benches with tools in the Launchpad Design Studio" },
  media: { src: "/photos/revamp/hero-fra4851.webp", alt: "Innovators celebrating in front of a Transforming African MedTech backdrop" },
  contact: { src: "/photos/revamp/building.webp", alt: "The MedTech Accelerator building on the Kenyatta University campus" },
} satisfies Record<string, Photo>;

export const searchDescriptions = {
  media: "Newsletters, events and photographs from the MedTech Accelerator at Kenyatta University and the East Africa Biodesign Fellowship.",
  contact: "Contact the MedTech Accelerator at Kenyatta University, Nairobi, about the fellowship, training, studio visits, facility use or partnerships.",
};

/* For structured data: what search engines read as the organisation behind the site. */
export const organisation = {
  parent: { name: "Kenyatta University", url: "https://www.ku.ac.ke/" },
  address: { street: "Kenyatta University, Main Campus, Thika Road", locality: "Nairobi", country: "KE" },
};
