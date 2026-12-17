"use client";

import { useStoryReader } from "./StoryReaderProvider";

export function EventStoryButton({ id, title }: { id: string; title: string }) {
  const open = useStoryReader();
  return (
    <button type="button" className="media-event-trigger" aria-haspopup="dialog" onClick={(event) => {
      const trigger = event.currentTarget;
      const visual = trigger.closest("figure")?.querySelector<HTMLElement>(".media-event-photo");
      open(id, trigger, event.detail > 0 ? visual : null);
    }}>
      <span>{title}</span>
    </button>
  );
}
