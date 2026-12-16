"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/types";
import { GeometryStudy } from "./GeometryStudy";

type Entry = { id: string; title: string; detail: string; photo?: Photo; href?: string };
type Props = { items: Entry[]; mode: string; stories?: boolean };

export function PhotoStudy({ items, mode, stories = false }: Props) {
  const [selected, setSelected] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const entry = items[selected];
  const illustrated = items.flatMap((item, index) => item.photo ? [{ photo: item.photo, index }] : []);

  useEffect(() => {
    function followAnchor() {
      const index = items.findIndex((item) => item.id === location.hash.slice(1));
      if (index >= 0) choose(index);
    }
    followAnchor();
    window.addEventListener("hashchange", followAnchor);
    return () => window.removeEventListener("hashchange", followAnchor);
  }, [items]);

  function choose(index: number) {
    setSelected(index);
    setEnlarged(false);
    if (stage.current && stage.current.getBoundingClientRect().top < 0) {
      stage.current.scrollIntoView({ block: "start" });
    }
  }

  if (!entry) return null;
  const geometric = mode === "spiral" || mode === "cells";
  const sheet = mode === "table";
  const photo = entry.photo;
  return (
    <div className="photo-study" data-study={mode}>
      <div ref={stage} className="study-stage">
        {geometric ? (
          <GeometryStudy selected={illustrated.findIndex(({ index }) => index === selected)}
            photos={illustrated.map(({ photo }) => photo)} mode={mode}
            onChoose={(position) => choose(illustrated[position].index)} />
        ) : sheet ? (
          <div className="study-prints">
            {illustrated.map(({ photo, index }, position) => (
              <button key={items[index].id} type="button" aria-pressed={selected === index}
                aria-label={items[index].title} onClick={() => choose(index)}>
                <Image src={photo.src} alt={photo.alt} fill
                  sizes={position === 0 || position >= illustrated.length - 2
                    ? "(max-width: 52rem) 50vw, 26vw" : "(max-width: 52rem) 25vw, 14vw"} />
              </button>
            ))}
          </div>
        ) : photo && (
          <button className="study-image" type="button" aria-label={photo.alt} aria-pressed={enlarged}
            onClick={() => setEnlarged(!enlarged)}
            onPointerMove={(event) => {
              if (event.pointerType !== "mouse") return;
              const rect = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - rect.left) / rect.width;
              const y = (event.clientY - rect.top) / rect.height;
              event.currentTarget.style.setProperty("--inspect", `${x * 100}% ${y * 100}%`);
            }}>
            <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="(max-width: 48rem) 100vw, 52vw" />
          </button>
        )}
        <div className="study-description" aria-live="polite">
          <strong key={entry.id}>
            {entry.href ? <Link href={entry.href}>{entry.title} ↗</Link> : entry.title}
          </strong>
          <p>{entry.detail}</p>
        </div>
      </div>
      <ul className="study-index">
        {items.map((item, index) => (
          <li id={item.id} key={item.id}>
            <button type="button" aria-pressed={selected === index} onClick={() => choose(index)}>
              {item.photo && <Image src={item.photo.src} width={80} height={60} sizes="48px" alt="" />}
              <span>{item.title}</span>
            </button>
            {stories && item.href && <Link href={item.href} aria-label={item.title}>↗</Link>}
          </li>
        ))}
      </ul>
    </div>
  );
}
