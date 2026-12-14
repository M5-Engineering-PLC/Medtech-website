// A photograph filling its box, or the plain brand panel while the photo is not yet supplied.

import Image from "next/image";

import { focalStyle } from "@/components/blocks/focal";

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
          <span className="photo-label">{label}</span>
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
      className={`focal ${photo.whole ? "object-contain" : "object-cover"} ${className}`}
      style={focalStyle(photo)}
    />
  );
}
