// Newsletters as a grid of rows and columns, after CDIE: photo, date, title, summary, read-more link.

import Image from "next/image";
import Link from "next/link";

import type { NewsletterPost } from "@/content/types";

export function NewsletterGrid({ items }: { items: NewsletterPost[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
      {items.map((post) => (
        <li key={post.id} className="card-hit group flex flex-col overflow-hidden rounded-lg border border-line-soft bg-surface shadow-1">
          <div className="relative aspect-[16/10] overflow-hidden bg-green-wash">
            {post.image ? (
              <Image src={post.image.src} alt={post.image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="zoom-media object-cover" />
            ) : (
              <span aria-hidden="true" className="brand-panel absolute inset-0" />
            )}
          </div>
          <div className="flex flex-1 flex-col gap-2 p-5 md:p-6">
            {post.date ? <p className="meta">{post.date}</p> : null}
            <h2 className="text-lead font-bold leading-snug text-ink">{post.title}</h2>
            <p className="text-ink-2">{post.summary}</p>
            {post.href ? (
              <div className="mt-auto border-t border-line-soft pt-4">
                <Link href={post.href} className="stretch link-arrow">
                  Read more <span className="arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
