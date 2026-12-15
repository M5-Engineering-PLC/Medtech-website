import Image from "next/image";
import Link from "next/link";

import type { NewsletterPost } from "@/content/types";

function NewsletterTitle({ post }: { post: NewsletterPost }) {
  return (
    <h3>
      {post.href ? <Link href={post.href} className="media-story-link">{post.title}</Link> : post.title}
    </h3>
  );
}

export function NewsletterGrid({ items: [lead, ...archive] }: { items: NewsletterPost[] }) {
  if (!lead) return null;

  return (
    <>
      <article className="media-news-lead">
        {lead.image && (
          <div className="media-news-cover">
            <Image src={lead.image.src} alt={lead.image.alt} fill sizes="(min-width: 80rem) 42rem, (min-width: 48rem) 54vw, 100vw" />
          </div>
        )}
        <div className="media-news-intro">
          {lead.date && <p className="media-story-date">{lead.date}</p>}
          <NewsletterTitle post={lead} />
          <p>{lead.summary}</p>
        </div>
      </article>
      {archive.length > 0 && (
        <ul className="media-news-archive">
          {archive.map((post) => (
            <li key={post.id} className="media-news-entry">
              {post.image && (
                <div className="media-news-thumb">
                  <Image src={post.image.src} alt="" fill sizes="6rem" />
                </div>
              )}
              <div>
                {post.date && <p className="media-story-date">{post.date}</p>}
                <NewsletterTitle post={post} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
