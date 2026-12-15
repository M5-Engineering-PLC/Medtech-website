// The overview's short list of integrations, each linking to the screen that fixes it.

import Link from "next/link";

import type { IntegrationView } from "@/lib/admin/integrations";

import { statusLabel } from "./IntegrationStatus";

export function IntegrationSummary({ items }: { items: IntegrationView[] }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-sub text-fg">Integrations</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <Link href="/admin/integrations" className="flex flex-col gap-1 rounded-card border border-border-soft bg-bg-raised p-5 hover:border-accent">
              <span className="text-fg">{item.name}</span>
              <span className="text-fine text-fg-muted">{statusLabel(item)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
