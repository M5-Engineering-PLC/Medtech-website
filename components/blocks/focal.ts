// Passes a photograph's focal point to CSS (.focal in globals.css), which picks the one for the screen width.

import type { CSSProperties } from "react";

import type { Photo } from "@/content/types";

export function focalStyle({ focus, focusNarrow }: Photo): CSSProperties | undefined {
  if (!focus && !focusNarrow) return undefined;
  return { "--focus": focus, "--focus-narrow": focusNarrow ?? focus } as CSSProperties;
}
