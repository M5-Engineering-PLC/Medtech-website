"use client";

import { focalStyle } from "@/components/blocks/focal";
import { StoryHeading } from "@/components/sections/StoryHeading";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import type { NavItem, Photo } from "@/content/types";

const portraitQuery = "(max-width: 50rem), (orientation: portrait)";
function subscribe(update: () => void) {
  const query = matchMedia(portraitQuery);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

type Props = {
  title: string;
  slides: Photo[];
  portrait: Photo;
  primary: NavItem;
  secondary: NavItem;
  slideCopy: { controls: string; dot: string; countSeparator: string };
};

export function HomeHero({ title, slides, portrait, primary, secondary, slideCopy }: Props) {
  const narrow = useSyncExternalStore(subscribe, () => matchMedia(portraitQuery).matches, () => false);
  const [selected, select] = useState(0);
  const [peek, preview] = useState<number | null>(null);
  const image = useRef<HTMLImageElement>(null);
  const transition = useRef<ViewTransition | null>(null);
  const active = selected;
  const photo = slides[active];
  const mobile = getImageProps({ ...portrait, fill: true, sizes: "min(150svh, 1600px)" }).props;

  function choose(index: number) {
    if (index === active) return;
    if (narrow || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      select(index);
      return;
    }
    document.documentElement.setAttribute("data-switching", "");
    transition.current?.skipTransition();
    const next = document.startViewTransition(async () => {
      flushSync(() => select(index));
      await image.current?.decode().catch(() => undefined);
    });
    transition.current = next;
    const clear = () => {
      if (transition.current !== next) return;
      transition.current = null;
      document.documentElement.removeAttribute("data-switching");
    };
    void next.finished.then(clear, clear);
  }

  return (
    <section className="liquid-hero pull-under-nav" data-story>
      <picture className="hero-photo" data-whole={photo.whole || undefined} style={focalStyle(photo)}>
        {active === 0 && <source media={portraitQuery} srcSet={mobile.srcSet} sizes={mobile.sizes} />}
        <Image ref={image} src={photo.src} alt={photo.alt} fill sizes="100vw" loading="eager" fetchPriority={active === 0 ? "high" : "auto"} />
      </picture>
      <div className="hero-foreground">
        <div className="liquid-hero-content">
          <StoryHeading title={title} hero />
          <div className="liquid-actions" data-enter>
            {[primary, secondary].map((item) => (
              <Link className="liquid-pill" key={item.href} href={item.href}>
                {item.label}<span aria-hidden="true">&rarr;</span>
              </Link>
            ))}
          </div>
        </div>
        <div role="group" aria-label={slideCopy.controls} className="photo-hub">
          {slides.map((option, index) => (
            <button key={option.src} type="button" aria-current={index === active || undefined}
              aria-label={`${slideCopy.dot}${index + 1}${slideCopy.countSeparator}${slides.length}`}
              onClick={() => choose(index)}
              onPointerEnter={() => !narrow && matchMedia("(hover: hover)").matches && preview(index)}
              onPointerLeave={() => preview(null)}
              onFocus={(event) => !narrow && event.target.matches(":focus-visible") && preview(index)}
              onBlur={() => preview(null)}>
              {peek === index && !narrow && <Image className="photo-preview" loading="eager" onLoad={(event) => { event.currentTarget.dataset.ready = ""; }} src={option.src} alt="" width={200} height={125} sizes="200px" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
