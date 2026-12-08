"use client";

/*
  Search palette, from the Site Lab preset. Ctrl K or Cmd K opens it from any
  page; the search button opens it by touch. A native <dialog> gives focus
  trapping and Escape for free. Arrow keys move, Enter goes. With an empty
  query it lists only the commands that suit any visit; a `searchOnly`
  command waits until the query matches it.
*/

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import type { paletteCopy } from "@/content/ui";

export type Command = { label: string; href: string; group: string; searchOnly?: boolean };

export function CommandPalette({ commands, copy }: { commands: Command[]; copy: typeof paletteCopy }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const term = query.trim().toLowerCase();
  const matches = commands.filter((command) =>
    term ? command.label.toLowerCase().includes(term) : !command.searchOnly,
  );

  const show = () => {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
    if (list.current) list.current.scrollTop = 0;
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey) || event.defaultPrevented) return;
      const { target } = event;
      if (
        target instanceof HTMLElement &&
        target !== input.current &&
        (target.isContentEditable || target.matches(":is(input, textarea):read-write"))
      ) return;

      event.preventDefault();
      if (dialog.current?.open) dialog.current.close();
      else show();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const go = (command?: Command) => {
    if (!command) return;
    dialog.current?.close();
    if (command.href.startsWith("/")) router.push(command.href);
    else window.location.href = command.href;
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const next = (active + step + matches.length) % Math.max(matches.length, 1);
      setActive(next);
      list.current?.children.item(next)?.scrollIntoView({ block: "nearest" });
    }
    if (event.key === "Enter") go(matches[active]);
  };

  return (
    <>
      <button type="button" onClick={show} className="flex h-hit min-w-hit items-center justify-center gap-2 rounded-(--radius-sm) px-3 text-fg-muted transition-colors hover:bg-accent-quiet hover:text-accent-strong">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="sr-only">{copy.title}</span>
        <span aria-hidden="true" className="kbd hidden xl:inline-grid">{copy.openShortcut}</span>
      </button>

      <dialog ref={dialog} className="palette" aria-label={copy.title} onClick={(event) => event.target === dialog.current && dialog.current?.close()}>
        <div className="flex items-center gap-3 border-b border-border-soft px-5">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-fg-subtle" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={input}
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
              if (list.current) list.current.scrollTop = 0;
            }}
            onKeyDown={onKeyDown}
            placeholder={copy.placeholder}
            role="combobox"
            aria-label={copy.searchLabel}
            aria-autocomplete="list"
            aria-expanded={matches.length > 0}
            aria-controls={listId}
            aria-activedescendant={matches[active] ? `${listId}-${active}` : undefined}
            className="h-14 w-full bg-transparent text-lead outline-none placeholder:text-fg-subtle focus-visible:shadow-none focus-visible:outline-none"
          />
          <span aria-hidden="true" className="kbd hidden sm:inline-grid">{copy.closeShortcut}</span>
        </div>
        <ul ref={list} id={listId} role="listbox" aria-label={copy.searchLabel} hidden={matches.length === 0} className="max-h-80 overflow-y-auto p-2">
          {matches.map((command, index) => (
            <li
              key={command.href}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === active}
              onMouseMove={() => setActive(index)}
              onClick={() => go(command)}
              className="flex cursor-pointer items-center justify-between gap-4 rounded-(--radius-sm) px-4 py-3 leading-6 aria-selected:ring-1 aria-selected:ring-inset aria-selected:ring-accent aria-selected:bg-accent-quiet aria-selected:text-accent-strong"
            >
              <span className="font-semibold">{command.label}</span>
              <span className="shrink-0 text-fine text-fg-subtle">{command.group}</span>
            </li>
          ))}
        </ul>
        <p role="status" className={matches.length === 0 ? "px-6 py-8 text-center text-fg-subtle" : "sr-only"}>
          {matches.length === 0 ? copy.empty : null}
        </p>
      </dialog>
    </>
  );
}
