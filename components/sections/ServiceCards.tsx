// What we do: three large photo cards inside one container, in the format of CDIE's studio cards.

import Link from "next/link";

import type { ServiceCard } from "@/content/types";
import { PhotoFrame } from "@/components/blocks/PhotoFrame";

export function ServiceCards({ items }: { items: ServiceCard[] }) {
  return (
    <div className="container-card p-4 md:p-6">
      <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
        {items.map((item, index) => (
          <li key={item.id} className="card-hit group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-card bg-ink text-surface md:min-h-[32rem]">
            <PhotoFrame
              photo={item.image}
              sizes="(max-width: 768px) 100vw, 33vw"
              className="absolute inset-0 -z-20 h-full w-full motion-safe:transition motion-safe:duration-700 motion-safe:group-hover:scale-105"
              label={String(index + 1).padStart(2, "0")}
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/35 to-transparent" />
            <div className="p-6 md:p-7">
              <h3 className="text-title font-extrabold">{item.title}</h3>
              <p className="mt-2 text-surface/85">{item.summary}</p>
              <Link href={item.href} className="stretch mt-4 inline-flex font-bold text-green-wash group-hover:text-surface">
                {item.action} →
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
