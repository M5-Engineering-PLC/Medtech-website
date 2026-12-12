"use client";

/*
  Visual revamp 2026-12-10: the layout, tilt, filter and lightbox follow the
  design config; "film" is one sideways-scrolling row of frames.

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

/** Revamp config gallery keys (content/design.ts). Captions show on hover or focus, and always on touch. */
export type GalleryDesign = { layout: "film" | "bento"; filter: boolean; hover: "tilt" | "none"; lightbox: boolean };

export function PhotoGrid({ photos, copy, design }: { photos: Photo[]; copy: typeof galleryCopy; design: GalleryDesign }) {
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
    <div className="gallery" data-layout={design.layout} data-hover={design.hover}>
      {design.filter ? <GalleryChips counts={countByFilter(photos)} active={filter} onChange={(next) => withMotion(() => setFilter(next))} copy={copy.filters} /> : null}

      <ul className="gallery-grid">
        {shown.map((photo, index) => {
          const shape = tileShape(index, shown.length);
          const sizes = design.layout === "film" ? "(min-width: 48rem) 34rem, 82vw" : tileSizes(shape);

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
                aria-haspopup={design.lightbox ? "dialog" : undefined}
                disabled={!design.lightbox}
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setOpen(index);
                }}
              >
                <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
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

      {design.lightbox ? <Lightbox photos={shown} index={open} onIndex={setOpen} onClose={close} copy={copy.lightbox} /> : null}
    </div>
  );
}
