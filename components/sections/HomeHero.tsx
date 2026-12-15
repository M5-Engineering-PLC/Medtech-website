"use client";

import { focalStyle } from "@/components/blocks/focal";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { NavItem, Photo } from "@/content/types";

const portraitQuery = "(max-width: 50rem), (orientation: portrait)";
type Props = {
  title: string;
  slides: Photo[];
  portrait: Photo;
  primary: NavItem;
  secondary: NavItem;
  slideCopy: { controls: string; dot: string; countSeparator: string };
};

export function HomeHero({ title, slides, portrait, primary, secondary, slideCopy }: Props) {
  const [frame, setFrame] = useState({ active: 0, previous: 0 });
  const [mounted, setMounted] = useState([0]);
  const requested = useRef(0);
  const ready = useRef(new Set<number>());
  const mobile = getImageProps({ src: portrait.src, alt: portrait.alt, fill: true, sizes: "100vw" }).props;

  function show(index: number) {
    if (requested.current !== index) return;
    setFrame((current) => current.active === index ? current : { active: index, previous: current.active });
  }

  function choose(index: number) {
    requested.current = index;
    if (ready.current.has(index) || index === 0) show(index);
    setMounted((current) => current.includes(index) ? current : [...current, index]);
  }

  return (
    <section className="liquid-hero pull-under-nav">
      {mounted.map((index) => {
        const photo = slides[index];
        const active = frame.active === index;
        const layer = active ? "active" : frame.previous === index ? "previous" : undefined;
        return (
          <picture key={photo.src} className="hero-photo" data-layer={layer} data-fading={active && frame.active !== frame.previous || undefined} aria-hidden={!active} style={focalStyle(photo)}>
            {index === 0 && <source media={portraitQuery} srcSet={mobile.srcSet} sizes={mobile.sizes} />}
            <Image
              src={photo.src} alt={photo.alt} fill sizes="100vw" loading="eager"
              fetchPriority={index === 0 ? "high" : "auto"}
              onLoad={() => {
                ready.current.add(index);
                show(index);
              }}
              onError={() => setMounted((current) => index === 0 ? current : current.filter((item) => item !== index))}
            />
          </picture>
        );
      })}
      <div className="hero-foreground">
        <div className="home-hero-content">
          <h1 className="story-heading">{title}</h1>
          <div className="liquid-actions">
            {[primary, secondary].map((item) => (
              <Link className="liquid-pill" key={item.href} href={item.href}>
                {item.label}<span aria-hidden="true">&rarr;</span>
              </Link>
            ))}
          </div>
        </div>
        <div role="group" aria-label={slideCopy.controls} className="photo-hub">
          {slides.map((option, index) => (
            <button key={option.src} type="button" aria-current={index === frame.active || undefined}
              aria-label={`${slideCopy.dot}${index + 1}${slideCopy.countSeparator}${slides.length}`}
              onClick={() => choose(index)} />
          ))}
        </div>
      </div>
    </section>
  );
}
