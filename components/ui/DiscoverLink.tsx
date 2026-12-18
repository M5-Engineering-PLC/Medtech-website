// Discover link: a pill whose dark fill slides across on hover or keyboard focus, with an arrow that leads it.
// Server component. Internal paths use next/link; anything else is a plain anchor. Styles: app/interactions.css.
// Pass className="stretch" inside a `card-hit` card and the whole card becomes the target.

import Link from "next/link";
import type { ComponentProps } from "react";

export type DiscoverLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

export function DiscoverLink({ href, className, children, ...rest }: DiscoverLinkProps) {
  const classes = className ? `discover ${className}` : "discover";
  const face = (
    <span className="discover-face">
      <span className="discover-fill" aria-hidden="true" />
      <span className="discover-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
      <span className="discover-text">{children}</span>
    </span>
  );
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={classes} {...rest}>
        {face}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...rest}>
      {face}
    </a>
  );
}
