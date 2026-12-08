// A simple grid of studio photographs, each resized by next/image for the screen it is on.

import Image from "next/image";

import type { Photo } from "@/content/types";

// Match the shell width, gutters and grid gaps used by the gallery.
const narrowSize = "calc((100vw - 3.75rem) / 2)";
const wideSize = "calc((min(100vw, 76rem) - 6rem) / 3)";
const wideLeadSize = `calc(2 * ${wideSize} + 1rem)`;

export function PhotoGrid({ photos }: { photos: Photo[] }) {
  if (photos.length === 0) return null;

  const hasLeadLayout = photos.length % 3 === 0;

  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
      {photos.map((photo, index) => {
        const isLead = hasLeadLayout && index === 0;

        return (
          <li
            key={photo.src}
            className={`relative aspect-[4/3] overflow-hidden rounded-card bg-green-wash${isLead ? " md:col-span-2 md:row-span-2 md:aspect-auto" : ""}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={`(min-width: 48rem) ${isLead ? wideLeadSize : wideSize}, ${narrowSize}`}
              className="object-cover"
            />
          </li>
        );
      })}
    </ul>
  );
}
