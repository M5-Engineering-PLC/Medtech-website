import type { Metadata } from "next";

import { FacilityList, StudioHeading } from "@/components/sections/FacilityList";
import { JsonLd } from "@/components/seo/JsonLd";
import { sharePhotos } from "@/content/seo";
import { mediaGroups } from "@/content/media";
import { studioDetails, facilities, studioHero, studioMeta, studioVisit } from "@/content/studio";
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
      <FacilityList gallery={{ ...mediaGroups.studio, photos: [...mediaGroups.studio.photos, ...studioDetails].filter(available) }}
        facility={facility} mode={mode} items={facilities.map((item) => ({ ...item, photo: available(item.photo) }))} visit={studioVisit} />
    </>
  );
}
