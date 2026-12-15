import Link from "next/link";

import { PhotoFrame } from "@/components/blocks/PhotoFrame";
import type { Photo } from "@/content/types";

type Facility = { id: string; name: string; paragraphs: string[]; tagline: string; action?: string; photo?: Photo };

export function FacilityList({ items, actionHref, leadAction }: { items: readonly Facility[]; actionHref: string; leadAction?: string }) {
  return (
    <>
      {leadAction && <Link href={actionHref} className="story-link facility-lead">{leadAction}</Link>}
      <ul className="facility-catalogue">
        {items.map((facility) => (
          <li key={facility.id} id={facility.id}>
            <details>
              <summary>
                {facility.photo && <span className="facility-thumbnail">
                  <PhotoFrame photo={facility.photo} sizes="96px" />
                </span>}
                <h3>{facility.name}</h3>
                <span className="facility-indicator" aria-hidden="true" />
              </summary>
              <div className="facility-detail">
                {facility.photo && <div className="facility-detail-photo">
                  <PhotoFrame photo={facility.photo} sizes="(max-width: 48rem) 90vw, 40vw" />
                </div>}
                {facility.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <p className="facility-tagline">{facility.tagline}</p>
                {facility.action && <Link href={actionHref} className="story-link">{facility.action}</Link>}
              </div>
            </details>
          </li>
        ))}
      </ul>
    </>
  );
}
