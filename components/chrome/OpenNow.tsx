"use client";

/*
  Open-now pill, from the Site Lab preset. Reads the clock in Nairobi, so a
  visitor abroad sees the studio's real state. A screen reader hears the state
  only when it changes while the page is open, through a polite status
  region; the first reading is shown, not announced.
*/

import { useEffect, useRef, useState } from "react";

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
  const [announcement, setAnnouncement] = useState("");
  const last = useRef<boolean | null>(null);

  useEffect(() => {
    const check = () => {
      const next = isOpen(hours);
      if (last.current !== null && last.current !== next) setAnnouncement(next ? copy.open : copy.closed);
      last.current = next;
      setOpen(next);
    };
    check();
    const timer = window.setInterval(check, 60_000);
    return () => window.clearInterval(timer);
  }, [hours, copy]);

  return (
    <span className="inline-flex items-center gap-2">
      {open === null ? null : (
        <span className={`inline-flex items-center gap-1.5 rounded-(--radius-xs) border px-2 py-0.5 font-mono text-micro font-semibold ${open ? "border-footer-accent/50 text-footer-accent" : "border-footer-rule text-footer-fg-muted"}`}>
          <span className="status-dot" />
          {open ? copy.open : copy.closed}
        </span>
      )}
      <span>{label}</span>
      <span role="status" className="sr-only">{announcement}</span>
    </span>
  );
}
