// Section wrapper. Keeps the vertical rhythm and heading style in one place.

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
    <section id={id} className={`scroll-mt-20 ${tone === "surface" ? "bg-surface" : ""}`}>
      <div className="shell band-y">
        {eyebrow || title || standfirst ? (
          <header className="mb-8 max-w-[62ch] md:mb-12">
            {eyebrow ? <p className="kicker">{eyebrow}</p> : null}
            {title ? <h2 className="mt-3 text-title text-ink md:text-head">{title}</h2> : null}
            {standfirst ? <p className="mt-4 text-lead leading-relaxed text-ink-2">{standfirst}</p> : null}
          </header>
        ) : null}
        {children}
      </div>
    </section>
  );
}
