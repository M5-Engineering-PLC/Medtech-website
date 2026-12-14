"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";
import { CoverStack } from "@/components/blocks/CoverStack";
import { Lightbox } from "@/components/blocks/Lightbox";
import { focalStyle } from "@/components/blocks/focal";
import { Rail, type RailLabels } from "@/components/blocks/Rail";

type Props = Pick<ComponentProps<typeof Lightbox>, "photos" | "copy"> & {
  labels: RailLabels;
  /** `strip`: an edge-to-edge carousel. `cover`: photographs that cover one another as the page scrolls. */
  layout: "strip" | "cover";
  title: string;
  /** Set the heading of a `cover` section as the East Africa Biodesign lockup, one entry a line. */
  lockup?: string[];
};

export function MediaGallery({ photos, copy, labels, layout, title, lockup }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <div className="media-gallery" data-layout={layout}>
      {layout === "cover" ? (
        <CoverStack title={title} lockup={lockup} photos={photos} onOpen={setIndex} />
      ) : (
        <Rail
          bleed
          labels={labels}
          items={photos.map((photo, position) => ({ key: photo.src, node: (
            <button type="button" className="media-photo" aria-haspopup="dialog" onClick={() => setIndex(position)}>
              <span className="media-frame">
                <Image src={photo.src} alt={photo.alt} fill className="focal" style={focalStyle(photo)} sizes="(max-width: 48rem) 85vw, 42rem" />
              </span>
            </button>
          ) }))}
        />
      )}
      <Lightbox photos={photos} copy={copy} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
    </div>
  );
}
