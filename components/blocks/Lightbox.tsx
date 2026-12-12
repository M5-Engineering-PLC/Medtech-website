"use client";

/*
  Full-screen photo viewer on a native <dialog>: showModal traps focus and
  closes on Escape. Arrow keys, the side buttons and a touch swipe step
  through the photos; a click outside the photo closes it. The page behind
  stops scrolling through a CSS rule on html:has(.lightbox[open]).
*/

import Image from "next/image";
import { useEffect, useId, useRef } from "react";

import type { Photo } from "@/content/types";
import type { galleryCopy } from "@/content/ui";

type Props = {
  photos: Photo[];
  /** The photo on show, or null when the viewer is shut. */
  index: number | null;
  onIndex: (index: number) => void;
  onClose: () => void;
  copy: typeof galleryCopy.lightbox;
};

const SWIPE_MIN = 48;

export function Lightbox({ photos, index, onIndex, onClose, copy }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<{ id: number; x: number } | null>(null);
  const swipedPointer = useRef<number | null>(null);
  const captionId = useId();

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (index !== null && !element.open) element.showModal();
    if (index === null && element.open) element.close();
  }, [index]);

  const photo = index === null ? undefined : photos[index];
  const step = (by: number) => index !== null && onIndex((index + by + photos.length) % photos.length);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }
  };

  const onPointerDown = (event: React.PointerEvent) => {
    if (swipedPointer.current === event.pointerId) swipedPointer.current = null;
    if (event.pointerType !== "mouse" && event.isPrimary) {
      swipeStart.current = { id: event.pointerId, x: event.clientX };
    }
  };

  const onPointerUp = (event: React.PointerEvent) => {
    const start = swipeStart.current;
    if (start?.id !== event.pointerId) return;
    swipeStart.current = null;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) < SWIPE_MIN) return;
    swipedPointer.current = event.pointerId;
    step(dx < 0 ? 1 : -1);
  };

  const suppressSwipeClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const click = event.nativeEvent;
    if (!(click instanceof PointerEvent) || click.pointerId !== swipedPointer.current) return;
    swipedPointer.current = null;
    event.preventDefault();
    event.stopPropagation();
  };

  const onClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const target = event.target as HTMLElement;
    if (target === event.currentTarget || target.hasAttribute("data-dismiss")) event.currentTarget.close();
  };

  const several = photos.length > 1;

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-labelledby={captionId}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClickCapture={suppressSwipeClick}
      onClick={onClick}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={(event) => {
        if (swipeStart.current?.id === event.pointerId) swipeStart.current = null;
      }}
    >
      {photo && index !== null ? (
        <div className="lightbox-layout" data-dismiss>
          <div className="lightbox-bar" data-dismiss>
            <p className="lightbox-count" aria-live="polite">
              {index + 1}{copy.countSeparator}{photos.length}
            </p>
            <button type="button" className="lightbox-button" aria-label={copy.close} onClick={() => dialog.current?.close()}>
              <span aria-hidden="true">✕</span>
            </button>
          </div>

          <figure className="lightbox-figure" data-dismiss>
            <div key={photo.src} className="lightbox-frame">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 80rem) 72rem, 100vw" className="object-contain" />
            </div>
            {/* Client meeting 2026-12-12: no visible captions; the text stays for screen readers. */}
            <figcaption id={captionId} className="sr-only">
              {photo.alt}
            </figcaption>
          </figure>

          {several ? (
            <>
              <button type="button" className="lightbox-button lightbox-prev" aria-label={copy.previous} onClick={() => step(-1)}>
                <span aria-hidden="true">←</span>
              </button>
              <button type="button" className="lightbox-button lightbox-next" aria-label={copy.next} onClick={() => step(1)}>
                <span aria-hidden="true">→</span>
              </button>
            </>
          ) : null}
        </div>
      ) : null}
    </dialog>
  );
}
