// The MedTech mark. The logo file where supplied, with the short name beside it in the bar. In the bar the round badge turns as the page scrolls (.logo-spin).

import { BrandMark } from "./BrandMark";
import Image from "next/image";

import type { Photo } from "@/content/types";
import type { wordmarkCopy } from "@/content/ui";

export type WordmarkProps = {
  name: string;
  institution: string;
  logo?: Photo;
  size?: "nav" | "splash";
  copy: typeof wordmarkCopy;
};

export function Wordmark({ name, institution, logo, size = "nav", copy }: WordmarkProps) {
  if (logo && size === "splash") {
    // The logo file is 412 x 382 after trimming its white margin.
    return <Image src={logo.src} alt={logo.alt} width={412} height={382} sizes="176px" className="h-40 w-auto" />;
  }
  if (logo) {
    return (
      <span className="flex items-center gap-2">
        <span className="logo-spin grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-surface shadow-[var(--shadow-1)]">
          <BrandMark sizes="(max-width: 48rem) 27px, 34px" />
        </span>
        <span aria-hidden="true" className="wordmark-text font-display text-wordmark font-bold tracking-tight text-fg">
          {copy.lead}<span className="text-accent">{copy.accent}</span>
        </span>
      </span>
    );
  }
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-display font-extrabold tracking-tight text-fg ${size === "splash" ? "text-hero" : "text-sub"}`}>
        {copy.lead}<span className="text-accent">{copy.accent}</span>
      </span>
      <span className={`font-semibold text-info ${size === "splash" ? "mt-2 text-lead" : "mt-0.5 text-fine"}`}>{institution}</span>
      <span className="sr-only">{name}</span>
    </span>
  );
}
