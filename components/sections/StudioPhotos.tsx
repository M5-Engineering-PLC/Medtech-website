"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";
import { Lightbox } from "@/components/blocks/Lightbox";

type Gallery = Pick<ComponentProps<typeof Lightbox>, "photos" | "copy">;
type Props = Gallery & { details: Gallery["photos"] };

function View({ photo }: { photo: Props["photos"][number] }) {
  return (
    <>
      <Image src={photo.src} alt={photo.alt} fill loading="eager" sizes="(max-width: 48rem) 72vw, 26vw" />
      <span aria-hidden="true">{photo.alt}</span>
    </>
  );
}

export function StudioPhotos({ photos, details, copy }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  if (!photos.length) return null;

  return (
    <>
      <div className="studio-loop">
        <div className="studio-track">
          {[false, true].map((duplicate) => (
            <div key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {photos.map((photo, position) => (
                <button
                  key={photo.src}
                  type="button"
                  className="studio-view"
                  tabIndex={duplicate ? -1 : undefined}
                  aria-haspopup="dialog"
                  onClick={() => setIndex(position)}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible")) setFocused(position);
                  }}
                  onBlur={() => setFocused(null)}
                >
                  <View photo={photo} />
                </button>
              ))}
            </div>
          ))}
        </div>
        {/* Keep the keyboard target visible even when its original moves out of frame. */}
        {focused !== null && (
          <div className="studio-view studio-focus" aria-hidden="true">
            <View photo={photos[focused]} />
          </div>
        )}
      </div>
      <Lightbox photos={[...photos, ...details]} copy={copy} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
    </>
  );
}
