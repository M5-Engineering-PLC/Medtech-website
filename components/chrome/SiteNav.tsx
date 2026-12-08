"use client";

// The top bar: the logo is the home link, then the four pages. No contact strip above it.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import type { NavItem, Photo } from "@/content/types";

import { MenuIcon } from "./MenuIcon";
import { NavPanel } from "./NavPanel";
import { Wordmark } from "./Wordmark";

export type SiteNavProps = { items: NavItem[]; name: string; institution: string; logo?: Photo };

export function SiteNav({ items, name, institution, logo }: SiteNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  const currentFor = (href: string) => {
    if (pathname === href) return "page";
    if (pathname?.startsWith(`${href}/`)) return "true";
  };

  // Close the mobile panel when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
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
    <header ref={bar} className="site-nav sticky top-0 z-40">
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label={`${name} home`} className="shrink-0">
          <Wordmark name={name} institution={institution} logo={logo} />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={currentFor(item.href)} className="nav-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink lg:hidden"
        >
          <MenuIcon open={open} />
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      <NavPanel items={items} open={open} currentFor={currentFor} onNavigate={() => setOpen(false)} />
    </header>
  );
}
