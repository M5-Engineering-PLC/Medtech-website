// Partners, as logos where the file is supplied and as names until then. Each links to the partner.

import Image from "next/image";

import type { Partner } from "@/content/types";

export function PartnerStrip({ partners }: { partners: Partner[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {partners.map((partner) => (
        <li key={partner.id}>
          <a
            href={partner.href}
            target="_blank"
            rel="noreferrer"
            className="flex h-28 items-center justify-center rounded-card border border-line-soft bg-surface px-5 text-center font-display text-fine font-bold text-ink-2 transition hover:border-green hover:text-green"
          >
            {partner.logo ? (
              <Image src={partner.logo.src} alt={partner.logo.alt} width={180} height={72} sizes="180px" className="max-h-16 w-auto object-contain" />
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
