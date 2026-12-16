"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Story = {
  id: string;
  title: string;
  date?: string;
  summary: string;
  image?: { src: string; alt: string };
  href?: string;
};

type Selection = { post: Story; trigger: HTMLButtonElement };

export function NewsletterGrid({ items }: { items: Story[] }) {
  const row = useRef<HTMLDivElement>(null);
  const [selection, select] = useState<Selection>();
  const [position, setPosition] = useState({ start: true, end: false });

  useEffect(() => {
    const shelf = row.current!;
    function measure() {
      const { scrollLeft, clientWidth, scrollWidth } = shelf;
      const remaining = scrollWidth - clientWidth - scrollLeft;
      const start = scrollLeft <= 1;
      const end = remaining <= 1;
      setPosition((prev) => prev.start === start && prev.end === end ? prev : { start, end });
      shelf.parentElement!.style.setProperty("--read", String(end ? 1 : (scrollLeft + clientWidth) / scrollWidth));
    }
    const observer = new ResizeObserver(measure);
    observer.observe(shelf);
    if (shelf.firstElementChild) observer.observe(shelf.firstElementChild);
    shelf.addEventListener("scroll", measure);
    return () => {
      observer.disconnect();
      shelf.removeEventListener("scroll", measure);
    };
  }, []);

  function step(direction: number) {
    const shelf = row.current!;
    const covers = Array.from(shelf.children, (child) => (child as HTMLElement).offsetLeft);
    if (direction < 0) covers.reverse();
    const next = covers.find((x) => (x - shelf.scrollLeft) * direction > 1);
    shelf.scrollTo({ left: next ?? (direction > 0 ? shelf.scrollWidth : 0) });
  }

  return (
    <div className="bookshelf" role="group" aria-label="Newsletters" aria-roledescription="carousel">
      <button className="book-control book-prev" disabled={position.start}
        aria-label="Previous newsletter" onClick={() => step(-1)}>
        <Arrow back />
      </button>
      <div className="book-track" ref={row}>
        {items.map((post) => (
          <button key={post.id} className="book" aria-haspopup="dialog"
            onClick={(event) => select({ post, trigger: event.currentTarget })}>
            <span className="book-cover" aria-hidden="true">
              {post.image ? (
                <Image src={post.image.src} alt="" fill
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
      <Reader selection={selection} />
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

function Reader({ selection }: { selection?: Selection }) {
  const ref = useRef<HTMLDialogElement>(null);
  const post = selection?.post;

  useLayoutEffect(() => {
    if (!selection) return;
    const dialog = ref.current!;
    const { trigger } = selection;
    trigger.focus({ preventScroll: true });
    const cover = trigger.firstElementChild!.getBoundingClientRect();
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.style.setProperty("--origin-x", `${cover.left + cover.width / 2 - dialog.offsetLeft}px`);
    dialog.style.setProperty("--origin-y", `${cover.top + cover.height / 2 - dialog.offsetTop}px`);
  }, [selection]);

  return (
    <dialog ref={ref} className="book-reader" aria-labelledby="reader-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      {post && (
        <article>
          <button className="book-control book-close" aria-label="Close reader" onClick={() => ref.current?.close()}>
            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          {post.image && (
            <Image src={post.image.src} alt={post.image.alt} width={960} height={600}
              sizes="(min-width: 640px) 608px, 100vw" />
          )}
          <div className="reader-copy">
            {post.date && <p className="book-date">{post.date}</p>}
            <h3 id="reader-title">{post.title}</h3>
            <p>{post.summary}</p>
            {post.href && <Link href={post.href}>Read the full story <Arrow /></Link>}
          </div>
        </article>
      )}
    </dialog>
  );
}
