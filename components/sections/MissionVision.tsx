// Mission and vision, each in its own gold card. Work order 2026-12-04: headings in black, not red.

type Statement = { title: string; body: string };

export function MissionVision({ items }: { items: Statement[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-6">
      {items.map((item) => (
        <article key={item.title} className="statement-card reveal p-8 md:p-11">
          <h2 className="text-head font-extrabold text-ink">{item.title}</h2>
          <p className="mt-5 max-w-[48ch] text-lead leading-relaxed text-ink">{item.body}</p>
        </article>
      ))}
    </div>
  );
}
