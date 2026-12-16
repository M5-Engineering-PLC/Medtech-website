import { FacilityPlate } from "@/components/blocks/FacilityPlate";
import { PhotoStudy } from "@/components/blocks/PhotoStudy";
import Link from "next/link";
import type { Photo } from "@/content/types";

export function StudioHeading({ title, standfirst }: { title: string; standfirst: string }) {
  return (
    <header className="shell studio-heading">
      <h1 className="story-heading">{title}</h1>
      <p>{standfirst}</p>
    </header>
  );
}

type Props = {
  mode: string;
  items: readonly { id: string; name: string; summary: string; photo?: Photo }[];
  visit: { title: string; body: string; action: { href: string; label: string } };
};

export function FacilityList({ items, visit, mode }: Props) {
  const entries = items.map(({ id, name, summary, photo }) => ({ id, title: name, detail: summary, photo }));
  return (
    <div className="shell study-catalogue">
      {mode === "plate" ? <FacilityPlate items={entries} /> : <PhotoStudy mode={mode} items={entries} />}
      <div className="cta-panel studio-visit">
        <div>
          <h2>{visit.title}</h2>
          <p>{visit.body}</p>
        </div>
        <Link href={visit.action.href} className="liquid-pill">{visit.action.label}</Link>
      </div>
    </div>
  );
}
