// Home. Work order 2026-12-04: fast hero, the fellowship in its own container, partners. Nothing repeated.

import type { Metadata } from "next";

import { FellowshipPanel } from "@/components/sections/FellowshipPanel";
import { HomeHero } from "@/components/sections/HomeHero";
import { LabMosaic } from "@/components/sections/LabMosaic";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { Section } from "@/components/sections/Section";
import { heroDesign } from "@/content/design";
import { fellowship, homeHero, labCopy, labTiles, partners, partnersCopy } from "@/content/home";
import { sharePhotos } from "@/content/seo";
import { site } from "@/content/site";
import { heroSlidesCopy } from "@/content/ui";
import { available } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ description: homeHero.standfirst, path: "/", image: sharePhotos.home });

export default function HomePage() {
  const partnerList = partners.map((partner) => ({ ...partner, logo: available(partner.logo) }));
  return (
    <>
      <HomeHero
        {...homeHero}
        slides={homeHero.slides.map(available).filter((photo) => photo !== undefined)}
        place={site.institution}
        slideCopy={heroSlidesCopy}
        glass={heroDesign.glass}
        parallax={heroDesign.parallax}
      />

      <Section id="lab" eyebrow={labCopy.eyebrow} title={labCopy.title}>
        <LabMosaic tiles={labTiles.filter((tile) => available(tile) !== undefined)} />
      </Section>

      <Section id="fellowship">
        <FellowshipPanel
          eyebrow={fellowship.eyebrow}
          title={fellowship.title}
          body={fellowship.body}
          image={available(fellowship.image)}
          apply={{ label: fellowship.applyLabel, href: fellowship.applyHref }}
          site={{ label: fellowship.siteLabel, href: fellowship.siteHref }}
        />
      </Section>

      <Section eyebrow={partnersCopy.eyebrow} title={partnersCopy.title} tone="surface">
        <PartnerStrip partners={partnerList} />
      </Section>
    </>
  );
}
