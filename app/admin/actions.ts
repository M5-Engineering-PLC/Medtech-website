"use server";

// Sign in and sign out. Attempts are limited per address.

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { endSession, startSession } from "@/lib/admin/auth";
import { adminConfig } from "@/lib/admin/config";
import { sameOrigin } from "@/lib/admin/origin";
import { passwordMatches } from "@/lib/admin/session";
import { allow, clientAddress } from "@/lib/security/throttle";

const LOGIN_RULE = { limit: 5, windowMs: 15 * 60_000 };

export async function login(_: string | null, form: FormData): Promise<string | null> {
  const incoming = await headers();
  const config = adminConfig();
  if (!config || !sameOrigin(incoming)) return "Sign-in is not available.";
  if (!allow(`login:${clientAddress({ headers: incoming } as Request)}`, LOGIN_RULE)) {
    return "Too many attempts. Wait 15 minutes and try again.";
  }
  if (!passwordMatches(config, String(form.get("password") ?? ""))) return "That password is not right.";
  await startSession(config);
  redirect("/admin");
}

export async function logout() {
  if (sameOrigin(await headers())) await endSession();
  redirect("/admin/login");
}
