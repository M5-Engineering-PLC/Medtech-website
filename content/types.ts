// Shared shapes for the content records. Routes read content and pass it down.

/** A page link. `short` is the label in the phone dock, where space is tight. */
export type NavItem = { label: string; href: string; short?: string };

/** What a gallery photograph shows, for the filter chips. */
export type PhotoGroup = "spaces" | "making" | "people";

/** A photograph. `src` is a path under public/. It renders only if the file exists. */
export type Photo = { src: string; alt: string; group?: PhotoGroup };

/** An event card on Media: links to its social post once the address is supplied. */
export type EventCard = { id: string; title: string; date?: string; summary: string; image: Photo; href?: string; source?: string };

export type Partner = { id: string; name: string; href: string; logo?: Photo };

export type Person = {
  id: string;
  name: string;
  role: string;
  portrait?: Photo;
  linkedin?: string;
};

export type ServiceCard = {
  id: string;
  title: string;
  summary: string;
  image?: Photo;
  href: string;
  action: string;
};

export type NewsletterPost = {
  id: string;
  title: string;
  /** The month the story happened, from the post itself. */
  date?: string;
  summary: string;
  image?: Photo;
  /** Off until the full post is retyped onto this site. */
  href?: string;
};

export type Value = { id: string; name: string; line: string; icon: string };

/** A home "inside the lab" mosaic tile: a photograph with one short caption and an optional desktop span. */
export type LabTile = Photo & { caption: string; span?: "big" | "wide" | "tall" };
