// Same-origin check for admin actions: the browser's Origin must name the host that was asked.

type Headers = { get(name: string): string | null };

export function sameOrigin(headers: Headers) {
  const origin = headers.get("origin");
  const host = headers.get("x-forwarded-host") ?? headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
