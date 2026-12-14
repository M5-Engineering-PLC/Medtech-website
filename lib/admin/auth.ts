// The admin session cookie and the guards every protected page and action calls.

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

import { adminConfig, type AdminConfig } from "./config.ts";
import { sameOrigin } from "./origin.ts";
import { createSession, SESSION_MS, sessionValid } from "./session.ts";

const COOKIE = "mt_admin";
const options = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/admin" } as const;

export async function startSession(config: AdminConfig) {
  (await cookies()).set(COOKIE, createSession(config), { ...options, maxAge: SESSION_MS / 1000 });
}

export async function endSession() {
  (await cookies()).set(COOKIE, "", { ...options, maxAge: 0 });
}

export async function isAdmin() {
  return sessionValid(adminConfig(), (await cookies()).get(COOKIE)?.value);
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

/** For server actions: signed in, and posted from this site. */
export async function requireAdminAction() {
  if (!sameOrigin(await headers())) throw new Error("Cross-origin request refused");
  await requireAdmin();
}
