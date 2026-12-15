"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type ComponentProps, type PointerEvent } from "react";

import { Lightbox } from "./Lightbox";
import { focalStyle } from "./focal";
import { useFellowshipWheel } from "./useFellowshipWheel";

type Props = Pick<ComponentProps<typeof Lightbox>, "photos" | "copy">;

const SWIPE_MIN = 48;

export function FellowshipPhotoGallery({ photos, copy }: Props) {
  const [index, setIndex] = useState(0);
  const activeIndex = useRef(0);
  const [display, setDisplay] = useState({ current: 0, previous: 0 });
  const [expanded, setExpanded] = useState<number | null>(null);
  const stage = useRef<HTMLButtonElement>(null);
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null);
  const didSwipe = useRef(false);
  const count = photos.length;
  const select = useCallback((next: number) => {
    activeIndex.current = next;
    setIndex(next);
    setDisplay((shown) => shown.previous === next && shown.current !== next
      ? { current: next, previous: shown.current }
      : shown);
  }, []);

  useFellowshipWheel(stage, activeIndex, count, select);

  function step(by: number) {
    const next = activeIndex.current + by;
    if (next < 0 || next >= count) return;
    select(next);
  }

  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    didSwipe.current = false;
    if (event.pointerType === "touch" && event.isPrimary) {
      swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }
  }

  function onPointerUp(event: PointerEvent<HTMLButtonElement>) {
    const start = swipe.current;
    if (start?.id !== event.pointerId) return;
    swipe.current = null;
    const x = event.clientX - start.x;
    if (Math.abs(x) < SWIPE_MIN || Math.abs(x) <= Math.abs(event.clientY - start.y)) return;
    didSwipe.current = true;
    step(x < 0 ? 1 : -1);
  }

  if (!photos[index]) return null;
  return (
    <>
      <div
        className="media-fellowship-gallery"
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          step(event.key === "ArrowRight" ? 1 : -1);
        }}
      >
        <button
          type="button"
          ref={stage}
          className="media-fellowship-frame"
          data-transition={display.current !== display.previous || undefined}
          aria-haspopup="dialog"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { swipe.current = null; }}
          onClick={(event) => {
            if (event.detail === 0 || !didSwipe.current) setExpanded(index);
          }}
        >
          {[...new Set([display.previous, display.current, index])].map((position) => {
            const photo = photos[position];
            return (
              <Image
                key={photo.src}
                src={photo.src}
                alt={position === index ? photo.alt : ""}
                fill
                sizes="(min-width: 80rem) 58rem, (min-width: 48rem) 72vw, 100vw"
                className="focal media-fellowship-image"
                style={focalStyle(photo)}
                data-layer={position === display.current ? "front" : position === display.previous ? "back" : "pending"}
                onLoad={() => {
                  if (position === activeIndex.current) {
                    setDisplay((shown) => shown.current === position ? shown : { current: position, previous: shown.current });
                  }
                }}
              />
            );
          })}
        </button>
        {count > 1 && (
          <div className="media-fellowship-controls">
            <button type="button" aria-label={copy.previous} aria-disabled={index === 0} onClick={() => step(-1)}><span aria-hidden="true">←</span></button>
            <p aria-live="polite" aria-atomic="true">
              {index + 1}{copy.countSeparator}{count}
            </p>
            <button type="button" aria-label={copy.next} aria-disabled={index === count - 1} onClick={() => step(1)}><span aria-hidden="true">→</span></button>
          </div>
        )}
      </div>
      <Lightbox photos={photos} copy={copy} index={expanded} onIndex={setExpanded} onClose={() => setExpanded(null)} />
    </>
  );
}
