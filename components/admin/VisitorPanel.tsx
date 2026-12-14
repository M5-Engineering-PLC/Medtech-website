// Visitor numbers: two totals, the last fourteen days and the most read pages.

import Link from "next/link";

import type { VisitorReport } from "@/lib/admin/visitors";

import { DayBars } from "./DayBars";
import { Notice } from "./Notice";

const card = "rounded-card border border-border-soft bg-bg-raised p-5";

export function VisitorPanel({ report }: { report: VisitorReport | string | null }) {
  if (report === null) {
    return (
      <Notice>
        Visitor numbers appear here once the Vercel token and project ID are saved under{" "}
        <Link href="/admin/integrations" className="font-bold text-accent underline">Integrations</Link>.
      </Notice>
    );
  }
  if (typeof report === "string") return <Notice>{report}</Notice>;
  const totals = [["Visitors, last 30 days", report.visitors], ["Page views, last 30 days", report.pageviews]] as const;
  return (
    <section aria-label="Visitors" className="grid gap-4 lg:grid-cols-2">
      <div className="grid grid-cols-2 gap-4">
        {totals.map(([label, value]) => (
          <div key={label} className={card}>
            <p className="text-fine text-fg-subtle">{label}</p>
            <p className="mt-2 text-head tabular-nums text-fg">{value}</p>
          </div>
        ))}
        <div className={`${card} col-span-2`}>
          <h2 className="text-body text-fg">Most visited pages</h2>
          <ul className="mt-3 flex flex-col gap-1">
            {report.pages.map((page) => (
              <li key={page.path} className="flex justify-between gap-3 text-fine text-fg-muted">
                <span className="truncate">{page.path}</span>
                <span className="font-mono tabular-nums">{page.pageviews}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <DayBars title="Visitors per day, last 14 days" days={report.days} />
    </section>
  );
}
