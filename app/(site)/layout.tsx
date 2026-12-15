import { ViewTransition } from "react";
import { Analytics } from "@vercel/analytics/next";

import { SiteFooter } from "@/components/chrome/SiteFooter";
import { SiteNav } from "@/components/chrome/SiteNav";
import { SkipLink } from "@/components/chrome/SkipLink";
import { navDesign } from "@/content/design";
import { contact, nav, site, socialAccounts } from "@/content/site";
import { studioVisit } from "@/content/studio";
import { navCopy, wordmarkCopy } from "@/content/ui";
import { available } from "@/lib/photo";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const logo = available(site.logo);
  return (
    <>
      <SkipLink />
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
      <ViewTransition name="page">
        <main id="main">{children}</main>
      </ViewTransition>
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
