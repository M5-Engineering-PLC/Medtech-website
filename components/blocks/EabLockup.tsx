// The East Africa Biodesign logo as a heading (M5, 2026-12-14), with "Fellowship" set under its type.
// Both artworks are transparent, so the page shows through: dark type on light pages, white type on dark ones.

/* The logo artwork is 817 by 403, and its type runs from the left edge to 561. */
export function EabLockup({ title, word }: { title: string; word: string }) {
  return (
    <h2 className="eab-lockup">
      <span className="sr-only">{title}</span>
      <svg viewBox="0 0 817 505" aria-hidden="true">
        <image className="eab-on-light" href="/brand/eab-on-light.webp" width="817" height="403" />
        <image className="eab-on-dark" href="/brand/eab-on-dark.webp" width="817" height="403" />
        <text x="0" y="497" textLength="561" lengthAdjust="spacingAndGlyphs">
          {word}
        </text>
      </svg>
    </h2>
  );
}
