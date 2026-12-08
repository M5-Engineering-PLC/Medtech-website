"use client";

/*
  The studio gallery: a grid of numbered figures whose captions show on hover
  or focus, filter chips, and a lightbox. A figure keeps its number when a
  filter hides its neighbours. Each
  photo is resized by next/image for the tile it fills. A filter change morphs
  the grid with a view transition, only where motion is welcome.
*/

import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import { GalleryChips, type GalleryFilter } from "@/components/blocks/GalleryChips";
import { Lightbox } from "@/components/blocks/Lightbox";
import { tileShape, tileSizes } from "@/components/blocks/galleryLayout";
import type { Photo } from "@/content/types";
import type { galleryCopy } from "@/content/ui";

function countByFilter(photos: Photo[]) {
  const counts: Partial<Record<GalleryFilter, number>> = { all: photos.length };
  for (const { group } of photos) if (group) counts[group] = (counts[group] ?? 0) + 1;
  return counts;
}

function withMotion(update: () => void) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !document.startViewTransition) update();
  else document.startViewTransition(() => flushSync(update));
}

export function PhotoGrid({ photos, copy }: { photos: Photo[]; copy: typeof galleryCopy }) {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  if (photos.length === 0) return null;

  const shown = filter === "all" ? photos : photos.filter((photo) => photo.group === filter);

  const close = () => {
    setOpen(null);
    opener.current?.focus();
  };

  return (
    <div className="gallery">
      <GalleryChips counts={countByFilter(photos)} active={filter} onChange={(next) => withMotion(() => setFilter(next))} copy={copy.filters} />

      <ul className="gallery-grid">
        {shown.map((photo, index) => {
          const shape = tileShape(index, shown.length);

          return (
            <li
              key={photo.src}
              className="gallery-item"
              data-desk={shape.desk}
              data-phone={shape.phoneWide ? "wide" : undefined}
              style={{ viewTransitionName: `gallery-${photos.indexOf(photo)}` }}
            >
              <button
                type="button"
                className="gallery-tile"
                aria-haspopup="dialog"
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setOpen(index);
                }}
              >
                <Image src={photo.src} alt={photo.alt} fill sizes={tileSizes(shape)} className="object-cover" />
                <span className="fig-label" aria-hidden="true">
                  {copy.figure} {String(photos.indexOf(photo) + 1).padStart(2, "0")}
                </span>
                <span className="gallery-caption" aria-hidden="true">
                  {photo.alt}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <Lightbox photos={shown} index={open} onIndex={setOpen} onClose={close} copy={copy.lightbox} />
    </div>
  );
}
