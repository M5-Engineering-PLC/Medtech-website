"use client";

/*
  Home hero photographs as a slow cross-fade slider (Drive "Hero page" folder,
  2026-12-10: "I suggest a slider for this home/hero page").

  The 2026-12-04 work order asked for a fast hero, so the first photograph is
  rendered by the server component, the only preloaded image, and passed in
  as `first`. The other
  photographs mount only after the page has loaded and the browser is idle,
  so first paint costs one image, as before.

  Autoplay never starts for visitors who ask for reduced motion, and it stops
  while the pointer or keyboard focus is on the controls. 2026-12-12 (M5): no
  counter and no arrows; one dot per photograph, the current one a bar that
  fills while it shows. Pause stays, because the slides move on their own.
*/

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

import type { Photo } from "@/content/types";
import type { heroSlidesCopy } from "@/content/ui";
import { PhotoFrame } from "@/components/blocks/PhotoFrame";

type Props = {
  first: ReactNode;
  rest: Photo[];
  copy: typeof heroSlidesCopy;
  /** Milliseconds each photograph stays on screen. */
  interval?: number;
};

export function HeroSlides({ first, rest, copy, interval = 6500 }: Props) {
  const total = rest.length + 1;
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    if (total < 2) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(query.matches);
    sync();
    query.addEventListener("change", sync);
    // Safari has no requestIdleCallback; a short timer stands in for it.
    const wake = () => setReady(true);
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle ? window.requestIdleCallback(wake, { timeout: 2500 }) : window.setTimeout(wake, 1200);
    return () => {
      query.removeEventListener("change", sync);
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [total]);

  const running = ready && playing && !hovered && !focused && !calm && total > 1;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((at) => (at + 1) % total), interval);
    return () => window.clearTimeout(timer);
  }, [running, index, interval, total]);

  const show = (at: number) => {
    setReady(true);
    setIndex(at);
  };

  return (
    <>
      <div className="hero-slides" aria-roledescription={total > 1 ? copy.role : undefined} aria-label={total > 1 ? copy.label : undefined}>
        <div className="hero-slide" data-on={index === 0} aria-hidden={index !== 0}>
          {first}
        </div>
        {ready
          ? rest.map((photo, at) => (
              <div key={photo.src} className="hero-slide" data-on={index === at + 1} aria-hidden={index !== at + 1}>
                <PhotoFrame photo={photo} sizes="(min-width: 64rem) 75vw, (max-width: 40rem) 130vw, 100vw" className="absolute inset-0 h-full w-full" />
              </div>
            ))
          : null}
        <div className="hero-shade absolute inset-0" />
        <div aria-hidden="true" className="blueprint-grid hero-grid absolute inset-0" />
      </div>

      {total > 1 ? (
        <div
          className="hero-slide-controls"
          role="group"
          aria-label={copy.controls}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
          }}
        >
          {Array.from({ length: total }, (_, at) => (
            <button
              key={at}
              type="button"
              className="hero-slide-dot"
              aria-label={`${copy.dot}${at + 1}${copy.countSeparator}${total}`}
              aria-current={index === at ? "true" : undefined}
              data-running={index === at && running ? "true" : undefined}
              style={{ "--slide-ms": `${interval}ms` } as CSSProperties}
              onClick={() => show(at)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
          {calm ? null : (
            <button type="button" className="hero-slide-button" aria-label={playing ? copy.pause : copy.play} onClick={() => setPlaying((on) => !on)}>
              <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
            </button>
          )}
        </div>
      ) : null}
    </>
  );
}
