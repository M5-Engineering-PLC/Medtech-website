"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { useStoryReader } from "@/components/media/StoryReaderProvider";
import type { StoryCaption } from "@/lib/media-stories";
import { useShelf } from "./useShelf";

export function NewsletterGrid({ items }: { items: StoryCaption[] }) {
  const row = useRef<HTMLDivElement>(null);
  const open = useStoryReader();
  const { current, step, gestures } = useShelf(row, items);
  const half = Math.floor(items.length / 2);

  return (
    <div className="bookshelf" role="group" aria-label="Newsletters" aria-roledescription="carousel">
      <button className="book-control book-prev"
        aria-label="Previous newsletter" onClick={(event) => step(-1, !event.detail)}>
        <Arrow back />
      </button>
      <div className="book-window">
        <div className="book-track" ref={row} {...gestures} onKeyDown={(event) => {
          const index = Array.from(event.currentTarget.children).indexOf(event.target as Element);
          const delta = { ArrowRight: index + 1 - current, ArrowLeft: index - 1 - current, Home: -current, End: items.length - 1 - current }[event.key];
          if (delta === undefined) return;
          event.preventDefault();
          step(delta, true).focus({ preventScroll: true });
        }}>
          {items.map((post, index) => (
            <button key={post.id} className="book" aria-haspopup="dialog" data-issue={post.id}
              tabIndex={index === current ? 0 : -1}
              style={{ "--slot": (index - current + half + items.length) % items.length - half } as CSSProperties}
              onClick={(event) => {
                const trigger = event.currentTarget;
                open(post.id, trigger, post.image && event.detail > 0 ? trigger.querySelector<HTMLElement>(".book-cover") : null);
              }}>
              <span className="book-cover" aria-hidden="true">
                {post.image ? (
                  <Image draggable={false} src={post.image.src} alt="" fill
                    sizes="(min-width: 1248px) 242px, (min-width: 1024px) 20vw, (min-width: 832px) 25vw, (min-width: 640px) 34vw, (min-width: 425px) 304px, 73vw" />
                ) : (
                  <Image className="book-mark" draggable={false} src="/brand/medtech-mark.png" alt="" fill sizes="10rem" />
                )}
              </span>
              <span className="book-title">{post.title}</span>
              {post.date && <span className="book-date">{post.date}</span>}
            </button>
          ))}
        </div>
      </div>
      <button className="book-control book-next"
        aria-label="Next newsletter" onClick={(event) => step(1, !event.detail)}>
        <Arrow />
      </button>
      <span className="sr-only" aria-live="polite">{items[current]?.title}</span>
    </div>
  );
}

function Arrow({ back = false }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path transform={back ? "rotate(180 12 12)" : undefined} d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}
