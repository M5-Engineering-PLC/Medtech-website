/*
  The Media page's read. Cached for an hour and cleared by the dashboard on
  every change, so visitors do not spend the Blob store's allowance. Any
  failure hides the section; errors are thrown inside the cache so that an
  empty answer is never remembered.
*/

import { unstable_cache } from "next/cache";

import { publicPost, readPosts, type PublicPost } from "./posts.ts";

export const POSTS_TAG = "linkedin-posts";

const cached = unstable_cache(async () => (await readPosts()).posts.map(publicPost), [POSTS_TAG], { tags: [POSTS_TAG], revalidate: 3600 });

export async function publicPosts(): Promise<PublicPost[]> {
  try {
    return await cached();
  } catch (error) {
    console.error("[media] LinkedIn posts could not be read", (error as Error).name);
    return [];
  }
}
