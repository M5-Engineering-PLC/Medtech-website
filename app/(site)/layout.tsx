// The visitor site's chrome: skip link, first-load splash, island nav with search palette, and the one footer every page shares.

import { Analytics } from "@vercel/analytics/next";

import type { Command } from "@/components/chrome/CommandPalette";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { SiteNav } from "@/components/chrome/SiteNav";
import { SkipLink } from "@/components/chrome/SkipLink";
import { Splash } from "@/components/chrome/Splash";
import { topics } from "@/content/contact";
import { contact, nav, site, socialAccounts } from "@/content/site";
import { studioVisit } from "@/content/studio";
import { available } from "@/lib/photo";

// Every palette entry points at a live page or a working contact link. No entry is invented copy.
const commands: Command[] = [
  { label: "Home", href: "/", group: "Page" },
  ...nav.map((item) => ({ label: item.label, href: item.href, group: "Page" })),
  { label: studioVisit.action.label, href: studioVisit.action.href, group: "Action" },
  ...topics
    .filter((topic) => topic.id !== "facilities")
    .map((topic) => ({ label: `Enquire: ${topic.label}`, href: `/contact?topic=${topic.id}`, group: "Enquiry" })),
  { label: `Email ${contact.email}`, href: `mailto:${contact.email}`, group: "Contact" },
  ...contact.phones.map((phone) => ({ label: `Call ${phone.label}`, href: phone.href, group: "Contact" })),
];

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const logo = available(site.logo);
  return (
    <>
      <SkipLink />
      <Splash name={site.name} institution={site.institution} logo={logo} />
      <SiteNav items={nav} name={site.name} institution={site.institution} logo={logo} cta={studioVisit.action} commands={commands} />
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
