// The visitor site's chrome: skip link, backdrop, first-load splash, island nav, phone dock, and the one footer every page shares. Settings come from content/design.ts.

import { Analytics } from "@vercel/analytics/next";

import { Backdrop } from "@/components/chrome/Backdrop";
import { MobileDock } from "@/components/chrome/MobileDock";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { SiteNav } from "@/components/chrome/SiteNav";
import { SkipLink } from "@/components/chrome/SkipLink";
import { Splash } from "@/components/chrome/Splash";
import { JsonLd } from "@/components/seo/JsonLd";
import { design, navDesign } from "@/content/design";
import { organisation } from "@/content/seo";
import { contact, dock, nav, site, socialAccounts } from "@/content/site";
import { studioVisit } from "@/content/studio";
import { navCopy, wordmarkCopy } from "@/content/ui";
import { available } from "@/lib/photo";
import { defaultDescription } from "@/lib/seo";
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
      <Backdrop blobs={design.blobs} />
      <Splash name={site.name} institution={site.institution} logo={logo} copy={wordmarkCopy} />
      <SiteNav
        items={nav}
        name={site.name}
        institution={site.institution}
        logo={logo}
        mark={available(site.mark)}
        cta={studioVisit.action}
        copy={navCopy}
        wordmark={wordmarkCopy}
        tone={navDesign.tone}
      />
      <main id="main">{children}</main>
      {navDesign.mobile === "dock" ? <MobileDock items={dock} label={navCopy.dock} /> : null}
      <SiteFooter
        items={nav}
        contact={contact}
        longName={site.longName}
        institution={site.institution}
        wordmark={wordmarkCopy}
        socialAccounts={socialAccounts}
      />
      <Analytics />
    </>
  );
}
