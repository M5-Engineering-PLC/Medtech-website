// The visitor site's chrome: skip link, backdrop, first-load splash, island nav with search palette, phone dock, and the one footer every page shares. Settings come from content/design.ts.

import { Analytics } from "@vercel/analytics/next";

import { Backdrop } from "@/components/chrome/Backdrop";
import type { Command } from "@/components/chrome/CommandPalette";
import { MobileDock } from "@/components/chrome/MobileDock";
import { OpenNow } from "@/components/chrome/OpenNow";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { SiteNav } from "@/components/chrome/SiteNav";
import { SkipLink } from "@/components/chrome/SkipLink";
import { Splash } from "@/components/chrome/Splash";
import { topics } from "@/content/contact";
import { design, navDesign } from "@/content/design";
import { contact, dock, nav, site, socialAccounts } from "@/content/site";
import { studioVisit } from "@/content/studio";
import { commandCopy, navCopy, openHoursCopy, paletteCopy, wordmarkCopy } from "@/content/ui";
import { available } from "@/lib/photo";

/*
  Every palette entry points at a live page or a working contact link. No entry
  is invented copy. Only the general enquiry shows before a visitor types; the
  specific topics wait for a query that matches them.
*/
const commands: Command[] = [
  { label: commandCopy.home, href: "/", group: commandCopy.groups.page },
  ...nav.map((item) => ({ label: item.label, href: item.href, group: commandCopy.groups.page })),
  { label: studioVisit.action.label, href: studioVisit.action.href, group: commandCopy.groups.action },
  ...topics
    .filter((topic) => topic.id !== "facilities")
    .map((topic) => ({ label: commandCopy.enquiryPrefix + topic.label, href: `/contact?topic=${topic.id}`, group: commandCopy.groups.enquiry, searchOnly: topic.id !== "general" })),
  { label: commandCopy.emailPrefix + contact.email, href: `mailto:${contact.email}`, group: commandCopy.groups.contact },
  ...contact.phones.map((phone) => ({ label: commandCopy.phonePrefix + phone.label, href: phone.href, group: commandCopy.groups.contact })),
];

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
        commands={commands}
        copy={navCopy}
        palette={paletteCopy}
        wordmark={wordmarkCopy}
        tone={navDesign.tone}
        status={navDesign.openNow ? <OpenNow hours={contact.openHours} copy={openHoursCopy} tone="nav" announce={false} /> : undefined}
      />
      <main id="main">{children}</main>
      {navDesign.mobile === "dock" ? <MobileDock items={dock} label={navCopy.dock} /> : null}
      <SiteFooter
        items={nav}
        contact={contact}
        longName={site.longName}
        institution={site.institution}
        wordmark={wordmarkCopy}
        hoursCopy={openHoursCopy}
        socialAccounts={socialAccounts}
      />
      <Analytics />
    </>
  );
}
