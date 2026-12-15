// Page metadata: one builder so every route carries the same title format, canonical link and share cards.

import type { Metadata } from "next";

function resolveSiteUrl() {
  const fallback = "https://medtech.co.ke";
  // No Vercel fallback: it once put the .vercel.app address into the canonical link, robots and sitemap.
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "").trim();
  try {
    return new URL(raw ? (/^https?:\/\//i.test(raw) ? raw : `https://${raw}`) : fallback);
  } catch {
    return new URL(fallback);
  }
}

export const siteUrl = resolveSiteUrl();
export const siteName = "MedTech Accelerator";
export const siteTitle = `${siteName} | Kenyatta University`;
export const defaultDescription =
  "The MedTech Accelerator at Kenyatta University trains East African innovators and gives them the facilities to turn clinical needs into medical technologies.";

/* Search results cut near 160 characters; end on a whole word instead. */
export function snippet(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.-]+$/, "")}…`;
}

type PageMetaInput = { title?: string; description: string; path: string };

export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const fullTitle = title ? `${title} | ${siteName}` : siteTitle;
  const text = snippet(description);
  return {
    ...(title ? { title } : {}),
    description: text,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_KE", siteName, url: path, title: fullTitle, description: text },
    twitter: { card: "summary_large_image", title: fullTitle, description: text },
  };
}
