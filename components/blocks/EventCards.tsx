// Events as cards: photograph, date and source, title, a short description and a link to the post where there is one.

import Image from "next/image";
import Link from "next/link";

import { Rail, type RailLabels } from "@/components/blocks/Rail";

import type { EventCard } from "@/content/types";

export function EventCards({ items, labels }: { items: EventCard[]; labels: RailLabels }) {
  if (items.length === 0) return null;
  return (
    <Rail
      stack
      labels={labels}
      items={items.map((event) => {
        const external = event.href?.startsWith("http");
        return { key: event.id, node: (
          <article className="card-hit group flex flex-col overflow-hidden rounded-lg border border-border-soft bg-bg-raised shadow-1 h-full w-full">
            <div className="rail-photo relative aspect-[4/3] overflow-hidden bg-accent-quiet">
              <Image src={event.image.src} alt={event.image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5 md:p-6">
              {event.date || event.source ? <p className="meta">{[event.date, event.source].filter(Boolean).join(" · ")}</p> : null}
              <h3 className="text-lead font-bold leading-snug text-fg">{event.title}</h3>
              <p className="text-fg-muted">{event.summary}</p>
              {event.href ? (
                <div className="mt-auto border-t border-border-soft pt-4">
                  {external ? (
                    <a href={event.href} target="_blank" rel="noreferrer" className="stretch link-arrow">
                      Read more
                      <span className="sr-only"> about {event.title} on {event.source} (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link href={event.href} className="stretch link-arrow">
                      Read the story
                    </Link>
                  )}
                </div>
              ) : null}
            </div>
          </article>
        ) };
      })}
    />
  );
}
