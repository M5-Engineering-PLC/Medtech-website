// Integrations: where a central admin pastes keys, so none of them needs editing in Vercel.

import { integrationAction } from "@/app/admin/integration-actions";
import { AdminPage } from "@/components/admin/AdminPage";
import { IntegrationsBoard } from "@/components/admin/IntegrationsBoard";
import { requireAdmin } from "@/lib/admin/auth";
import { describe, integrations, readSettings } from "@/lib/admin/integrations";
import { storeAvailable } from "@/lib/admin/store";

export default async function IntegrationsPage() {
  await requireAdmin();
  const { settings, state } = await readSettings();

  return (
    <AdminPage title="Integrations">
      <IntegrationsBoard
        views={integrations.map((item) => describe(item, settings))}
        action={integrationAction}
        available={storeAvailable()}
        unreadable={state === "unreadable"}
      />
    </AdminPage>
  );
}
