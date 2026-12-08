// Home. Work order 2026-12-04: fast hero, the fellowship in its own container, partners. Nothing repeated.

import type { Metadata } from "next";

import { FellowshipPanel } from "@/components/sections/FellowshipPanel";
import { HomeHero } from "@/components/sections/HomeHero";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { Section } from "@/components/sections/Section";
import { fellowship, homeHero, partners, partnersCopy } from "@/content/home";
import { site } from "@/content/site";
import { available } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ description: homeHero.standfirst, path: "/" });

export default function HomePage() {
  const partnerList = partners.map((partner) => ({ ...partner, logo: available(partner.logo) }));
  return (
    <>
      <HomeHero {...homeHero} image={available(homeHero.image)} place={site.institution} />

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
