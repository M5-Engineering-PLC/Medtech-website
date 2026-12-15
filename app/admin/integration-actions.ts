"use server";

// Save, test and remove the keys on the Integrations screen. Signed-in admins only; keys are never sent back.

import { revalidatePath } from "next/cache";

import { requireAdminAction } from "@/lib/admin/auth";
import { runCheck, type Check } from "@/lib/admin/checks";
import { clearValues, findIntegration, recordTest, saveValues, type Integration } from "@/lib/admin/integrations";

async function perform(integration: Integration, intent: string, form: FormData): Promise<Check> {
  if (intent === "test") {
    const result = await runCheck(integration.id);
    await recordTest(integration.id, { ...result, at: new Date().toISOString() });
    return result;
  }
  if (intent === "clear") {
    await clearValues(integration);
    return { ok: true, message: "Removed from the dashboard." };
  }
  const input = Object.fromEntries(integration.fields.map((field) => [field.id, String(form.get(field.id) ?? "")]));
  const saved = await saveValues(integration, input);
  return saved ? { ok: true, message: "Saved. Now test it." } : { ok: false, message: "Nothing to save: every box was empty." };
}

export async function integrationAction(_: Check | null, form: FormData): Promise<Check> {
  await requireAdminAction();
  const integration = findIntegration(String(form.get("integration")));
  if (!integration) return { ok: false, message: "Unknown integration." };

  try {
    const result = await perform(integration, String(form.get("intent")), form);
    revalidatePath("/admin", "layout");
    return result;
  } catch (error) {
    if (error instanceof RangeError) return { ok: false, message: error.message };
    console.error("[admin] integration", integration.id, (error as Error).name);
    return { ok: false, message: "That did not work. Check that the Blob store is connected, then try again." };
  }
}
