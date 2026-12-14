"use client";

// Revamp config `mobileNav: "dock"`: on phones and tablets the pages sit in a glass bar along the bottom of the screen.

import { usePathname } from "next/navigation";

import { NavAnchor } from "@/components/chrome/NavAnchor";
import type { NavItem } from "@/content/types";

export type MobileDockProps = { items: NavItem[]; label: string };

export function MobileDock({ items, label }: MobileDockProps) {
  const pathname = usePathname();
  const currentFor = (href: string) => {
    if (pathname === href) return "page";
    if (href !== "/" && pathname?.startsWith(`${href}/`)) return "true";
  };
  return (
    <nav aria-label={label} className="mobile-dock glass-light p-1.5 lg:hidden">
      <ul className="grid auto-cols-fr grid-flow-col gap-1">
        {items.map((item) => (
          <li key={item.href}>
            <NavAnchor href={item.href} newTab={item.newTab} aria-current={currentFor(item.href)} className="dock-link">
              <span aria-hidden="true" className="dock-dot" />
              {item.short ?? item.label}
            </NavAnchor>
          </li>
        ))}
      </ul>
    </nav>
  );
}
