import { useEffect, useRef } from "react";

export const heroSlideDuration = 6500;

export function useHeroSlideTimer(running: boolean, selection: number, count: number, choose: (index: number) => void) {
  const clock = useRef({ selection, remaining: heroSlideDuration });

  useEffect(() => {
    if (clock.current.selection !== selection) {
      clock.current = { selection, remaining: heroSlideDuration };
    }
    if (!running) return;

    const slide = clock.current;
    const started = performance.now();
    const timeout = window.setTimeout(() => choose((selection + 1) % count), slide.remaining);
    return () => {
      window.clearTimeout(timeout);
      slide.remaining = Math.max(0, slide.remaining - (performance.now() - started));
    };
  }, [choose, count, running, selection]);
}
