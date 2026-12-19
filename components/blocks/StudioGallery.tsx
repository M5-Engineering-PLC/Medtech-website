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
  const [start, setStart] = useState(0);
  const [moving, setMoving] = useState(false);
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

  useEffect(() => {
    if (!running || moving) return;
    const timer = setTimeout(() => setMoving(true), 4000);
    return () => clearTimeout(timer);
  }, [running, moving, start]);

  function changeSet(direction: number) {
    setMoving(false);
    setStart((current) => (current + direction * count + photos.length) % photos.length);
  }

  function togglePlayback() {
    setMoving(false);
    setPaused(!paused);
  }

  if (!count) return null;
  return (
    <section className="studio-gallery" ref={root} aria-label={title}>
      {marquee ? <StudioMarquee photos={photos} running={visible && !reduce} title={title} /> : (
        <div className="studio-grid" data-moving={moving && running || undefined}>
          {photos.slice(0, count).map((_, index) => (
            <div className="studio-tile" key={index}>
              <div className="studio-push" onTransitionEnd={index === count - 1 ? (event) => {
                if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
                if (!moving || !running) return;
                changeSet(1);
              } : undefined}>
                {[0, ...(running ? [count] : [])].map((offset) => {
                  const photo = photos[(start + index + offset) % photos.length];
                  return (
                    <div key={photo.src} aria-hidden={offset > 0}>
                      <Image src={photo.src} alt={photo.alt} fill sizes={index === 0 ? "(max-width: 40rem) 94vw, 46vw" : "(max-width: 40rem) 46vw, 23vw"}
                        loading={visible ? "eager" : "lazy"} draggable={false} />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
      {!marquee && hasMore && (
        <div className="studio-gallery-controls">
          <button type="button" onClick={() => changeSet(-1)}>{controls.previous}</button>
          {!reduce && <button type="button" onClick={togglePlayback}>{paused ? controls.play : controls.pause}</button>}
          <button type="button" onClick={() => changeSet(1)}>{controls.next}</button>
        </div>
      )}
    </section>
  );
}
