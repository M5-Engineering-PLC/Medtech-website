"use client";

// The phone menu. It unfolds from the bar; `inert` keeps the closed panel out of the tab order.

import Link from "next/link";

import type { NavItem } from "@/content/types";

export type NavPanelProps = {
  items: NavItem[];
  open: boolean;
  currentFor: (href: string) => "page" | "true" | undefined;
  onNavigate: () => void;
};

export function NavPanel({ items, open, currentFor, onNavigate }: NavPanelProps) {
  return (
    <nav
      id="mobile-nav"
      aria-label="Main"
      inert={!open}
      data-open={open}
      className="invisible grid grid-rows-[0fr] border-t border-transparent bg-surface transition-[grid-template-rows,border-color,visibility] duration-(--motion-glide) ease-(--ease-glide) data-[open=true]:visible data-[open=true]:grid-rows-[1fr] data-[open=true]:border-line lg:hidden"
    >
      <div className="min-h-0 overflow-hidden">
        <ul className="shell flex flex-col py-1">
          {items.map((item) => {
            const current = currentFor(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={current}
                  className={`block border-b border-line-soft py-3 text-lead ${current ? "font-bold text-green" : "text-ink-2 hover:text-green"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
