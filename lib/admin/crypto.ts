// AES-256-GCM for everything the admin stores. The key comes from ADMIN_SECRET and nowhere else.

import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from "node:crypto";

const key = (secret: string) => Buffer.from(hkdfSync("sha256", secret, "medtech-admin", "store-v1", 32));

/* The document name is authenticated too, so one stored file cannot stand in for another. */
export function seal(secret: string, name: string, value: unknown) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(secret), iv);
  cipher.setAAD(Buffer.from(name));
  const data = Buffer.concat([cipher.update(JSON.stringify(value), "utf8"), cipher.final()]);
  return JSON.stringify({ v: 1, iv: iv.toString("base64"), tag: cipher.getAuthTag().toString("base64"), data: data.toString("base64") });
}

/** Throws when the secret, the name or the bytes are not the ones that were sealed. */
export function unseal<T>(secret: string, name: string, text: string): T {
  const box = JSON.parse(text) as { iv: string; tag: string; data: string };
  const decipher = createDecipheriv("aes-256-gcm", key(secret), Buffer.from(box.iv, "base64"), { authTagLength: 16 });
  decipher.setAAD(Buffer.from(name));
  decipher.setAuthTag(Buffer.from(box.tag, "base64"));
  const data = Buffer.concat([decipher.update(Buffer.from(box.data, "base64")), decipher.final()]);
  return JSON.parse(data.toString("utf8")) as T;
}
