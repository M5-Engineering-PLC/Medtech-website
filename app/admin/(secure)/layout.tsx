// Everything under here needs a signed-in admin. Pages check again, since a layout is not re-run on every move.

import { logout } from "@/app/admin/actions";
import { AdminBar } from "@/components/admin/AdminBar";
import { requireAdmin } from "@/lib/admin/auth";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/linkedin", label: "LinkedIn posts" },
  { href: "/admin/integrations", label: "Integrations" },
];

export default async function SecureLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <AdminBar links={links} signOut={logout} />
      {children}
    </>
  );
}
