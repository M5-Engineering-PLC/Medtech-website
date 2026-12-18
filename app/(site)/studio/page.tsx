import type { Metadata } from "next";

import { FacilityList, StudioHeading } from "@/components/sections/FacilityList";
import { JsonLd } from "@/components/seo/JsonLd";
import { sharePhotos } from "@/content/seo";
import { facilities, studioGallery, studioHero, studioMeta, studioVisit } from "@/content/studio";
import { available } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";
import { photoStudy } from "@/lib/photo-study";

export const metadata: Metadata = pageMetadata({
  title: studioHero.title, description: studioMeta.description, path: "/studio", image: sharePhotos.studio,
});

export default async function StudioPage({ searchParams }: { searchParams: Promise<{ study?: string | string[]; facility?: string }> }) {
  const { facility } = await searchParams;
  const mode = await photoStudy(searchParams, "plate");
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: studioHero.title, path: "/studio" }])} />
      <StudioHeading {...studioHero} />
      <FacilityList gallery={{ ...studioGallery, photos: studioGallery.photos.filter(available) }}
        facility={facility} mode={mode} items={facilities.map((item) => ({ ...item, photo: available(item.photo) }))} visit={studioVisit} />
    </>
  );
}
