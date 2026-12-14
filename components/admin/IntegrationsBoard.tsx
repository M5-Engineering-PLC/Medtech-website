// The Integrations screen's body: how it works, what is wrong with the store if anything, and one card each.

import type { Check } from "@/lib/admin/checks";
import type { IntegrationView } from "@/lib/admin/integrations";

import { IntegrationCard } from "./IntegrationCard";
import { Notice } from "./Notice";

type BoardProps = {
  views: IntegrationView[];
  action: (previous: Check | null, form: FormData) => Promise<Check>;
  available: boolean;
  unreadable: boolean;
};

export function IntegrationsBoard({ views, action, available, unreadable }: BoardProps) {
  return (
    <>
      <p className="max-w-[60ch] text-fg-muted">
        Paste a key, save it, then test it. Saved keys are encrypted and are never shown again in full. To replace one, paste the new
        key and save.
      </p>
      {available ? null : <Notice>No store is connected, so keys cannot be saved yet. Connect a private Vercel Blob store to the project and redeploy.</Notice>}
      {unreadable ? <Notice>The saved keys cannot be read, usually because ADMIN_SECRET changed. Paste and save them again.</Notice> : null}
      <div className="grid items-start gap-5 lg:grid-cols-2">
        {views.map((view) => (
          <IntegrationCard key={view.id} view={view} action={action} disabled={!available} />
        ))}
      </div>
    </>
  );
}
