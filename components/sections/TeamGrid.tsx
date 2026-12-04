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
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
      {people.map((person) => (
        <li key={person.id} className="overflow-hidden rounded-card border border-line-soft bg-surface">
          <div className="relative aspect-[4/5] bg-green-wash">
            {person.portrait ? (
              <Image src={person.portrait.src} alt={person.portrait.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover object-top" />
            ) : (
              <span aria-hidden="true" className="brand-panel absolute inset-0 grid place-items-center font-display text-[3.5rem] font-extrabold text-surface/90">
                {initials(person.name)}
              </span>
            )}
          </div>
          <div className="p-4 md:p-5">
            <h3 className="text-lead font-bold text-ink">{person.name}</h3>
            <p className="mt-1 text-fine text-ink-3">{person.role}</p>
            {person.linkedin ? (
              <a href={person.linkedin} target="_blank" rel="noreferrer" className="mt-2 inline-block text-fine font-bold text-blue hover:text-blue-live">
                LinkedIn<span className="sr-only"> profile of {person.name} (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
