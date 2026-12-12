// The studio's facilities: the client's copy, a closing line and, where given, a call to action, each beside its photograph.
// 2026-12-12 (M5): each facility sits with its matching photograph; the rest of the studio photographs follow the list.
// A facility with no photograph yet shows the styled brand panel the final document asks for, never an editorial note.

import Link from "next/link";

import { PhotoFrame } from "@/components/blocks/PhotoFrame";
import type { Photo } from "@/content/types";

type Facility = { id: string; name: string; paragraphs: string[]; tagline: string; action?: string; photo?: Photo };

export function FacilityList({ items, actionHref, leadAction }: { items: readonly Facility[]; actionHref: string; leadAction?: string }) {
  return (
    <>
      {leadAction ? (
        <Link href={actionHref} className="link-arrow mb-12 inline-block md:mb-16">
          {leadAction}
        </Link>
      ) : null}
      <ol className="facility-list">
        {items.map((facility, index) => (
          <li key={facility.id} id={facility.id} className="facility-row scroll-mt-24">
            <div className="facility-photo">
              <PhotoFrame photo={facility.photo} sizes="(max-width: 768px) 100vw, 45vw" className="absolute inset-0 h-full w-full object-cover" label={facility.name} />
              {facility.photo ? null : <div aria-hidden="true" className="blueprint-grid grid-under-text absolute inset-0" />}
            </div>
            <div className="grid content-center gap-4">
              <p aria-hidden="true" className="index-num">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="text-title font-bold text-fg">{facility.name}</h3>
              {facility.paragraphs.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed text-fg-muted">{paragraph}</p>
              ))}
              <p className="text-lead font-semibold text-fg">{facility.tagline}</p>
              {facility.action ? (
                <Link href={actionHref} className="link-arrow">
                  {facility.action}
                </Link>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
