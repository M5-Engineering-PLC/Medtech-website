import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/seo";

// The admin area also sends noindex headers (next.config.ts); the API serves forms and images, not pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin"] }],
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
    host: siteUrl.host,
  };
}
