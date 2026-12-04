// Mission and vision, each in its own gold card. Work order 2026-12-04: headings in black, not red.

type Statement = { title: string; body: string };

export function MissionVision({ items }: { items: Statement[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((item) => (
        <article key={item.title} className="relative overflow-hidden rounded-[calc(var(--radius-card)*1.5)] bg-gold p-8 text-ink shadow-[0_1.25rem_3rem_-1.5rem_rgb(14_19_17/0.35)] md:p-10">
          <span aria-hidden="true" className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-deep/40" />
          <h2 className="relative text-title font-extrabold text-ink">{item.title}</h2>
          <p className="relative mt-4 text-lead leading-relaxed text-ink">{item.body}</p>
        </article>
      ))}
    </div>
  );
}
