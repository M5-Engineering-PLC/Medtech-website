"use client";

import { useEffect, useState, type RefObject } from "react";

export function useNavScroll(bar: RefObject<HTMLElement | null>) {
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    const timeline = CSS.supports("animation-timeline: scroll()");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let compact = false;
    const onScroll = () => {
      const y = window.scrollY;
      const next = y > (compact ? 16 : 48);
      if (next !== compact) {
        compact = next;
        setCondensed(compact);
      }
      if (timeline || calm.matches) return;
      const range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.current?.style.setProperty("--logo-turn", `${Math.round((window.scrollY / range) * 720)}deg`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [bar]);

  return condensed;
}
