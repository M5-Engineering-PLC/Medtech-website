// Reads a newsletter post's text from content/posts/<id>.md, retyped from the old site on 2026-12-04.
/*
  Each file keeps the old URL and the notes made when it was collected, then
  the post under "## Text". Short lines without closing punctuation are photo
  captions for body images not carried over yet, so they are left out.
*/

import { readFileSync } from "node:fs";
import path from "node:path";

export function postParagraphs(id: string): string[] {
  const file = readFileSync(path.join(process.cwd(), "content", "posts", `${id}.md`), "utf8");
  const text = file.split(/^## Text\s*$/m)[1] ?? "";
  return text
    .split(/\n\s*\n/)
    .map((block) => block.replace(/\s+/g, " ").trim())
    .filter((block) => block && /[.!?"”]$/.test(block));
}

export function availablePostParagraphs(id: string): string[] {
  try {
    return postParagraphs(id);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}
