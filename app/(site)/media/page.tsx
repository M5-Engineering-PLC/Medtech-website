import { EabLockup } from "@/components/blocks/EabLockup";
import { EventCards } from "@/components/blocks/EventCards";
import { FellowshipPhotoGallery } from "@/components/blocks/FellowshipPhotoGallery";
import { MediaPhotoGrid } from "@/components/blocks/MediaPhotoGrid";
import { NewsletterGrid } from "@/components/blocks/NewsletterGrid";
import { StoryReaderProvider } from "@/components/media/StoryReaderProvider";
import { LinkedInPosts } from "@/components/sections/LinkedInPosts";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { events, mediaCopy, mediaGroups } from "@/content/media";
import { posts } from "@/content/newsletter";
import { searchDescriptions, sharePhotos } from "@/content/seo";
import { galleryCopy } from "@/content/ui";
import { publicPosts } from "@/lib/admin/publicPosts";
import { mediaStories } from "@/lib/media-stories";
import { available, withPhoto } from "@/lib/photo";
import { availablePostParagraphs } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata = pageMetadata({ title: mediaCopy.title, description: searchDescriptions.media, path: "/media", image: sharePhotos.media });

export default async function MediaPage() {
  const linkedIn = await publicPosts();
  const { fellowship, studio, visits } = mediaGroups;
  const fellowshipPhotos = fellowship.photos.flatMap((photo) => available(photo) ?? []);
  const studioPhotos = studio.photos.flatMap((photo) => available(photo) ?? []);
  const visitPhotos = visits.photos.flatMap((photo) => available(photo) ?? []);
  const newsletters = posts.map(withPhoto);
  const { newsletterStories, eventStories } = mediaStories(newsletters, events.map(withPhoto), availablePostParagraphs);
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: mediaCopy.title, path: "/media" }])} />
      <PageHero eyebrow={mediaCopy.title} title={mediaCopy.title} />
      <StoryReaderProvider stories={[...newsletterStories, ...eventStories]}>
        <Section id="newsletters" title={mediaCopy.stories}>
          <NewsletterGrid items={newsletters} />
        </Section>
        {eventStories.length > 0 && (
          <Section id="events" title={mediaCopy.events} tone="surface">
            <EventCards items={eventStories.map(({ id, title, date, image }) => ({ id, title, date, image }))} />
          </Section>
        )}
      </StoryReaderProvider>
      <LinkedInPosts posts={linkedIn} />
      {fellowshipPhotos.length > 0 && (
        <Section id="fellowship-photos">
          <EabLockup title={fellowship.title} word={fellowship.lockup} />
          <FellowshipPhotoGallery photos={fellowshipPhotos} copy={galleryCopy.lightbox} />
        </Section>
      )}
      {studioPhotos.length > 0 && (
        <Section title={studio.title} tone="surface">
          <MediaPhotoGrid photos={studioPhotos} copy={galleryCopy.lightbox} wideFirst />
        </Section>
      )}
      {visitPhotos.length > 0 && (
        <Section title={visits.title}>
          <MediaPhotoGrid photos={visitPhotos} copy={galleryCopy.lightbox} />
        </Section>
      )}
    </>
  );
}
