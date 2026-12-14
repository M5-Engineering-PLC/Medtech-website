"use client";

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
  const photos = narrow ? [portrait, ...slides.slice(2)] : slides;
  const active = selected < photos.length ? selected : 0;
  const photo = photos[active];
  const mobile = getImageProps({ ...portrait, fill: true, sizes: "min(150svh, 1920px)" }).props;

  function choose(index: number) {
    if (index === active) return;
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      select(index);
      return;
    }
    document.documentElement.setAttribute("data-switching", "");
    const transition = document.startViewTransition(async () => {
      flushSync(() => select(index));
      await image.current?.decode().catch(() => undefined);
    });
    void transition.finished.finally(() => document.documentElement.removeAttribute("data-switching"));
  }

  return (
    <section className="liquid-hero pull-under-nav" data-story>
      <picture className="hero-photo">
        {active === 0 && <source media={portraitQuery} srcSet={mobile.srcSet} sizes={mobile.sizes} />}
        <Image ref={image} src={photo.src} alt={photo.alt} fill sizes="100vw" loading="eager" fetchPriority="high" />
      </picture>
      <div className="hero-foreground">
        <div className="home-hero-content">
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
          {photos.map((option, index) => (
            <button key={option.src} type="button" aria-current={index === active || undefined}
              aria-label={`${slideCopy.dot}${index + 1}${slideCopy.countSeparator}${photos.length}`}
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
