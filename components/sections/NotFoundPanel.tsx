// The page shown for an address that does not exist, with one way back.

import Link from "next/link";

export function NotFoundPanel({ eyebrow, title, action }: { eyebrow: string; title: string; action: { label: string; href: string } }) {
  return (
    <main className="shell flex min-h-[60svh] flex-col items-start justify-center gap-4 py-20">
      <p className="kicker">{eyebrow}</p>
      <h1 className="text-head text-ink">{title}</h1>
      <Link href={action.href} className="button button-green">
        {action.label}
      </Link>
    </main>
  );
}
