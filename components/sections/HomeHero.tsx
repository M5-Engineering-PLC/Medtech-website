// Home hero. One photograph, rendered on the server with priority: no slider, no script, so it paints at once.
/*
  Work order 2026-12-04: "We require this hero section to load much faster."
  Design pass 2026-12-08: the photograph runs under the floating island nav,
  the title uses the Site Lab display face at the hero size, and the second
  action is a glass button so the first one leads.
*/

import Link from "next/link";

import type { Photo } from "@/content/types";
import { PhotoFrame } from "@/components/blocks/PhotoFrame";

export type HomeHeroProps = {
  title: string;
  standfirst: string;
  image?: Photo;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  place?: string;
};

export function HomeHero({ title, standfirst, image, primary, secondary, place }: HomeHeroProps) {
  return (
    <section className="pull-under-nav relative isolate overflow-hidden bg-green-deep text-surface">
      <div className="absolute inset-0 -z-10">
        <PhotoFrame photo={image} sizes="100vw" priority className="absolute inset-0 h-full w-full scale-[1.02]" />
        <div className="hero-shade absolute inset-0" />
      </div>
      <div className="shell home-hero-content flex flex-col justify-end md:justify-center">
        {place ? <p className="kicker mb-5 text-green-wash!">{place}</p> : null}
        <h1>{title}</h1>
        <p className="mt-6 text-lead leading-relaxed text-surface/85">{standfirst}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href={primary.href} className="button button-green">
            {primary.label}
            <span aria-hidden="true" className="arrow">→</span>
          </Link>
          <Link href={secondary.href} className="button button-glass">
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
