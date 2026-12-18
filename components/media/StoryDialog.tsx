"use client";

import Image from "next/image";
import { useRef, type PointerEvent, type RefObject } from "react";

import type { MediaStory } from "@/lib/media-stories";

// For wide photos, object-fit: cover scales to the pane height before cropping.
const readerSizes = [
  "(min-width: 64rem) max(min(51vw, 42.125rem), 164dvh)",
  "(orientation: landscape) max(calc(100vw - 1rem), 86svh)",
  "max(calc(100vw - 1rem), 100svh)",
].join(", ");

function onBackdrop(event: PointerEvent<HTMLDialogElement>) {
  if (event.target !== event.currentTarget) return false;
  const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
  return event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom;
}

export function StoryDialog({ dialog, story, dismiss }: {
  dialog: RefObject<HTMLDialogElement | null>;
  story?: MediaStory;
  dismiss: (animated: boolean) => void;
}) {
  const backdropPointer = useRef<number | null>(null);
  return (
    <dialog ref={dialog} className="story-dialog" aria-labelledby="story-title"
      onCancel={(event) => { event.preventDefault(); dismiss(false); }}
      onClose={() => dismiss(false)}
      onPointerDown={(event) => {
        backdropPointer.current = onBackdrop(event) ? event.pointerId : null;
      }}
      onPointerUp={(event) => {
        if (backdropPointer.current === event.pointerId && onBackdrop(event)) dismiss(true);
        backdropPointer.current = null;
      }}
      onPointerCancel={() => { backdropPointer.current = null; }}
      onKeyDown={(event) => {
        event.stopPropagation();
        if (event.key !== "Tab") return;
        const focusable = event.currentTarget.querySelectorAll<HTMLElement>("button, [tabindex='0'], a[href]");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}>
      <button type="button" className="story-close" aria-label="Close reader" onClick={(event) => dismiss(event.detail > 0)}>
        <svg className="story-close-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
      {story && (
        <article className="story-paper" data-kind={story.kind} data-no-photo={!story.image || undefined}>
          <div className="story-scroll" tabIndex={0} role="region" aria-labelledby="story-title">
            {story.image && (
              <div className="story-reader-photo">
                <div className="story-reader-image" data-issue={story.kind === "newsletter" ? story.id : undefined}>
                  <Image src={story.image.src} alt={story.image.alt} fill loading="eager" sizes={readerSizes} />
                </div>
              </div>
            )}
            <div className="story-copy">
              <header>
                <h2 id="story-title">{story.title}</h2>
                {story.date && <p className="media-story-date">{story.date}</p>}
              </header>
              <div className="story-prose">
                {(story.paragraphs.length ? story.paragraphs : [story.summary]).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                {story.href && story.kind === "event" && <a href={story.href}>View on LinkedIn</a>}
                {story.href && story.kind === "newsletter" && !story.paragraphs.length && (
                  <a href={story.href}>Read the full story</a>
                )}
              </div>
            </div>
          </div>
        </article>
      )}
    </dialog>
  );
}
