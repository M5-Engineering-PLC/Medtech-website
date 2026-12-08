"use client";

/*
  The one contact form, from CDIE. Work order 2026-12-04: every enquiry comes
  through here, and the reader says what it is about in the first field they
  reach after their name. The topic can arrive chosen from a link, such as
  /contact?topic=fellowship.

  Three end states, and none of them lies: sent, could not send, and not
  connected yet. The last gives the team's own address. Spam is handled by a
  honeypot and a rate limit on the server, so no Turnstile widget is needed.
*/

import { useState } from "react";

type Topic = { id: string; label: string };
type State = "idle" | "sending" | "sent" | "failed" | "unavailable";

export type EnquiryFormProps = {
  topics: Topic[];
  defaultTopic: string;
  labels: { name: string; email: string; reason: string; message: string };
  messagePrompt: string;
  submit: string;
  success: string;
  error: string;
  unavailable: string;
  email: string;
};

export function EnquiryForm({
  topics,
  defaultTopic,
  labels,
  messagePrompt,
  submit,
  success,
  error,
  unavailable,
  email,
}: EnquiryFormProps) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setState("sent");
        form.reset();
        return;
      }
      setState(response.status === 503 ? "unavailable" : "failed");
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <p className="form-note" data-tone="success">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-1 size-5 shrink-0 text-green" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12.5l5 5L20 6.5" />
        </svg>
        <span>{success}</span>
      </p>
    );
  }

  return (
    <form className="relative flex max-w-[42rem] flex-col gap-5" onSubmit={onSubmit} aria-busy={state === "sending"}>
      <fieldset disabled={state === "sending"} className="contents">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="field-label">{labels.name}</span>
            <input type="text" name="name" autoComplete="name" required maxLength={120} className="field" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="field-label">{labels.email}</span>
            <input type="email" name="email" autoComplete="email" required maxLength={200} className="field" />
          </label>
        </div>

        {/* 2026-09-25: the honeypot. Hidden from people and assistive technology;
            a bot that fills every field fills this one and is quietly dropped. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Leave this field empty
            <input type="text" name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>

        <label className="flex flex-col gap-2">
          <span className="field-label">{labels.reason}</span>
          <span className="select-wrap">
            <select name="reason" defaultValue={defaultTopic} className="field">
              {topics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.label}
                </option>
              ))}
            </select>
          </span>
        </label>

        <label className="flex flex-col gap-2">
          <span className="field-label">{labels.message}</span>
          <textarea name="message" rows={7} required maxLength={5000} placeholder={messagePrompt} className="field" />
        </label>
      </fieldset>

      <button type="submit" disabled={state === "sending"} className="button button-green w-full sm:w-auto sm:self-start">
        {state === "sending" ? <span className="spinner" aria-hidden="true" /> : null}
        {state === "sending" ? "Sending…" : submit}
        {state === "sending" ? null : <span className="arrow" aria-hidden="true">→</span>}
      </button>

      {state === "failed" || state === "unavailable" ? (
        <p role="alert" className="form-note">
          {state === "unavailable" ? unavailable : error}{" "}
          <a href={`mailto:${email}`} className="font-bold text-green underline underline-offset-4 hover:text-green-live">
            {email}
          </a>
        </p>
      ) : null}
    </form>
  );
}
