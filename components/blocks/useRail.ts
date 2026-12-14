// The behaviour of a Rail: whether it loops, and the glide itself.

import { useEffect, useRef, useState } from "react";

export type RailOptions = { glide?: boolean; always?: boolean };

/* Pixels per second: slow enough to read a card title as it passes. */
const SPEED = 36;

export function useRail({ glide, always }: RailOptions) {
  const track = useRef<HTMLUListElement>(null);
  const [loop, setLoop] = useState(false);
  const [paused, setPaused] = useState(false);
  const held = useRef({ pointer: false, focus: false });

  // Loop only on a wide screen (any width when `always`), with motion allowed, when one copy of the cards overflows the row.
  useEffect(() => {
    const list = track.current;
    if (!list || !glide) return;
    const wide = window.matchMedia(`${always ? "" : "(min-width: 48rem) and "}(prefers-reduced-motion: no-preference)`);
    const check = () => {
      const originals = list.querySelectorAll<HTMLElement>(":scope > li:not([data-copy])");
      const first = originals[0];
      const last = originals[originals.length - 1];
      setLoop(Boolean(wide.matches && first && last.offsetLeft + last.offsetWidth - first.offsetLeft > list.clientWidth));
    };
    const observer = new ResizeObserver(check);
    observer.observe(list);
    wide.addEventListener("change", check);
    return () => {
      observer.disconnect();
      wide.removeEventListener("change", check);
    };
  }, [glide, always]);

  useEffect(() => {
    const list = track.current;
    if (!list || !loop) return;
    list.querySelectorAll<HTMLElement>("li[data-copy] :is(a, button)").forEach((control) => (control.tabIndex = -1));
    if (paused) return;
    let visible = false;
    const seen = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    seen.observe(list);
    let at = list.scrollLeft;
    let before = 0;
    /* A scroll the glide did not make (a swipe and its momentum, a wheel) gets time to finish. */
    let set = list.scrollLeft;
    let quietUntil = 0;
    let frame = requestAnimationFrame(function step(now) {
      const passed = before ? Math.min(now - before, 64) : 0;
      before = now;
      const copy = list.querySelector<HTMLElement>(":scope > li[data-copy]");
      const first = list.firstElementChild as HTMLElement | null;
      if (Math.abs(list.scrollLeft - set) > 2) quietUntil = now + 1200;
      if (held.current.pointer || held.current.focus || now < quietUntil || !visible || !copy || !first) {
        at = list.scrollLeft;
      } else {
        at = (at + (passed * SPEED) / 1000) % (copy.offsetLeft - first.offsetLeft);
        list.scrollLeft = at;
      }
      set = list.scrollLeft;
      frame = requestAnimationFrame(step);
    });
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
    };
  }, [loop, paused]);

  const set = (part: "pointer" | "focus", value: boolean) => () => void (held.current[part] = value);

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
    onPointerEnter: set("pointer", true),
    onPointerLeave: set("pointer", false),
    onFocus: set("focus", true),
    onBlur: set("focus", false),
  };

  return { track, loop, paused, setPaused, hold };
}
