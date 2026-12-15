// A closing call to action on the brand panel: a short title, one line, one button.

import Link from "next/link";

export type CallToActionProps = { title: string; body: string; action: { label: string; href: string } };

export function CallToAction({ title, body, action }: CallToActionProps) {
  return (
    <div className="cta-panel visit-panel">
      <div className="flex flex-col items-start gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-12">
        <div className="max-w-cta-copy">
          <h2 className="text-head text-fg">{title}</h2>
          <p className="mt-3 text-lead text-fg-muted">{body}</p>
        </div>
        <Link href={action.href} className="liquid-pill">
          {action.label}
        </Link>
      </div>
    </div>
  );
}
