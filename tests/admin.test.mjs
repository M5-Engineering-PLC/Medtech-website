// The dashboard's security rules: encryption, sign-in refusal, sessions, same origin, and stored keys.

import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test, { after } from "node:test";

import { adminConfig } from "../lib/admin/config.ts";
import { seal, unseal } from "../lib/admin/crypto.ts";
import { clearValues, describe, findIntegration, hint, readSettings, recordTest, saveValues, valuesFor } from "../lib/admin/integrations.ts";
import { sameOrigin } from "../lib/admin/origin.ts";
import { createSession, passwordMatches, SESSION_MS, sessionValid } from "../lib/admin/session.ts";
import { readDocument, storeAvailable, updateDocument, writeDocument } from "../lib/admin/store.ts";
import { deliverEnquiry } from "../lib/enquiry/deliver.ts";

const dir = mkdtempSync(path.join(tmpdir(), "mt-admin-"));
after(() => rmSync(dir, { recursive: true, force: true }));

/* Made up for this run; nothing here is a real credential. */
const secret = "test-secret-".repeat(4);
const env = { ADMIN_SECRET: secret, ADMIN_DATA_DIR: dir, WEB3FORMS_ACCESS_KEY: "from-environment-0000" };
const config = { password: "test-password-123", secret };

test("encryption round trip, and nothing readable in the sealed text", () => {
  const sealed = seal(secret, "doc", { key: "abcdef-123456" });
  assert.doesNotMatch(sealed, /abcdef/);
  assert.deepEqual(unseal(secret, "doc", sealed), { key: "abcdef-123456" });
  assert.throws(() => unseal(`${secret}x`, "doc", sealed));
  assert.throws(() => unseal(secret, "other", sealed));
  const box = JSON.parse(sealed);
  const data = Buffer.from(box.data, "base64");
  data[0] ^= 1;
  assert.throws(() => unseal(secret, "doc", JSON.stringify({ ...box, data: data.toString("base64") })));
});

test("sign-in is refused unless both bootstrap variables are set and long enough", () => {
  assert.equal(adminConfig({}), null);
  assert.equal(adminConfig({ ADMIN_PASSWORD: config.password }), null);
  assert.equal(adminConfig({ ADMIN_SECRET: secret }), null);
  assert.equal(adminConfig({ ADMIN_PASSWORD: "short", ADMIN_SECRET: secret }), null);
  assert.deepEqual(adminConfig({ ADMIN_PASSWORD: config.password, ADMIN_SECRET: secret }), config);
  assert.equal(sessionValid(null, createSession(config)), false);
});

test("sessions are signed, expire, and end when the password changes", () => {
  const token = createSession(config, 1000);
  assert.equal(sessionValid(config, token, 2000), true);
  assert.equal(sessionValid(config, token, 1000 + SESSION_MS + 1), false);
  assert.equal(sessionValid({ ...config, password: "another-password" }, token, 2000), false);
  assert.equal(sessionValid(config, token.replace(/^\d+/, "99999999999999"), 2000), false);
  assert.equal(sessionValid(config, `${token}.extra`, 2000), false);
  assert.equal(sessionValid(config, undefined, 2000), false);
  assert.equal(passwordMatches(config, config.password), true);
  assert.equal(passwordMatches(config, ""), false);
});

test("actions are refused from another origin", () => {
  const from = (values) => ({ get: (name) => values[name] ?? null });
  assert.equal(sameOrigin(from({ origin: "https://a.example", host: "a.example" })), true);
  assert.equal(sameOrigin(from({ origin: "https://b.example", host: "a.example" })), false);
  assert.equal(sameOrigin(from({ host: "a.example" })), false);
  assert.equal(sameOrigin(from({ origin: "null", host: "a.example" })), false);
});

test("on Vercel without a Blob store nothing is saved", () => {
  assert.equal(storeAvailable({ VERCEL: "1" }), false);
  assert.equal(storeAvailable({ VERCEL: "1", BLOB_STORE_ID: "store_x" }), true);
});

test("a saved key wins over the environment, is stored encrypted and is only described by its end", async () => {
  const web3forms = findIntegration("web3forms");
  assert.equal((await valuesFor("web3forms", env)).accessKey, "from-environment-0000");

  await saveValues(web3forms, { accessKey: "saved-in-admin-WXYZ" }, env);
  assert.equal((await valuesFor("web3forms", env)).accessKey, "saved-in-admin-WXYZ");
  assert.doesNotMatch(readFileSync(path.join(dir, "admin/local/integrations.enc.json"), "utf8"), /saved-in-admin/);

  const view = describe(web3forms, (await readSettings(env)).settings, env);
  assert.doesNotMatch(JSON.stringify(view), /saved-in-admin/);
  assert.equal(view.fields[0].shown, "ends in WXYZ");
  assert.equal(hint("short"), "hidden");

  await assert.rejects(saveValues(web3forms, { accessKey: "has a space" }, env), RangeError);
  await clearValues(web3forms, env);
  assert.equal((await valuesFor("web3forms", env)).accessKey, "from-environment-0000");
});

test("the contact form sends with the saved key before the environment key", async (t) => {
  const sent = [];
  t.mock.method(globalThis, "fetch", async (url, init) => {
    sent.push(JSON.parse(init.body).access_key);
    return new Response("{}", { status: 200 });
  });
  const enquiry = { name: "A", email: "a@example.com", reason: "", message: "hello" };
  await deliverEnquiry(enquiry, env);
  await saveValues(findIntegration("web3forms"), { accessKey: "saved-in-admin-WXYZ" }, env);
  await deliverEnquiry(enquiry, env);
  assert.deepEqual(sent, ["from-environment-0000", "saved-in-admin-WXYZ"]);
});

test("every protected admin page and action checks the session", () => {
  const read = (file) => readFileSync(file, "utf8");
  for (const file of ["app/admin/(secure)/layout.tsx", "app/admin/(secure)/page.tsx", "app/admin/(secure)/integrations/page.tsx"]) {
    assert.match(read(file), /await requireAdmin\(\)/, file);
  }
  assert.match(read("app/admin/integration-actions.ts"), /await requireAdminAction\(\)/);
});

test("saves that overlap keep every key", async () => {
  const web3forms = findIntegration("web3forms");
  const analytics = findIntegration("analytics");
  await Promise.all([
    saveValues(web3forms, { accessKey: "overlapping-web3forms-key" }, env),
    saveValues(analytics, { token: "overlapping-analytics-token" }, env),
    saveValues(analytics, { projectId: "prj_overlapping" }, env),
    recordTest("web3forms", { ok: true, message: "ok", at: "2026-01-01T00:00:00.000Z" }, env),
  ]);
  assert.equal((await valuesFor("web3forms", env)).accessKey, "overlapping-web3forms-key");
  const stored = await valuesFor("analytics", env);
  assert.deepEqual([stored.token, stored.projectId], ["overlapping-analytics-token", "prj_overlapping"]);
});

test("a save that lost the race reads again and retries", async () => {
  await writeDocument("race", { items: ["start"] }, env);
  let attempts = 0;
  await updateDocument("race", async (stored) => {
    attempts += 1;
    /* Another server saves between this read and this write. */
    if (attempts === 1) await writeDocument("race", { items: ["start", "theirs"] }, env);
    return { items: [...stored.value.items, "mine"] };
  }, env);
  assert.equal(attempts, 2);
  assert.deepEqual((await readDocument("race", env)).value.items, ["start", "theirs", "mine"]);
});
