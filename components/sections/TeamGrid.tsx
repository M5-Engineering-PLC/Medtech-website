// The leadership team: a portrait where one is supplied with consent, initials otherwise.

import Image from "next/image";

import type { Person } from "@/content/types";

const initials = (name: string) =>
  name
    .replace(/^(Dr\.|Prof\.|Eng\.)\s*/g, "")
    .replace(/^(Dr\.|Prof\.|Eng\.)\s*/g, "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

export function TeamGrid({ people }: { people: Person[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
      {people.map((person) => (
        <li key={person.id} className="team-card">
          <div className="relative aspect-[4/5] overflow-hidden bg-accent-quiet">
            {person.portrait ? (
              <Image src={person.portrait.src} alt={person.portrait.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="portrait object-cover object-top" />
            ) : (
              <span aria-hidden="true" className="brand-panel team-initials portrait absolute inset-0 grid place-items-center">
                {initials(person.name)}
              </span>
            )}
          </div>
          <div className="team-meta">
            <h3 className="text-lead font-bold text-fg">{person.name}</h3>
            <p className="text-fine leading-snug text-fg-subtle">{person.role}</p>
            {person.linkedin ? (
              <a href={person.linkedin} target="_blank" rel="noreferrer" className="link-arrow">
                LinkedIn<span className="sr-only"> profile of {person.name} (opens in a new tab)</span>
                <span className="arrow" aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
