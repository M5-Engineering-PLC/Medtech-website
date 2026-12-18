export type StoryCaption = {
  id: string;
  title: string;
  date?: string;
  image?: { src: string; alt: string };
};

type StorySource = StoryCaption & { summary: string; href?: string };

export type MediaStory = StorySource & {
  kind: "newsletter" | "event";
  paragraphs: string[];
};

export function mediaStories<Event extends StorySource>(
  newsletters: StorySource[],
  events: Event[],
  paragraphsFor: (id: string) => string[],
) {
  const ids = new Set([...newsletters, ...events].map(({ id }) => id));
  const used = new Set(newsletters.map(({ id }) => id));
  const newsletterStories = newsletters.map((post): MediaStory => ({
    ...post, kind: "newsletter", paragraphs: paragraphsFor(post.id),
  }));
  const eventStories = events.map((event): MediaStory & Event => {
    let id = event.id;
    if (used.has(id)) {
      do { id = `event-${id}`; } while (ids.has(id) || used.has(id));
    }
    used.add(id);
    return { ...event, id, kind: "event", paragraphs: [event.summary] };
  });
  return { newsletterStories, eventStories };
}

export function resolveStory(stories: MediaStory[], id: string | null) {
  return stories.find((story) => story.id === id);
}
