// Home hero. One photograph, rendered on the server with priority: no slider, no script, so it paints at once.
/*
  Work order 2026-12-04: "We require this hero section to load much faster."
  The old hero was a slider over three camera-size photographs (34 MB). This
  one serves a single image, resized by next/image to the screen it is on.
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
};

export function HomeHero({ title, standfirst, image, primary, secondary }: HomeHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-green-deep text-surface">
      <div className="absolute inset-0 -z-10">
        <PhotoFrame photo={image} sizes="100vw" priority className="absolute inset-0 h-full w-full" />
        <div className="hero-shade absolute inset-0" />
      </div>
      <div className="shell flex min-h-[min(78svh,44rem)] flex-col justify-center py-20">
        <h1 className="max-w-[20ch] text-[2.25rem] font-extrabold md:text-hero">{title}</h1>
        <p className="mt-5 max-w-[56ch] text-lead leading-relaxed text-surface/85">{standfirst}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={primary.href} className="button button-green">
            {primary.label}
          </Link>
          <Link href={secondary.href} className="button button-outline text-surface hover:text-surface!">
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
