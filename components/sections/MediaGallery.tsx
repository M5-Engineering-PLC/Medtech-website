"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";
import { Lightbox } from "@/components/blocks/Lightbox";
import { focalStyle } from "@/components/blocks/focal";
import { Rail, type RailLabels } from "@/components/blocks/Rail";

type Props = Pick<ComponentProps<typeof Lightbox>, "photos" | "copy"> & { labels: RailLabels };

export function MediaGallery({ photos, copy, labels }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <div className="media-gallery">
      <Rail
        labels={labels}
        items={photos.map((photo, position) => ({ key: photo.src, node: (
          <button type="button" className="media-photo" aria-haspopup="dialog" onClick={() => setIndex(position)}>
            <span className="media-frame">
              <Image src={photo.src} alt={photo.alt} fill className="focal" style={focalStyle(photo)} sizes="(max-width: 48rem) 80vw, 22rem" />
            </span>
          </button>
        ) }))}
      />
      <Lightbox photos={photos} copy={copy} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
    </div>
  );
}
