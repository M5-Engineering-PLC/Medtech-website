import { ReviewPalette } from "./ReviewPalette";
import { NavAnchor } from "@/components/chrome/NavAnchor";
import { Pluck } from "@/components/ui/Pluck";
import { BrandMark } from "./BrandMark";

import type { SocialId } from "@/content/site";
import type { NavItem } from "@/content/types";
import type { wordmarkCopy } from "@/content/ui";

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
};

export function SiteFooter({ items, contact, longName, institution, wordmark, socialAccounts }: SiteFooterProps) {
  return (
    <footer className="site-footer relative overflow-hidden">
      <div className="shell relative">
        <div className="footer-top">
          <p className="footer-brand font-display text-sub font-bold tracking-tight">
            <BrandMark className="footer-mark" sizes="36px" />
            <span>{wordmark.lead}<span className="text-footer-accent">{wordmark.accent}</span></span>
            <span className="footer-brand-detail">
              {longName}, {institution}
            </span>
          </p>
          <nav aria-label="Footer">
            <ul className="footer-pages">
              {items.map((item) => (
                <li key={item.href}>
                  <NavAnchor href={item.href} newTab={item.newTab} className="footer-link pluck">
                    <Pluck>{item.label}</Pluck>
                  </NavAnchor>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-details">
          <ul className="footer-contacts">
            <li>
              <a href={`mailto:${contact.email}`} className="footer-link break-all font-semibold">
                {contact.email}
              </a>
            </li>
            {contact.phones.map((phone) => (
              <li className="footer-optional" key={phone.href}>
                <a href={phone.href} className="footer-link tabular-nums">
                  {phone.label}
                </a>
              </li>
            ))}
            <li className="footer-hours footer-optional">
              {/* 2026-12-12 (M5): plain hours, no open or closed state. */}
              {contact.hours}
            </li>
            <li className="footer-optional">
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

        <p className="footer-fineprint">
          © {new Date().getFullYear()} {longName}, {institution}.
        </p>
        <ReviewPalette />
      </div>
    </footer>
  );
}
