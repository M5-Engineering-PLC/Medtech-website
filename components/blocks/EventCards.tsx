import Image from "next/image";
import Link from "next/link";

import type { EventCard, Photo } from "@/content/types";

type MediaEvent = Omit<EventCard, "image"> & { image?: Photo };

export function EventCards({ items }: { items: MediaEvent[] }) {
  return (
    <ul className="media-event-list">
      {items.map((event) => {
        const external = event.href?.startsWith("http");
        return (
          <li key={event.id}>
            <article className="media-event">
              {event.image && (
                <div className="media-event-photo">
                  <Image src={event.image.src} alt={event.image.alt} fill sizes="(min-width: 80rem) 20rem, (min-width: 40rem) 32vw, 100vw" />
                </div>
              )}
              <div className="media-event-copy">
                {event.date && <p className="media-story-date">{event.date}</p>}
                <h3>{event.title}</h3>
                <p>{event.summary}</p>
                {event.href && (
                  external ? (
                    <a href={event.href} target="_blank" rel="noreferrer" className="media-event-link">
                      Read more<span className="sr-only"> about {event.title}{event.source && ` on ${event.source}`} (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link href={event.href} className="media-event-link">
                      Read the story<span className="sr-only"> about {event.title}</span>
                    </Link>
                  )
                )}
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
