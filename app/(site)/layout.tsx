// The visitor site's chrome: skip link, first-load splash, nav and the one footer every page shares.

import { Analytics } from "@vercel/analytics/next";

import { SiteFooter } from "@/components/chrome/SiteFooter";
import { SiteNav } from "@/components/chrome/SiteNav";
import { SkipLink } from "@/components/chrome/SkipLink";
import { Splash } from "@/components/chrome/Splash";
import { contact, nav, site, socialAccounts } from "@/content/site";
import { available } from "@/lib/photo";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const logo = available(site.logo);
  return (
    <>
      <SkipLink />
      <Splash name={site.name} institution={site.institution} logo={logo} />
      <SiteNav items={nav} name={site.name} institution={site.institution} logo={logo} />
      <main id="main">{children}</main>
      <SiteFooter
        items={nav}
        contact={contact}
        longName={site.longName}
        institution={site.institution}
        socialAccounts={socialAccounts}
      />
      <Analytics />
    </>
  );
}
