// The visitor site's chrome: skip link, backdrop, first-load splash, island nav, phone dock, and the one footer every page shares. Settings come from content/design.ts.

import { Analytics } from "@vercel/analytics/next";

import { Backdrop } from "@/components/chrome/Backdrop";
import { MobileDock } from "@/components/chrome/MobileDock";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { SiteNav } from "@/components/chrome/SiteNav";
import { SkipLink } from "@/components/chrome/SkipLink";
import { Splash } from "@/components/chrome/Splash";
import { design, navDesign } from "@/content/design";
import { partners } from "@/content/home";
import { contact, dock, nav, site, socialAccounts } from "@/content/site";
import { studioVisit } from "@/content/studio";
import { footerCopy, navCopy, wordmarkCopy } from "@/content/ui";
import { available } from "@/lib/photo";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const logo = available(site.logo);
  return (
    <>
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
        partners={partners.map((partner) => ({ ...partner, logo: available(partner.logo) }))}
        partnersLabel={footerCopy.partners}
      />
      <Analytics />
    </>
  );
}
