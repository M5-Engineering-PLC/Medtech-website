// The Media page's LinkedIn section: LinkedIn's own embeds and hand-written cards. Nothing at all when there are none.

import Image from "next/image";

import { Rail, type RailLabels } from "@/components/blocks/Rail";
import type { PublicPost } from "@/lib/admin/posts";

import { Section } from "./Section";

const day = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function PostView({ post }: { post: PublicPost }) {
  if (post.kind === "embed") {
    return (
      <iframe
        src={post.src}
        height={post.height}
        title="LinkedIn post"
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        className="w-full rounded-card border border-border-soft bg-bg-raised"
      />
    );
  }
  return (
    <article className="flex flex-col gap-3 overflow-hidden rounded-card border border-border-soft bg-bg-raised p-5">
      {post.image ? (
        <div className="relative aspect-video overflow-hidden rounded-sm">
          <Image src={post.image.src} alt={post.image.alt} fill sizes="(min-width: 64rem) 25rem, (min-width: 40rem) 50vw, 100vw" className="object-cover" />
        </div>
      ) : null}
      <time dateTime={post.date} className="text-fine text-fg-subtle">{day(post.date)}</time>
      <p className="whitespace-pre-line text-fg-muted">{post.text}</p>
      <a href={post.link} target="_blank" rel="noreferrer" className="link-arrow min-h-hit items-center">
        Read on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </article>
  );
}

export function LinkedInPosts({ posts, labels }: { posts: PublicPost[]; labels: RailLabels }) {
  if (posts.length === 0) return null;
  return (
    <Section id="linkedin" title="From LinkedIn">
      <Rail glide={false} labels={labels} items={posts.map((post) => ({ key: post.id, node: <div className="w-full min-w-0"><PostView post={post} /></div> }))} />
    </Section>
  );
}
