// Line icons for the six core values, drawn on a 24-unit grid. Used inside the values wheel.

const ICONS: Record<string, string> = {
  people: "M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1 M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7 M22 19v-1a4 4 0 0 0-3-3.9 M16 4.1a3.5 3.5 0 0 1 0 6.8",
  check: "M9 3h6v3H9z M7 4.5H5V21h14V4.5h-2 M8.5 13.5l2.5 2.5 4.5-4.5",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5 4.5-4.5",
  bulb: "M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z",
  leaf: "M5 20c0-9 5.5-15 15-15 0 9.5-6 15-14.5 15 M5 20c3-4.5 6.5-7.5 10.5-10",
};

export function ValueIcon({ icon, x, y, size = 40 }: { icon: string; x: number; y: number; size?: number }) {
  const scale = size / 24;
  return (
    <path
      d={ICONS[icon] ?? ICONS.check}
      transform={`translate(${x - size / 2} ${y - size / 2}) scale(${scale})`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6 / scale + 0.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}
