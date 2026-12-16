"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Photo } from "@/content/types";

type Entry = { id: string; title: string; detail: string; photo?: Photo };

const catalogue = (index: number) => String(index + 1).padStart(2, "0");

/** A specimen plate: a facility index that opens one row at a time beside a large photograph. */
export function FacilityPlate({ items }: { items: Entry[] }) {
  const [open, setOpen] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    function followAnchor() {
      const index = items.findIndex((item) => item.id === location.hash.slice(1));
      if (index >= 0) setOpen(index);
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

  const current = items[open];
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
                  onClick={() => setOpen(index)}
                  onKeyDown={(event) => move(event, index)}
                >
                  <span className="plate-no">{catalogue(index)}</span>
                  <span>{item.title}</span>
                </button>
              </h3>
              <div className="plate-panel" id={`${item.id}-panel`} role="region"
                aria-labelledby={`${item.id}-tab`} inert={!expanded}>
                <div className="plate-panel-body">
                  {item.photo && (
                    <div className="plate-inline-photo">
                      <Image src={item.photo.src} alt={item.photo.alt} fill sizes="(min-width: 64rem) 30vw, 92vw" />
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
          {items.map((item, index) => item.photo && (
            <div key={item.id} className="plate-specimen-photo" data-active={open === index || undefined}
              aria-hidden={open !== index}>
              <Image src={item.photo.src} alt={item.photo.alt} fill sizes="(min-width: 64rem) 55vw, 100vw" />
            </div>
          ))}
        </div>
        <figcaption className="plate-tag" aria-live="polite">
          <span className="plate-no">No. {catalogue(open)}</span>
          <span>{current.title}</span>
        </figcaption>
      </figure>
    </div>
  );
}
