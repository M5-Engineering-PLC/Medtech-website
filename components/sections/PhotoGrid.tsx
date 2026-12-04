// A simple grid of studio photographs, each resized by next/image for the screen it is on.

import Image from "next/image";

import type { Photo } from "@/content/types";

export function PhotoGrid({ photos }: { photos: Photo[] }) {
  if (photos.length === 0) return null;
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
      {photos.map((photo, index) => (
        <li key={photo.src} className={`relative overflow-hidden rounded-card bg-green-wash ${index === 0 ? "col-span-2 row-span-2 aspect-[4/3] md:aspect-auto" : "aspect-[4/3]"}`}>
          <Image src={photo.src} alt={photo.alt} fill sizes={index === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"} className="object-cover" />
        </li>
      ))}
    </ul>
  );
}
