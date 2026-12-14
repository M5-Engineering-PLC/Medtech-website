// The test button behind each integration. Answers in plain words and never echoes a key.

import { sendResend } from "../enquiry/deliver.ts";
import { valuesFor, type Integration } from "./integrations.ts";
import { queryAnalytics } from "./visitors.ts";

export type Check = { ok: boolean; message: string };

async function resend(): Promise<Check> {
  const config = await valuesFor("resend");
  if (!config.apiKey) return { ok: false, message: "Save a Resend API key first." };
  const status = await sendResend(config, {
    name: "MedTech dashboard",
    email: "no-reply@medtech.co.ke",
    reason: "general",
    message: "Test from the website dashboard.\nThe contact form can deliver with these settings.",
  });
  if (status === 200) return { ok: true, message: "Resend accepted the test. Check the inbox it is addressed to." };
  if (status === 401) return { ok: false, message: "Resend refused the API key (401)." };
  if (status === 403) return { ok: false, message: "Resend refused the send (403). Until the sending domain is verified, it only delivers from onboarding@resend.dev to the account's own address." };
  return { ok: false, message: `Resend did not accept the email (answer ${status}). Check the two addresses.` };
}

async function analytics(): Promise<Check> {
  const config = await valuesFor("analytics");
  if (!config.token || !config.projectId) return { ok: false, message: "Save a token and a project ID first." };
  const total = await queryAnalytics<{ pageviews: number }>(config, "count", {}, 0);
  return { ok: true, message: `Connected. Vercel reports ${total.pageviews} page views.` };
}

const checks: Record<Integration["id"], () => Promise<Check>> = { resend, analytics };

export async function runCheck(id: Integration["id"]): Promise<Check> {
  try {
    return await checks[id]();
  } catch (error) {
    console.error("[admin] test failed", id, (error as Error).message);
    return { ok: false, message: `The test could not finish: ${(error as Error).message}.` };
  }
}
