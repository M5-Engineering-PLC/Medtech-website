// The one footer every page shares. Compact: the mark and pages on one line, every way to reach us on the next.
/*
  Work order 2026-12-04: each detail appears once, here. Design pass
  2026-12-08: the footer was taller than a phone screen; it is now two rows
  and a fine print line.
*/

import Link from "next/link";

import type { SocialId } from "@/content/site";
import type { NavItem } from "@/content/types";
import type { openHoursCopy, wordmarkCopy } from "@/content/ui";

import { OpenNow, type OpenHours } from "./OpenNow";
import { SocialIcon } from "./SocialIcon";

export type SiteFooterProps = {
  items: NavItem[];
  contact: {
    email: string;
    phones: readonly { label: string; href: string }[];
    hours: string;
    openHours: OpenHours;
    location: string;
    mapHref: string;
  };
  longName: string;
  institution: string;
  wordmark: typeof wordmarkCopy;
  hoursCopy: typeof openHoursCopy;
  socialAccounts: { id: SocialId; label: string; href: string }[];
};

const quiet = "text-surface/70 transition-colors hover:text-surface";

export function SiteFooter({ items, contact, longName, institution, wordmark, hoursCopy, socialAccounts }: SiteFooterProps) {
  return (
    <footer className="brand-panel relative mt-(--band-y) overflow-hidden text-surface">
      <div aria-hidden="true" className="grid-texture absolute inset-0" />
      <div className="shell relative">
        <div className="flex flex-col gap-6 border-b border-surface/15 py-8 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-sub font-bold tracking-tight">
            {wordmark.lead}<span className="text-green-live">{wordmark.accent}</span>
            <span className="ml-3 text-fine font-medium text-surface/60">
              {longName}, {institution}
            </span>
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-fine font-semibold">
              {items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={quiet}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-5 py-6 text-fine md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li>
              <a href={`mailto:${contact.email}`} className={`break-all font-semibold ${quiet}`}>
                {contact.email}
              </a>
            </li>
            {contact.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className={quiet}>
                  {phone.label}
                </a>
              </li>
            ))}
            <li className="text-surface/70">
              <OpenNow hours={contact.openHours} label={contact.hours} copy={hoursCopy} />
            </li>
            <li>
              <a href={contact.mapHref} target="_blank" rel="noreferrer" className={quiet}>
                {contact.location}
                <span className="sr-only"> (opens in Google Maps in a new tab)</span>
              </a>
            </li>
          </ul>
          <ul className="flex gap-2" aria-label="Social media">
            {socialAccounts.map((account) => (
              <li key={account.id}>
                <a href={account.href} target="_blank" rel="noreferrer" aria-label={account.label} className="grid h-9 w-9 place-items-center rounded-full bg-surface/8 text-surface/75 transition hover:-translate-y-0.5 hover:bg-surface hover:text-green-deep">
                  <SocialIcon id={account.id} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="pb-6 text-micro text-surface/50">
          © {new Date().getFullYear()} {longName}, {institution}.
        </p>
      </div>
    </footer>
  );
}
