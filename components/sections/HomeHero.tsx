// Home hero. The first photograph is rendered on the server with priority; the others join a slow slider once the page is idle.
/*
  Work order 2026-12-04: "We require this hero section to load much faster."
  Design pass 2026-12-08: the photograph runs under the floating island nav,
  framed by registration marks with a blueprint grid in the shaded band. The
  second action is a hairline outline so the first one leads. On narrow
  phones both actions share one row inside the first screen.
  Drive resources 2026-12-10: the hero becomes a slider. HeroSlides keeps the
  first paint to one photograph (see the note there).
*/

import Link from "next/link";

import type { Photo } from "@/content/types";
import { PhotoFrame } from "@/components/blocks/PhotoFrame";
import type { heroSlidesCopy } from "@/content/ui";

import { HeroSlides } from "./HeroSlides";

export type HomeHeroProps = {
  title: string;
  standfirst: string;
  /** The first photograph paints first; the rest join the slider. */
  slides: Photo[];
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  place?: string;
  slideCopy: typeof heroSlidesCopy;
};

export function HomeHero({ title, standfirst, slides, primary, secondary, place, slideCopy }: HomeHeroProps) {
  return (
    <section className="home-hero pull-under-nav registration hero-frame relative isolate overflow-hidden bg-green-deep text-surface">
      <HeroSlides
        first={<PhotoFrame photo={slides[0]} sizes="100vw" priority className="absolute inset-0 h-full w-full" />}
        rest={slides.slice(1)}
        copy={slideCopy}
      />
      <div className="shell home-hero-content flex flex-col justify-end md:justify-center">
        {place ? <p className="kicker mb-4 text-green-wash!">{place}</p> : null}
        <h1>{title}</h1>
        <p className="hero-lead leading-relaxed text-on-dark">{standfirst}</p>
        <div className="hero-actions flex flex-wrap">
          <Link href={primary.href} className="button button-green">
            {primary.label}
            <span aria-hidden="true" className="arrow">→</span>
          </Link>
          <Link href={secondary.href} className="button button-line-light">
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
