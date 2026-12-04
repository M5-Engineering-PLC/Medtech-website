/*
  The contact form's delivery route, from CDIE. It validates, throttles and
  drops honeypot submissions; delivery lives in lib/enquiry/deliver.ts.
  Until a provider is configured it answers 503 and the form shows the team's
  own address instead of pretending to have sent anything.
*/

import { deliverEnquiry, type Enquiry } from "@/lib/enquiry/deliver";
import { allow, clientAddress, isHoneypotFilled } from "@/lib/security/throttle";

const MAX = { name: 120, email: 200, reason: 60, message: 5000 } as const;

/* Over-long input is refused, never cut short: a visitor must not be told an altered message was sent. */
function clean(value: unknown, limit: number): string | null {
  if (typeof value !== "string") return "";
  const text = value.trim();
  return text.length > limit ? null : text;
}

function validate(body: unknown): Enquiry | null {
  if (typeof body !== "object" || body === null) return null;
  const raw = body as Record<string, unknown>;
  const name = clean(raw.name, MAX.name);
  const email = clean(raw.email, MAX.email);
  const reason = clean(raw.reason, MAX.reason);
  const message = clean(raw.message, MAX.message);
  if (name === null || email === null || reason === null || message === null) return null;
  const payload: Enquiry = { name, email, reason, message };
  if (!payload.name || !payload.message) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email)) return null;
  return payload;
}

export async function POST(request: Request) {
  if (!allow(`enquiry:${clientAddress(request)}`)) {
    return Response.json({ error: "too_many" }, { status: 429, headers: { "retry-after": "60" } });
  }

  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  if (isHoneypotFilled(body)) return Response.json({ ok: true });

  const payload = validate(body);
  if (!payload) return Response.json({ error: "invalid" }, { status: 400 });

  const delivery = await deliverEnquiry(payload);
  if (!delivery.ok) {
    return Response.json({ error: delivery.reason }, { status: delivery.reason === "not_configured" ? 503 : 502 });
  }
  return Response.json({ ok: true });
}
