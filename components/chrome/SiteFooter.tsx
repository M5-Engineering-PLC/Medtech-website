// The one footer every page shares, simplified after CDIE's: who we are, the pages, and how to reach us.
/*
  Work order 2026-12-04: the "Have questions?" block, the newsletter box with
  its Turnstile, the repeated Programs and News columns and the top contact
  strip are gone. Each detail appears once, here.
*/

import Link from "next/link";

import type { SocialId } from "@/content/site";
import type { NavItem } from "@/content/types";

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
  socialAccounts: { id: SocialId; label: string; href: string }[];
};

export function SiteFooter({ items, contact, longName, institution, socialAccounts }: SiteFooterProps) {
  return (
    <footer className="mt-16 bg-ink text-surface md:mt-24">
      <div className="h-1 bg-[linear-gradient(90deg,var(--color-green)_0_50%,var(--color-blue)_50%_100%)]" />
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-[1.3fr_.8fr_1fr] md:gap-10 md:py-16">
        <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
          <p className="font-display text-head font-extrabold leading-none tracking-tight">
            Med<span className="text-green-live">Tech</span>
          </p>
          <p className="text-fine leading-relaxed text-surface/70">
            {longName}
            <br />
            {institution}
          </p>
          <a href={contact.mapHref} target="_blank" rel="noreferrer" className="max-w-[28ch] text-fine text-surface/70 hover:text-surface">
            {contact.location}
            <span className="sr-only"> (opens in Google Maps in a new tab)</span>
          </a>
        </div>

        <nav aria-label="Footer">
          <p className="kicker mb-4 text-blue-wash!">Pages</p>
          <ul className="flex flex-col gap-2.5">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-surface/75 hover:text-surface">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="kicker mb-4 text-blue-wash!">Reach us</p>
          <ul className="flex flex-col gap-2.5 text-surface/75">
            <li>
              <a href={`mailto:${contact.email}`} className="break-all text-surface hover:text-green-wash">
                {contact.email}
              </a>
            </li>
            {contact.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className="text-surface hover:text-green-wash">
                  {phone.label}
                </a>
              </li>
            ))}
            <li>{contact.hours}</li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-3" aria-label="Social media">
            {socialAccounts.map((account) => (
              <li key={account.id}>
                <a href={account.href} target="_blank" rel="noreferrer" aria-label={account.label} className="grid h-10 w-10 place-items-center rounded-full border border-surface/25 text-surface/75 transition hover:border-green-wash hover:text-green-wash">
                  <SocialIcon id={account.id} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-surface/15">
        <p className="shell py-5 text-fine text-surface/55">
          © {new Date().getFullYear()} {longName}, {institution}.
        </p>
      </div>
    </footer>
  );
}
