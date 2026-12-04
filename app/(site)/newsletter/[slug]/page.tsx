// One newsletter post, retyped from the old site. Every post is built at deploy time.

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PostBody } from "@/components/blocks/PostBody";
import { posts } from "@/content/newsletter";
import { available } from "@/lib/photo";
import { postParagraphs } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.id === slug);
  return post ? pageMetadata({ title: post.title, description: post.summary, path: `/newsletter/${post.id}` }) : {};
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = posts.find((item) => item.id === slug);
  if (!post) notFound();

  return (
    <PostBody
      back={{ label: "← All newsletters", href: "/newsletter" }}
      title={post.title}
      date={post.date}
      image={available(post.image)}
      paragraphs={postParagraphs(post.id)}
    />
  );
}
