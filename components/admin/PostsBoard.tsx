"use client";

// The LinkedIn screen's body: two ways to add a post, then what is on the page now.

import { useActionState } from "react";

import type { Check } from "@/lib/admin/checks";
import type { PublicPost } from "@/lib/admin/posts";

import { Notice } from "./Notice";
import { CardForm, EmbedForm } from "./PostForms";
import { PostRow } from "./PostRow";

type BoardProps = {
  posts: PublicPost[];
  action: (previous: Check | null, form: FormData) => Promise<Check>;
  available: boolean;
  unreadable: boolean;
};

export function PostsBoard({ posts, action, available, unreadable }: BoardProps) {
  const [result, submit, pending] = useActionState(action, null);
  const busy = pending || !available;

  return (
    <>
      {available ? null : <Notice>No store is connected, so posts cannot be saved yet. Connect a private Vercel Blob store to the project and redeploy.</Notice>}
      {unreadable ? <Notice>The saved posts cannot be read, usually because ADMIN_SECRET changed. Add them again.</Notice> : null}
      <p role="status" className={`text-fine ${result?.ok ? "text-accent" : "text-warning"}`}>{pending ? "Working" : result?.message}</p>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <EmbedForm action={submit} disabled={busy} />
        <CardForm action={submit} disabled={busy} />
      </div>
      <section className="flex flex-col gap-3">
        <h2 className="text-sub text-fg">On the Media page</h2>
        {posts.length === 0 ? <p className="text-fine text-fg-muted">Nothing yet, so the page shows no LinkedIn section.</p> : null}
        <ol className="flex flex-col gap-4">
          {posts.map((post, index) => (
            <PostRow key={post.id} post={post} first={index === 0} last={index === posts.length - 1} action={submit} disabled={busy} />
          ))}
        </ol>
      </section>
    </>
  );
}
