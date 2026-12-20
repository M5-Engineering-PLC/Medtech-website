"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/types";
import { StudioMarquee } from "./StudioMarquee";

export type Gallery = {
  title: string;
  photos: Photo[];
  controls: { previous: string; next: string; pause: string; play: string };
};

export function StudioGallery({ photos, title, controls }: Gallery) {
  const root = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [marquee, setMarquee] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [{ start, previous }, setFrame] = useState({ start: 0, previous: 0 });
  const [requested, setRequested] = useState(0);
  const [loaded, setLoaded] = useState<Set<string>>(() => new Set());
  const [paused, setPaused] = useState(false);
  const count = Math.min(5, photos.length);
  const hasMore = photos.length > count;
  const running = visible && !reduce && !marquee && !paused && hasMore;

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    function sync() {
      setMarquee(document.documentElement.dataset.vStudioPhotos === "marquee");
      setReduce(motion.matches);
      setVisible(inView && !document.hidden);
    }
    const variants = new MutationObserver(sync);
    variants.observe(document.documentElement, { attributeFilter: ["data-v-studio-photos"] });
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.55;
      sync();
    }, { threshold: 0.55 });
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    sync();
    return () => {
      variants.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  const next = (requested + count) % photos.length;
  const waiting = requested !== start;
  const target = waiting ? requested : next;
  const ready = photos.slice(0, count).every((_, i) => loaded.has(photos[(target + i) % photos.length].src));

  useEffect(() => {
    if (waiting && ready) {
      const frame = requestAnimationFrame(() => setFrame({ start: requested, previous: reduce ? requested : start }));
      return () => cancelAnimationFrame(frame);
    }
    if (!running || waiting) return;
    const timer = setTimeout(() => setRequested(next), 4000);
    return () => clearTimeout(timer);
  }, [running, waiting, ready, requested, next, reduce, start]);

  function changeSet(direction: number) {
    setRequested((current) => (current + direction * count + photos.length) % photos.length);
  }

  const fading = !reduce && previous !== start;
  const layers = [start, ...(fading ? [previous] : waiting || running ? [target] : [])];
  if (!count) return null;
  return (
    <section className="studio-gallery" ref={root} aria-label={title}>
      {marquee ? <StudioMarquee photos={photos} running={visible && !reduce} title={title} /> : (
        <div className="studio-grid">
          {photos.slice(0, count).map((_, index) => (
            <div className="studio-tile" key={index}>
              {layers.map((offset) => {
                const photo = photos[(offset + index) % photos.length];
                const active = offset === start;
                return (
                  <div key={photo.src} className="hero-photo" data-layer={active ? "active" : fading ? "previous" : undefined}
                    data-fading={active && fading || undefined}
                    onAnimationEnd={active && !index ? () => setFrame({ start, previous: start }) : undefined}>
                    <Image src={photo.src} alt={active ? photo.alt : ""} fill
                      sizes={index === 0 ? "(max-width: 40rem) 94vw, 46vw" : "(max-width: 40rem) 46vw, 23vw"}
                      loading={visible || waiting ? "eager" : "lazy"} draggable={false}
                      onLoad={() => setLoaded((current) => new Set(current).add(photo.src))} />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
      {!marquee && hasMore && (
        <div className="studio-gallery-controls">
          <button type="button" onClick={() => changeSet(-1)}>{controls.previous}</button>
          {!reduce && <button type="button" onClick={() => setPaused(!paused)}>{paused ? controls.play : controls.pause}</button>}
          <button type="button" onClick={() => changeSet(1)}>{controls.next}</button>
        </div>
      )}
    </section>
  );
}
