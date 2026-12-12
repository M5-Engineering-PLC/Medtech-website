// Media page: every newsletter, then event and studio photographs with a lightbox. Modelled on the CDIE media page.
// 2026-12-12 (M5): the Newsletters page merged in here; old /newsletter addresses redirect.

import { NewsletterGrid } from "@/components/blocks/NewsletterGrid";
import { MediaGallery } from "@/components/sections/MediaGallery";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { mediaCopy, mediaGroups } from "@/content/media";
import { posts } from "@/content/newsletter";
import { galleryCopy } from "@/content/ui";
import { withPhoto } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: mediaCopy.title, description: mediaCopy.description, path: "/media" });

export default function MediaPage() {
  return (
    <>
      <PageHero eyebrow={mediaCopy.eyebrow} title={mediaCopy.title} standfirst={mediaCopy.description} />
      <Section id="newsletters" title={mediaCopy.stories}>
        <NewsletterGrid items={posts.map(withPhoto)} />
      </Section>
      {mediaGroups.map(({ title, photos }, index) => (
        <Section key={title} title={title} tone={index % 2 === 0 ? "surface" : undefined}>
          <MediaGallery photos={photos} copy={galleryCopy.lightbox} />
        </Section>
      ))}
    </>
  );
}
