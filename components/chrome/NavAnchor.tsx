// A menu link. One that leaves the site opens in a new tab, and says so to a screen reader.

import Link from "next/link";
import type { ComponentProps } from "react";

export function NavAnchor({ href, newTab, children, ...rest }: Omit<ComponentProps<"a">, "href"> & { href: string; newTab?: boolean }) {
  if (!newTab) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" {...rest}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
