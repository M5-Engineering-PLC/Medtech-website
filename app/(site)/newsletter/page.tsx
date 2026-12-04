// Newsletters. Work order 2026-12-04: a grid of rows and columns; the "Newsletter & Events" label is gone.

import type { Metadata } from "next";

import { NewsletterGrid } from "@/components/blocks/NewsletterGrid";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { newsletterHero, posts } from "@/content/newsletter";
import { withPhoto } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Newsletters", description: newsletterHero.standfirst, path: "/newsletter" });

export default function NewsletterPage() {
  return (
    <>
      <PageHero {...newsletterHero} />
      <Section>
        <NewsletterGrid items={posts.map(withPhoto)} />
      </Section>
    </>
  );
}
