// The studio's facilities in words, numbered, until the 3D tour and new photographs are ready.

type Facility = { id: string; name: string; line: string };

export function FacilityList({ items }: { items: readonly Facility[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((facility, index) => (
        <li key={facility.id} className="flex flex-col gap-2 rounded-card border border-line-soft bg-surface p-6">
          <span className="font-display text-sub font-extrabold text-blue">{String(index + 1).padStart(2, "0")}</span>
          <h2 className="text-lead font-bold text-ink">{facility.name}</h2>
          <p className="text-ink-2">{facility.line}</p>
        </li>
      ))}
    </ol>
  );
}
