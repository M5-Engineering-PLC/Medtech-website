"use client";

// One delegated listener for every `.pluck` link: a moving mouse plucks the line at the pointer, leaving
// releases it, a tap rings it out. Keyboard focus needs no script. Renders nothing.

import { useEffect } from "react";

const MS_PER_PX = 13;
const MIN_MS = 400;
const MAX_MS = 1200;
const TOUCH_GRACE_MS = 50;

export function PluckScript() {
  useEffect(() => {
    const root = document.documentElement;
    const onKeyDown = () => { root.dataset.input = "keyboard"; };
    const onPointerDown = () => { root.dataset.input = "pointer"; };
    const timers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();
    let armed: HTMLElement | null = null;
    let last: { x: number; y: number } | undefined;
    let touchedAt = -Infinity;
    const recentTouch = () => performance.now() - touchedAt < TOUCH_GRACE_MS;
    const linkOf = (target: EventTarget | null) => (target instanceof Element ? target.closest<HTMLElement>(".pluck") : null);

    function pluck(link: HTMLElement, clientX: number) {
      const line = link.querySelector<SVGElement>(".pluck-line");
      const path = line?.querySelector("path");
      if (!line || !path) return;
      const box = line.getBoundingClientRect();
      if (!box.width) return;
      const x = Math.min(Math.max(((clientX - box.left) / box.width) * 100, 15), 85);
      const bend = Math.min(Math.max(box.width / 18, 2), 5);
      link.removeAttribute("data-plucked");
      link.removeAttribute("data-ringing");
      line.style.transition = path.style.transition = "none";
      link.style.setProperty("--pluck-x", `${x}%`);
      link.style.setProperty("--pluck-duration", `${Math.round(Math.min(Math.max(box.width * MS_PER_PX, MIN_MS), MAX_MS))}ms`);
      path.setAttribute("d", `M0 6 Q${x.toFixed(1)} ${(6 + bend * 2).toFixed(1)} 100 6`);
      void getComputedStyle(line).clipPath;
      void getComputedStyle(path).transform;
      line.style.transition = path.style.transition = "";
      link.setAttribute("data-plucked", "");
      link.setAttribute("data-ringing", "");
    }

    // The closing line lets the string ring on; clear the bend once nothing is moving.
    function settle(link: HTMLElement) {
      const line = link.querySelector<SVGElement>(".pluck-line");
      if (!link.hasAttribute("data-plucked") && !line?.getAnimations({ subtree: true }).length) link.removeAttribute("data-ringing");
    }
    function release(link: HTMLElement) {
      link.removeAttribute("data-plucked");
      settle(link);
    }

    const onMove = (event: PointerEvent) => {
      const moved = !last || last.x !== event.clientX || last.y !== event.clientY;
      last = { x: event.clientX, y: event.clientY };
      const link = linkOf(event.target);
      if (event.pointerType !== "mouse" || !link || recentTouch()) return;
      if (armed !== link) {
        // Entering only arms it: a page scrolled under a still cursor must not ring.
        armed = link;
        return;
      }
      if (moved && !link.hasAttribute("data-plucked")) pluck(link, event.clientX);
    };
    const onOut = (event: PointerEvent) => {
      const link = linkOf(event.target);
      if (!link || event.pointerType !== "mouse" || link.contains(event.relatedTarget as Node | null)) return;
      if (armed === link) armed = null;
      release(link);
    };
    const onDown = (event: PointerEvent) => {
      const link = linkOf(event.target);
      if (!link || event.pointerType === "mouse") return;
      pluck(link, event.clientX);
      clearTimeout(timers.get(link));
      timers.set(link, setTimeout(() => release(link), MAX_MS + 400));
    };
    const onUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") touchedAt = performance.now();
    };
    const onEnd = (event: TransitionEvent) => {
      const link = linkOf(event.target);
      if (link) settle(link);
    };

    root.dataset.pluck = "on";
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointercancel", onUp, { passive: true });
    document.addEventListener("transitionend", onEnd);
    document.addEventListener("transitioncancel", onEnd);
    return () => {
      delete root.dataset.pluck;
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", onUp);
      document.removeEventListener("transitionend", onEnd);
      document.removeEventListener("transitioncancel", onEnd);
    };
  }, []);

  return null;
}
