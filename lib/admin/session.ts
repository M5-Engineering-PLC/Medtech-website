// Signed session tokens and the password check. No Next.js imports, so tests can run it directly.

import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

import type { AdminConfig } from "./config.ts";

export const SESSION_MS = 8 * 60 * 60 * 1000;

const digest = (value: string) => createHash("sha256").update(value).digest();

/* The password is part of the signature, so changing it signs everyone out. */
const sign = (config: AdminConfig, value: string) =>
  createHmac("sha256", config.secret).update(`session\n${config.password}\n${value}`).digest("base64url");

export const passwordMatches = (config: AdminConfig, attempt: string) =>
  timingSafeEqual(digest(attempt), digest(config.password));

export function createSession(config: AdminConfig, now = Date.now()) {
  const value = `${now + SESSION_MS}.${randomBytes(12).toString("base64url")}`;
  return `${value}.${sign(config, value)}`;
}

export function sessionValid(config: AdminConfig | null, token: string | undefined, now = Date.now()) {
  if (!config || !token) return false;
  const [expires, nonce, signature, extra] = token.split(".");
  if (!expires || !nonce || !signature || extra !== undefined || !(Number(expires) > now)) return false;
  return timingSafeEqual(digest(signature), digest(sign(config, `${expires}.${nonce}`)));
}
