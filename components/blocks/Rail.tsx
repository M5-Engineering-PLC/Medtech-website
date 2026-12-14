"use client";

/*
  One row of cards, after the Hackcessible people section (M5, 2026-12-14). On a wide screen a row that
  overflows glides sideways in a loop and waits under the pointer. On a phone a `stack` row becomes a
  sticky pile that builds as the page scrolls; other rows are swiped. Reduced motion stops the glide.
*/

import { useRail, type RailOptions } from "./useRail";

export type RailItem = { key: string; node: React.ReactNode };
export type RailLabels = { pause: string; play: string };

export function Rail({ items, labels, stack = false, bleed = false, glide = true }: { items: RailItem[]; labels: RailLabels; stack?: boolean; bleed?: boolean } & RailOptions) {
  /* An edge-to-edge row glides on phones too. */
  const { track, loop, paused, setPaused, hold } = useRail({ glide, always: bleed });
  return (
    <div className="rail" data-stack={stack || undefined} data-bleed={bleed || undefined} data-loop={loop || undefined}>
      <ul ref={track} className="rail-track" {...hold}>
        {items.map((item) => (
          <li key={item.key} className="rail-item">
            {item.node}
          </li>
        ))}
        {/* The second copy only makes the loop seamless: hidden from screen readers and the keyboard. */}
        {loop
          ? items.map((item) => (
              <li key={`copy-${item.key}`} className="rail-item" data-copy aria-hidden="true">
                {item.node}
              </li>
            ))
          : null}
      </ul>
      {loop ? (
        <button type="button" className="rail-toggle" onClick={() => setPaused(!paused)} aria-label={paused ? labels.play : labels.pause}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M4 2.5v11l9-5.5z" : "M4 2.5h3v11H4zM9 2.5h3v11H9z"} />
          </svg>
        </button>
      ) : null}
    </div>
  );
}
