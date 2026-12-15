// Launchpad Design Studio. The 3D tour is pending (work order 2026-12-04); photographs, the facilities and a visit link stand in.

import type { Metadata } from "next";

import { CallToAction } from "@/components/sections/CallToAction";
import { FacilityList } from "@/components/sections/FacilityList";
import { PageHero } from "@/components/sections/PageHero";
import { MediaGallery } from "@/components/sections/MediaGallery";
import { Section } from "@/components/sections/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { sharePhotos } from "@/content/seo";
import { facilities, facilityActionHref, studioHero, studioIntro, studioMeta, studioPhotos, studioVisit } from "@/content/studio";
import { galleryCopy, railCopy } from "@/content/ui";
import { available } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({ title: "Launchpad Design Studio", description: studioMeta.description, path: "/studio", image: sharePhotos.studio });

export default function StudioPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Launchpad Design Studio", path: "/studio" }])} />
      <PageHero {...studioHero} image={available(studioHero.image)} />
      {/* 2026-12-12 (M5): facilities first, each with its photograph; the other photographs after. */}
      {/* 2026-12-12 (client review): the Launchpad description introduces the list; Launchpad is not an item in it. */}
      <Section eyebrow={studioIntro.eyebrow} title={studioIntro.title} standfirst={studioIntro.standfirst}>
        <FacilityList items={facilities.map((facility) => ({ ...facility, photo: available(facility.photo) }))} actionHref={facilityActionHref} leadAction={studioIntro.action} />
      </Section>
      {/* 2026-12-14 (M5): one endless, edge-to-edge carousel of rooms, machines and workspaces; no filters or figure numbers. */}
      <Section tone="surface" bleed={<MediaGallery title={studioHero.title} layout="strip" photos={studioPhotos.flatMap((photo) => available(photo) ?? [])} copy={galleryCopy.lightbox} labels={railCopy} />} />
      <Section>
        <CallToAction {...studioVisit} />
      </Section>
    </>
  );
}
