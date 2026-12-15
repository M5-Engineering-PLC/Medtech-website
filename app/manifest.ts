import { readFileSync } from "node:fs";
import path from "node:path";

import type { MetadataRoute } from "next";

import { defaultDescription, siteName } from "@/lib/seo";

/* Colours come from the design tokens in app/globals.css, the one place a hex value may live (AGENTS.md). */
function token(name: string) {
  const css = readFileSync(path.join(process.cwd(), "app", "globals.css"), "utf8");
  return css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{3,8})\\s*;`, "i"))?.[1];
}

export default function manifest(): MetadataRoute.Manifest {
  const background = token("paper");
  const theme = token("green");
  return {
    name: siteName,
    short_name: "MedTech",
    description: defaultDescription,
    start_url: "/",
    scope: "/",
    display: "browser",
    lang: "en-KE",
    ...(background ? { background_color: background } : {}),
    ...(theme ? { theme_color: theme } : {}),
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
