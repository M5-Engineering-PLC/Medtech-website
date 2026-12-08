// Section wrapper. Keeps the vertical rhythm, the heading pattern and the scroll reveal in one place.

import type { ReactNode } from "react";

export type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  standfirst?: string;
  tone?: "paper" | "surface";
  children: ReactNode;
};

export function Section({ id, eyebrow, title, standfirst, tone = "paper", children }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 ${tone === "surface" ? "bg-surface" : ""}`}>
      <div className="shell band-y">
        {eyebrow || title || standfirst ? (
          <header className="reveal mb-10 grid gap-4 md:mb-14 md:grid-cols-[1fr_1.1fr] md:items-end md:gap-12">
            <div>
              {eyebrow ? <p className="kicker">{eyebrow}</p> : null}
              {title ? <h2 className="mt-4 text-head text-ink">{title}</h2> : null}
            </div>
            {standfirst ? <p className="max-w-[56ch] text-lead leading-relaxed text-ink-2">{standfirst}</p> : null}
          </header>
        ) : null}
        <div className="reveal">{children}</div>
      </div>
    </section>
  );
}
