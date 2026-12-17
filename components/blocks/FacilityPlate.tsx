"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Photo } from "@/content/types";

export type Facility = {
  id: string;
  name: string;
  word: string;
  summary: string;
  highlights: string[];
  emphasis: string[];
  photo?: Photo;
};

function Emphasis({ text, words }: { text: string; words: string[] }) {
  const [word, ...rest] = words;
  if (!word) return text;
  const index = text.indexOf(word);
  if (index < 0) return <Emphasis text={text} words={rest} />;
  return (
    <>
      <Emphasis text={text.slice(0, index)} words={rest} />
      <strong>{word}</strong>
      <Emphasis text={text.slice(index + word.length)} words={rest} />
    </>
  );
}

export function FacilityPlate({ items }: { items: readonly Facility[] }) {
  const [activeId, setActiveId] = useState<string>();
  const open = items.findIndex((item) => item.id === activeId);
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    function followAnchor() {
      const index = items.findIndex((item) => item.id === location.hash.slice(1));
      setActiveId(items[index]?.id);
      if (index >= 0) list.current?.setAttribute("data-snap", "");
    }
    followAnchor();
    window.addEventListener("hashchange", followAnchor);
    return () => window.removeEventListener("hashchange", followAnchor);
  }, [items]);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = items.length - 1;
    const next = index === last ? 0 : index + 1;
    const prev = index === 0 ? last : index - 1;
    const target = { ArrowDown: next, ArrowUp: prev, ArrowRight: next, ArrowLeft: prev, Home: 0, End: last }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    buttons.current[target]?.focus();
  }

  function choose(index: number, snap: boolean) {
    list.current?.toggleAttribute("data-snap", snap);
    setActiveId(open === index ? undefined : items[index].id);
  }

  useLayoutEffect(() => {
    if (open < 0) return;
    const button = buttons.current[open];
    if (!button) return;
    const align = () => {
      const top = button.getBoundingClientRect().top;
      if (top < parseFloat(getComputedStyle(button).scrollMarginTop) || top >= innerHeight) {
        button.scrollIntoView({ block: "start", behavior: "instant" });
      }
    };
    const animations = list.current?.getAnimations({ subtree: true }) ?? [];
    if (!animations.length) return align();
    let current = true;
    Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
      if (current) align();
    });
    return () => { current = false; };
  }, [open]);

  return (
    <ol className="plate-index" aria-label="Facilities" ref={list} data-expanded={open >= 0 || undefined}
      style={{ "--others": items.length - 1 } as CSSProperties}>
      {items.map((item, index) => {
        const expanded = open === index;
        const photo = !failed.has(item.id) && item.photo;
        const unavailable = () => setFailed((prev) => new Set(prev).add(item.id));
        return (
          <li key={item.id} data-after={open < index || undefined} data-open={expanded || undefined}
            style={{ "--row": index } as CSSProperties}>
            <h2>
              <button ref={(node) => { buttons.current[index] = node; }} type="button"
                id={item.id} className="plate-trigger" aria-label={item.name} title={item.name}
                aria-expanded={expanded} aria-controls={`${item.id}-panel`}
                onClick={(event) => choose(index, !event.detail)}
                onKeyDown={(event) => move(event, index)}>
                <span className="plate-no">{String(index + 1).padStart(2, "0")}</span>
                <span className="plate-name">{item.name}</span>
                <span className="plate-word">{item.word}</span>
                {photo && <span className="plate-thumb">
                  <Image src={photo.src} alt="" fill sizes="(min-width: 64rem) 14rem, 1px" onError={unavailable} />
                </span>}
                <span className="plate-plus" aria-hidden="true" />
              </button>
            </h2>
            <div className="plate-panel" id={`${item.id}-panel`} role="region" aria-labelledby={item.id}
              inert={!expanded}>
              <div className="plate-canvas">
                {photo && <div className="plate-photo">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 70rem) 48rem, 94vw" onError={unavailable} />
                </div>}
                <div className="plate-copy">
                  <div>
                    <h3>{item.name}</h3>
                    <p><Emphasis text={item.summary} words={item.emphasis} /></p>
                  </div>
                  <ul>{item.highlights.map((line) =>
                    <li key={line}><Emphasis text={line} words={item.emphasis} /></li>
                  )}</ul>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
