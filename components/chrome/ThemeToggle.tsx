"use client";

let pour: ViewTransition | undefined;
let requestedTheme: string | undefined;

function toggle() {
  const root = document.documentElement;
  const current = requestedTheme ?? getComputedStyle(root).colorScheme;
  const theme = current === "dark" ? "light" : "dark";
  requestedTheme = theme;
  pour?.skipTransition();
  pour = undefined;

  function apply() {
    // A skipped transition may still run its callback after a second click.
    if (requestedTheme !== theme) return;
    root.dataset.theme = theme;
    requestedTheme = undefined;
    try {
      localStorage.setItem("medtech-theme", theme);
    } catch {
      // Storage can be disabled. Keep the choice for this visit.
    }
  }

  const mark = document.querySelector(".site-nav .logo-spin");
  if (!document.startViewTransition || !mark || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    delete root.dataset.pouring;
    apply();
    return;
  }

  const { left, top, width, height } = mark.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.style.setProperty("--pour-x", `${x}px`);
  root.style.setProperty("--pour-y", `${y}px`);
  root.style.setProperty("--pour-radius", `${radius}px`);
  root.dataset.pouring = "";

  const transition = document.startViewTransition(apply);
  pour = transition;
  void transition.ready.catch(() => {}); // skipTransition rejects ready.
  void transition.finished.then(() => {
    if (pour !== transition) return;
    pour = undefined;
    delete root.dataset.pouring;
    for (const key of ["--pour-x", "--pour-y", "--pour-radius"]) root.style.removeProperty(key);
  });
}

export function ThemeToggle({ label }: { label: string }) {
  return (
    <button type="button" className="theme-toggle" aria-label={label} title={label} onClick={toggle}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path className="moon" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
        <g className="sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </g>
      </svg>
    </button>
  );
}
