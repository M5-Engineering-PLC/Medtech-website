"use client";

import { createContext, useContext, useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type ReactNode } from "react";

import { resolveStory, type MediaStory } from "@/lib/media-stories";
import { StoryDialog } from "./StoryDialog";
import { storyOrigin, type StoryOrigin } from "./story-flight";
import { restoreFocus, retryFocus } from "./story-focus";
import { useStoryMotion } from "./useStoryMotion";

type OpenStory = (id: string, trigger: HTMLElement, visual?: HTMLElement | null) => void;
type Selection = { story: MediaStory; trigger?: HTMLElement; visual?: HTMLElement; origin?: StoryOrigin; animated: boolean };
const StoryContext = createContext<OpenStory | null>(null);
const historyKey = "medtechStory";

export function useStoryReader() {
  const open = useContext(StoryContext);
  if (!open) throw new Error("Story triggers require StoryReaderProvider");
  return open;
}

function writeStory(id: string | null) {
  const url = new URL(location.href);
  if (id) url.searchParams.set("story", id);
  else url.searchParams.delete("story");
  const state = { ...history.state, [historyKey]: id };
  if (id) history.pushState(state, "", url);
  else history.replaceState(state, "", url);
}

export function StoryReaderProvider({ stories, children }: { stories: MediaStory[]; children: ReactNode }) {
  const [selected, setSelected] = useState<Selection>();
  const current = useRef<Selection>(undefined);
  const dialog = useRef<HTMLDialogElement>(null);
  const pendingBack = useRef<Selection>(undefined);
  const queued = useRef<Selection>(undefined);
  const triggers = useRef(new Map<string, Pick<Selection, "trigger" | "visual">>());
  const motion = useStoryMotion();

  function select(next?: Selection) {
    current.current = next;
    setSelected(next);
  }

  const show = useEffectEvent((selection: Selection) => {
    const element = dialog.current!;
    const alreadyOpen = element.open;
    if (!alreadyOpen) {
      const root = document.documentElement;
      root.style.setProperty("--story-scrollbar", `${innerWidth - root.clientWidth}px`);
      element.toggleAttribute("data-animated", selection.animated);
      element.showModal();
    }
    element.querySelector(".story-scroll")?.scrollTo({ top: 0, behavior: "instant" });
    element.querySelector<HTMLButtonElement>(".story-close")?.focus({ preventScroll: true });
    if (!alreadyOpen) motion.enter(element, selection.story.id, selection.animated, selection.origin);
  });

  useLayoutEffect(() => {
    if (selected) show(selected);
  }, [selected]);

  function hide(animated: boolean) {
    const selection = current.current;
    const element = dialog.current;
    if (!selection || !element) return;
    if (element.open) {
      motion.exit(element, selection.story.id, selection.visual, animated);
      element.close();
    }
    select(undefined);
    restoreFocus(selection);
  }

  function dismiss(animated: boolean) {
    const selection = current.current;
    if (!selection) return;
    const id = selection.story.id;
    hide(animated);
    if (history.state?.[historyKey] === id) {
      pendingBack.current = selection;
      history.back();
    } else writeStory(null);
  }

  function activate(selection: Selection) {
    triggers.current.set(selection.story.id, { trigger: selection.trigger, visual: selection.visual });
    writeStory(selection.story.id);
    select(selection);
  }

  const reconcile = useEffectEvent((initial: boolean) => {
    if (pendingBack.current) {
      const closed = pendingBack.current;
      pendingBack.current = undefined;
      const next = queued.current;
      queued.current = undefined;
      if (next) activate(next);
      else retryFocus(closed, dialog.current);
      return;
    }
    const id = new URL(location.href).searchParams.get("story");
    const story = resolveStory(stories, id);
    if (!story) {
      if (id !== null) writeStory(null);
      const closed = current.current;
      hide(false);
      if (closed) retryFocus(closed, dialog.current);
    } else if (current.current?.story.id !== id) {
      if (dialog.current?.open) motion.prepareSwap(dialog.current);
      select({ ...(initial ? {} : triggers.current.get(story.id)), story, animated: initial });
    }
  });

  useEffect(() => {
    reconcile(true);
    const pop = () => reconcile(false);
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);

  const open: OpenStory = (id, trigger, visual = trigger.querySelector("img")?.parentElement) => {
    const story = resolveStory(stories, id);
    if (!story || current.current?.story.id === id) return;
    const selection = { story, trigger, visual: visual ?? undefined, origin: storyOrigin(visual), animated: visual !== null };
    if (pendingBack.current) queued.current = selection;
    else activate(selection);
  };

  return (
    <StoryContext value={open}>
      {children}
      <StoryDialog dialog={dialog} story={selected?.story} dismiss={dismiss} />
    </StoryContext>
  );
}
