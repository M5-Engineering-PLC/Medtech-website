// Contact. Work order 2026-12-04: the form first; the Enquiries, Technical Support and Get started blocks are gone.

import type { Metadata } from "next";

import { ContactDetails } from "@/components/sections/ContactDetails";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { InnerHero } from "@/components/sections/InnerHero";
import { TwoColumn } from "@/components/sections/TwoColumn";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactHero, formCopy, topics } from "@/content/contact";
import { meetingDiscussion } from "@/content/photos";
import { searchDescriptions, sharePhotos } from "@/content/seo";
import { contact } from "@/content/site";
import { available } from "@/lib/photo";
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
      <InnerHero layout="compact" title={contactHero.title} lead={contactHero.standfirst} image={available(meetingDiscussion)} />
      <TwoColumn
        main={<EnquiryForm topics={[...topics]} routeTopic={{ query: asked, value: defaultTopic }} email={contact.email} {...formCopy} />}
        aside={<ContactDetails details={contact} />}
      />
    </>
  );
}
