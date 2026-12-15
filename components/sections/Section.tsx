// Section wrapper for the shared Liquid Glass page rhythm.

import type { ReactNode } from "react";

export type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  standfirst?: string;
  tone?: "paper" | "surface";
  children?: ReactNode;
  /** Content that runs the full width of the page, under the heading. */
  bleed?: ReactNode;
};

export function Section({ id, eyebrow, title, standfirst, tone = "paper", children, bleed }: SectionProps) {
  return (
    <section id={id} className="inner-section" data-tone={tone}>
      <div className="shell inner-band" data-bleed={Boolean(bleed) || undefined}>
        {eyebrow || title || standfirst ? (
          <header className="inner-heading">
            <div>
              {eyebrow ? <p className="inner-kicker">{eyebrow}</p> : null}
              {title ? <h2 className="text-head text-fg">{title}</h2> : null}
            </div>
            {standfirst ? <p className="max-w-[56ch] text-lead leading-relaxed text-fg-muted">{standfirst}</p> : null}
          </header>
        ) : null}
        {children}
      </div>
      {bleed ? <div className="band-bleed">{bleed}</div> : null}
    </section>
  );
}
