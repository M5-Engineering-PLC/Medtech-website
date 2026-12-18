"use client";

import { focalStyle } from "@/components/blocks/focal";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { NavItem, Photo } from "@/content/types";
import { heroSlideDuration, useHeroSlideTimer } from "./useHeroSlideTimer";

const portraitQuery = "(max-width: 50rem), (orientation: portrait)";
const slideStyle = { "--hero-slide-duration": `${heroSlideDuration}ms` } as CSSProperties;
type Props = {
  title: string;
  slides: Photo[];
  portrait: Photo;
  primary: NavItem;
  secondary: NavItem;
  slideCopy: { controls: string; dot: string; countSeparator: string; pause: string; play: string };
};

export function HomeHero({ title, slides, portrait, primary, secondary, slideCopy }: Props) {
  const [frame, setFrame] = useState({ active: 0, previous: 0 });
  const [mounted, setMounted] = useState([0]);
  const [selection, setSelection] = useState(0);
  const [warmed, setWarmed] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const requested = useRef(0);
  const ready = useRef(new Set<number>());
  const mobile = getImageProps({ src: portrait.src, alt: portrait.alt, fill: true, sizes: "100vw" }).props;

  const show = useCallback((index: number) => {
    if (requested.current !== index) return;
    setFrame((current) => current.active === index ? current : { active: index, previous: current.active });
  }, []);

  const choose = useCallback((index: number) => {
    requested.current = index;
    setSelection(index);
    if (ready.current.has(index) || index === 0) show(index);
    setMounted((current) => current.includes(index) ? current : [...current, index]);
  }, [show]);

  useEffect(() => {
    if (slides.length < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);
    const updateVisibility = () => setHidden(document.visibilityState === "hidden");
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);

    const warm = () => {
      setMounted(slides.map((_, index) => index));
      setWarmed(true);
    };
    const hasIdleCallback = typeof window.requestIdleCallback === "function";
    const idle = hasIdleCallback
      ? window.requestIdleCallback(warm, { timeout: 2500 })
      : window.setTimeout(warm, 1200);
    return () => {
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
      if (hasIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [slides]);

  const autoplay = warmed && !reducedMotion && slides.length > 1;
  const running = autoplay && playing && !hovered && !focused && !hidden;
  useHeroSlideTimer(running, selection, slides.length, choose);

  return (
    <section className="liquid-hero pull-under-nav">
      {mounted.map((index) => {
        const photo = slides[index];
        const active = frame.active === index;
        const layer = active ? "active" : frame.previous === index ? "previous" : undefined;
        return (
          <picture key={photo.src} className="hero-photo" data-layer={layer} data-fading={active && frame.active !== frame.previous || undefined} style={focalStyle(photo)}>
            {index === 0 && <source media={portraitQuery} srcSet={mobile.srcSet} sizes={mobile.sizes} />}
            <Image
              src={photo.src} alt={active ? photo.alt : ""} fill sizes="100vw"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              onLoad={() => {
                ready.current.add(index);
                show(index);
              }}
              onError={() => setMounted((current) => index === 0 ? current : current.filter((item) => item !== index))}
            />
          </picture>
        );
      })}
      <div className="hero-foreground">
        <div className="home-hero-content">
          <h1 className="story-heading">{title}</h1>
          <div className="liquid-actions">
            {[primary, secondary].map((item) => (
              <Link className="liquid-pill" key={item.href} href={item.href}>
                {item.label}<span aria-hidden="true">&rarr;</span>
              </Link>
            ))}
          </div>
        </div>
        {slides.length > 1 && (
          <div role="group" aria-label={slideCopy.controls} className="hero-slide-controls" style={slideStyle}
            onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)}
            onFocus={(event) => setFocused(event.target.matches(":focus-visible"))} onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
            }}>
            {slides.map((option, index) => (
              <button key={option.src} type="button" className="hero-slide-dot"
                aria-current={index === frame.active || undefined}
                data-progress={index === selection && autoplay || undefined}
                data-running={index === selection && running || undefined}
                aria-label={`${slideCopy.dot}${index + 1}${slideCopy.countSeparator}${slides.length}`}
                onClick={() => choose(index)}>
                <span aria-hidden="true" />
              </button>
            ))}
            {!reducedMotion && (
              <button type="button" className="hero-slide-button" aria-label={playing ? slideCopy.pause : slideCopy.play}
                onClick={() => {
                  if (!playing) setFocused(false);
                  setPlaying(!playing);
                }}>
                <span aria-hidden="true">{playing ? "❚❚" : "▶\uFE0E"}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
