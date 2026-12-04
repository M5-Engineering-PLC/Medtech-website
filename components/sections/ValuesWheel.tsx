// The six core values as a wheel, after the work order's reference graphics, in the logo colours.
/*
  Each value is a segment with its own icon. The wheel is decorative for a
  screen reader; the same values follow as a list with one line each, so
  nothing is held only in the picture.
*/

import type { Value } from "@/content/types";
import { ValueIcon } from "@/components/blocks/ValueIcon";

const C = 300;
const OUTER = 290;
const RIM = 266;
const INNER = 118;
const TONES = [
  { rim: "fill-green", body: "fill-green-wash", text: "text-green-deep" },
  { rim: "fill-blue", body: "fill-blue-wash", text: "text-blue" },
  { rim: "fill-ink", body: "fill-raise", text: "text-ink" },
];

const point = (radius: number, degrees: number) => {
  const r = (degrees * Math.PI) / 180;
  return [C + radius * Math.cos(r), C + radius * Math.sin(r)].map((n) => n.toFixed(2)).join(" ");
};

const arc = (outer: number, inner: number, from: number, to: number) =>
  `M ${point(outer, from)} A ${outer} ${outer} 0 0 1 ${point(outer, to)} L ${point(inner, to)} A ${inner} ${inner} 0 0 0 ${point(inner, from)} Z`;

export function ValuesWheel({ values, centre }: { values: Value[]; centre: string }) {
  const step = 360 / values.length;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,34rem)_1fr] lg:gap-16">
      <svg viewBox="0 0 600 600" className="mx-auto w-full max-w-[34rem]" aria-hidden="true">
        {values.map((value, index) => {
          const from = -90 - step / 2 + index * step + 1.5;
          const to = from + step - 3;
          const mid = (from + to) / 2;
          const tone = TONES[index % TONES.length];
          const [ix, iy] = point(200, mid).split(" ").map(Number);
          return (
            <g key={value.id} className={tone.text}>
              <path d={arc(RIM, INNER, from, to)} className={tone.body} />
              <path d={arc(OUTER, RIM + 4, from, to)} className={tone.rim} />
              <ValueIcon icon={value.icon} x={ix} y={iy - 18} />
              <text x={ix} y={iy + 30} textAnchor="middle" className="fill-current font-display text-[17px] font-bold">
                {value.name}
              </text>
            </g>
          );
        })}
        <circle cx={C} cy={C} r={INNER - 12} className="fill-surface stroke-green-deep" strokeWidth={6} />
        <text x={C} y={C - 6} textAnchor="middle" className="fill-ink font-display text-[24px] font-extrabold tracking-wide">
          {centre.split(" ")[0]?.toUpperCase()}
        </text>
        <text x={C} y={C + 24} textAnchor="middle" className="fill-green font-display text-[24px] font-extrabold tracking-wide">
          {centre.split(" ").slice(1).join(" ").toUpperCase()}
        </text>
      </svg>

      <ul className="grid gap-4 sm:grid-cols-2">
        {values.map((value, index) => (
          <li key={value.id} className="rounded-card border border-line-soft bg-surface p-5">
            <p className={`font-display text-lead font-bold ${TONES[index % TONES.length].text}`}>{value.name}</p>
            <p className="mt-1 text-ink-2">{value.line}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
