"use client";

import { preconnect } from "react-dom";
import type { ComponentProps, MouseEvent } from "react";

let clearPending: (() => void) | undefined;

function handoff() {
  clearPending?.();
  const root = document.documentElement;
  const show = window.setTimeout(() => {
    root.dataset.fellowshipPending = "";
  }, 150);
  const timeout = window.setTimeout(clear, 8000);
  function clear() {
    window.clearTimeout(show);
    window.clearTimeout(timeout);
    delete root.dataset.fellowshipPending;
    window.removeEventListener("pageshow", clear);
    window.removeEventListener("pagehide", clear);
    clearPending = undefined;
  }
  clearPending = clear;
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
