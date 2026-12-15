import { HomeStories, HomePartners, HomeFlow } from "@/components/sections/HomeStories";
import { StoryMotion } from "@/components/sections/StoryMotion";
import { services, whatWeDo } from "@/content/about";
import type { Metadata } from "next";

import { HomeFellowshipPanel } from "@/components/sections/HomeFellowshipPanel";
import { HomeHero } from "@/components/sections/HomeHero";
import { fellowship, homeHero, labCopy, labTiles, partners, partnersCopy } from "@/content/home";
import { sharePhotos } from "@/content/seo";
import { site } from "@/content/site";
import { heroSlidesCopy, railCopy } from "@/content/ui";
import { available } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ description: homeHero.standfirst, path: "/", image: sharePhotos.home });

export default function HomePage() {
  const partnerList = partners.map((partner) => ({ ...partner, logo: available(partner.logo) }));
  return (
    <HomeFlow>
      <StoryMotion />
      <HomeHero {...homeHero} slideCopy={heroSlidesCopy} />
      <HomeStories heading={whatWeDo.eyebrow} services={services} lab={labCopy}
        tiles={labTiles.filter((tile) => available(tile))} railLabels={railCopy} />
      <HomeFellowshipPanel {...fellowship} image={available(fellowship.image)} />
      <HomePartners title={partnersCopy.eyebrow} partners={partnerList} />
    </HomeFlow>
  );
}
