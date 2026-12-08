// The page shown for an address that does not exist, with one way back.

import Link from "next/link";

export function NotFoundPanel({ eyebrow, title, action }: { eyebrow: string; title: string; action: { label: string; href: string } }) {
  return (
    <main className="notfound shell grid place-items-stretch content-center py-10 md:py-16">
      <div className="notfound-card brand-panel flex flex-col items-start gap-6 p-8 md:p-16">
        <div aria-hidden="true" className="blueprint-grid absolute inset-0 -z-10" />
        <p className="kicker">{eyebrow}</p>
        <h1>{title}</h1>
        <Link href={action.href} className="button button-light mt-2">
          {action.label} <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
}
