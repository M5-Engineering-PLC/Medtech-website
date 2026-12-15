// One newsletter post, retyped from the old site. Every post is built at deploy time.
// 2026-12-12 (M5): Newsletters merged into Media, so posts live at /media/<id>.

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PostBody } from "@/components/blocks/PostBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { mediaCopy } from "@/content/media";
import { posts } from "@/content/newsletter";
import { sharePhotos } from "@/content/seo";
import { available } from "@/lib/photo";
import { postParagraphs } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";
import { article, breadcrumbs } from "@/lib/structured-data";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.id === slug);
  return post ? pageMetadata({ title: post.title, description: post.summary, path: `/media/${post.id}`, image: post.image ?? sharePhotos.media, article: { published: post.date } }) : {};
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = posts.find((item) => item.id === slug);
  if (!post) notFound();

  const path = `/media/${post.id}`;
  const data = [
    article({ title: post.title, summary: post.summary, path, date: post.date, image: post.image ?? sharePhotos.media }),
    breadcrumbs([
      { name: mediaCopy.title, path: "/media" },
      { name: post.title, path },
    ]),
  ];
  return (
    <>
      <JsonLd data={data} />
      <PostBody
        back={{ label: mediaCopy.back, href: "/media#newsletters" }}
        title={post.title}
        date={post.date}
        image={available(post.image)}
        paragraphs={postParagraphs(post.id)}
      />
    </>
  );
}
