"use client";

import { preconnect } from "react-dom";
import type { ComponentProps, MouseEvent } from "react";

let clearPending: (() => void) | undefined;

function handoff() {
  clearPending?.();
  const root = document.documentElement;
  const status = document.querySelector<HTMLElement>("[data-fellowship-message]");
  const show = window.setTimeout(() => {
    root.dataset.fellowshipPending = "";
    if (status) status.textContent = status.dataset.fellowshipMessage ?? "";
  }, 150);
  const timeout = window.setTimeout(clear, 8000);
  function clear() {
    window.clearTimeout(show);
    window.clearTimeout(timeout);
    delete root.dataset.fellowshipPending;
    if (status) status.textContent = "";
    window.removeEventListener("keydown", dismiss);
    window.removeEventListener("pageshow", clear);
    window.removeEventListener("pagehide", clear);
    clearPending = undefined;
  }
  function dismiss(event: KeyboardEvent) {
    if (event.key === "Escape") clear();
  }
  clearPending = clear;
  window.addEventListener("keydown", dismiss);
  window.addEventListener("pageshow", clear);
  window.addEventListener("pagehide", clear);
}

export function FellowshipLink({ onClick, onFocus, onMouseEnter, ...props }: ComponentProps<"a">) {
  function open(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (props.target && props.target !== "_self") return;
    handoff();
  }

  return <a {...props} onClick={open}
    onFocus={(event) => { preconnect("https://eabiodesign.org"); onFocus?.(event); }}
    onMouseEnter={(event) => { preconnect("https://eabiodesign.org"); onMouseEnter?.(event); }} />;
}
