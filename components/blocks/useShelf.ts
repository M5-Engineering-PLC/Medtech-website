import { useEffect, useRef, useState, type RefObject } from "react";

export function useShelf(row: RefObject<HTMLDivElement | null>) {
  const destination = useRef<number | null>(null);
  const [position, setPosition] = useState({ start: true, end: false });

  useEffect(() => {
    const shelf = row.current!;
    const desktop = matchMedia("(min-width: 64rem) and (prefers-reduced-motion: no-preference)");
    let previous = shelf.scrollLeft;
    let lead = -1;
    function measure() {
      const { scrollLeft, clientWidth, scrollWidth } = shelf;
      const cards = shelf.children;
      if (desktop.matches && cards.length > 1) {
        const stride = (cards[1] as HTMLElement).getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
        if (stride > 0) {
          const progress = scrollLeft / stride;
          const index = Math.round(progress);
          const direction = Math.sign(scrollLeft - previous);
          if (lead !== index) {
            if (lead >= 0) cards[lead]?.removeAttribute("data-lead");
            if (direction) shelf.style.setProperty("--travel", String(direction));
            cards[index]?.setAttribute("data-lead", "");
            lead = index;
          }
          // The cover turns through the glide, settling flat at each snap point.
          const distance = Math.abs(progress - index);
          const turn = distance < .005 ? 0 : direction * Math.sin(Math.PI * distance);
          if (direction || !distance) shelf.style.setProperty("--turn", String(turn));
        }
      } else if (lead >= 0) {
        cards[lead]?.removeAttribute("data-lead");
        shelf.style.removeProperty("--turn");
        shelf.style.removeProperty("--travel");
        lead = -1;
      }
      previous = scrollLeft;
      const remaining = scrollWidth - clientWidth - scrollLeft;
      const start = scrollLeft <= 1;
      const end = remaining <= 1;
      setPosition((prev) => prev.start === start && prev.end === end ? prev : { start, end });
      shelf.parentElement!.style.setProperty("--read", String(end ? 1 : (scrollLeft + clientWidth) / scrollWidth));
    }
    function release() { destination.current = null; }
    const inputs = ["wheel", "pointerdown", "keydown", "scrollend"];
    inputs.forEach((name) => shelf.addEventListener(name, release, { passive: true }));
    const observer = new ResizeObserver(measure);
    observer.observe(shelf);
    desktop.addEventListener("change", measure);
    if (shelf.firstElementChild) observer.observe(shelf.firstElementChild);
    shelf.addEventListener("scroll", measure);
    return () => {
      inputs.forEach((name) => shelf.removeEventListener(name, release));
      observer.disconnect();
      desktop.removeEventListener("change", measure);
      shelf.removeEventListener("scroll", measure);
    };
  }, [row]);

  function step(direction: number) {
    const shelf = row.current!;
    const covers = Array.from(shelf.children, (child) => (child as HTMLElement).offsetLeft);
    if (direction < 0) covers.reverse();
    const from = destination.current ?? shelf.scrollLeft;
    const end = shelf.scrollWidth - shelf.clientWidth;
    const next = covers.find((x) => (x - from) * direction > 1);
    destination.current = Math.min(end, next ?? (direction > 0 ? end : 0));
    shelf.scrollTo({ left: destination.current });
  }

  return { position, step };
}
