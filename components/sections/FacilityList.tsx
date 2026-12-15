import Image from "next/image";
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
  items: readonly { id: string; name: string; summary: string; photo?: Photo }[];
  visit: { title: string; body: string; action: { href: string; label: string } };
};

export function FacilityList({ items, visit }: Props) {
  return (
    <ul className="shell facility-catalogue studio-facilities">
      {items.map(({ id, name, summary, photo }) => (
        <li key={id} id={id}>
          {photo && <span className="studio-thumb">
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 48rem) 20vw, 96px" />
          </span>}
          <div>
            <h2>{name}</h2>
            <p>{summary}</p>
          </div>
        </li>
      ))}
      <li className="cta-panel studio-visit">
        <div>
          <h2>{visit.title}</h2>
          <p>{visit.body}</p>
        </div>
        <Link href={visit.action.href} className="liquid-pill">{visit.action.label}</Link>
      </li>
    </ul>
  );
}
