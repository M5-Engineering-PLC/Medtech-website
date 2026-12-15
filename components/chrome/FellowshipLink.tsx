"use client";

import type { ComponentProps, MouseEvent } from "react";

export function FellowshipLink({ onClick, ...props }: ComponentProps<"a">) {
  function open(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const root = document.documentElement;
    root.dataset.fellowshipPending = "";
    const clear = () => {
      delete root.dataset.fellowshipPending;
      window.removeEventListener("pageshow", clear);
    };
    window.addEventListener("pageshow", clear, { once: true });
    window.setTimeout(clear, 8000);
  }

  return <a {...props} onClick={open} />;
}
