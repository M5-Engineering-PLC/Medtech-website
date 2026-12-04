// About Us. Work order 2026-12-04: gold mission and vision cards, What we do, the values wheel, leadership.

import type { Metadata } from "next";

import { MissionVision } from "@/components/sections/MissionVision";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { ValuesWheel } from "@/components/sections/ValuesWheel";
import { aboutHero, leadership, leadershipCopy, mission, services, values, valuesCopy, vision, whatWeDo } from "@/content/about";
import { available, withPhoto } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "About Us", description: aboutHero.standfirst, path: "/about" });

export default function AboutPage() {
  const people = leadership.map((person) => ({ ...person, portrait: available(person.portrait) }));
  return (
    <>
      <PageHero {...aboutHero} />

      <Section>
        <MissionVision items={[mission, vision]} />
      </Section>

      <Section id="what-we-do" eyebrow={whatWeDo.eyebrow} title={whatWeDo.title} tone="surface">
        <ServiceCards items={services.map(withPhoto)} />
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
