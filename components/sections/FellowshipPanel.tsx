// The East Africa Biodesign Fellowship in its own container, with the two actions side by side.
/*
  Work order 2026-12-04: the fellowship gets its own container. The 2025 call
  is closed and is never shown. The eabiodesign.org link moves here from the
  top bar as the main action (application status), aligned with an enquiry.
*/

import Link from "next/link";

import type { Photo } from "@/content/types";
import { PhotoFrame } from "@/components/blocks/PhotoFrame";

export type FellowshipPanelProps = {
  eyebrow: string;
  title: string;
  body: string[];
  image?: Photo;
  apply: { label: string; href: string };
  site: { label: string; href: string };
};

export function FellowshipPanel({ eyebrow, title, body, image, apply, site }: FellowshipPanelProps) {
  return (
    <div className="fellowship-card inner-fellowship">
      <div className="inner-fellowship-photo">
        <PhotoFrame photo={image} sizes="(max-width: 768px) 100vw, 50vw" className="absolute inset-0 h-full w-full" label="EAB" />
      </div>
      <div className="inner-fellowship-copy">
        <p className="inner-kicker">{eyebrow}</p>
        <h2 className="text-head text-fg">{title}</h2>
        {body.map((paragraph) => (
          <p key={paragraph} className="leading-relaxed text-fg-muted">
            {paragraph}
          </p>
        ))}
        {/* 2026-12-12 (M5): the enquiry is a bordered button, stacked under the main one at the same width. */}
        <div className="liquid-actions">
          <a href={apply.href} target="_blank" rel="noreferrer" className="liquid-pill">
            {apply.label}
            <span className="sr-only"> (opens eabiodesign.org in a new tab)</span>
          </a>
          <Link href={site.href} className="story-link">
            {site.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
