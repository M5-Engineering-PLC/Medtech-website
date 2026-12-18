// What we do: three large photo cards inside one container, in the format of CDIE's studio cards.

import Link from "next/link";

import type { ServiceCard } from "@/content/types";
import { DiscoverLink } from "@/components/ui/DiscoverLink";
import { PhotoFrame } from "@/components/blocks/PhotoFrame";

export function ServiceCards({ items }: { items: ServiceCard[] }) {
  return (
    <div className="container-card p-3 md:p-5">
      <ul className="grid gap-3 md:grid-cols-3 md:gap-5">
        {items.map((item, index) => (
          <li key={item.id} className="service-card card-hit registration group isolate flex flex-col justify-end overflow-hidden">
            <PhotoFrame
              photo={item.image}
              sizes="(max-width: 768px) 100vw, 33vw"
              className="absolute inset-0 -z-20 h-full w-full"
            />
            <span aria-hidden="true" className="fig-label">{String(index + 1).padStart(2, "0")}</span>
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/35 to-transparent" />
            <div className="p-6 md:p-7">
              <h3 className="text-title font-extrabold">{item.title}</h3>
              <p className="mt-2 text-surface/85">{item.summary}</p>
              {item.id === "prototype" ? (
                <DiscoverLink href={item.href} className="stretch mt-4">{item.action}</DiscoverLink>
              ) : (
                <Link href={item.href} className="stretch link-arrow">
                  {item.action}
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
