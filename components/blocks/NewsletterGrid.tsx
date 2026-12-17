"use client";

import Image from "next/image";
import { useRef } from "react";
import { useStoryReader } from "@/components/media/StoryReaderProvider";
import { useShelf } from "./useShelf";

type Story = {
  id: string;
  title: string;
  date?: string;
  summary: string;
  image?: { src: string; alt: string };
  href?: string;
};

export function NewsletterGrid({ items }: { items: Story[] }) {
  const row = useRef<HTMLDivElement>(null);
  const open = useStoryReader();
  const { position, step } = useShelf(row);

  return (
    <div className="bookshelf" role="group" aria-label="Newsletters" aria-roledescription="carousel">
      <button className="book-control book-prev" disabled={position.start}
        aria-label="Previous newsletter" onClick={() => step(-1)}>
        <Arrow back />
      </button>
      <div className="book-track" ref={row} onKeyDown={(event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const book = event.target as HTMLElement;
        const next = event.key === "ArrowRight" ? book.nextElementSibling : book.previousElementSibling;
        if (next instanceof HTMLElement) {
          next.focus({ preventScroll: true });
          next.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
      }}>
        {items.map((post) => (
          <button key={post.id} className="book" aria-haspopup="dialog"
            onClick={(event) => {
              const trigger = event.currentTarget;
              open(post.id, trigger, event.detail > 0 ? trigger.querySelector<HTMLElement>(".book-cover") : null);
            }}>
            <span className="book-cover" aria-hidden="true">
              {post.image ? (
                <Image unoptimized loading="lazy" src={post.image.src} alt="" fill
                  sizes="(min-width: 1248px) 242px, (min-width: 1024px) 20vw, (min-width: 832px) 25vw, (min-width: 640px) 34vw, (min-width: 425px) 304px, 73vw" />
              ) : post.title}
            </span>
            <span className="book-title">{post.title}</span>
            {post.date && <span className="book-date">{post.date}</span>}
          </button>
        ))}
      </div>
      <button className="book-control book-next" disabled={position.end}
        aria-label="Next newsletter" onClick={() => step(1)}>
        <Arrow />
      </button>
      <span className="book-progress" aria-hidden="true" />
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
