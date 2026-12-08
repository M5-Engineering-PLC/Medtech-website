// A closing call to action on the brand panel: a short title, one line, one button.

import Link from "next/link";

export type CallToActionProps = { title: string; body: string; action: { label: string; href: string } };

export function CallToAction({ title, body, action }: CallToActionProps) {
  return (
    <div className="cta-panel brand-panel mt-12 md:mt-16">
      <div aria-hidden="true" className="blueprint-grid grid-under-text absolute inset-0 -z-10" />
      <div className="flex flex-col items-start gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-12">
        <div className="max-w-cta-copy">
          <h2 className="text-head text-surface">{title}</h2>
          <p className="mt-3 text-lead text-surface/80">{body}</p>
        </div>
        <Link href={action.href} className="button button-light shrink-0">
          {action.label} <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
