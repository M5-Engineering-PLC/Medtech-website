// Mission and vision, each in its own gold card. Work order 2026-12-04: headings in black, not red.

type Statement = { title: string; body: string };

export function MissionVision({ items, introduction, highlights }: { items: Statement[]; introduction: string; highlights: string[] }) {
  return (
    <>
      <p className="about-introduction">
        {introduction.split(new RegExp(`(${highlights.join("|")})`)).map((part, index) =>
          highlights.includes(part) ? <strong key={index}>{part}</strong> : part
        )}
      </p>
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {items.map((item) => (
          <article key={item.title} className="statement-card p-8 md:p-11">
            <h2 className="text-head font-extrabold">{item.title}</h2>
            <p className="mt-5 max-w-[48ch] text-lead leading-relaxed">{item.body}</p>
          </article>
        ))}
      </div>
    </>
  );
}
