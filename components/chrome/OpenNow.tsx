"use client";

// Open-now pill, from the Site Lab preset. Reads the clock in Nairobi, so a visitor abroad sees the studio's real state.

import { useEffect, useState } from "react";

import type { openHoursCopy } from "@/content/ui";

export type OpenHours = { days: readonly number[]; opens: number; closes: number; timeZone: string };

const isOpen = ({ days, opens, closes, timeZone }: OpenHours) => {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "short", hour: "numeric", hourCycle: "h23" }).formatToParts(new Date());
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.find((part) => part.type === "weekday")?.value ?? "");
  const hour = Number(parts.find((part) => part.type === "hour")?.value);
  return days.includes(day) && hour >= opens && hour < closes;
};

export function OpenNow({ hours, label, copy }: { hours: OpenHours; label: string; copy: typeof openHoursCopy }) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => setOpen(isOpen(hours));
    check();
    const timer = window.setInterval(check, 60_000);
    return () => window.clearInterval(timer);
  }, [hours]);

  return (
    <span className="inline-flex items-center gap-2">
      {open === null ? null : (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-micro font-bold ${open ? "bg-green-live/20 text-green-wash" : "bg-surface/10 text-surface/70"}`}>
          <span className="status-dot" data-live={open} />
          {open ? copy.open : copy.closed}
        </span>
      )}
      <span>{label}</span>
    </span>
  );
}
