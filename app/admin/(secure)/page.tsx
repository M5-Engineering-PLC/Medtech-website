// Dashboard overview: visitor numbers and the state of each integration.

import { AdminPage } from "@/components/admin/AdminPage";
import { IntegrationSummary } from "@/components/admin/IntegrationSummary";
import { VisitorPanel } from "@/components/admin/VisitorPanel";
import { requireAdmin } from "@/lib/admin/auth";
import { describe, integrations, readSettings } from "@/lib/admin/integrations";
import { readVisitors } from "@/lib/admin/visitors";

export default async function AdminOverviewPage() {
  await requireAdmin();
  const [visitors, { settings }] = await Promise.all([readVisitors(), readSettings()]);

  return (
    <AdminPage title="Overview">
      <VisitorPanel report={visitors} />
      <IntegrationSummary items={integrations.map((item) => describe(item, settings))} />
    </AdminPage>
  );
}
