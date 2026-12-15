// Whether the keys are in place, and what the last test said.

import type { IntegrationView } from "@/lib/admin/integrations";

const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Nairobi" });

export function statusLabel(view: IntegrationView) {
  if (!view.ready) return "Not connected";
  if (!view.lastTest) return "Keys in place, not tested";
  return view.lastTest.ok ? "Connected" : "Last test failed";
}

export function IntegrationStatus({ view }: { view: IntegrationView }) {
  return (
    <div className="text-fine">
      <p className={`font-bold ${view.ready && view.lastTest?.ok ? "text-accent" : "text-warning"}`}>{statusLabel(view)}</p>
      {view.lastTest ? <p className="text-fg-subtle">{when(view.lastTest.at)}: {view.lastTest.message}</p> : null}
    </div>
  );
}
