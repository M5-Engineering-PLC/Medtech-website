"use client";

import { useEffect } from "react";
import type { ComponentProps, MouseEvent } from "react";

const destination = "https://eabiodesign.org/";

export function FellowshipWarmup() {
  useEffect(() => {
    let cancel: (() => void) | undefined;
    function warm() {
      if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
      const link = document.createElement("link");
      link.rel = "preconnect";
      link.href = destination;
      document.head.append(link);

      if (!HTMLScriptElement.supports?.("speculationrules")) return;
      const rules = document.createElement("script");
      rules.type = "speculationrules";
      rules.textContent = JSON.stringify({ prefetch: [{ source: "list", urls: [destination] }] });
      document.head.append(rules);
    }
    function schedule() {
      if (window.requestIdleCallback) {
        const id = window.requestIdleCallback(warm, { timeout: 2000 });
        cancel = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(warm, 0);
        cancel = () => window.clearTimeout(id);
      }
    }
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      cancel?.();
    };
  }, []);
  return null;
}

let clearPending: (() => void) | undefined;

function handoff() {
  clearPending?.();
  const root = document.documentElement;
  const status = document.querySelector<HTMLElement>("[data-fellowship-message]");
  const show = window.setTimeout(() => {
    root.dataset.fellowshipPending = "";
    if (status) status.textContent = status.dataset.fellowshipMessage ?? "";
  }, 150);
  const timeout = window.setTimeout(clear, 8000);
  function clear() {
    window.clearTimeout(show);
    window.clearTimeout(timeout);
    delete root.dataset.fellowshipPending;
    if (status) status.textContent = "";
    window.removeEventListener("keydown", dismiss);
    window.removeEventListener("pageshow", clear);
    window.removeEventListener("pagehide", clear);
    clearPending = undefined;
  }
  function dismiss(event: KeyboardEvent) {
    if (event.key === "Escape") clear();
  }
  clearPending = clear;
  window.addEventListener("keydown", dismiss);
  window.addEventListener("pageshow", clear);
  window.addEventListener("pagehide", clear);
}

export function FellowshipLink({ onClick, ...props }: ComponentProps<"a">) {
  function open(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (props.target && props.target !== "_self") return;
    handoff();
  }

  return <a {...props} onClick={open} />;
}
