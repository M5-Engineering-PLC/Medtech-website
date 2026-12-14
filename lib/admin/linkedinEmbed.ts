/*
  Turns what an admin pastes (LinkedIn's embed code, an embed address or a post
  address) into a post identifier. Nothing pasted is ever put on the page: the
  iframe is built here from the identifier alone.
*/

export type EmbedRef = { urn: string; height: number; collapsed: boolean };

const URN = /^urn:li:(share|ugcPost|activity):(\d{10,25})$/;
/* A copied post address: .../posts/name_words-activity-7123456789012345678-abcd */
const SLUG = /[-_](share|ugcPost|activity)-(\d{10,25})(?:-|$)/;
const HOST = /^(?:(?:www|[a-z]{2})\.)?linkedin\.com$/;

const DEFAULT_HEIGHT = 600;
const clampHeight = (value: number) => Math.min(1400, Math.max(200, value));

/** An https linkedin.com address, or null. */
export function linkedInUrl(value: string): URL | null {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" && HOST.test(url.hostname) && !url.username && !url.port ? url : null;
  } catch {
    return null;
  }
}

function decoded(path: string) {
  try {
    return decodeURIComponent(path);
  } catch {
    return "";
  }
}

function urnFrom(url: URL) {
  const parts = decoded(url.pathname).split("/").filter(Boolean);
  if (parts[0] === "embed" && parts[1] === "feed" && parts[2] === "update") return URN.test(parts[3] ?? "") ? parts[3] : null;
  if (parts[0] === "feed" && parts[1] === "update") return URN.test(parts[2] ?? "") ? parts[2] : null;
  if (parts[0] === "posts") {
    const found = SLUG.exec(parts[1] ?? "");
    return found ? `urn:li:${found[1]}:${found[2]}` : null;
  }
  return null;
}

export function parseEmbed(pasted: string): EmbedRef | null {
  const text = pasted.trim();
  const isCode = text.startsWith("<");
  const source = isCode ? /^<iframe\s[^>]*?\bsrc="([^"]+)"/i.exec(text)?.[1] : text;
  const url = source ? linkedInUrl(source.replaceAll("&amp;", "&")) : null;
  if (!url || (isCode && !url.pathname.startsWith("/embed/"))) return null;
  const urn = urnFrom(url);
  if (!urn) return null;
  const height = isCode ? Number(/\bheight="(\d{2,4})"/i.exec(text)?.[1]) : NaN;
  return { urn, height: height ? clampHeight(height) : DEFAULT_HEIGHT, collapsed: url.searchParams.get("collapsed") === "1" };
}

export const embedSrc = ({ urn, collapsed }: Pick<EmbedRef, "urn" | "collapsed">) =>
  `https://www.linkedin.com/embed/feed/update/${urn}${collapsed ? "?collapsed=1" : ""}`;
