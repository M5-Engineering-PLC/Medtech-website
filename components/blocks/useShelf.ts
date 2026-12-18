import { useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from "react";

import { milliseconds, token } from "@/components/media/story-flight";

type Drag = { x: number; y: number; offset: number; start?: number };

function cardStride(track: HTMLElement) {
  return track.getBoundingClientRect().width * parseFloat(getComputedStyle(track).getPropertyValue("--stride")) / 100;
}

export function useShelf(row: RefObject<HTMLDivElement | null>, items: readonly { id: string }[]) {
  const [selectedId, select] = useState(items[0]?.id);
  const current = items.findIndex(({ id }) => id === selectedId);
  const drag = useRef<Drag | null>(null);
  const glide = useRef<Animation | null>(null);
  const travel = useRef(0);

  function step(delta: number, snap = false) {
    const track = row.current!;
    const stride = cardStride(track);
    const offset = track.getBoundingClientRect().left - track.parentElement!.getBoundingClientRect().left;
    glide.current?.cancel();
    track.style.removeProperty("transform");
    travel.current = snap ? 0 : offset + delta * stride;
    const index = ((current + delta) % items.length + items.length) % items.length;
    select(items[index].id);
    if (index === current) animate(track);
    return track.children[index] as HTMLButtonElement;
  }

  function animate(track: HTMLElement) {
    if (!travel.current || matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)").matches) return;
    glide.current = track.animate([{ transform: `translateX(${travel.current}px)` }, { transform: "none" }], {
      duration: milliseconds(token("--motion-glide")),
      easing: token("--ease-out-expo"),
    });
  }

  useLayoutEffect(() => {
    const track = row.current!;
    animate(track);
    const settle = () => glide.current?.cancel();
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change", settle);
    window.addEventListener("resize", settle);
    return () => {
      settle();
      motion.removeEventListener("change", settle);
      window.removeEventListener("resize", settle);
    };
  }, [current, row]);

  function finish(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    drag.current = null;
    if (!gesture?.offset) return;
    const stride = cardStride(event.currentTarget);
    step(event.type === "pointercancel" ? 0 : -Math.round(gesture.offset / stride + Math.sign(gesture.offset) * .3));
  }

  const gestures = {
    onPointerDown(event: PointerEvent<HTMLDivElement>) {
      if (event.button === 0 && event.isPrimary) drag.current = { x: event.clientX, y: event.clientY, offset: 0 };
    },
    onPointerMove(event: PointerEvent<HTMLDivElement>) {
      const gesture = drag.current;
      if (!gesture || !event.isPrimary || !event.buttons) return;
      const dx = event.clientX - gesture.x;
      if (!gesture.offset && Math.abs(dx) < 8) return;
      if (!gesture.offset && Math.abs(dx) < Math.abs(event.clientY - gesture.y)) {
        drag.current = null;
        return;
      }
      const track = event.currentTarget;
      track.setPointerCapture(event.pointerId);
      gesture.start ??= track.getBoundingClientRect().left - track.parentElement!.getBoundingClientRect().left;
      glide.current?.cancel();
      const limit = track.clientWidth;
      gesture.offset = Math.max(-limit, Math.min(limit, gesture.start + dx));
      track.style.transform = `translateX(${gesture.offset}px)`;
    },
    onPointerUp: finish,
    onPointerCancel: finish,
  };
  return { current, step, gestures };
}
