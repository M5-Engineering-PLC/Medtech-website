// About Us. Work order 2026-12-04: gold mission and vision cards, What we do, the values wheel, leadership.

import type { Metadata } from "next";

import { FellowsSet } from "@/components/sections/FellowsSet";
import { FellowshipPanel } from "@/components/sections/FellowshipPanel";
import { MissionVision } from "@/components/sections/MissionVision";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { ValuesWheel } from "@/components/sections/ValuesWheel";
import { JsonLd } from "@/components/seo/JsonLd";
import { aboutHero, fellows, fellowsCopy, fellowshipDetail, leadership, leadershipCopy, mission, services, values, valuesCopy, vision, whatWeDo } from "@/content/about";
import { fellowship } from "@/content/home";
import { fellowsSet } from "@/content/photos";
import { sharePhotos } from "@/content/seo";
import { available, withPhoto } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({ title: "About Us", description: aboutHero.standfirst, path: "/about", image: sharePhotos.about });

export default function AboutPage() {
  const people = leadership.map((person) => ({ ...person, portrait: available(person.portrait) }));
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "About Us", path: "/about" }])} />
      <PageHero {...aboutHero} image={available(aboutHero.image)} />

      <Section>
        <MissionVision items={[mission, vision]} />
      </Section>

      <Section id="what-we-do" eyebrow={whatWeDo.eyebrow} title={whatWeDo.title} standfirst={whatWeDo.standfirst} tone="surface">
        <ServiceCards items={services.map(withPhoto)} />
      </Section>

      <Section id="fellowship">
        <FellowshipPanel
          eyebrow={fellowshipDetail.eyebrow}
          title={fellowshipDetail.title}
          body={fellowshipDetail.body}
          image={available(fellowshipDetail.image)}
          apply={{ label: fellowship.applyLabel, href: fellowship.applyHref }}
          site={{ label: fellowship.siteLabel, href: fellowship.siteHref }}
        />
      </Section>

      <Section id="fellows" eyebrow={fellowsCopy.eyebrow} title={fellowsCopy.title} standfirst={fellowsCopy.standfirst}>
        <TeamGrid people={fellows.map((person) => ({ ...person, portrait: available(person.portrait) }))} />
        <FellowsSet photos={fellowsSet.flatMap((photo) => available(photo) ?? [])} />
      </Section>

      <Section eyebrow={valuesCopy.eyebrow} title={valuesCopy.title}>
        <ValuesWheel values={values} centre="Core values" />
      </Section>

      <Section eyebrow={leadershipCopy.eyebrow} title={leadershipCopy.title} tone="surface">
        <TeamGrid people={people} />
      </Section>
    </>
  );
}
