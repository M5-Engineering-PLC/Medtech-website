// Section wrapper. Keeps the vertical rhythm and the numbered sheet header in one place.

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
    <section id={id} className={`scroll-mt-24 ${tone === "surface" ? "bg-bg-raised" : ""}`}>
      <div className={`shell band-y ${bleed ? "pb-0!" : ""}`}>
        {eyebrow || title || standfirst ? (
          <header className="sheet-head mb-10 grid gap-4 md:mb-14 md:grid-cols-[1fr_1.1fr] md:items-end md:gap-12">
            <div>
              {eyebrow ? <p className="kicker">{eyebrow}</p> : null}
              {title ? <h2 className="mt-4 text-head text-fg">{title}</h2> : null}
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
