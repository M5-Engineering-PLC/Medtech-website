import Image from "next/image";

import { EventStack } from "@/components/media/EventStack";
import { EventStoryButton } from "@/components/media/EventStoryButton";
import type { StoryCaption } from "@/lib/media-stories";

function eventCard({ id, title, date, image }: StoryCaption) {
  return (
    <li key={id}>
      <figure className="media-event">
        {image && (
          <div className="media-event-photo">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 78rem) 26rem, (min-width: 64rem) 36vw, (min-width: 40rem) 54vw, 100vw" />
          </div>
        )}
        <figcaption>
          <EventStoryButton id={id} title={title} />
          {date && <p className="media-story-date">{date}</p>}
        </figcaption>
      </figure>
    </li>
  );
}

export function EventCards({ items }: { items: StoryCaption[] }) {
  const ordered = items.toSorted((a, b) => (Date.parse(b.date ?? "") || 0) - (Date.parse(a.date ?? "") || 0));
  const recent = ordered.length >= 3 ? ordered.splice(0, 3) : [];
  return (
    <>
      {recent.length > 0 && <EventStack>{recent.map(eventCard)}</EventStack>}
      {ordered.length > 0 && <ul className="media-event-list" role="list">{ordered.map(eventCard)}</ul>}
    </>
  );
}
