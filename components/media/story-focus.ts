import type { MediaStory } from "@/lib/media-stories";
import { visibleFrame } from "./story-flight";

type FocusOrigin = { story: MediaStory; trigger?: HTMLElement; visual?: HTMLElement };

export function restoreFocus({ trigger, story, visual }: FocusOrigin) {
  if (visibleFrame(visual ?? trigger) && trigger?.isConnected) {
    trigger.focus({ preventScroll: true });
    return;
  }
  const sectionId = story.kind === "event" ? "events" : "newsletters";
  const heading = document.querySelector<HTMLElement>(`#${sectionId} h2`);
  heading?.setAttribute("tabindex", "-1");
  heading?.focus({ preventScroll: true });
}

export function retryFocus(selection: FocusOrigin, dialog: HTMLDialogElement | null) {
  // The router can reset focus while it reconciles a hash after popstate.
  requestAnimationFrame(() => {
    if (dialog?.isConnected && !dialog.open && document.activeElement === document.body) {
      restoreFocus(selection);
    }
  });
}
