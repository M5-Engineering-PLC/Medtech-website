import type { NewsletterPost } from "@/content/types";
import { PhotoStudy } from "./PhotoStudy";

export function NewsletterGrid({ items, mode }: { items: NewsletterPost[]; mode: string }) {
  return (
    <PhotoStudy mode={mode} stories items={items.map((post) => ({
      id: post.id,
      title: post.title,
      detail: [post.date, post.summary].filter(Boolean).join(" \u00b7 "),
      photo: post.image,
      href: post.href,
    }))} />
  );
}
