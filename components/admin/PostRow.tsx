// One chosen post with its preview and its move and remove buttons.

import type { PublicPost } from "@/lib/admin/posts";

import { PostView } from "@/components/sections/LinkedInPosts";

type RowProps = { post: PublicPost; first: boolean; last: boolean; action: (form: FormData) => void; disabled: boolean };

export function PostRow({ post, first, last, action, disabled }: RowProps) {
  return (
    <li className="flex max-w-xl flex-col gap-3">
      <PostView post={post} />
      <form action={action} className="flex flex-wrap gap-3">
        <input type="hidden" name="id" value={post.id} />
        <button type="submit" name="intent" value="up" disabled={disabled || first} className="button button-outline">Move up</button>
        <button type="submit" name="intent" value="down" disabled={disabled || last} className="button button-outline">Move down</button>
        <button type="submit" name="intent" value="remove" disabled={disabled} className="button button-outline">Remove</button>
      </form>
    </li>
  );
}
