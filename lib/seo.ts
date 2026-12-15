// Page metadata: one builder so every route carries the same title format, canonical link and share cards.

import { existsSync } from "node:fs";
import path from "node:path";

import type { Metadata } from "next";

import type { Photo } from "@/content/types";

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

/** An absolute address on this site, for robots, the sitemap and structured data. */
export function absolute(route: string) {
  return new URL(route, siteUrl).toString();
}

/* Search results cut near 160 characters; end on a whole word instead. */
export function snippet(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.-]+$/, "")}…`;
}

/* The share card made from a photograph by scripts/make-share-images.mjs, or none while it has not been made. */
export const shareSize = { width: 1200, height: 630 };
export function shareImage(photo?: Photo) {
  if (!photo) return undefined;
  const url = `/share/${path.basename(photo.src, path.extname(photo.src))}.jpg`;
  return existsSync(path.join(process.cwd(), "public", url)) ? { url, alt: photo.alt, ...shareSize } : undefined;
}

/** "October 2025" to "2025-10": the month only, because the posts give no day. */
export function monthToIso(month?: string) {
  if (!month) return undefined;
  const parsed = new Date(`1 ${month} UTC`);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return `${parsed.getUTCFullYear()}-${String(parsed.getUTCMonth() + 1).padStart(2, "0")}`;
}

type PageMetaInput = {
  title?: string;
  description: string;
  path: string;
  /** The photograph for the share card. Pages without one use the site's default card. */
  image?: Photo;
  /** A newsletter post: shared as an article, with its month when the post gives one. */
  article?: { published?: string };
};

export function pageMetadata({ title, description, path: route, image, article }: PageMetaInput): Metadata {
  const fullTitle = title ? `${title} | ${siteName}` : siteTitle;
  const text = snippet(description);
  const card = shareImage(image);
  const images = card ? [card] : undefined;
  const published = monthToIso(article?.published);
  return {
    ...(title ? { title } : {}),
    description: text,
    alternates: { canonical: route },
    openGraph: {
      ...(article ? { type: "article" as const, ...(published ? { publishedTime: published } : {}) } : { type: "website" as const }),
      locale: "en_KE",
      siteName,
      url: route,
      title: fullTitle,
      description: text,
      ...(images ? { images } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: text, ...(images ? { images } : {}) },
  };
}
