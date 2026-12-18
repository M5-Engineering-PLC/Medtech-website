"use client";

import { useRef, useState, type ReactNode } from "react";

export function EventStack({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const firstTap = useRef(false);
  return (
    <ul className="media-event-stack" role="list" aria-label="Recent events" data-expanded={expanded || undefined}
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
      onFocusCapture={() => setExpanded(true)}
      onBlur={(event) => {
        // Keep the return target in place while the modal owns focus.
        if (document.querySelector(".story-dialog[open]")) return;
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}>
      {children}
    </ul>
  );
}
