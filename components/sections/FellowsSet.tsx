// The fellows in different places, shown together as one set. No captions (client meeting, 2026-12-12).

import { PhotoFrame } from "@/components/blocks/PhotoFrame";
import type { Photo } from "@/content/types";

export function FellowsSet({ photos }: { photos: Photo[] }) {
  if (photos.length === 0) return null;
  return (
    <ul className="fellows-set">
      {photos.map((photo) => (
        <li key={photo.src} className="fellows-set-item">
          <PhotoFrame photo={photo} sizes="(min-width: 64rem) 25vw, 50vw" />
        </li>
      ))}
    </ul>
  );
}
