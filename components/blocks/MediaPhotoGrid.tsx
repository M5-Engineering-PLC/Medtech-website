"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";

import { Lightbox } from "./Lightbox";
import { focalStyle } from "./focal";

type Props = Pick<ComponentProps<typeof Lightbox>, "photos" | "copy"> & { wideFirst?: boolean };

export function MediaPhotoGrid({ photos, copy, wideFirst }: Props) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <ul className="media-photo-grid">
        {photos.map((photo, position) => {
          const wide = wideFirst && position === 0;
          return (
            <li key={photo.src} data-wide={wide || undefined}>
              <button type="button" aria-haspopup="dialog" onClick={() => setIndex(position)}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="focal"
                  style={focalStyle(photo)}
                  sizes={wide ? "(min-width: 80rem) 49rem, (min-width: 48rem) 66vw, 100vw" : "(min-width: 80rem) 25rem, (min-width: 48rem) 33vw, 50vw"}
                />
              </button>
            </li>
          );
        })}
      </ul>
      <Lightbox photos={photos} copy={copy} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
    </>
  );
}
