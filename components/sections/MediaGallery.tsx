"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";
import { Lightbox } from "@/components/blocks/Lightbox";
import { focalStyle } from "@/components/blocks/focal";

type Props = Pick<ComponentProps<typeof Lightbox>, "photos" | "copy">;

export function MediaGallery({ photos, copy }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <div className="media-gallery">
      {photos.map((photo, position) => (
        <button key={photo.src} type="button" className="media-photo"
          aria-haspopup="dialog" onClick={() => setIndex(position)}>
          <span className="media-frame">
            <Image src={photo.src} alt={photo.alt} fill className="focal" style={focalStyle(photo)} sizes="(max-width: 40rem) 100vw, (max-width: 64rem) 50vw, 33vw" />
          </span>
        </button>
      ))}
      <Lightbox photos={photos} copy={copy} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
    </div>
  );
}
