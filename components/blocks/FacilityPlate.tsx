"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Photo } from "@/content/types";

type Entry = { id: string; title: string; detail: string; photo?: Photo };

const catalogue = (index: number) => String(index + 1).padStart(2, "0");

/** A specimen plate: a facility index that opens one row at a time beside a large photograph. */
export function FacilityPlate({ items }: { items: Entry[] }) {
  const [open, setOpen] = useState(0);
  const [visible, setVisible] = useState(0);
  const loaded = useRef(new Set<number>());
  const requested = useRef(0);

  const [failed, setFailed] = useState<Set<number>>(() => new Set());

  function choose(index: number) {
    requested.current = index;
    setOpen(index);
    if (loaded.current.has(index)) setVisible(index);
  }

  // Keep the last frame during a normal decode, then fall back to the selected label.
  useEffect(() => {
    if (open === visible) return;
    const timeout = window.setTimeout(() => setVisible(open), 900);
    return () => window.clearTimeout(timeout);
  }, [open, visible]);

  function unavailable(index: number) {
    loaded.current.add(index);
    setFailed((prev) => new Set(prev).add(index));
    if (requested.current === index) setVisible(index);
  }

  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    function followAnchor() {
      const index = items.findIndex((item) => item.id === location.hash.slice(1));
      if (index >= 0) choose(index);
    }
    followAnchor();
    window.addEventListener("hashchange", followAnchor);
    return () => window.removeEventListener("hashchange", followAnchor);
  }, [items]);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = items.length - 1;
    const target = { ArrowDown: index === last ? 0 : index + 1, ArrowUp: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    buttons.current[target]?.focus();
  }

  const shown = items[open]?.photo ? visible : open;
  const current = items[shown];
  if (!current) return null;
  return (
    <div className="plate">
      <ol className="plate-index">
        {items.map((item, index) => {
          const expanded = open === index;
          return (
            <li key={item.id} id={item.id} data-open={expanded || undefined}>
              <h3>
                <button
                  ref={(node) => { buttons.current[index] = node; }}
                  type="button"
                  id={`${item.id}-tab`}
                  aria-expanded={expanded}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => choose(index)}
                  onKeyDown={(event) => move(event, index)}
                >
                  <span className="plate-no">{catalogue(index)}</span>
                  <span>{item.title}</span>
                </button>
              </h3>
              <div className="plate-panel" id={`${item.id}-panel`} role="region"
                aria-labelledby={`${item.id}-tab`} inert={!expanded}>
                <div className="plate-panel-body">
                  {item.photo && !failed.has(index) && (
                    <div className="plate-inline-photo">
                      <Image unoptimized loading="lazy" onError={() => unavailable(index)} src={item.photo.src} alt={item.photo.alt} fill sizes="(min-width: 64rem) 30vw, 92vw" />
                    </div>
                  )}
                  <p>{item.detail}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <figure className="plate-specimen">
        <div className="plate-specimen-frame">
          {(!current.photo || failed.has(shown)) && <p className="plate-fallback">{current.detail}</p>}
          {items.map((item, index) => item.photo && !failed.has(index) && (
            <div key={item.id} className="plate-specimen-photo" data-active={shown === index || undefined}
              aria-hidden={shown !== index}>
              <Image unoptimized loading="lazy" onError={() => unavailable(index)} src={item.photo.src} alt={item.photo.alt} fill sizes="(min-width: 64rem) 55vw, 100vw"
                onLoad={() => {
                  loaded.current.add(index);
                  if (requested.current === index) setVisible(index);
                }} />
            </div>
          ))}
        </div>
        <figcaption className="plate-tag" aria-live="polite">
          <span className="plate-no">No. {catalogue(shown)}</span>
          <span key={shown}>{current.title}</span>
        </figcaption>
      </figure>
    </div>
  );
}
