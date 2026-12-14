// Admin sign-in. Says plainly when the server has no password, and lets nobody in until it does.

import { redirect } from "next/navigation";

import { AdminPage } from "@/components/admin/AdminPage";
import { LoginForm } from "@/components/admin/LoginForm";
import { Notice } from "@/components/admin/Notice";
import { isAdmin } from "@/lib/admin/auth";
import { adminConfig, MIN_PASSWORD, MIN_SECRET } from "@/lib/admin/config";

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <AdminPage title="Sign in" narrow>
      {adminConfig() ? (
        <LoginForm />
      ) : (
        <Notice>
          The dashboard is locked: sign-in is not set up on the server. Set ADMIN_PASSWORD (at least {MIN_PASSWORD} characters)
          and ADMIN_SECRET (at least {MIN_SECRET} characters), then redeploy.
        </Notice>
      )}
    </AdminPage>
  );
}
