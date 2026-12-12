// Media page: event and studio photographs with a lightbox, then the latest newsletter stories. Modelled on the CDIE media page.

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
      {mediaGroups.map(({ title, photos }) => (
        <Section key={title} title={title}>
          <MediaGallery photos={photos} copy={galleryCopy.lightbox} />
        </Section>
      ))}
      <Section title={mediaCopy.stories} tone="surface">
        <NewsletterGrid items={posts.slice(0, 3).map(withPhoto)} />
      </Section>
    </>
  );
}
