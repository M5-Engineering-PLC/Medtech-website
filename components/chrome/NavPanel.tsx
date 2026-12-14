"use client";

// The phone menu: a sheet that unfolds under the island. `inert` keeps the closed sheet out of the tab order.

import Link from "next/link";

import { NavAnchor } from "@/components/chrome/NavAnchor";
import type { NavItem } from "@/content/types";

export type NavPanelProps = {
  items: NavItem[];
  cta: NavItem;
  label: string;
  open: boolean;
  currentFor: (href: string) => "page" | "true" | undefined;
  onNavigate: () => void;
};

export function NavPanel({ items, cta, label, open, currentFor, onNavigate }: NavPanelProps) {
  return (
    <nav
      id="mobile-nav"
      aria-label={label}
      inert={!open}
      data-open={open}
      className="invisible mt-2 grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity,visibility] duration-(--motion-glide) ease-(--ease-out-expo) data-[open=true]:visible data-[open=true]:grid-rows-[1fr] data-[open=true]:opacity-100 lg:hidden"
    >
      <div className="min-h-0 overflow-hidden">
        <div className="nav-island nav-panel-scroll rounded-(--radius-lg)! p-2">
          <ul className="flex flex-col">
            {items.map((item) => {
              const current = currentFor(item.href);
              return (
                <li key={item.href}>
                  <NavAnchor
                    href={item.href}
                    newTab={item.newTab}
                    onClick={onNavigate}
                    aria-current={current}
                    className={`flex min-h-12 items-center justify-between rounded-(--radius-sm) px-4 text-lead font-semibold transition-colors ${current ? "bg-accent-quiet text-accent-strong" : "text-fg-muted hover:bg-bg-muted"}`}
                  >
                    {item.label}
                  </NavAnchor>
                </li>
              );
            })}
          </ul>
          <Link href={cta.href} onClick={onNavigate} className="button button-green mt-2 w-full sm:hidden">
            {cta.label}
          </Link>
        </div>
      </div>
    </nav>
  );
}
