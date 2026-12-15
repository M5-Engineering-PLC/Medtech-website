// A hand-written card's picture. The store is private; only the picture itself comes out, under an unguessable id.

import { readImage } from "@/lib/admin/posts";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const image = await readImage((await params).id).catch(() => null);
  if (!image) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(image.bytes), {
    headers: {
      "content-type": image.type,
      "x-content-type-options": "nosniff",
      /* A new picture gets a new id, so this one never changes. A day, so a removed one goes. */
      "cache-control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
