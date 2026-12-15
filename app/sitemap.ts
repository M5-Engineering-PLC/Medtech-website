import type { MetadataRoute } from "next";

import { posts } from "@/content/newsletter";
import { siteUrl } from "@/lib/seo";

const routes = ["/", "/about", "/studio", "/media", "/contact", ...posts.map((post) => `/media/${post.id}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: new URL(route, siteUrl).toString(), changeFrequency: "monthly", priority: route === "/" ? 1 : 0.7 }));
}
