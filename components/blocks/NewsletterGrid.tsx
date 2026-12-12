// Newsletters as a grid of rows and columns, after CDIE: photo, date, title, summary, read-more link.

import Image from "next/image";
import Link from "next/link";

import type { NewsletterPost } from "@/content/types";

export function NewsletterGrid({ items }: { items: NewsletterPost[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
      {items.map((post) => (
        <li key={post.id} className="card-hit group flex flex-col overflow-hidden rounded-lg border border-border-soft bg-bg-raised shadow-1">
          <div className="relative aspect-[16/10] overflow-hidden bg-accent-quiet">
            {post.image ? (
              <>
                {/* 2026-12-12: most newsletter photographs are small. The whole photograph shows, never stretched to fill; a soft copy of it fills the frame behind. */}
                <Image src={post.image.src} alt="" aria-hidden="true" fill sizes="64px" className="news-card-backdrop object-cover" />
                <Image src={post.image.src} alt={post.image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain" />
              </>
            ) : (
              <span aria-hidden="true" className="brand-panel absolute inset-0" />
            )}
          </div>
          <div className="flex flex-1 flex-col gap-2 p-5 md:p-6">
            {post.date ? <p className="meta">{post.date}</p> : null}
            <h2 className="text-lead font-bold leading-snug text-fg">{post.title}</h2>
            <p className="text-fg-muted">{post.summary}</p>
            {post.href ? (
              <div className="mt-auto border-t border-border-soft pt-4">
                <Link href={post.href} className="stretch link-arrow">
                  Read more
                </Link>
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
