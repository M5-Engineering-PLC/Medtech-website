// The two bootstrap variables. Sign-in is mandatory: without both, /admin refuses everyone.

export const MIN_PASSWORD = 12;
export const MIN_SECRET = 32;

export type AdminConfig = { password: string; secret: string };

type Env = Record<string, string | undefined>;

export function adminConfig(env: Env = process.env): AdminConfig | null {
  const password = env.ADMIN_PASSWORD ?? "";
  const secret = env.ADMIN_SECRET ?? "";
  return password.length >= MIN_PASSWORD && secret.length >= MIN_SECRET ? { password, secret } : null;
}
