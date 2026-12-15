// Contact. Work order 2026-12-04: the form first; the Enquiries, Technical Support and Get started blocks are gone.

import type { Metadata } from "next";

import { ContactDetails } from "@/components/sections/ContactDetails";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { TwoColumn } from "@/components/sections/TwoColumn";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactHero, formCopy, topics } from "@/content/contact";
import { searchDescriptions, sharePhotos } from "@/content/seo";
import { contact } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbs } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({ title: "Contact", description: searchDescriptions.contact, path: "/contact", image: sharePhotos.contact });

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string | string[] }> }) {
  const { topic } = await searchParams;
  const asked = Array.isArray(topic) ? topic[0] : topic;
  const defaultTopic = topics.some((item) => item.id === asked) ? (asked as string) : "general";

  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Contact", path: "/contact" }])} />
      <PageHero {...contactHero} />
      <Section>
        <TwoColumn
          main={<EnquiryForm topics={[...topics]} routeTopic={{ query: asked, value: defaultTopic }} email={contact.email} {...formCopy} />}
          aside={<ContactDetails details={contact} />}
        />
      </Section>
    </>
  );
}
