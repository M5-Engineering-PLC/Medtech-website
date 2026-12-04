// Resolve a photo to itself only when its file is in public/, so a page never shows a broken image.
/*
  The photographs from the old site are imported by hand (see
  scripts/import-legacy-photos.mjs). Until a file is present, the component
  receives nothing and draws a plain brand panel instead. Server-only: it reads
  the file system at build time.
*/

import { existsSync } from "node:fs";
import path from "node:path";

import type { Photo } from "@/content/types";

export function available(photo?: Photo): Photo | undefined {
  if (!photo) return undefined;
  return existsSync(path.join(process.cwd(), "public", photo.src)) ? photo : undefined;
}

export function withPhoto<T extends { image?: Photo }>(item: T): T {
  return { ...item, image: available(item.image) };
}
