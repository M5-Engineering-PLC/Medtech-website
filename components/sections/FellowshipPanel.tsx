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
    <div className="container-card grid overflow-hidden md:grid-cols-[1.05fr_1fr]">
      <div className="group relative min-h-72 overflow-hidden md:min-h-full">
        <PhotoFrame photo={image} sizes="(max-width: 768px) 100vw, 50vw" className="absolute inset-0 h-full w-full motion-safe:transition-transform motion-safe:duration-1000 motion-safe:group-hover:scale-[1.03]" label="EAB" />
      </div>
      <div className="flex flex-col justify-center gap-5 p-7 md:p-12 lg:p-14">
        <p className="kicker">{eyebrow}</p>
        <h2 className="text-head text-ink">{title}</h2>
        {body.map((paragraph) => (
          <p key={paragraph} className="leading-relaxed text-ink-2">
            {paragraph}
          </p>
        ))}
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={apply.href} target="_blank" rel="noreferrer" className="button button-green text-center">
            {apply.label}
            <span aria-hidden="true" className="arrow">↗</span>
            <span className="sr-only"> (opens eabiodesign.org in a new tab)</span>
          </a>
          <Link href={site.href} className="link-arrow">
            {site.label}
            <span aria-hidden="true" className="arrow">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
