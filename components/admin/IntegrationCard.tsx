"use client";

// One integration: its status, its key boxes, and save, test and remove.

import { useActionState } from "react";

import type { Check } from "@/lib/admin/checks";
import type { IntegrationView } from "@/lib/admin/integrations";

import { IntegrationStatus } from "./IntegrationStatus";

type CardProps = {
  view: IntegrationView;
  action: (previous: Check | null, form: FormData) => Promise<Check>;
  disabled: boolean;
};

const sourceText = { admin: "Saved here", env: "Set in Vercel", none: "Not set" } as const;

export function IntegrationCard({ view, action, disabled }: CardProps) {
  const [result, submit, pending] = useActionState(action, null);
  const saved = view.fields.some((field) => field.source === "admin");

  return (
    <section aria-labelledby={`${view.id}-title`} className="flex flex-col gap-4 rounded-card border border-border-soft bg-bg-raised p-6">
      <h2 id={`${view.id}-title`} className="text-sub text-fg">{view.name}</h2>
      <p className="text-fine text-fg-muted">{view.summary}</p>
      <IntegrationStatus view={view} />
      <form action={submit} className="flex flex-col gap-4">
        <input type="hidden" name="integration" value={view.id} />
        {view.fields.map((field) => (
          <label key={field.id} className="flex flex-col gap-1">
            <span className="field-label">{field.label}{field.optional ? " (optional)" : ""}</span>
            <input
              name={field.id}
              type={field.secret ? "password" : "text"}
              autoComplete={field.secret ? "new-password" : "off"}
              spellCheck={false}
              placeholder={field.source === "none" ? "Paste here" : "Leave empty to keep the current one"}
              disabled={disabled}
              className="field"
            />
            <span className="text-fine text-fg-subtle">{sourceText[field.source]}{field.shown ? `: ${field.shown}` : ""}</span>
          </label>
        ))}
        <div className="flex flex-wrap gap-3">
          <button type="submit" name="intent" value="save" disabled={disabled || pending} className="button button-green">Save</button>
          <button type="submit" name="intent" value="test" disabled={pending} className="button button-outline">{view.testLabel}</button>
          {saved ? <button type="submit" name="intent" value="clear" disabled={pending} className="button button-outline">Remove saved</button> : null}
        </div>
      </form>
      <p role="status" className={`text-fine ${result?.ok ? "text-accent" : "text-warning"}`}>{pending ? "Working" : result?.message}</p>
    </section>
  );
}
