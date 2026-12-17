"use client";

import { useCallback, useEffect, useRef } from "react";
import { dialogueFrame, flight, paperMask, play, storyOrigin, token, type StoryOrigin } from "./story-flight";

type Active = { stop: () => void; returning?: ReturnType<typeof flight>; id?: string };
const motionAllowed = () => !matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)").matches;
const fullMask = "inset(0px 0px 0px 0px)";

function parts(dialog: HTMLDialogElement) {
  return {
    paper: dialog.querySelector<HTMLElement>(".story-paper")!,
    photo: dialog.querySelector<HTMLElement>(".story-reader-photo"),
    copy: dialog.querySelector<HTMLElement>(".story-copy")!,
  };
}

function paperSnapshot(paper: HTMLElement, className: string) {
  const snapshot = paper.cloneNode(true) as HTMLElement;
  snapshot.classList.add(className);
  snapshot.inert = true;
  snapshot.setAttribute("aria-hidden", "true");
  snapshot.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
  const rect = paper.getBoundingClientRect();
  Object.assign(snapshot.style, {
    left: `${rect.left}px`, top: `${rect.top}px`,
    width: `${rect.width}px`, height: `${rect.height}px`,
  });
  return snapshot;
}

export function useStoryMotion() {
  const active = useRef<Active | null>(null);
  const settle = useCallback(() => {
    active.current?.stop();
    active.current = null;
  }, []);

  useEffect(() => {
    const preferences = matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
    window.addEventListener("resize", settle);
    preferences.addEventListener("change", settle);
    document.fonts.addEventListener("loadingdone", settle);
    return () => {
      window.removeEventListener("resize", settle);
      preferences.removeEventListener("change", settle);
      document.fonts.removeEventListener("loadingdone", settle);
      settle();
    };
  }, [settle]);

  function track(animations: Animation[], clean: () => void, extra?: Partial<Active>, ready?: Promise<unknown>) {
    const entry = { ...extra, stop: () => { animations.forEach((animation) => animation.cancel()); clean(); } };
    active.current = entry;
    void Promise.all([...animations.map(({ finished }) => finished), ready]).then(() => {
      if (active.current === entry) settle();
    }, () => {});
  }

  function enter(dialog: HTMLDialogElement, id: string, animated: boolean, origin?: StoryOrigin) {
    const reversed = active.current?.id === id ? active.current.returning?.current() : undefined;
    settle();
    if (!animated || !motionAllowed()) return;
    const { paper, photo, copy } = parts(dialog);
    if (!origin || !photo) {
      track([
        play(paper, [{ transform: `scale(${token("--reader-start")})` }, { transform: "none" }], "--motion-glide"),
        play(paper, [{ opacity: 0 }, { opacity: 1 }], "--motion-swift", "--ease-fade"),
      ], () => {});
      return;
    }
    const from = reversed ?? origin.frame;
    const moving = flight(dialog, origin.photo, from, dialogueFrame(photo));
    const visible = origin.visual.style.opacity;
    const hideSource = requestAnimationFrame(() => { origin.visual.style.opacity = "0"; });
    const destination = photo.querySelector("img");
    const ready = destination?.decode().catch(() => {});
    track([
      moving.animation,
      play(paper, [
        { clipPath: paperMask(paper, from.rect), transform: `scale(${token("--reader-start")})` },
        { clipPath: fullMask, transform: "none" },
      ], "--motion-glide"),
      play(copy, [{ opacity: 0 }, { opacity: 1 }], "--motion-swift", "--ease-fade", "--motion-swift"),
    ], () => {
      cancelAnimationFrame(hideSource);
      origin.visual.style.opacity = visible;
      moving.image.remove();
    }, { returning: moving, id }, ready);
  }

  function exit(dialog: HTMLDialogElement, id: string, visual: HTMLElement | undefined, animated: boolean) {
    if (!animated || !motionAllowed()) return settle();
    const source = storyOrigin(visual);
    const { paper, photo, copy } = parts(dialog);
    const moving = active.current?.returning;
    const from = moving?.current() ?? (photo ? dialogueFrame(photo) : undefined);
    const photoPixels = source?.photo ?? photo?.querySelector("img");
    const clipPath = getComputedStyle(paper).clipPath;
    const opacity = getComputedStyle(copy).opacity;
    const scrimOpacity = getComputedStyle(dialog, "::backdrop").opacity;
    const snapshot = paperSnapshot(paper, "story-ghost");
    settle();
    const scrim = document.createElement("div");
    scrim.className = "story-ghost-scrim";
    scrim.inert = true;
    document.body.append(scrim, snapshot);
    snapshot.querySelector<HTMLElement>(".story-scroll")!.scrollTop =
      dialog.querySelector<HTMLElement>(".story-scroll")!.scrollTop;
    const animations = [
      play(scrim, [{ opacity: scrimOpacity }, { opacity: 0 }], "--motion-swift", "--ease-fade"),
      play(snapshot.querySelector<HTMLElement>(".story-copy")!, [{ opacity }, { opacity: 0 }], "--motion-quick", "--ease-fade"),
    ];
    const exitFlight = source && from && photoPixels?.complete && photoPixels.naturalWidth
      ? flight(document.body, photoPixels, from, source.frame)
      : undefined;
    const visible = visual?.style.opacity ?? "";
    if (exitFlight && visual) {
      visual.style.opacity = "0";
      snapshot.querySelector<HTMLElement>(".story-reader-photo")?.style.setProperty("visibility", "hidden");
      animations.push(exitFlight.animation, play(snapshot, [
        { clipPath: clipPath === "none" ? fullMask : clipPath },
        { clipPath: paperMask(snapshot, source!.frame.rect) },
      ], "--motion-glide"));
    } else {
      animations.push(play(snapshot, [{ opacity: 1 }, { opacity: 0 }], "--motion-quick", "--ease-fade"));
    }
    track(animations, () => {
      if (visual) visual.style.opacity = visible;
      exitFlight?.image.remove();
      snapshot.remove();
      scrim.remove();
    }, { returning: exitFlight, id });
  }

  function prepareSwap(dialog: HTMLDialogElement) {
    settle();
    if (!motionAllowed()) return;
    const { paper } = parts(dialog);
    const snapshot = paperSnapshot(paper, "story-swap");
    dialog.append(snapshot);
    snapshot.querySelector<HTMLElement>(".story-scroll")!.scrollTop =
      paper.querySelector<HTMLElement>(".story-scroll")!.scrollTop;
    track([play(snapshot, [{ opacity: 1 }, { opacity: 0 }], "--motion-swift", "--ease-fade")], () => snapshot.remove());
  }

  return { enter, exit, prepareSwap };
}
