"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type Story = { id: string; title: string; date?: string; summary: string; image?: { src: string; alt: string }; href?: string };
type Selection = { post: Story; trigger: HTMLButtonElement };

export function NewsletterGrid({ items }: { items: Story[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [selection, select] = useState<Selection>();
  const move = useCallback((step: number) => setActive((current) => (current + step + items.length) % items.length), [items.length]);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    let frame = 0;
    let position = active;
    let target = active;
    let previous = performance.now();
    const render = (now: number) => {
      const dt = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      position += (target - position) * (1 - Math.exp(-5.2 * dt));
      if (Math.abs(target - position) < 0.001) position = target;
      node.style.setProperty("--shelf-position", String(position));
      if (position !== target) frame = requestAnimationFrame(render);
    };
    node.style.setProperty("--shelf-position", String(active));
    target = active;
    frame = requestAnimationFrame(render);
    return () => { cancelAnimationFrame(frame); };
  }, [active]);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    let wheel = 0;
    const key = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY) && Math.abs(event.deltaX) > 15) {
        event.preventDefault(); wheel += event.deltaX;
        if (Math.abs(wheel) > 60) { move(wheel > 0 ? 1 : -1); wheel = 0; }
      }
    };
    node.addEventListener("keydown", key); node.addEventListener("wheel", onWheel, { passive: false });
    return () => { node.removeEventListener("keydown", key); node.removeEventListener("wheel", onWheel); };
  }, [move]);

  return <div className="bookshelf" id="newsletter-shelf" ref={root} data-active={active} role="group" aria-label="Newsletters" aria-roledescription="carousel" tabIndex={0}>
    <button type="button" className="book-control book-prev" aria-label="Previous newsletter" onClick={() => move(-1)}><Arrow back /></button>
    <div className="book-track" aria-live="off">{items.map((post, index) => {
      const offset = ((index - active + items.length + items.length / 2) % items.length) - items.length / 2;
      return <button type="button" key={post.id} className="book" style={{ "--book-offset": offset } as React.CSSProperties} aria-label={`${post.title}${post.date ? `, ${post.date}` : ""}`} aria-haspopup="dialog" onClick={(event) => index === active ? select({ post, trigger: event.currentTarget }) : setActive(index)}>
        <span className="book-cuboid"><span className="book-spine">{post.title}<small>{post.date}</small></span><span className="book-cover">{post.image ? <Image src={post.image.src} alt="" fill sizes="(min-width: 800px) 260px, 60vw" /> : <span>{post.title}</span>}</span></span>
      </button>;
    })}</div>
    <button type="button" className="book-control book-next" aria-label="Next newsletter" onClick={() => move(1)}><Arrow /></button>
    <div className="book-caption" aria-live="polite"><span key={active}><strong>{items[active]?.title}</strong>{items[active]?.date && <small>{items[active].date}</small>}</span></div>
    <Reader selection={selection} />
  </div>;
}

function Arrow({ back = false }: { back?: boolean }) { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path transform={back ? "rotate(180 12 12)" : undefined} d="M4 12h16m-7-7 7 7-7 7" /></svg>; }

function Reader({ selection }: { selection?: Selection }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!selection) return;
    const dialog = ref.current!;
    const bounds = selection.trigger.getBoundingClientRect();
    dialog.style.setProperty("--origin-x", `${bounds.left + bounds.width / 2}px`);
    dialog.style.setProperty("--origin-y", `${bounds.top + bounds.height / 2}px`);
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, [selection]);
  const post = selection?.post;
  return <dialog ref={ref} className="book-reader" aria-labelledby="reader-title" onClose={() => selection?.trigger.focus({ preventScroll: true })} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
    {post && <article className="reader-sheet"><button type="button" className="book-control book-close" aria-label="Close reader" onClick={() => ref.current?.close()}>×</button>{post.image && <Image src={post.image.src} alt={post.image.alt} width={960} height={600} sizes="(min-width: 640px) 608px, 100vw" />}<div className="reader-copy">{post.date && <p className="book-date">{post.date}</p>}<h3 id="reader-title">{post.title}</h3><p>{post.summary}</p>{post.href && <Link href={post.href}>Read the full story <Arrow /></Link>}</div></article>}
  </dialog>;
}
