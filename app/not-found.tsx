import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell flex min-h-[60svh] flex-col items-start justify-center gap-4 py-20">
      <p className="kicker">Page not found</p>
      <h1 className="text-head text-ink">This page is not here.</h1>
      <Link href="/" className="button button-green">
        Go to the home page
      </Link>
    </main>
  );
}
