"use server";

// Add, reorder and remove the LinkedIn posts on the Media page. Signed-in admins only.

import { revalidatePath, updateTag } from "next/cache";

import { requireAdminAction } from "@/lib/admin/auth";
import type { Check } from "@/lib/admin/checks";
import { addPost, cardPost, embedPost, MAX_IMAGE_BYTES, movePost, removePost, saveImage } from "@/lib/admin/posts";
import { POSTS_TAG } from "@/lib/admin/publicPosts";

const field = (form: FormData, name: string) => String(form.get(name) ?? "");

async function addCard(form: FormData) {
  const input = { text: field(form, "text"), date: field(form, "date"), link: field(form, "link") };
  const file = form.get("image");
  if (!(file instanceof File) || file.size === 0) return addPost(cardPost(input));
  if (file.size > MAX_IMAGE_BYTES) throw new RangeError("The picture must be under 800 KB.");
  const alt = field(form, "alt").trim().slice(0, 200);
  /* Check the words before the picture is stored, so a refused card leaves nothing behind. */
  cardPost(input, { id: "", alt });
  return addPost(cardPost(input, { id: await saveImage(Buffer.from(await file.arrayBuffer())), alt }));
}

async function perform(intent: string, form: FormData): Promise<string> {
  if (intent === "embed") await addPost(embedPost(field(form, "embed")));
  else if (intent === "card") await addCard(form);
  else if (intent === "up") await movePost(field(form, "id"), -1);
  else if (intent === "down") await movePost(field(form, "id"), 1);
  else if (intent === "remove") await removePost(field(form, "id"));
  else throw new RangeError("Unknown action.");
  return intent === "embed" || intent === "card" ? "Added to the Media page." : "Done.";
}

export async function linkedInAction(_: Check | null, form: FormData): Promise<Check> {
  await requireAdminAction();
  try {
    const message = await perform(field(form, "intent"), form);
    updateTag(POSTS_TAG);
    revalidatePath("/media");
    revalidatePath("/admin", "layout");
    return { ok: true, message };
  } catch (error) {
    if (error instanceof RangeError) return { ok: false, message: error.message };
    console.error("[admin] linkedin", (error as Error).name);
    return { ok: false, message: "That did not work. Check that the Blob store is connected, then try again." };
  }
}
