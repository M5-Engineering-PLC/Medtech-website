// A wide column and a narrow one, stacked on a phone. Used by Contact: the form, then the details.
// On wide screens the narrow column stays in view while the form scrolls.

import type { ReactNode } from "react";

export function TwoColumn({ title, main, aside }: { title: string; main: ReactNode; aside: ReactNode }) {
  return (
    <section className="shell contact-entry" aria-labelledby="contact-title">
      <h1 id="contact-title" className="text-head text-fg">{title}</h1>
      <div className="two-col">
        {main}
        {aside}
      </div>
    </section>
  );
}
