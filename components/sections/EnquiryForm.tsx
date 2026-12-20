"use client";

import { useState } from "react";

type Topic = { id: string; label: string };
type State = "idle" | "sending" | "sent" | "failed" | "unavailable";
type RouteTopic = { query: string | undefined; value: string };

export type EnquiryFormProps = {
  topics: Topic[];
  routeTopic: RouteTopic;
  emailExample: string;
  labels: { name: string; email: string; reason: string; message: string };
  submit: string;
  sending: string;
  honeypot: string;
  success: string;
  error: string;
  unavailable: string;
  email: string;
};

export function EnquiryForm({
  topics,
  routeTopic,
  labels,
  emailExample,
  submit,
  sending,
  honeypot,
  success,
  error,
  unavailable,
  email,
}: EnquiryFormProps) {
  const [state, setState] = useState<State>("idle");
  const [reason, setReason] = useState(routeTopic);
  if (reason.query !== routeTopic.query) setReason(routeTopic);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    setState("sending");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setState("sent");
        return;
      }
      setState(response.status === 503 ? "unavailable" : "failed");
    } catch {
      setState("failed");
    }
  }

  const form = state === "sent" ? null : (
    <form className="relative flex max-w-2xl flex-col gap-5" onSubmit={onSubmit} aria-busy={state === "sending"}>
      <fieldset disabled={state === "sending"} className="contents">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="well-field">
            <label htmlFor="enquiry-name" className="well-label">{labels.name}</label>
            <input id="enquiry-name" type="text" name="name" autoComplete="name" required maxLength={120} className="well-control" />
          </div>
          <div className="well-field">
            <label htmlFor="enquiry-email" className="well-label">{labels.email}</label>
            <input id="enquiry-email" type="email" name="email" autoComplete="email" placeholder={emailExample} required maxLength={200} className="well-control" />
          </div>
        </div>

        {/* 2026-09-25: the honeypot. Hidden from people and assistive technology;
            a bot that fills every field fills this one and is quietly dropped. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            {honeypot}
            <input type="text" name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>

        <div className="well-field">
          <label htmlFor="enquiry-reason" className="well-label">{labels.reason}</label>
          <span className="select-wrap">
            <select
              id="enquiry-reason"
              name="reason"
              value={reason.value}
              onChange={(event) => setReason({ query: routeTopic.query, value: event.target.value })}
              className="well-control"
            >
              {topics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.label}
                </option>
              ))}
            </select>
          </span>
        </div>

        <div className="well-field">
          <label htmlFor="enquiry-message" className="well-label">{labels.message}</label>
          <textarea id="enquiry-message" name="message" rows={5} required maxLength={5000} className="well-control" />
        </div>
      </fieldset>

      <button type="submit" disabled={state === "sending"} className="button button-green w-full sm:w-auto sm:self-start">
        {state === "sending" ? <span className="spinner" aria-hidden="true" /> : null}
        {state === "sending" ? sending : submit}
      </button>
    </form>
  );

  return (
    <div>
      {form}
      <div role="status">
        {state === "sent" ? (
          <p className="form-note" data-tone="success">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-1 size-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
            <span>{success}</span>
          </p>
        ) : null}
        {state === "failed" || state === "unavailable" ? (
          <p className="form-note mt-5 max-w-2xl">
            {state === "unavailable" ? unavailable : error}{" "}
            <a href={`mailto:${email}`} className="font-bold text-accent underline underline-offset-4 hover:text-accent-hover">
              {email}
            </a>
          </p>
        ) : null}
      </div>
    </div>
  );
}
