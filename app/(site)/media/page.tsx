// Media page: every newsletter, then event and studio photographs with a lightbox. Modelled on the CDIE media page.
// 2026-12-12 (M5): the Newsletters page merged in here; old /newsletter addresses redirect.

import { EventCards } from "@/components/blocks/EventCards";
import { NewsletterGrid } from "@/components/blocks/NewsletterGrid";
import { LinkedInPosts } from "@/components/sections/LinkedInPosts";
import { MediaGallery } from "@/components/sections/MediaGallery";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { events, mediaCopy, mediaGroups } from "@/content/media";
import { posts } from "@/content/newsletter";
import { searchDescriptions, sharePhotos } from "@/content/seo";
import { galleryCopy, railCopy } from "@/content/ui";
import { publicPosts } from "@/lib/admin/publicPosts";
import { available, withPhoto } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata = pageMetadata({ title: mediaCopy.title, description: searchDescriptions.media, path: "/media", image: sharePhotos.media });

export default async function MediaPage() {
  const linkedIn = await publicPosts();
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: mediaCopy.title, path: "/media" }])} />
      <PageHero eyebrow={mediaCopy.eyebrow} title={mediaCopy.title} standfirst={mediaCopy.description} />
      <Section id="newsletters" title={mediaCopy.stories}>
        <NewsletterGrid items={posts.map(withPhoto)} labels={railCopy} />
      </Section>
      {/* 2026-12-12 (M5): events are cards with a short description, linking to the social post. */}
      <Section id="events" title={mediaCopy.events} standfirst={mediaCopy.eventsStandfirst} tone="surface">
        <EventCards items={events.map((event) => ({ ...event, image: available(event.image) ?? event.image }))} labels={railCopy} />
      </Section>
      <LinkedInPosts posts={linkedIn} labels={railCopy} />
      {mediaGroups.map((group, index) => {
        const { title, layout, photos } = group;
        const gallery = <MediaGallery title={title} lockup={"lockup" in group ? group.lockup : undefined} layout={layout} photos={photos} copy={galleryCopy.lightbox} labels={railCopy} />;
        const tone = index % 2 === 0 ? undefined : "surface";
        /* A strip runs to both edges of the page; a cover section holds its own heading beside the frame. */
        return layout === "strip" ? (
          <Section key={title} title={title} tone={tone} bleed={gallery} />
        ) : (
          <Section key={title} tone={tone}>
            {gallery}
          </Section>
        );
      })}
    </>
  );
}
