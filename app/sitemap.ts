import type { MetadataRoute } from "next";

import { posts } from "@/content/newsletter";
import { sharePhotos } from "@/content/seo";
import type { Photo } from "@/content/types";
import { absolute, shareImage, siteUrl } from "@/lib/seo";

// No last-modified date: the site keeps no edit dates, and a made-up one would mislead crawlers.
const pages: { route: string; image?: Photo }[] = [
  { route: "/", image: sharePhotos.home },
  { route: "/about", image: sharePhotos.about },
  { route: "/studio", image: sharePhotos.studio },
  { route: "/media", image: sharePhotos.media },
  { route: "/contact", image: sharePhotos.contact },
  ...posts.map((post) => ({ route: `/media/${post.id}`, image: post.image })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ route, image }) => {
    const card = shareImage(image);
    return {
      url: new URL(route, siteUrl).toString(),
      changeFrequency: "monthly",
      priority: route === "/" ? 1 : 0.7,
      ...(card ? { images: [absolute(card.url)] } : {}),
    };
  });
}
