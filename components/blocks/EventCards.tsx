import Image from "next/image";

import { EventStoryButton } from "@/components/media/EventStoryButton";
import type { StoryCaption } from "@/lib/media-stories";

export function EventCards({ items }: { items: StoryCaption[] }) {
  return (
    <ul className="media-event-list" role="list">
      {items.map(({ id, title, date, image }, index) => {
        const wide = index % 4 === 0 || index % 4 === 3;
        const sizes = wide
          ? "(min-width: 78rem) 41rem, (min-width: 64rem) 55vw, (min-width: 40rem) 46vw, 94vw"
          : "(min-width: 78rem) 23rem, (min-width: 64rem) 31vw, (min-width: 40rem) 46vw, 94vw";
        return (
          <li key={id} data-wide={wide || undefined}>
            <figure className="media-event">
              {image && (
                <div className="media-event-photo">
                  <Image src={image.src} alt={image.alt} fill sizes={sizes} />
                </div>
              )}
              <figcaption>
                <EventStoryButton id={id} title={title} />
                {date && <p className="media-story-date">{date}</p>}
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
