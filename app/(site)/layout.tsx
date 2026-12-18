import { Analytics } from "@vercel/analytics/next";

import { FellowshipStatus } from "@/components/chrome/FellowshipStatus";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { SiteNav } from "@/components/chrome/SiteNav";
import { SkipLink } from "@/components/chrome/SkipLink";
import { ReviewVariants } from "@/components/review/ReviewVariants";
import { JsonLd } from "@/components/seo/JsonLd";
import { navDesign } from "@/content/design";
import { organisation } from "@/content/seo";
import { contact, nav, site, socialAccounts } from "@/content/site";
import { studioVisit } from "@/content/studio";
import { navCopy, wordmarkCopy } from "@/content/ui";
import { available } from "@/lib/photo";
import { defaultDescription } from "@/lib/seo";
import { reviewVariantsEnabled } from "@/lib/review-variants";
import { organisationGraph } from "@/lib/structured-data";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const logo = available(site.logo);
  const organisationData = organisationGraph({
    description: defaultDescription,
    logo: site.logo.src,
    email: contact.email,
    phones: contact.phones.map((phone) => phone.label.replace(/\s+/g, " ")),
    address: organisation.address,
    parent: organisation.parent,
    sameAs: socialAccounts.map((account) => account.href),
  });
  return (
    <>
      <JsonLd data={organisationData} />
      <SkipLink />
      <SiteNav
        items={nav}
        name={site.name}
        institution={site.institution}
        logo={logo}
        mark={available(site.mark)}
        cta={{ label: "Book a visit", ...studioVisit.action }}
        copy={navCopy}
        wordmark={wordmarkCopy}
        tone={navDesign.tone}
      />
      <main id="main">{children}</main>
      <SiteFooter
        items={nav}
        contact={contact}
        longName={site.longName}
        institution={site.institution}
        wordmark={wordmarkCopy}
        mark={available(site.mark)}
        socialAccounts={socialAccounts}
      />
      <FellowshipStatus message={navCopy.fellowshipStatus} />
      {reviewVariantsEnabled && <ReviewVariants />}
      <Analytics />
    </>
  );
}
