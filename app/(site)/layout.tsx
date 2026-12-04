// The visitor site's chrome: skip link, first-load splash, nav and the one footer every page shares.

import { Analytics } from "@vercel/analytics/next";

import { SiteFooter } from "@/components/chrome/SiteFooter";
import { SiteNav } from "@/components/chrome/SiteNav";
import { Splash } from "@/components/chrome/Splash";
import { contact, nav, site, socialAccounts } from "@/content/site";
import { available } from "@/lib/photo";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const logo = available(site.logo);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-70 focus:rounded-full focus:bg-green focus:px-4 focus:py-2 focus:text-surface">
        Skip to content
      </a>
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
