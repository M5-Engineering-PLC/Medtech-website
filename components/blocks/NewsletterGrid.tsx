// Newsletters as one row of cards (M5, 2026-12-14): photo, date, title, summary, read-more link.

import Image from "next/image";
import Link from "next/link";

import { Rail, type RailLabels } from "@/components/blocks/Rail";

import type { NewsletterPost } from "@/content/types";

export function NewsletterGrid({ items, labels }: { items: NewsletterPost[]; labels: RailLabels }) {
  if (items.length === 0) return null;
  return (
    <Rail
      stack
      labels={labels}
      items={items.map((post) => ({ key: post.id, node: (
        <article className="card-hit group flex flex-col overflow-hidden rounded-lg border border-border-soft bg-bg-raised shadow-1 h-full w-full">
          <div className="rail-photo relative aspect-[16/10] overflow-hidden bg-accent-quiet">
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
            <h3 className="text-lead font-bold leading-snug text-fg">{post.title}</h3>
            <p className="text-fg-muted">{post.summary}</p>
            {post.href ? (
              <div className="mt-auto border-t border-border-soft pt-4">
                <Link href={post.href} className="stretch link-arrow">
                  Read more<span className="sr-only">: {post.title}</span>
                </Link>
              </div>
            ) : null}
          </div>
        </article>
      ) }))}
    />
  );
}
