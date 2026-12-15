/*
  The services a central admin can set keys for, and the stored values. A value
  saved in the admin wins over the environment variable of the same job. Full
  values stay on the server: the page only ever receives describe().
*/

import { readDocument, updateDocument, type Stored } from "./store.ts";

type Env = Record<string, string | undefined>;

export type Field = { id: string; label: string; env: string[]; secret: boolean; optional?: boolean };
export type Integration = { id: "resend" | "analytics"; name: string; summary: string; testLabel: string; fields: Field[] };

export const integrations: Integration[] = [
  {
    id: "resend",
    name: "Contact form (Resend)",
    summary: "Sends the website's contact form as a branded email. The sending domain must be verified in Resend before it reaches anyone but the account's own address.",
    testLabel: "Send a test email",
    fields: [
      { id: "apiKey", label: "Resend API key", env: ["RESEND_API_KEY"], secret: true },
      { id: "to", label: "Send enquiries to (blank: stanfordbiodesignproject@ku.ac.ke)", env: ["ENQUIRY_TO"], secret: false, optional: true },
      { id: "from", label: "Send from (blank: forms@medtech.co.ke)", env: ["ENQUIRY_FROM"], secret: false, optional: true },
    ],
  },
  {
    id: "analytics",
    name: "Visitor numbers (Vercel Web Analytics)",
    summary: "Shows visitors and page views on the overview. Web Analytics must also be switched on for the Vercel project.",
    testLabel: "Test the connection",
    fields: [
      { id: "token", label: "Vercel access token", env: ["VERCEL_ANALYTICS_TOKEN"], secret: true },
      { id: "projectId", label: "Project ID (prj_...)", env: ["VERCEL_ANALYTICS_PROJECT_ID", "VERCEL_PROJECT_ID"], secret: false },
      { id: "teamId", label: "Team ID (team_...)", env: ["VERCEL_ANALYTICS_TEAM_ID"], secret: false, optional: true },
    ],
  },
];

export type TestResult = { ok: boolean; message: string; at: string };
export type Settings = { values: Record<string, string>; tests: Record<string, TestResult> };

const DOCUMENT = "integrations";
const blank = (): Settings => ({ values: {}, tests: {} });

export const findIntegration = (id: string) => integrations.find((item) => item.id === id);

const orBlank = (stored: Stored<Settings>) => (stored.state === "ok" ? stored.value : blank());

export async function readSettings(env: Env = process.env): Promise<{ settings: Settings; state: string }> {
  const stored = await readDocument<Settings>(DOCUMENT, env);
  return { settings: orBlank(stored), state: stored.state };
}

function resolve(settings: Settings, id: string, field: Field, env: Env) {
  const saved = settings.values[`${id}.${field.id}`];
  if (saved) return { value: saved, source: "admin" as const };
  const fromEnv = field.env.map((name) => env[name]?.trim()).find(Boolean);
  return fromEnv ? { value: fromEnv, source: "env" as const } : { value: "", source: "none" as const };
}

/** The values to use for one integration. Server only. Falls back to the environment if the store fails. */
export async function valuesFor(id: Integration["id"], env: Env = process.env): Promise<Record<string, string>> {
  let settings = blank();
  try {
    ({ settings } = await readSettings(env));
  } catch (error) {
    console.error("[admin] stored keys could not be read", (error as Error).name);
  }
  const fields = findIntegration(id)?.fields ?? [];
  return Object.fromEntries(fields.map((field) => [field.id, resolve(settings, id, field, env).value]));
}

/* The last four characters at most, and nothing at all of a short value. */
export const hint = (value: string) => (value.length >= 12 ? `ends in ${value.slice(-4)}` : "hidden");

export function describe(integration: Integration, settings: Settings, env: Env = process.env) {
  const fields = integration.fields.map((field) => {
    const { value, source } = resolve(settings, integration.id, field, env);
    const shown = value ? (field.secret ? hint(value) : value) : "";
    return { id: field.id, label: field.label, secret: field.secret, optional: Boolean(field.optional), source, shown };
  });
  const ready = fields.every((field) => field.optional || field.source !== "none");
  const { id, name, summary, testLabel } = integration;
  return { id, name, summary, testLabel, fields, ready, lastTest: settings.tests[id] ?? null };
}

export type IntegrationView = ReturnType<typeof describe>;

const VALUE = /^[\x21-\x7e]{1,500}$/;

/** Saves the filled fields and leaves blank ones as they were. Returns how many changed. */
export async function saveValues(integration: Integration, input: Record<string, string>, env: Env = process.env) {
  const filled = integration.fields.map((field) => [field.id, (input[field.id] ?? "").trim()] as const).filter(([, value]) => value);
  if (filled.some(([, value]) => !VALUE.test(value))) throw new RangeError("A key has spaces or unexpected characters in it.");
  if (filled.length === 0) return 0;
  await updateDocument<Settings>(DOCUMENT, (stored) => {
    const settings = orBlank(stored);
    for (const [field, value] of filled) settings.values[`${integration.id}.${field}`] = value;
    delete settings.tests[integration.id];
    return settings;
  }, env);
  return filled.length;
}

export async function clearValues(integration: Integration, env: Env = process.env) {
  await updateDocument<Settings>(DOCUMENT, (stored) => {
    const settings = orBlank(stored);
    for (const field of integration.fields) delete settings.values[`${integration.id}.${field.id}`];
    delete settings.tests[integration.id];
    return settings;
  }, env);
}

export async function recordTest(id: string, result: TestResult, env: Env = process.env) {
  await updateDocument<Settings>(DOCUMENT, (stored) => {
    if (stored.state !== "ok" && stored.state !== "empty") return null;
    const settings = orBlank(stored);
    settings.tests[id] = result;
    return settings;
  }, env);
}
