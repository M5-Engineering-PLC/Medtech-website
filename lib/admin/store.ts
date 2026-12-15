/*
  Where the admin keeps what it saves: a private Vercel Blob store on Vercel
  (connected once, no token to copy), or the git-ignored .data folder on a
  developer machine. Every document is encrypted before it leaves the process.
  Changes go through updateDocument, which writes only if nobody else has
  written since it read, so two saves at once both survive.
*/

import { createHash } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { BlobNotFoundError, BlobPreconditionFailedError, del, get, head, put } from "@vercel/blob";

import { seal, unseal } from "./crypto.ts";

type Env = Record<string, string | undefined>;

/* A version names what is stored now; null means nothing is. write() answers false when the expected version has gone. */
type Driver = {
  read(file: string): Promise<string | null>;
  version(file: string): Promise<string | null>;
  write(file: string, text: string, expected?: string | null): Promise<boolean>;
  remove(file: string): Promise<void>;
};

export type Stored<T> = { state: "ok"; value: T } | { state: "empty" | "unreadable" | "unavailable" };

const blob: Driver = {
  async read(file) {
    const result = await get(file, { access: "private", useCache: false });
    return result?.statusCode === 200 ? new Response(result.stream).text() : null;
  },
  async version(file) {
    try {
      return (await head(file)).etag;
    } catch (error) {
      if (error instanceof BlobNotFoundError) return null;
      throw error;
    }
  },
  async write(file, text, expected) {
    /* Expecting nothing: overwriting stays off, so the store refuses if someone created it first. */
    const guard = expected === null ? {} : { allowOverwrite: true, ...(expected ? { ifMatch: expected } : {}) };
    try {
      await put(file, text, { access: "private", addRandomSuffix: false, contentType: "application/json", ...guard });
      return true;
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) return false;
      if (expected === null && (await blob.version(file)) !== null) return false;
      throw error;
    }
  },
  async remove(file) {
    await del(file);
  },
};

/* The developer's disk has one server process, so one queue makes compare-and-write a single step. */
let queue: Promise<unknown> = Promise.resolve();

function inTurn<T>(task: () => Promise<T>) {
  const run = queue.then(task);
  queue = run.catch(() => {});
  return run;
}

async function readText(full: string) {
  try {
    return await readFile(full, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

const digest = (text: string | null) => (text === null ? null : createHash("sha256").update(text).digest("hex"));

const local = (root: string): Driver => {
  const full = (file: string) => path.join(/* turbopackIgnore: true */ root, file);
  return {
    read: (file) => inTurn(() => readText(full(file))),
    version: (file) => inTurn(async () => digest(await readText(full(file)))),
    write: (file, text, expected) =>
      inTurn(async () => {
        if (expected !== undefined && digest(await readText(full(file))) !== expected) return false;
        await mkdir(path.dirname(full(file)), { recursive: true });
        await writeFile(full(file), text, { mode: 0o600 });
        return true;
      }),
    remove: (file) => inTurn(() => rm(full(file), { force: true })),
  };
};

function driver(env: Env): Driver | null {
  if (env.BLOB_STORE_ID || env.BLOB_READ_WRITE_TOKEN) return blob;
  /* A serverless disk forgets, so on Vercel without a Blob store nothing is saved at all. */
  if (env.VERCEL) return null;
  return local(env.ADMIN_DATA_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), ".data"));
}

export const storeAvailable = (env: Env = process.env) => driver(env) !== null;

/* Previews and production never share a file. */
const fileFor = (name: string, env: Env) => `admin/${env.VERCEL_ENV || "local"}/${name}.enc.json`;

function open<T>(secret: string, name: string, text: string | null): Stored<T> {
  if (text === null) return { state: "empty" };
  try {
    return { state: "ok", value: unseal<T>(secret, name, text) };
  } catch {
    return { state: "unreadable" };
  }
}

/** Throws when the store itself cannot be reached, so a save never overwrites what it could not read. */
export async function readDocument<T>(name: string, env: Env = process.env): Promise<Stored<T>> {
  const target = driver(env);
  if (!target || !env.ADMIN_SECRET) return { state: "unavailable" };
  return open<T>(env.ADMIN_SECRET, name, await target.read(fileFor(name, env)));
}

/** Replaces whatever is there. For new files only; a shared document is changed with updateDocument. */
export async function writeDocument(name: string, value: unknown, env: Env = process.env) {
  const target = driver(env);
  if (!target || !env.ADMIN_SECRET) throw new Error("No store is connected");
  await target.write(fileFor(name, env), seal(env.ADMIN_SECRET, name, value));
}

const ATTEMPTS = 10;

/**
 * Read, change, write back only if unchanged, otherwise start again. change()
 * may run more than once; returning null saves nothing.
 */
export async function updateDocument<T>(
  name: string,
  change: (stored: Stored<T>) => T | null | Promise<T | null>,
  env: Env = process.env,
) {
  const target = driver(env);
  const secret = env.ADMIN_SECRET;
  if (!target || !secret) throw new Error("No store is connected");
  const file = fileFor(name, env);
  for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
    /* Version first: a save that lands between the two reads makes the write fail rather than pass. */
    const version = await target.version(file);
    const next = await change(open<T>(secret, name, version === null ? null : await target.read(file)));
    if (next === null || (await target.write(file, seal(secret, name, next), version))) return;
    await new Promise((done) => setTimeout(done, Math.random() * 25 * (attempt + 1)));
  }
  throw new Error("The store kept changing while saving");
}

export async function removeDocument(name: string, env: Env = process.env) {
  await driver(env)?.remove(fileFor(name, env));
}
