// Launchpad Design Studio. The 3D tour is pending (work order 2026-12-04); photographs, the facilities and a visit link stand in.

import type { Metadata } from "next";
import Link from "next/link";

import { FacilityList } from "@/components/sections/FacilityList";
import { PageHero } from "@/components/sections/PageHero";
import { PhotoGrid } from "@/components/sections/PhotoGrid";
import { Section } from "@/components/sections/Section";
import { facilities, studioHero, studioPhotos, studioVisit } from "@/content/studio";
import { available } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Launchpad Design Studio", description: studioHero.standfirst, path: "/studio" });

export default function StudioPage() {
  return (
    <>
      <PageHero {...studioHero} />
      <Section>
        <PhotoGrid photos={studioPhotos.flatMap((photo) => available(photo) ?? [])} />
      </Section>
      <Section tone="surface">
        <FacilityList items={facilities} />
        <div className="container-card mt-10 flex flex-col items-start gap-4 p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-[56ch]">
            <h2 className="text-title text-ink">{studioVisit.title}</h2>
            <p className="mt-2 text-ink-2">{studioVisit.body}</p>
          </div>
          <Link href={studioVisit.action.href} className="button button-green shrink-0">
            {studioVisit.action.label}
          </Link>
        </div>
      </Section>
    </>
  );
}
