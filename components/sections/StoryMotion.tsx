"use client";

import { useLayoutEffect } from "react";

export function StoryMotion() {
  useLayoutEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const section = entry.target;
        let step = 0;
        let previous = -1;
        for (const part of section.querySelectorAll<HTMLElement>(".story-heading > span, [data-enter]")) {
          const line = part.offsetTop;
          if (part.hasAttribute("data-enter") || line !== previous) step++;
          previous = line;
          part.style.setProperty("--step", String(step - 1));
        }
        section.setAttribute("data-arrived", "");
        observer.unobserve(section);
      }
    });
    document.querySelectorAll(".liquid-hero[data-story]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return null;
}
