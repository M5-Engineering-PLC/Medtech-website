// A photograph filling its box, or the plain brand panel while the photo is not yet supplied.

import Image from "next/image";

import type { Photo } from "@/content/types";

export type PhotoFrameProps = {
  photo?: Photo;
  sizes: string;
  priority?: boolean;
  className?: string;
  label?: string;
};

export function PhotoFrame({ photo, sizes, priority = false, className = "", label }: PhotoFrameProps) {
  if (!photo) {
    return (
      <div className={`brand-panel ${className}`} aria-hidden="true">
        {label ? (
          <span className="absolute bottom-4 left-5 font-display text-[4.5rem] font-extrabold leading-none text-surface/12">{label}</span>
        ) : null}
      </div>
    );
  }
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={priority ? 70 : 75}
      className={`object-cover ${className}`}
    />
  );
}
