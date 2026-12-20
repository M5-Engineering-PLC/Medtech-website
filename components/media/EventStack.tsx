"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function EventStack({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const stack = useRef<HTMLUListElement>(null);
  const hover = useRef<number | undefined>(undefined);
  const firstTap = useRef(false);

  useEffect(() => {
    function foldOutside(event: PointerEvent) {
      if (document.querySelector(".story-dialog[open]")) return;
      window.clearTimeout(hover.current);
      if (!stack.current?.contains(event.target as Node)) setExpanded(false);
    }

    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape" || document.querySelector(".story-dialog[open]")) return;
      window.clearTimeout(hover.current);
      const element = stack.current;
      if (element?.contains(document.activeElement)) {
        element.querySelector("button")?.focus({ preventScroll: true });
      }
      setExpanded(false);
    }

    document.addEventListener("pointerdown", foldOutside, true);
    document.addEventListener("keydown", dismiss);
    return () => {
      window.clearTimeout(hover.current);
      document.removeEventListener("pointerdown", foldOutside, true);
      document.removeEventListener("keydown", dismiss);
    };
  }, []);

  return (
    <ul ref={stack} className="media-event-stack" role="list" aria-label="Events"
      data-expanded={expanded || undefined}
      onPointerEnter={(event) => {
        // Let a direct click finish on the front card before changing its position.
        if (event.pointerType === "mouse" && matchMedia("(hover: hover)").matches) {
          hover.current = window.setTimeout(() => setExpanded(true), 120);
        }
      }}
      onPointerLeave={(event) => {
        window.clearTimeout(hover.current);
        if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)
          && !document.querySelector(".story-dialog[open]")) setExpanded(false);
      }}
      onPointerDownCapture={(event) => {
        firstTap.current = event.pointerType === "touch" && !expanded;
      }}
      onClickCapture={(event) => {
        if (event.detail && firstTap.current) {
          event.stopPropagation();
          setExpanded(true);
        }
        firstTap.current = false;
      }}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setExpanded(true);
      }}
      onBlur={(event) => {
        // Keep the return target in place while the modal owns focus.
        if (document.querySelector(".story-dialog[open]")) return;
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}>
      {children}
    </ul>
  );
}
