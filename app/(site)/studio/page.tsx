import type { Metadata } from "next";

import { FacilityList, StudioHeading } from "@/components/sections/FacilityList";
import { StudioPhotos } from "@/components/sections/StudioPhotos";
import { JsonLd } from "@/components/seo/JsonLd";
import { sharePhotos } from "@/content/seo";
import { facilities, studioDetails, studioHero, studioMeta, studioPhotos, studioVisit } from "@/content/studio";
import { galleryCopy } from "@/content/ui";
import { available } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: studioHero.title, description: studioMeta.description, path: "/studio", image: sharePhotos.studio,
});

export default function StudioPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: studioHero.title, path: "/studio" }])} />
      <StudioHeading {...studioHero} />
      <StudioPhotos
        photos={studioPhotos.flatMap((photo) => available(photo) ?? [])}
        details={studioDetails.flatMap((photo) => available(photo) ?? [])}
        copy={galleryCopy.lightbox}
      />
      <FacilityList items={facilities.map((item) => ({ ...item, photo: available(item.photo) }))} visit={studioVisit} />
    </>
  );
}
