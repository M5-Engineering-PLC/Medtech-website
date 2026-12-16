"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import type { Photo } from "@/content/types";
import { focalStyle } from "./focal";

type Props = {
  photos: Photo[];
  selected: number;
  mode: "spiral" | "cells";
  onChoose: (index: number) => void;
};

type Point = [x: number, y: number];
type TileStyle = CSSProperties & { width: string; "--geometry-photo-clip"?: string };

// Match the CSS aspect ratio so distances and circles use the same scale on both axes.
const width = 100;
const height = 75;
const frame: Point[] = [[0, 0], [width, 0], [width, height], [0, height]];
const cellSeeds: Point[] = [[39, 25], [13, 15], [72, 13], [91, 35], [17, 47], [48, 62], [77, 66]];
const diameters = [24, 16, 17, 18, 19, 19, 19];
const goldenAngle = Math.PI * (3 - Math.sqrt(5));

const percent = (value: number, total: number) => `${(value / total * 100).toFixed(4)}%`;

function spiralStyle(index: number): TileStyle {
  // Leave room for the larger lead crop at the origin, then start the seed sequence outside it.
  const radius = index === 0 ? 0 : 34.5 * Math.sqrt((index + 3) / 9);
  const angle = (index - 1) * goldenAngle - 19 * Math.PI / 20;
  return {
    left: percent(width / 2 + radius * Math.cos(angle), width),
    top: percent(height / 2 + radius * Math.sin(angle), height),
    width: percent(diameters[index], width),
  };
}

function clipCell(polygon: Point[], site: Point, rival: Point): Point[] {
  const dx = rival[0] - site[0];
  const dy = rival[1] - site[1];
  const midX = (site[0] + rival[0]) / 2;
  const midY = (site[1] + rival[1]) / 2;
  const side = ([x, y]: Point) => (x - midX) * dx + (y - midY) * dy;

  return polygon.flatMap((end, index) => {
    const start = polygon[(index + polygon.length - 1) % polygon.length];
    const from = side(start);
    const to = side(end);
    if ((from <= 0) === (to <= 0)) return to <= 0 ? [end] : [];

    const t = from / (from - to);
    const crossing: Point = [start[0] + (end[0] - start[0]) * t, start[1] + (end[1] - start[1]) * t];
    return to <= 0 ? [crossing, end] : [crossing];
  });
}

function cellStyle(site: Point, sites: Point[]): TileStyle {
  // Keep the nearer half of each perpendicular bisector, starting with the whole frame.
  const polygon = sites.filter((rival) => rival !== site)
    .reduce((remaining, rival) => clipCell(remaining, site, rival), frame);

  const xs = polygon.map(([x]) => x);
  const ys = polygon.map(([, y]) => y);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const cellWidth = Math.max(...xs) - left;
  const cellHeight = Math.max(...ys) - top;
  const clip = (scale: number) => `polygon(${polygon.map(([x, y]) => {
    const innerX = site[0] + (x - site[0]) * scale;
    const innerY = site[1] + (y - site[1]) * scale;
    return `${percent(innerX - left, cellWidth)} ${percent(innerY - top, cellHeight)}`;
  }).join(", ")})`;

  return {
    left: percent(left, width),
    top: percent(top, height),
    width: percent(cellWidth, width),
    height: percent(cellHeight, height),
    clipPath: clip(1),
    "--geometry-photo-clip": clip(0.955),
  };
}

export function GeometryStudy({ photos, mode, selected, onChoose }: Props) {
  const visible = photos.slice(0, cellSeeds.length);
  if (!visible.length) return null;

  const sites = cellSeeds.slice(0, visible.length);
  return (
    <div className="geometry-study" data-mode={mode} role="group" aria-label="Choose a photograph">
      {visible.map((photo, index) => {
        const style = mode === "spiral" ? spiralStyle(index) : cellStyle(sites[index], sites);
        const share = Number.parseFloat(style.width) / 100;
        const sizes = `(min-width: 80rem) ${Math.ceil(48 * share)}rem, (min-width: 48rem) ${Math.ceil(56 * share)}vw, ${Math.ceil(100 * share)}vw`;

        return (
          <button
            className="geometry-study-tile"
            key={`${photo.src}-${index}`}
            type="button"
            aria-label={photo.alt || `Photo ${index + 1}`}
            aria-pressed={selected === index}
            style={style}
            onClick={() => onChoose(index)}
          >
            <span className="geometry-study-photo" data-whole={photo.whole || undefined}>
              <Image src={photo.src} alt="" fill sizes={sizes} className="focal" style={focalStyle(photo)} />
            </span>
          </button>
        );
      })}
    </div>
  );
}
