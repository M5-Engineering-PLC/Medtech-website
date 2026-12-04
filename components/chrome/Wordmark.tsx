// The MedTech name as type. Used wherever the logo file is not yet supplied.

import Image from "next/image";

import type { Photo } from "@/content/types";

export type WordmarkProps = { name: string; institution: string; logo?: Photo; size?: "nav" | "splash" };

export function Wordmark({ name, institution, logo, size = "nav" }: WordmarkProps) {
  if (logo) {
    // The logo file is 412 x 382 after trimming its white margin.
    return (
      <Image
        src={logo.src}
        alt={logo.alt}
        width={412}
        height={382}
        priority={size === "nav"}
        sizes={size === "splash" ? "176px" : "64px"}
        className={size === "splash" ? "h-40 w-auto" : "h-14 w-auto"}
      />
    );
  }
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-display font-extrabold tracking-tight text-ink ${size === "splash" ? "text-hero" : "text-sub"}`}>
        Med<span className="text-green">Tech</span>
      </span>
      <span className={`font-semibold text-blue ${size === "splash" ? "mt-2 text-lead" : "mt-0.5 text-fine"}`}>{institution}</span>
      <span className="sr-only">{name}</span>
    </span>
  );
}
