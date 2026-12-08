// A simple grid of studio photographs, each resized by next/image for the screen it is on.

import Image from "next/image";

import type { Photo } from "@/content/types";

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
              sizes={`auto, (min-width: 48rem) ${isLead ? "66vw" : "33vw"}, 50vw`}
              className="object-cover"
            />
          </li>
        );
      })}
    </ul>
  );
}
