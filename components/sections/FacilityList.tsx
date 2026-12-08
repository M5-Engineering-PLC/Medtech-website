// The studio's facilities in words, as a numbered index, until the 3D tour and new photographs are ready.

type Facility = { id: string; name: string; line: string };

export function FacilityList({ items }: { items: readonly Facility[] }) {
  return (
    <ol className="index-list">
      {items.map((facility, index) => (
        <li key={facility.id} className="index-row reveal">
          <span aria-hidden="true" className="index-num">{String(index + 1).padStart(2, "0")}</span>
          <h2 className="text-title font-bold text-ink">{facility.name}</h2>
          <p className="max-w-[52ch] text-lead leading-relaxed text-ink-2">{facility.line}</p>
        </li>
      ))}
    </ol>
  );
}
