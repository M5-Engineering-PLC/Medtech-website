// Filter chips for the photo gallery: a toggle group, one chip pressed at a time.

import type { PhotoGroup } from "@/content/types";
import type { galleryCopy } from "@/content/ui";

export type GalleryFilter = PhotoGroup | "all";

const ORDER: GalleryFilter[] = ["all", "spaces", "making", "people"];

type Props = {
  counts: Partial<Record<GalleryFilter, number>>;
  active: GalleryFilter;
  onChange: (filter: GalleryFilter) => void;
  copy: typeof galleryCopy.filters;
};

export function GalleryChips({ counts, active, onChange, copy }: Props) {
  const shown = ORDER.filter((filter) => (counts[filter] ?? 0) > 0);
  // A chip that would show every photo anyway filters nothing.
  if (shown.every((filter) => counts[filter] === counts.all)) return null;

  return (
    <div role="group" aria-label={copy.label} className="gallery-chips">
      {shown.map((filter) => (
        <button key={filter} type="button" aria-pressed={filter === active} onClick={() => onChange(filter)} className="gallery-chip">
          {copy.options[filter]}
          <span className="gallery-chip-count">{counts[filter]}</span>
        </button>
      ))}
    </div>
  );
}
