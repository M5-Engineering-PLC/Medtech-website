// The behaviour of a Rail: whether it loops, and the glide itself.

import { useEffect, useRef, useState } from "react";

export type RailOptions = { glide?: boolean; always?: boolean; narrow?: boolean };

/* Pixels per second: slow enough to read a card title as it passes. */
const SPEED = 26;

export function useRail({ glide, always, narrow }: RailOptions) {
  const track = useRef<HTMLUListElement>(null);
  const [loop, setLoop] = useState(false);
  const [paused, setPaused] = useState(false);
  const held = useRef({ pointer: false, focus: false, touch: false });

  // Loop only for the configured viewport, with motion allowed, and when the row overflows.
  useEffect(() => {
    const list = track.current;
    if (!list || !glide) return;
    const motion = window.matchMedia(`${always ? "" : narrow ? "(width < 48rem) and " : "(min-width: 48rem) and "}(prefers-reduced-motion: no-preference)`);
    const check = () => {
      const originals = list.querySelectorAll<HTMLElement>(":scope > li:not([data-copy])");
      const first = originals[0];
      const last = originals[originals.length - 1];
      setLoop(Boolean(motion.matches && first && last.offsetLeft + last.offsetWidth - first.offsetLeft > list.clientWidth));
    };
    const observer = new ResizeObserver(check);
    observer.observe(list);
    motion.addEventListener("change", check);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", check);
    };
  }, [glide, always, narrow]);

  useEffect(() => {
    const list = track.current;
    if (!list || !loop) return;
    list.querySelectorAll<HTMLElement>("li[data-copy] :is(a, button)").forEach((control) => (control.tabIndex = -1));
    if (paused) return;
    const copy = list.querySelector<HTMLElement>(":scope > li[data-copy]");
    const first = list.firstElementChild as HTMLElement | null;
    if (!copy || !first) return;

    let at = list.scrollLeft;
    let before = 0;
    let set = list.scrollLeft;
    let quietUntil = 0;
    let frame = 0;

    function step(now: number) {
      if (!list || !copy || !first) return;
      const passed = before ? Math.min(now - before, 64) : 0;
      before = now;
      const distance = copy.offsetLeft - first.offsetLeft;
      if (Math.abs(list.scrollLeft - set) > 2) quietUntil = now + 1600;
      if (held.current.pointer || held.current.touch || held.current.focus || now < quietUntil || distance <= 0) {
        at = list.scrollLeft;
      } else {
        at = (at + (passed * SPEED) / 1000) % distance;
        list.scrollLeft = at;
      }
      set = list.scrollLeft;
      frame = requestAnimationFrame(step);
    }

    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      before = 0;
      at = set = list.scrollLeft;
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    }, { threshold: .45 });
    seen.observe(list);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
    };
  }, [loop, paused]);

  /* A click on a copy acts as one on its original, so a dialog hands focus back to a card that can be reached. */
  const toOriginal = (event: React.MouseEvent<HTMLUListElement>) => {
    const copy = (event.target as HTMLElement).closest("li[data-copy]");
    if (!copy) return;
    const items = Array.from(event.currentTarget.children);
    const original = items[items.indexOf(copy) - items.length / 2];
    original?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
  };
  const hold = {
    onClickCapture: toOriginal,
    onPointerEnter: () => { held.current.pointer = true; },
    onPointerLeave: () => { held.current.pointer = false; },
    onTouchStart: () => { held.current.touch = true; },
    onTouchEnd: () => { held.current.touch = false; },
    onTouchCancel: () => { held.current.touch = false; },
    onFocus: () => { held.current.focus = true; },
    onBlur: () => { held.current.focus = false; },
  };

  return { track, loop, paused, setPaused, hold };
}
