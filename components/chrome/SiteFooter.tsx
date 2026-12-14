// The one footer every page shares. Compact: the mark and pages on one line, every way to reach us on the next.
/*
  Work order 2026-12-04: each detail appears once, here. Design pass
  2026-12-08: the footer was taller than a phone screen; it is now two rows
  and a fine print line, set like the title block of a drawing sheet. It uses
  its own footer colour roles so every line clears 4.5:1 on its ground.
*/

import { NavAnchor } from "@/components/chrome/NavAnchor";

import type { SocialId } from "@/content/site";
import type { NavItem, Partner } from "@/content/types";
import type { wordmarkCopy } from "@/content/ui";

import { FooterPartners } from "./FooterPartners";
import { SocialIcon } from "./SocialIcon";

export type SiteFooterProps = {
  items: NavItem[];
  contact: {
    email: string;
    phones: readonly { label: string; href: string }[];
    hours: string;
    location: string;
    mapHref: string;
  };
  longName: string;
  institution: string;
  wordmark: typeof wordmarkCopy;
  socialAccounts: { id: SocialId; label: string; href: string }[];
  partners: Partner[];
  partnersLabel: string;
};

export function SiteFooter({ items, contact, longName, institution, wordmark, socialAccounts, partners, partnersLabel }: SiteFooterProps) {
  return (
    <footer className="site-footer relative mt-(--band-y) overflow-hidden">
      <div aria-hidden="true" className="blueprint-grid grid-under-text absolute inset-0" />
      <div className="shell relative">
        <div className="flex flex-col gap-4 border-b border-footer-rule py-7 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-sub font-bold tracking-tight">
            {wordmark.lead}<span className="text-footer-accent">{wordmark.accent}</span>
            <span className="ml-3 text-fine font-medium text-footer-fg-muted">
              {longName}, {institution}
            </span>
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 text-fine font-semibold">
              {items.map((item) => (
                <li key={item.href}>
                  <NavAnchor href={item.href} newTab={item.newTab} className="footer-link">
                    {item.label}
                  </NavAnchor>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <FooterPartners label={partnersLabel} partners={partners} />

        <div className="flex flex-col gap-4 py-4 text-fine md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap items-center gap-x-5">
            <li>
              <a href={`mailto:${contact.email}`} className="footer-link break-all font-semibold">
                {contact.email}
              </a>
            </li>
            {contact.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className="footer-link tabular-nums">
                  {phone.label}
                </a>
              </li>
            ))}
            <li className="flex min-h-hit items-center text-footer-fg-muted">
              {/* 2026-12-12 (M5): plain hours, no open or closed state. */}
              {contact.hours}
            </li>
            <li>
              <a href={contact.mapHref} target="_blank" rel="noreferrer" className="footer-link">
                {contact.location}
                <span className="sr-only"> (opens in Google Maps in a new tab)</span>
              </a>
            </li>
          </ul>
          <ul className="-ml-3 flex gap-1 md:ml-0 md:-mr-3" aria-label="Social media">
            {socialAccounts.map((account) => (
              <li key={account.id}>
                <a href={account.href} target="_blank" rel="noreferrer" aria-label={account.label} className="footer-social">
                  <SocialIcon id={account.id} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="flex items-center gap-2.5 border-t border-footer-rule py-5 font-mono text-micro tracking-wide text-footer-fg-muted">
          <span aria-hidden="true" className="reg-mark" />
          © {new Date().getFullYear()} {longName}, {institution}.
        </p>
      </div>
    </footer>
  );
}
