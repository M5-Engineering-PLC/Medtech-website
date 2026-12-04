// A closing call to action in its own container: a short title, one line, one button.

import Link from "next/link";

export type CallToActionProps = { title: string; body: string; action: { label: string; href: string } };

export function CallToAction({ title, body, action }: CallToActionProps) {
  return (
    <div className="container-card mt-10 flex flex-col items-start gap-4 p-7 md:flex-row md:items-center md:justify-between md:p-10">
      <div className="max-w-[56ch]">
        <h2 className="text-title text-ink">{title}</h2>
        <p className="mt-2 text-ink-2">{body}</p>
      </div>
      <Link href={action.href} className="button button-green shrink-0">
        {action.label}
      </Link>
    </div>
  );
}
