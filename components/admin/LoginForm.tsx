"use client";

import { useActionState } from "react";

import { login } from "@/app/admin/actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);

  return (
    <form action={action} className="flex flex-col gap-4">
      <label className="flex flex-col gap-2">
        <span className="field-label">Admin password</span>
        <input name="password" type="password" required autoComplete="current-password" className="field" />
      </label>
      {error ? <p role="alert" className="form-note">{error}</p> : null}
      <button type="submit" disabled={pending} className="button button-green">
        {pending ? "Signing in" : "Sign in"}
      </button>
    </form>
  );
}
