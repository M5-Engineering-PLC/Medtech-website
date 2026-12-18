import { HomeStories, HomePartners, HomeFlow } from "@/components/sections/HomeStories";
import { FellowshipWarmup } from "@/components/chrome/FellowshipLink";
import { services, whatWeDo } from "@/content/about";
import type { Metadata } from "next";

import { HomeFellowshipPanel } from "@/components/sections/HomeFellowshipPanel";
import { HomeHero } from "@/components/sections/HomeHero";
import { fellowship, homeHero, labCopy, labTiles, partners, partnersCopy } from "@/content/home";
import { sharePhotos } from "@/content/seo";
import { heroSlidesCopy, railCopy } from "@/content/ui";
import { available, withPhoto } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ description: homeHero.standfirst, path: "/", image: sharePhotos.home });

export default function HomePage() {
  const partnerList = partners.map((partner) => ({ ...partner, logo: available(partner.logo) }));
  return (
    <HomeFlow>
      <FellowshipWarmup />
      <HomeHero {...homeHero} slideCopy={heroSlidesCopy} />
      <HomeStories heading={whatWeDo.eyebrow} services={services.map(withPhoto)} lab={labCopy}
        tiles={labTiles.filter((tile) => available(tile))} railLabels={railCopy} />
      <HomeFellowshipPanel {...fellowship} image={available(fellowship.image)} />
      <HomePartners title={partnersCopy.eyebrow} partners={partnerList} />
    </HomeFlow>
  );
}
