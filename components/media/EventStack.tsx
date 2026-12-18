"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function EventStack({ children }: { children: ReactNode }) {
  const [state, setState] = useState<"folded" | "expanded" | "dismissed">("folded");
  const stack = useRef<HTMLUListElement>(null);
  const firstTap = useRef(false);

  useEffect(() => {
    function foldOutside(event: PointerEvent) {
      if (document.querySelector(".story-dialog[open]")) return;
      if (!stack.current?.contains(event.target as Node)) setState("folded");
    }

    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape" || document.querySelector(".story-dialog[open]")) return;
      const element = stack.current;
      if (element?.contains(document.activeElement)) {
        element.querySelector("button")?.focus({ preventScroll: true });
      }
      setState("dismissed");
    }

    document.addEventListener("pointerdown", foldOutside, true);
    document.addEventListener("keydown", dismiss);
    return () => {
      document.removeEventListener("pointerdown", foldOutside, true);
      document.removeEventListener("keydown", dismiss);
    };
  }, []);

  return (
    <ul ref={stack} className="media-event-stack" role="list" aria-label="Recent events"
      data-expanded={state === "expanded" || undefined} data-dismissed={state === "dismissed" || undefined}
      onPointerEnter={() => setState((current) => current === "dismissed" ? "folded" : current)}
      onPointerDownCapture={(event) => {
        firstTap.current = event.pointerType === "touch" && state !== "expanded";
      }}
      onClickCapture={(event) => {
        if (event.detail && firstTap.current) {
          event.stopPropagation();
          setState("expanded");
        }
        firstTap.current = false;
      }}
      onFocusCapture={() => setState("expanded")}
      onBlur={(event) => {
        // Keep the return target in place while the modal owns focus.
        if (document.querySelector(".story-dialog[open]")) return;
        if (!event.currentTarget.contains(event.relatedTarget)) setState("folded");
      }}>
      {children}
    </ul>
  );
}
