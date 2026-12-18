"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Photo } from "@/content/types";

// Obsidian UI draggable marquee, with native pointer capture and frame-time friction.
export function StudioMarquee({ photos, running, title }: { photos: Photo[]; running: boolean; title: string }) {
  const track = useRef<HTMLDivElement>(null);
  const offset = useRef(0);

  useEffect(() => {
    const strip = track.current;
    const viewport = strip?.parentElement;
    if (!running || !strip || !viewport) return;
    let width = strip.getBoundingClientRect().width / 2;
    const resize = new ResizeObserver(() => { width = strip.getBoundingClientRect().width / 2; });
    resize.observe(strip);
    let drag: PointerEvent | undefined;
    let velocity = 0;
    let previous = performance.now();
    let frame: number;
    function advance(delta: number) {
      if (!strip || !width) return;
      offset.current = ((offset.current + delta) % width + width) % width;
      strip.style.transform = `translate3d(${-offset.current}px,0,0)`;
    }
    function tick(now: number) {
      const elapsed = Math.min(50, now - previous);
      previous = now;
      if (!drag) {
        advance((velocity + (viewport?.matches(":focus-visible") ? 0 : 0.06)) * elapsed);
        velocity *= Math.pow(0.975, elapsed / (1000 / 60));
      }
      frame = requestAnimationFrame(tick);
    }
    function press(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      viewport?.setPointerCapture(event.pointerId);
      drag = event;
      velocity = 0;
    }
    function move(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const dx = drag.clientX - event.clientX;
      advance(dx);
      velocity = Math.max(-3.6, Math.min(3.6, dx / Math.max(1, event.timeStamp - drag.timeStamp)));
      drag = event;
    }
    function release(event: PointerEvent) {
      if (!drag || event.pointerId !== drag.pointerId) return;
      if (event.timeStamp - drag.timeStamp > 100 || event.type === "pointercancel") velocity = 0;
      drag = undefined;
    }
    function step(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      velocity = 0;
      advance((event.key === "ArrowLeft" ? -1 : 1) * width / photos.length);
    }
    frame = requestAnimationFrame(tick);
    const events = { pointerdown: press, pointermove: move, lostpointercapture: release, pointercancel: release };
    for (const [type, handler] of Object.entries(events)) viewport.addEventListener(type, handler as EventListener);
    viewport.addEventListener("keydown", step);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      for (const [type, handler] of Object.entries(events)) viewport.removeEventListener(type, handler as EventListener);
      viewport.removeEventListener("keydown", step);
    };
  }, [running, photos.length]);

  return (
    <div className="studio-marquee" tabIndex={0} role="region" aria-label={title}>
      <div ref={track}>
        {[false, true].map((duplicate) => (
          <div key={String(duplicate)} aria-hidden={duplicate}>
            {photos.map((photo) => (
              <div key={photo.src}>
                <Image src={photo.src} alt={photo.alt} fill draggable={false} loading="eager" sizes="(max-width: 40rem) 74vw, 34vw" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
