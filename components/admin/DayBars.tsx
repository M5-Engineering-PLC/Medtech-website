export function DayBars({ title, days }: { title: string; days: { label: string; value: number }[] }) {
  const max = Math.max(1, ...days.map((day) => day.value));

  return (
    <figure className="rounded-card border border-border-soft bg-bg-raised p-5">
      <figcaption className="text-body text-fg">{title}</figcaption>
      <ol className="mt-4 flex h-56 items-end gap-1">
        {days.map((day, index) => (
          <li key={`${day.label}-${index}`} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
            <span className="text-micro tabular-nums text-fg-muted">{day.value}</span>
            <span className="w-full rounded-t-xs bg-accent" style={{ height: `${(day.value / max) * 75}%` }} />
            <span className="text-micro text-fg-subtle">{day.label}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
