/*
  Where an enquiry goes once the route has validated it.

  2026-12-14 (M5): Resend replaces Web3Forms. Two providers, first configured wins:

  1. Resend, when an API key is saved in the admin or RESEND_API_KEY is set. The
     site builds the email (template.ts). The sender's domain must be verified in
     Resend before it delivers to anyone but the account's own address.
  2. A Google Apps Script web app, when ENQUIRY_WEBHOOK_URL is set. The script
     receives the form and sends it with MailApp. The script is in
     docs/SECRETS_CHECKLIST.md. Only a script.google.com address is accepted,
     so a mistyped variable cannot turn the route into a general poster.

  With none configured the route answers 503 and the form shows the team's
  address: a form that silently drops an enquiry is worse than one that says it
  cannot send.
*/

import { valuesFor } from "../admin/integrations.ts";
import { htmlFor, subjectFor, textFor } from "./template.ts";

export type Enquiry = { name: string; email: string; reason: string; message: string };

export type Delivery = { ok: true; provider: string } | { ok: false; reason: "not_configured" | "send_failed" };

const DEFAULT_TO = "stanfordbiodesignproject@ku.ac.ke";
const DEFAULT_FROM = "forms@medtech.co.ke";
const validReplyAddress = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

async function post(url: string, body: unknown, headers: Record<string, string> = {}): Promise<boolean> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
  if (!response.ok) console.error("[enquiry] send failed", url, response.status, await response.text());
  return response.ok;
}

/* ENQUIRY_FROM may already carry a display name; only a bare address gets one. */
const senderFor = (from: string) => (from.includes("<") ? from : `MedTech website <${from}>`);

/** One Resend send; the status code, so the admin's test can say why it failed. */
export async function sendResend(config: Record<string, string>, enquiry: Enquiry): Promise<number> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${config.apiKey}` },
    body: JSON.stringify({
      from: senderFor(config.from || DEFAULT_FROM),
      to: [config.to || DEFAULT_TO],
      ...(validReplyAddress(enquiry.email) ? { reply_to: enquiry.email } : {}),
      subject: subjectFor(enquiry),
      html: htmlFor(enquiry),
      text: textFor(enquiry),
    }),
  });
  /* The answer can repeat what was sent, so only the status is logged. */
  if (!response.ok) console.error("[enquiry] resend refused", response.status);
  return response.status;
}

async function viaResend(enquiry: Enquiry, env: NodeJS.ProcessEnv): Promise<boolean | null> {
  /* Values saved in the admin come first, then the environment. */
  const config = await valuesFor("resend", env);
  if (!config.apiKey) return null;
  return (await sendResend(config, enquiry)) === 200;
}

export function isAppsScriptUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "script.google.com";
  } catch {
    return false;
  }
}

async function viaWebhook(enquiry: Enquiry, env: NodeJS.ProcessEnv): Promise<boolean | null> {
  const url = env.ENQUIRY_WEBHOOK_URL?.trim();
  if (!url) return null;
  if (!isAppsScriptUrl(url)) {
    console.error("[enquiry] ENQUIRY_WEBHOOK_URL must be an https script.google.com address");
    return false;
  }
  return post(url, { ...enquiry, ...(validReplyAddress(enquiry.email) ? { replyTo: enquiry.email } : {}), to: env.ENQUIRY_TO || DEFAULT_TO, subject: subjectFor(enquiry), text: textFor(enquiry) });
}

const providers = [
  ["resend", viaResend],
  ["webhook", viaWebhook],
] as const;

export async function deliverEnquiry(enquiry: Enquiry, env: NodeJS.ProcessEnv = process.env): Promise<Delivery> {
  for (const [name, send] of providers) {
    let sent: boolean | null;
    try {
      sent = await send(enquiry, env);
    } catch (error) {
      console.error("[enquiry] send threw", name, error);
      sent = false;
    }
    if (sent === null) continue;
    return sent ? { ok: true, provider: name } : { ok: false, reason: "send_failed" };
  }
  return { ok: false, reason: "not_configured" };
}
