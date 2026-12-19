"use client";

import { useEffect, useSyncExternalStore } from "react";

import { reviewVariants, type ReviewVariantKey } from "@/lib/review-variants";

const storageKey = "medtech-review-variants";
type Choices = Partial<Record<ReviewVariantKey, string>>;
const keys = Object.keys(reviewVariants) as ReviewVariantKey[];
let sessionChoices: string | undefined;

function readChoices() {
  if (sessionChoices !== undefined) return sessionChoices;
  try {
    return localStorage.getItem(storageKey) ?? "{}";
  } catch {
    return "{}";
  }
}

function rememberChoices(raw: string) {
  sessionChoices = raw;
  try {
    localStorage.setItem(storageKey, raw);
  } catch {
    return;
  }
}

function apply(choices: Choices) {
  const root = document.documentElement;
  for (const key of keys) {
    const value = choices[key];
    if (value && value !== reviewVariants[key][0]) root.setAttribute(`data-v-${key}`, value);
    else root.removeAttribute(`data-v-${key}`);
  }
}

const changeEvent = "medtech-review-variants";

function subscribe(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  return () => window.removeEventListener(changeEvent, onChange);
}

function parse(raw: string): Choices {
  try {
    return (JSON.parse(raw) ?? {}) as Choices;
  } catch {
    return {};
  }
}

export function ReviewVariants() {
  const raw = useSyncExternalStore(subscribe, readChoices, () => "{}");
  const choices = parse(raw);

  useEffect(() => apply(parse(raw)), [raw]);

  function choose(key: ReviewVariantKey, value: string) {
    rememberChoices(JSON.stringify({ ...parse(readChoices()), [key]: value }));
    window.dispatchEvent(new Event(changeEvent));
  }

  return (
    <details className="review-variants">
      <summary>Review options</summary>
      {keys.map((key) => (
        <fieldset key={key}>
          <legend>{key}</legend>
          {reviewVariants[key].map((value) => (
            <label key={value}>
              <input
                type="radio"
                name={`review-${key}`}
                checked={(choices[key] ?? reviewVariants[key][0]) === value}
                onChange={() => choose(key, value)}
              />
              {value}
            </label>
          ))}
        </fieldset>
      ))}
    </details>
  );
}
