// Structured data (schema.org JSON-LD) for search engines. Routes pass the facts in; nothing here is invented.

import { absolute, monthToIso, shareImage, siteName } from "./seo";

import type { Photo } from "@/content/types";

type Thing = Record<string, unknown>;

const orgId = absolute("/#organization");
const siteId = absolute("/#website");

type OrganisationInput = {
  description: string;
  logo: string;
  email: string;
  phones: string[];
  address: { street: string; locality: string; country: string };
  parent: { name: string; url: string };
  sameAs: string[];
};

/** The organisation and the website, on every public page. */
export function organisationGraph(input: OrganisationInput): Thing {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteName,
        url: absolute("/"),
        logo: absolute(input.logo),
        description: input.description,
        email: input.email,
        telephone: input.phones[0],
        address: {
          "@type": "PostalAddress",
          streetAddress: input.address.street,
          addressLocality: input.address.locality,
          addressCountry: input.address.country,
        },
        contactPoint: input.phones.map((telephone) => ({ "@type": "ContactPoint", contactType: "enquiries", telephone, email: input.email, areaServed: "KE" })),
        parentOrganization: { "@type": "CollegeOrUniversity", name: input.parent.name, url: input.parent.url },
        sameAs: input.sameAs,
      },
      { "@type": "WebSite", "@id": siteId, url: absolute("/"), name: siteName, inLanguage: "en-KE", publisher: { "@id": orgId } },
    ],
  };
}

/** The trail from home to this page, for the breadcrumb line in search results. */
export function breadcrumbs(trail: { name: string; path: string }[]): Thing {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: absolute(item.path) })),
  };
}

type ArticleInput = { title: string; summary: string; path: string; date?: string; image?: Photo };

/** A newsletter post. The date is the month the post names; posts that name none carry no date. */
export function article({ title, summary, path, date, image }: ArticleInput): Thing {
  const published = monthToIso(date);
  const card = shareImage(image);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: summary,
    url: absolute(path),
    mainEntityOfPage: absolute(path),
    inLanguage: "en-KE",
    ...(published ? { datePublished: published } : {}),
    ...(card ? { image: [absolute(card.url)] } : {}),
    author: { "@id": orgId },
    publisher: { "@id": orgId },
    isPartOf: { "@id": siteId },
  };
}
