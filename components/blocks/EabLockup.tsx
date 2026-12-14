// The East Africa Biodesign lockup (M5, 2026-12-14): three lines of type under the logo's arc of scattered squares.

/* Positions and sizes measured from the logo, in a 1040 by 640 field: [x, y, half diagonal, colour]. */
const squares: [number, number, number, string][] = [
  [765, 48, 22, "orange"], [885, 67, 24, "red"], [647, 75, 19, "yellow"], [538, 132, 14, "green"], [713, 153, 17, "yellow"],
  [815, 172, 18, "yellow"], [972, 148, 24, "red"], [446, 213, 10, "blue"], [612, 184, 13, "green"], [525, 246, 9, "teal"],
  [619, 278, 9, "teal"], [686, 250, 11, "green"], [755, 263, 13, "green"], [876, 254, 18, "yellow"], [992, 268, 23, "yellow"],
  [771, 332, 12, "teal"], [866, 359, 16, "green"], [960, 386, 20, "green"], [738, 396, 9, "blue"], [813, 452, 12, "blue"], [894, 489, 16, "blue"],
];

export function EabLockup({ title, lines }: { title: string; lines: string[] }) {
  return (
    <h2 className="eab-lockup">
      <span className="sr-only">{title}</span>
      <svg viewBox="0 0 1040 700" aria-hidden="true">
        {squares.map(([x, y, r, colour]) => (
          <path key={`${x}-${y}`} className={`eab-${colour}`} d={`M${x} ${y - r}l${r} ${r}-${r} ${r}-${r}-${r}z`} />
        ))}
        {lines.map((line, index) => (
          <text key={line} x="20" y={392 + index * 120} textLength="688" lengthAdjust="spacingAndGlyphs" data-strong={index > 0 || undefined}>
            {line}
          </text>
        ))}
      </svg>
    </h2>
  );
}
