// Partner and affiliate logos in the footer, each linking to the partner's own site.
// 2026-12-12 (client review, via M5): KU, East Africa Biodesign, Stanford Biodesign, UGHE and the University of Rwanda.

import Image from "next/image";

import type { Partner } from "@/content/types";

export function FooterPartners({ label, partners }: { label: string; partners: Partner[] }) {
  return (
    <div className="flex flex-col gap-3 border-b border-footer-rule py-6 md:flex-row md:items-center md:gap-8">
      <p className="text-fine font-semibold text-footer-fg-muted">{label}</p>
      <ul className="footer-partners" aria-label={label}>
        {partners.map((partner) => (
          <li key={partner.id}>
            <a href={partner.href} target="_blank" rel="noreferrer" className="footer-partner">
              {partner.logo ? (
                <Image src={partner.logo.src} alt={partner.logo.alt} width={160} height={64} sizes="160px" className="footer-partner-logo w-auto object-contain" />
              ) : (
                partner.name
              )}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
