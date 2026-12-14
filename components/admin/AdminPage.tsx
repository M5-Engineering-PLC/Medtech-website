// The body of one dashboard screen.

export function AdminPage({ title, narrow, children }: { title: string; narrow?: boolean; children: React.ReactNode }) {
  return (
    <main className={`shell flex flex-col gap-8 py-10 ${narrow ? "max-w-md" : ""}`}>
      <h1 className="text-head text-fg">{title}</h1>
      {children}
    </main>
  );
}
