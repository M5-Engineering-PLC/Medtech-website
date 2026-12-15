"use client";

import { ThemeToggle } from "./ThemeToggle";

import { NavAnchor } from "./NavAnchor";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/content/types";
import { MenuIcon } from "./MenuIcon";

type Props = {
  items: NavItem[];
  cta: NavItem;
  copy: Record<"theme" | "label" | "openMenu" | "closeMenu" | "menu" | "search" | "empty", string>;
  currentFor: (href: string) => "page" | "true" | undefined;
};

export function NavPanel({ items, cta, copy, currentFor }: Props) {
  const sheet = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const matches = [...items, cta].filter(({ label }) => label.toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(() => {
    const wide = matchMedia("(min-width: 64rem)");
    const close = () => sheet.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  function open(withSearch: boolean) {
    setSearching(withSearch);
    setQuery("");
    sheet.current?.showModal();
    if (withSearch) requestAnimationFrame(() => search.current?.focus());
    else closeButton.current?.focus();
  }

  return (
    <div className="phone-tools">
      <button type="button" aria-label={copy.openMenu} aria-haspopup="dialog" onClick={() => open(false)}>
        <MenuIcon open={false} />{copy.menu}
      </button>
      <button type="button" aria-label={copy.search} aria-haspopup="dialog" onClick={() => open(true)}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
        </svg>
      </button>
      <dialog id="mobile-nav" aria-label={searching ? copy.search : copy.menu} ref={sheet}
        onClick={(event) => { if (event.target === event.currentTarget) sheet.current?.close(); }}>
        <div className="sheet-body">
          <div className="menu-heading">
            <strong>{searching ? copy.search : copy.menu}</strong>
            <ThemeToggle label={copy.theme} />
            <button ref={closeButton} type="button" aria-label={copy.closeMenu} onClick={() => sheet.current?.close()}><MenuIcon open /></button>
          </div>
          {searching && <input ref={search} type="search" aria-label={copy.search} value={query}
            onChange={(event) => setQuery(event.target.value)} />}
          <nav aria-label={copy.label}>
            {matches.map(({ label, href, newTab }) => (
              <NavAnchor key={href} href={href} newTab={newTab} aria-current={currentFor(href)} onClick={() => sheet.current?.close()}>
                {label}<span aria-hidden="true">&rarr;</span>
              </NavAnchor>
            ))}
            {!matches.length && <p role="status">{copy.empty}</p>}
          </nav>
        </div>
      </dialog>
    </div>
  );
}
