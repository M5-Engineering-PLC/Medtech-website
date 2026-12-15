/*
  Visitor numbers from Vercel's Web Analytics query API, adapted from CDIE
  (vercel.com/docs/analytics/web-analytics-api). Three reads, cached fifteen
  minutes so the dashboard does not spend the allowance on every visit.
*/

import { valuesFor } from "./integrations.ts";

const API = "https://api.vercel.com/v1/query/web-analytics/visits";
const DAY_MS = 24 * 60 * 60 * 1000;

export type VisitorReport = {
  visitors: number;
  pageviews: number;
  days: { label: string; value: number }[];
  pages: { path: string; pageviews: number }[];
};

type Config = Record<string, string>;

const day = (offset: number) => new Date(Date.now() - offset * DAY_MS).toISOString().slice(0, 10);

export async function queryAnalytics<T>(config: Config, path: string, params: Record<string, string>, seconds = 900): Promise<T> {
  const search = new URLSearchParams({ projectId: config.projectId, ...(config.teamId ? { teamId: config.teamId } : {}), ...params });
  const response = await fetch(`${API}/${path}?${search}`, {
    headers: { Authorization: `Bearer ${config.token}` },
    next: { revalidate: seconds },
  });
  if (!response.ok) throw new Error(`Vercel answered ${response.status}`);
  return ((await response.json()) as { data: T }).data;
}

/** Null when no token or project is set; a sentence when Vercel could not be read. */
export async function readVisitors(): Promise<VisitorReport | string | null> {
  const config = await valuesFor("analytics");
  if (!config.token || !config.projectId) return null;
  const month = { since: day(29), until: day(0) };
  try {
    const [total, daily, pages] = await Promise.all([
      queryAnalytics<{ visitors: number; pageviews: number }>(config, "count", month),
      queryAnalytics<{ timestamp: string; visitors: number }[]>(config, "aggregate", { since: day(13), until: day(0), by: "day" }),
      queryAnalytics<{ requestPath: string; pageviews: number }[]>(config, "aggregate", { ...month, by: "requestPath", limit: "6" }),
    ]);
    return {
      visitors: total.visitors,
      pageviews: total.pageviews,
      days: daily.map((row) => ({ label: new Date(row.timestamp).toLocaleDateString("en-GB", { day: "numeric", timeZone: "UTC" }), value: row.visitors })),
      pages: pages.filter((row) => row.requestPath !== "Others").map((row) => ({ path: row.requestPath, pageviews: row.pageviews })),
    };
  } catch (error) {
    console.error("[admin] visitor analytics", (error as Error).message);
    return `Visitor numbers could not be read just now (${(error as Error).message}).`;
  }
}
