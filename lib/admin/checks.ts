// The test button behind each integration. Answers in plain words and never echoes a key.

import { sendWeb3Forms } from "../enquiry/deliver.ts";
import { valuesFor, type Integration } from "./integrations.ts";
import { queryAnalytics } from "./visitors.ts";

export type Check = { ok: boolean; message: string };

async function web3forms(): Promise<Check> {
  const { accessKey } = await valuesFor("web3forms");
  if (!accessKey) return { ok: false, message: "Save an access key first." };
  const status = await sendWeb3Forms(accessKey, {
    name: "MedTech dashboard",
    email: "no-reply@medtech.co.ke",
    reason: "test",
    message: "Test from the website dashboard. The contact form can deliver with this key.",
  });
  if (status === 200) return { ok: true, message: "Web3Forms accepted the test. Check the inbox the key was made for." };
  if (status === 403) return { ok: false, message: "Web3Forms refused a send from the server (403). Its free plan accepts sends from a visitor's browser only." };
  return { ok: false, message: `Web3Forms did not accept the key (answer ${status}).` };
}

async function analytics(): Promise<Check> {
  const config = await valuesFor("analytics");
  if (!config.token || !config.projectId) return { ok: false, message: "Save a token and a project ID first." };
  const total = await queryAnalytics<{ pageviews: number }>(config, "count", {}, 0);
  return { ok: true, message: `Connected. Vercel reports ${total.pageviews} page views.` };
}

const checks: Record<Integration["id"], () => Promise<Check>> = { web3forms, analytics };

export async function runCheck(id: Integration["id"]): Promise<Check> {
  try {
    return await checks[id]();
  } catch (error) {
    console.error("[admin] test failed", id, (error as Error).message);
    return { ok: false, message: `The test could not finish: ${(error as Error).message}.` };
  }
}
