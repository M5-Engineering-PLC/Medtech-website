// Partners, as logos where the file is supplied and as names until then. Each links to the partner.

import Image from "next/image";

import type { Partner } from "@/content/types";

export function PartnerStrip({ partners }: { partners: Partner[] }) {
  return (
    <ul className="partner-grid">
      {partners.map((partner) => (
        <li key={partner.id}>
          <a href={partner.href} target="_blank" rel="noreferrer" className="partner-cell">
            {partner.logo ? (
              <Image src={partner.logo.src} alt={partner.logo.alt} width={240} height={96} sizes="240px" className="partner-logo w-auto object-contain" />
            ) : (
              partner.name
            )}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
