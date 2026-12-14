// LinkedIn posts: choose what the Media page shows and in what order. No LinkedIn account is connected.

import { linkedInAction } from "@/app/admin/linkedin-actions";
import { AdminPage } from "@/components/admin/AdminPage";
import { PostsBoard } from "@/components/admin/PostsBoard";
import { requireAdmin } from "@/lib/admin/auth";
import { publicPost, readPosts } from "@/lib/admin/posts";
import { storeAvailable } from "@/lib/admin/store";

export default async function LinkedInPostsPage() {
  await requireAdmin();
  const { posts, state } = await readPosts();

  return (
    <AdminPage title="LinkedIn posts">
      <PostsBoard posts={posts.map(publicPost)} action={linkedInAction} available={storeAvailable()} unreadable={state === "unreadable"} />
    </AdminPage>
  );
}
