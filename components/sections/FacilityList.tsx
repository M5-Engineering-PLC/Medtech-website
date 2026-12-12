// The studio's facilities in words, as a numbered index: the client's copy, a closing line and, where given, a call to action.

import Link from "next/link";

type Facility = { id: string; name: string; paragraphs: string[]; tagline: string; action?: string };

export function FacilityList({ items, actionHref }: { items: readonly Facility[]; actionHref: string }) {
  return (
    <ol className="index-list">
      {items.map((facility, index) => (
        <li key={facility.id} id={facility.id} className="index-row scroll-mt-24">
          <span aria-hidden="true" className="index-num">{String(index + 1).padStart(2, "0")}</span>
          <h2 className="text-title font-bold text-fg">{facility.name}</h2>
          <div className="grid max-w-[64ch] gap-4">
            {facility.paragraphs.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed text-fg-muted">{paragraph}</p>
            ))}
            <p className="text-lead font-semibold text-fg">{facility.tagline}</p>
            {facility.action ? (
              <Link href={actionHref} className="link-arrow">
                {facility.action}
                <span aria-hidden="true" className="arrow">→</span>
              </Link>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
