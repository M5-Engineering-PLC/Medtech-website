"use client";

import { NavAnchor } from "./NavAnchor";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

import type { NavItem, Photo } from "@/content/types";
import type { navCopy, wordmarkCopy } from "@/content/ui";

import { NavPanel } from "./NavPanel";
import { ThemeToggle } from "./ThemeToggle";
import { useNavScroll } from "./useNavScroll";
import { Wordmark } from "./Wordmark";

export type SiteNavProps = {
  items: NavItem[];
  name: string;
  institution: string;
  logo?: Photo;
  mark?: Photo;
  cta: NavItem;
  copy: typeof navCopy;
  wordmark: typeof wordmarkCopy;
  /** Revamp config `navTone`: the island's glass tone. */
  tone?: "light" | "dark";
};

type Lens = { left: number; width: number; shown: boolean };

export function SiteNav({ items, name, institution, logo, mark, cta, copy, wordmark, tone }: SiteNavProps) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);
  const [lens, setLens] = useState<Lens>({ left: 0, width: 0, shown: false });
  const bar = useRef<HTMLElement>(null);
  const links = useRef(new Map<string, HTMLAnchorElement>());
  const { condensed, hidden } = useNavScroll(bar);

  const currentFor = (href: string) => {
    if (pathname === href) return "page";
    if (pathname?.startsWith(`${href}/`)) return "true";
  };
  const currentHref = items.find((item) => currentFor(item.href))?.href ?? null;

  // Lens follows hover intent, then settles back on the current page.
  useLayoutEffect(() => {
    const place = () => {
      const target = links.current.get(hovered ?? currentHref ?? "");
      setLens((previous) => (target ? { left: target.offsetLeft, width: target.offsetWidth, shown: true } : { ...previous, shown: false }));
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [hovered, currentHref]);

  return (
    <header ref={bar} data-condensed={condensed} data-hidden={hidden} data-tone={tone} className="site-nav sticky top-0 z-40 h-(--nav-h) pt-3">
      <div className="shell">
        <div className="nav-island mx-auto">
          <div className="nav-island-inner flex items-center justify-between gap-3 py-1.5 pl-2 pr-1.5 transition-[padding] duration-(--motion-glide)">
            <Link href="/" aria-label={copy.home} className="shrink-0 rounded-full px-1.5">
              <Wordmark name={name} institution={institution} logo={logo} mark={mark} copy={wordmark} />
            </Link>

            <nav aria-label={copy.label} className="hidden lg:block" onMouseLeave={() => setHovered(null)}>
              <ul className="relative flex items-center">
                <span aria-hidden="true" className="nav-lens" style={{ left: lens.left, width: lens.width, opacity: lens.shown ? 1 : 0 }} />
                {items.map((item) => (
                  <li key={item.href}>
                    <NavAnchor
                      href={item.href}
                      newTab={item.newTab}
                      ref={(node) => void (node ? links.current.set(item.href, node) : links.current.delete(item.href))}
                      aria-current={currentFor(item.href)}
                      onMouseEnter={() => matchMedia("(hover: hover)").matches && setHovered(item.href)}
                      onFocus={() => setHovered(item.href)}
                      onBlur={() => setHovered(null)}
                      className="nav-link"
                    >
                      {item.label}
                    </NavAnchor>
                  </li>
                ))}
              </ul>
            </nav>

            <ThemeToggle label={copy.theme} />
            <Link href={cta.href} className="liquid-pill nav-visit">{cta.label}</Link>
            <NavPanel items={items} cta={cta} copy={copy} currentFor={currentFor} />
          </div>
        </div>
      </div>
    </header>
  );
}
