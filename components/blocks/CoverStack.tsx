"use client";

/*
  A photo section held in place while the page scrolls, after cafetroebel.estrela.studio (M5, 2026-12-14):
  the heading stays beside one frame, and each next photograph slides up to cover the one before it.
  With reduced motion the photographs are a plain grid.
*/

import Image from "next/image";

import { EabLockup } from "@/components/blocks/EabLockup";
import { focalStyle } from "@/components/blocks/focal";
import type { Photo } from "@/content/types";

import { useCover } from "./useCover";

export function CoverStack({ title, lockup, photos, onOpen }: { title: string; lockup?: string[]; photos: Photo[]; onOpen: (index: number) => void }) {
  const { track, stage, on, current, reveal } = useCover(photos.length);
  return (
    <div ref={track} className="cover" data-on={on || undefined} style={{ "--n": photos.length } as React.CSSProperties}>
      <div ref={stage} className="cover-stage">
        <header className="sheet-head cover-head">
          {lockup ? <EabLockup title={title} lines={lockup} /> : <h2 className="mt-4 text-head text-fg">{title}</h2>}
          {on ? (
            <p className="meta" aria-hidden="true">
              {current + 1} / {photos.length}
            </p>
          ) : null}
        </header>
        <div className="cover-frame">
          {photos.map((photo, position) => (
            <button
              key={photo.src}
              type="button"
              className="cover-card"
              aria-haspopup="dialog"
              onClick={() => onOpen(position)}
              onFocus={(event) => event.target.matches(":focus-visible") && reveal(position)}
            >
              <Image src={photo.src} alt={photo.alt} fill loading="eager" className="focal object-cover" style={focalStyle(photo)} sizes="(max-width: 64rem) 100vw, 60vw" />
            </button>
          ))}
        </div>
      </div>
      <div className="cover-run" aria-hidden="true" />
    </div>
  );
}
