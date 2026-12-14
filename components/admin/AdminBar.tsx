// The dashboard's one bar: its own links and sign out. The public site's chrome does not reach /admin.

import Link from "next/link";

type BarProps = { links: { href: string; label: string }[]; signOut: () => Promise<void> };

export function AdminBar({ links, signOut }: BarProps) {
  return (
    <header className="border-b border-border-soft bg-bg-raised">
      <div className="shell flex flex-wrap items-center gap-x-6 gap-y-1 py-2">
        <span className="font-display font-bold text-accent">MedTech dashboard</span>
        <nav aria-label="Dashboard" className="flex flex-wrap items-center gap-x-5">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="flex min-h-hit items-center text-fine text-fg-muted hover:text-accent">
              {link.label}
            </Link>
          ))}
        </nav>
        <form action={signOut} className="ml-auto">
          <button type="submit" className="min-h-hit text-fine font-bold text-accent hover:text-accent-hover">Sign out</button>
        </form>
      </div>
    </header>
  );
}
