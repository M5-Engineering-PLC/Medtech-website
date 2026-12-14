// The cover-over motion: each next photograph slides up over the last, which shrinks back a little and dims.

import { useEffect, useRef, useState } from "react";

const clamp = (t: number) => Math.min(Math.max(t, 0), 1);
const ease = (t: number) => t * t * (3 - 2 * t);

export function useCover(count: number) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    /* A short screen, such as a phone on its side, has no room for the frame: it gets the grid. */
    const still = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 32rem)");
    const check = () => setOn(!still.matches && count > 1);
    check();
    still.addEventListener("change", check);
    return () => still.removeEventListener("change", check);
  }, [count]);

  /* The page scroll for one photograph, and how far the stage is into its run. */
  const measure = () => {
    const step = (track.current!.offsetHeight - stage.current!.offsetHeight) / (count - 1);
    const stick = parseFloat(getComputedStyle(stage.current!).top);
    return { step, stick, scrolled: stick - track.current!.getBoundingClientRect().top };
  };

  useEffect(() => {
    const cards = Array.from(stage.current?.querySelectorAll<HTMLElement>(".cover-card") ?? []);
    if (!on) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const { step, scrolled } = measure();
      const k = cards.map((_, i) => (i === 0 ? 1 : clamp((scrolled - (i - 1) * step) / step)));
      cards.forEach((card, i) => {
        const covered = k.slice(i + 1).reduce((sum, value) => sum + value, 0);
        card.style.transform = `translateY(${(1 - ease(k[i])) * 100}%) scale(${1 - 0.05 * Math.min(covered, 3)})`;
        card.style.filter = covered ? `brightness(${1 - 0.12 * Math.min(covered, 2)})` : "";
      });
      setCurrent(Math.min(count - 1, Math.max(0, Math.round(scrolled / step))));
    };
    const queue = () => void (frame ||= requestAnimationFrame(paint));
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    paint();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cards.forEach((card) => card.removeAttribute("style"));
    };
  });

  /* A keyboard visitor's photograph is scrolled into the frame. */
  const reveal = (index: number) => {
    if (!on) return;
    const { step, scrolled } = measure();
    window.scrollBy({ top: index * step - scrolled, behavior: "instant" });
  };

  return { track, stage, on, current, reveal };
}
