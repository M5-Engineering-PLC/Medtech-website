// Contact. Work order 2026-12-04: the form first; the Enquiries, Technical Support and Get started blocks are gone.

import type { Metadata } from "next";

import { ContactDetails } from "@/components/sections/ContactDetails";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { contactHero, formCopy, topics } from "@/content/contact";
import { contact } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Contact", description: contactHero.standfirst, path: "/contact" });

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string | string[] }> }) {
  const { topic } = await searchParams;
  const asked = Array.isArray(topic) ? topic[0] : topic;
  const defaultTopic = topics.some((item) => item.id === asked) ? (asked as string) : "general";

  return (
    <>
      <PageHero {...contactHero} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <EnquiryForm topics={[...topics]} defaultTopic={defaultTopic} email={contact.email} {...formCopy} />
          <ContactDetails details={contact} />
        </div>
      </Section>
    </>
  );
}
