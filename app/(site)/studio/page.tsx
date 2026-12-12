// Launchpad Design Studio. The 3D tour is pending (work order 2026-12-04); photographs, the facilities and a visit link stand in.

import type { Metadata } from "next";

import { CallToAction } from "@/components/sections/CallToAction";
import { FacilityList } from "@/components/sections/FacilityList";
import { PageHero } from "@/components/sections/PageHero";
import { PhotoGrid } from "@/components/sections/PhotoGrid";
import { Section } from "@/components/sections/Section";
import { galleryDesign } from "@/content/design";
import { facilities, facilityActionHref, facilityPhotoSources, studioHero, studioIntro, studioMeta, studioPhotos, studioVisit } from "@/content/studio";
import { galleryCopy } from "@/content/ui";
import { available } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Launchpad Design Studio", description: studioMeta.description, path: "/studio" });

export default function StudioPage() {
  return (
    <>
      <PageHero {...studioHero} />
      {/* 2026-12-12 (M5): facilities first, each with its photograph; the other photographs after. */}
      {/* 2026-12-12 (client review): the Launchpad description introduces the list; Launchpad is not an item in it. */}
      <Section eyebrow={studioIntro.eyebrow} title={studioIntro.title} standfirst={studioIntro.standfirst}>
        <FacilityList items={facilities.map((facility) => ({ ...facility, photo: available(facility.photo) }))} actionHref={facilityActionHref} leadAction={studioIntro.action} />
      </Section>
      <Section tone="surface">
        <PhotoGrid photos={studioPhotos.filter((photo) => !facilityPhotoSources.includes(photo.src)).flatMap((photo) => available(photo) ?? [])} copy={galleryCopy} design={galleryDesign} />
        <CallToAction {...studioVisit} />
      </Section>
    </>
  );
}
