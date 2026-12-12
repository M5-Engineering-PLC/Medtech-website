"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

import type { NavItem, Photo } from "@/content/types";
import type { navCopy, paletteCopy, wordmarkCopy } from "@/content/ui";

import { CommandPalette, type Command } from "./CommandPalette";
import { MenuIcon } from "./MenuIcon";
import { NavPanel } from "./NavPanel";
import { useNavScroll } from "./useNavScroll";
import { Wordmark } from "./Wordmark";

export type SiteNavProps = {
  items: NavItem[];
  name: string;
  institution: string;
  logo?: Photo;
  mark?: Photo;
  cta: NavItem;
  commands: Command[];
  copy: typeof navCopy;
  palette: typeof paletteCopy;
  wordmark: typeof wordmarkCopy;
  /** Revamp config `navTone`: the island's glass tone. */
  tone?: "light" | "dark";
  /** Revamp config `navOpen`: the open-now pill, shown on wide screens. */
  status?: ReactNode;
};

type Lens = { left: number; width: number; shown: boolean };

export function SiteNav({ items, name, institution, logo, mark, cta, commands, copy, palette, wordmark, tone, status }: SiteNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [lens, setLens] = useState<Lens>({ left: 0, width: 0, shown: false });
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  const links = useRef(new Map<string, HTMLAnchorElement>());
  const { condensed, hidden } = useNavScroll(bar);

  const currentFor = (href: string) => {
    if (pathname === href) return "page";
    if (pathname?.startsWith(`${href}/`)) return "true";
  };
  const currentHref = items.find((item) => currentFor(item.href))?.href ?? null;

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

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

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented || document.querySelector("dialog:modal")) return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onOutside = (event: PointerEvent) => {
      if (!bar.current?.contains(event.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header ref={bar} data-condensed={condensed} data-hidden={hidden && !open} data-tone={tone} className="site-nav sticky top-0 z-40 h-(--nav-h) pt-3">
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
                    <Link
                      href={item.href}
                      ref={(node) => void (node ? links.current.set(item.href, node) : links.current.delete(item.href))}
                      aria-current={currentFor(item.href)}
                      onMouseEnter={() => setHovered(item.href)}
                      onFocus={() => setHovered(item.href)}
                      onBlur={() => setHovered(null)}
                      className="nav-link"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-1.5">
              {status ? <span className="hidden items-center pr-1 text-fine text-fg-muted xl:inline-flex">{status}</span> : null}
              <CommandPalette commands={commands} copy={palette} />
              <Link href={cta.href} className="button button-green hidden px-4! text-nav sm:inline-flex">
                {cta.label}
              </Link>
              <button
                ref={toggle}
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-nav"
                className="grid size-hit place-items-center rounded-(--radius-sm) bg-control-strong text-on-control-strong lg:hidden"
              >
                <MenuIcon open={open} />
                <span className="sr-only">{open ? copy.closeMenu : copy.openMenu}</span>
              </button>
            </div>
          </div>
        </div>
        <NavPanel items={items} cta={cta} label={copy.label} open={open} currentFor={currentFor} onNavigate={() => setOpen(false)} />
      </div>
    </header>
  );
}
