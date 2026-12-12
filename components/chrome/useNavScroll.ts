"use client";

/*
  Scroll state for the bar. Returns whether the island is condensed (revamp
  config `navShrink`) and whether it steps aside: on the way down, past the
  first screen, the bar slides up; any scroll up brings it back (2026-12-12). Where CSS scroll timelines are missing, it also turns
  the logo badge: two turns over the length of the page, set as --logo-turn
  on the bar (see .logo-spin in globals.css).
*/

import { useEffect, useState, type RefObject } from "react";

export function useNavScroll(bar: RefObject<HTMLElement | null>) {
  const [condensed, setCondensed] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timeline = CSS.supports("animation-timeline: scroll()");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setCondensed(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > window.innerHeight * 0.8);
        last = y;
      }
      if (timeline || calm.matches) return;
      const range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.current?.style.setProperty("--logo-turn", `${Math.round((window.scrollY / range) * 720)}deg`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [bar]);

  return { condensed, hidden };
}
