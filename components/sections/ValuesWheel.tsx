"use client";

import { useState } from "react";
import type { Value } from "@/content/types";
import { ValueIcon } from "@/components/blocks/ValueIcon";

const C = 300;
const OUTER = 290;
const RIM = 266;
const INNER = 118;
const TONES = [
  { rim: "fill-accent", body: "fill-accent-quiet", text: "text-accent-strong" },
  { rim: "fill-info", body: "fill-info-quiet", text: "text-info" },
  { rim: "fill-fg", body: "fill-bg-muted", text: "text-fg" },
];

const point = (radius: number, degrees: number) => {
  const r = (degrees * Math.PI) / 180;
  return [C + radius * Math.cos(r), C + radius * Math.sin(r)].map((n) => n.toFixed(2)).join(" ");
};

const arc = (outer: number, inner: number, from: number, to: number) =>
  `M ${point(outer, from)} A ${outer} ${outer} 0 0 1 ${point(outer, to)} L ${point(inner, to)} A ${inner} ${inner} 0 0 0 ${point(inner, from)} Z`;

const hoverMode = () => document.documentElement.dataset.vValues !== "click";

export function ValuesWheel({ values, centre }: { values: Value[]; centre: string }) {
  const [selected, select] = useState<Value | null>(null);
  const step = 360 / values.length;
  return (
    <div
      className="values-stage"
      data-open={selected ? "" : undefined}
      onPointerLeave={(event) => {
        if (hoverMode() && event.pointerType === "mouse" && !event.currentTarget.querySelector(":focus-visible")) select(null);
      }}
      onBlur={(event) => {
        if (hoverMode() && !event.currentTarget.contains(event.relatedTarget)) select(null);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") select(null);
      }}
    >
      <svg viewBox="0 0 600 600" className="values-wheel" role="group" aria-label={centre}>
        {values.map((value, index) => {
          const from = -90 - step / 2 + index * step + 1.5;
          const to = from + step - 3;
          const mid = (from + to) / 2;
          const tone = TONES[index % TONES.length];
          const [ix, iy] = point(200, mid).split(" ").map(Number);
          return (
            <g
              key={value.id}
              className={tone.text}
              role="button"
              tabIndex={0}
              data-value={value.id}
              aria-label={value.name}
              aria-pressed={selected?.id === value.id}
              onPointerMove={(event) => {
                // Moving the wheel under a stationary pointer must not select another sector.
                if (hoverMode() && event.pointerType === "mouse") select(value);
              }}
              onFocus={() => { if (hoverMode()) select(value); }}
              onClick={() => select(value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  select(value);
                }
              }}
            >
              <path d={arc(RIM, INNER, from, to)} className={tone.body} />
              <path d={arc(OUTER, RIM + 4, from, to)} className={tone.rim} />
              <ValueIcon icon={value.icon} x={ix} y={iy - 18} />
              <text x={ix} y={iy + 30} textAnchor="middle" className="values-wheel-label fill-current font-display font-bold">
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

      <div className="values-details" aria-live="polite" aria-atomic="true">
        {values.map((value) => (
          <div key={value.id} className="value-detail" aria-hidden={selected?.id !== value.id}>
            <h3 className="text-head text-fg">{value.name}</h3>
            <p className="text-lead text-fg-muted">{value.line}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
