// The LinkedIn posts an admin chose for the Media page: their order, the hand-written cards and their pictures.

import { randomUUID } from "node:crypto";

import { embedSrc, linkedInUrl, parseEmbed, type EmbedRef } from "./linkedinEmbed.ts";
import { readDocument, removeDocument, updateDocument, writeDocument, type Stored } from "./store.ts";

type Env = Record<string, string | undefined>;

export type CardImage = { id: string; alt: string };
export type Post =
  | ({ id: string; kind: "embed" } & EmbedRef)
  | { id: string; kind: "card"; text: string; date: string; link: string; image?: CardImage };

export const MAX_POSTS = 12;
export const MAX_TEXT = 600;
export const MAX_IMAGE_BYTES = 800_000;

const DOCUMENT = "linkedin";

type Saved = { posts: Post[] };

const postsIn = (stored: Stored<Saved>) => (stored.state === "ok" ? stored.value.posts : []);

export async function readPosts(env: Env = process.env): Promise<{ posts: Post[]; state: string }> {
  const stored = await readDocument<Saved>(DOCUMENT, env);
  return { posts: postsIn(stored), state: stored.state };
}

/* change() works on the latest list and may run again if someone else saved first; null saves nothing. */
const changePosts = (change: (posts: Post[]) => Post[] | null, env: Env) =>
  updateDocument<Saved>(
    DOCUMENT,
    (stored) => {
      const posts = change(postsIn(stored));
      return posts && { posts };
    },
    env,
  );

export function embedPost(pasted: string): Post {
  const ref = parseEmbed(pasted);
  if (!ref) throw new RangeError("That is not a LinkedIn embed code or post address.");
  return { id: randomUUID(), kind: "embed", ...ref };
}

export function cardPost(input: { text: string; date: string; link: string }, image?: CardImage): Post {
  const text = input.text.replace(/\r\n/g, "\n").trim();
  const link = linkedInUrl(input.link);
  const date = new Date(`${input.date}T00:00:00Z`);
  if (!text || text.length > MAX_TEXT) throw new RangeError(`Write up to ${MAX_TEXT} characters of text.`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date) || Number.isNaN(date.getTime()) || !date.toISOString().startsWith(input.date)) {
    throw new RangeError("Give the date of the post.");
  }
  if (!link) throw new RangeError("Give the post's linkedin.com address, starting with https://.");
  if (image && !image.alt) throw new RangeError("Describe the picture for people who cannot see it.");
  return { id: randomUUID(), kind: "card", text, date: input.date, link: link.href, ...(image ? { image } : {}) };
}

/** New posts go first. */
export async function addPost(post: Post, env: Env = process.env) {
  await changePosts((posts) => {
    if (posts.length >= MAX_POSTS) throw new RangeError(`The page holds ${MAX_POSTS} posts. Remove one first.`);
    return [post, ...posts];
  }, env);
}

export async function removePost(id: string, env: Env = process.env) {
  let gone: Post | undefined;
  await changePosts((posts) => {
    gone = posts.find((post) => post.id === id);
    return gone ? posts.filter((post) => post !== gone) : null;
  }, env);
  if (gone?.kind === "card" && gone.image) await removeDocument(`image-${gone.image.id}`, env);
}

export async function movePost(id: string, step: -1 | 1, env: Env = process.env) {
  await changePosts((posts) => {
    const from = posts.findIndex((post) => post.id === id);
    const to = from + step;
    if (from < 0 || to < 0 || to >= posts.length) return null;
    [posts[from], posts[to]] = [posts[to], posts[from]];
    return posts;
  }, env);
}

/* Told apart by their first bytes, never by the name or the type the browser claims. */
export function imageType(bytes: Buffer) {
  if (bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "image/jpeg";
  if (bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (bytes.toString("latin1", 0, 4) === "RIFF" && bytes.toString("latin1", 8, 12) === "WEBP") return "image/webp";
  return null;
}

export async function saveImage(bytes: Buffer, env: Env = process.env) {
  const type = imageType(bytes);
  if (!type || bytes.length > MAX_IMAGE_BYTES) throw new RangeError("The picture must be a JPEG, PNG or WebP under 800 KB.");
  const id = randomUUID();
  await writeDocument(`image-${id}`, { type, data: bytes.toString("base64") }, env);
  return id;
}

export async function readImage(id: string, env: Env = process.env) {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  const stored = await readDocument<{ type: string; data: string }>(`image-${id}`, env);
  return stored.state === "ok" ? { type: stored.value.type, bytes: Buffer.from(stored.value.data, "base64") } : null;
}

export type PublicPost =
  | { id: string; kind: "embed"; src: string; height: number }
  | { id: string; kind: "card"; text: string; date: string; link: string; image?: { src: string; alt: string } };

/** What the page draws. Embed addresses are rebuilt from the identifier. */
export function publicPost(post: Post): PublicPost {
  if (post.kind === "embed") return { id: post.id, kind: "embed", src: embedSrc(post), height: post.height };
  const { image, ...card } = post;
  return { ...card, ...(image ? { image: { src: `/api/linkedin-image/${image.id}`, alt: image.alt } } : {}) };
}
