// Home "inside the lab" mosaic: photographs first, one short caption each.
/*
  Meeting 2026-12-12 (Munene): the landing page carries less text and shows
  what goes on in the lab. Tiles reveal as they scroll in (CSS view timeline,
  off for reduced motion). Captions show on hover or focus, and always on touch.
*/

import { PhotoFrame } from "@/components/blocks/PhotoFrame";
import type { LabTile } from "@/content/types";


export function LabMosaic({ tiles }: { tiles: LabTile[] }) {
  if (tiles.length === 0) return null;
  return (
    <ul className="lab-mosaic">
      {tiles.map((tile, index) => (
        <li key={tile.src} className="lab-tile" data-span={tile.span ?? "one"}>
          <figure className="lab-figure">
            <PhotoFrame
              photo={tile}
              sizes={tile.span === "big" || tile.span === "wide" ? "(min-width: 64rem) 50vw, 100vw" : "(min-width: 64rem) 25vw, 50vw"}
              className="lab-photo"
            />
            <figcaption className="lab-caption">
              <span className="lab-index">{String(index + 1).padStart(2, "0")}</span>
              {tile.caption}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
