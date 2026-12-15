// The fellowship keeps the current tab. Other links may explicitly open a new tab.

import Link from "next/link";
import type { ComponentProps } from "react";
import { FellowshipLink } from "./FellowshipLink";

export function NavAnchor({ href, newTab, children, ...rest }: Omit<ComponentProps<"a">, "href"> & { href: string; newTab?: boolean }) {
  if (href === "/east-africa-biodesign") {
    return <FellowshipLink href={href} {...rest}>{children}</FellowshipLink>;
  }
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
