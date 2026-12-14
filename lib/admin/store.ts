/*
  Where the admin keeps what it saves: a private Vercel Blob store on Vercel
  (connected once, no token to copy), or the git-ignored .data folder on a
  developer machine. Every document is encrypted before it leaves the process.
*/

import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { del, get, put } from "@vercel/blob";

import { seal, unseal } from "./crypto.ts";

type Env = Record<string, string | undefined>;
type Driver = { read(file: string): Promise<string | null>; write(file: string, text: string): Promise<void>; remove(file: string): Promise<void> };

export type Stored<T> = { state: "ok"; value: T } | { state: "empty" | "unreadable" | "unavailable" };

const blob: Driver = {
  async read(file) {
    const result = await get(file, { access: "private", useCache: false });
    return result?.statusCode === 200 ? new Response(result.stream).text() : null;
  },
  async write(file, text) {
    await put(file, text, { access: "private", allowOverwrite: true, addRandomSuffix: false, contentType: "application/json" });
  },
  async remove(file) {
    await del(file);
  },
};

const local = (root: string): Driver => ({
  async read(file) {
    try {
      return await readFile(path.join(/* turbopackIgnore: true */ root, file), "utf8");
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw error;
    }
  },
  async write(file, text) {
    const full = path.join(/* turbopackIgnore: true */ root, file);
    await mkdir(path.dirname(full), { recursive: true });
    await writeFile(full, text, { mode: 0o600 });
  },
  async remove(file) {
    await rm(path.join(/* turbopackIgnore: true */ root, file), { force: true });
  },
});

function driver(env: Env): Driver | null {
  if (env.BLOB_STORE_ID || env.BLOB_READ_WRITE_TOKEN) return blob;
  /* A serverless disk forgets, so on Vercel without a Blob store nothing is saved at all. */
  if (env.VERCEL) return null;
  return local(env.ADMIN_DATA_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), ".data"));
}

export const storeAvailable = (env: Env = process.env) => driver(env) !== null;

/* Previews and production never share a file. */
const fileFor = (name: string, env: Env) => `admin/${env.VERCEL_ENV || "local"}/${name}.enc.json`;

/** Throws when the store itself cannot be reached, so a save never overwrites what it could not read. */
export async function readDocument<T>(name: string, env: Env = process.env): Promise<Stored<T>> {
  const target = driver(env);
  if (!target || !env.ADMIN_SECRET) return { state: "unavailable" };
  const text = await target.read(fileFor(name, env));
  if (text === null) return { state: "empty" };
  try {
    return { state: "ok", value: unseal<T>(env.ADMIN_SECRET, name, text) };
  } catch {
    return { state: "unreadable" };
  }
}

export async function writeDocument(name: string, value: unknown, env: Env = process.env) {
  const target = driver(env);
  if (!target || !env.ADMIN_SECRET) throw new Error("No store is connected");
  await target.write(fileFor(name, env), seal(env.ADMIN_SECRET, name, value));
}

export async function removeDocument(name: string, env: Env = process.env) {
  await driver(env)?.remove(fileFor(name, env));
}
