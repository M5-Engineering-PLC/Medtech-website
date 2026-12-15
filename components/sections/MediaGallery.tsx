"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";
import { EabLockup } from "@/components/blocks/EabLockup";
import { Lightbox } from "@/components/blocks/Lightbox";
import { focalStyle } from "@/components/blocks/focal";
import { Rail, type RailLabels } from "@/components/blocks/Rail";

type Props = Pick<ComponentProps<typeof Lightbox>, "photos" | "copy"> & {
  labels: RailLabels;
  /** Full-bleed photo strip or a contained row with its own heading. */
  layout: "strip" | "cover";
  title: string;
  /** Head a `cover` section with the East Africa Biodesign logo, this word under it. */
  lockup?: string;
};

export function MediaGallery({ photos, copy, labels, layout, title, lockup }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <div className="media-gallery" data-layout={layout}>
      {layout === "cover" && (
        <header className="photo-row-head">
          {lockup ? <EabLockup title={title} word={lockup} /> : <h2 className="text-head text-fg">{title}</h2>}
        </header>
      )}
        <Rail
          bleed={layout === "strip"}
          labels={labels}
          items={photos.map((photo, position) => ({ key: photo.src, node: (
            <button type="button" className="media-photo" aria-haspopup="dialog" onClick={() => setIndex(position)}>
              <span className="media-frame">
                <Image src={photo.src} alt={photo.alt} fill className="focal" style={focalStyle(photo)} sizes="(max-width: 48rem) 85vw, 42rem" />
              </span>
            </button>
          ) }))}
        />
      <Lightbox photos={photos} copy={copy} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
    </div>
  );
}
