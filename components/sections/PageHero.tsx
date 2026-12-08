// Inner-page hero: a deep brand band with a faint engineering grid, under the island nav. Text only, so it paints at once.

export type PageHeroProps = { eyebrow: string; title: string; standfirst?: string };

export function PageHero({ eyebrow, title, standfirst }: PageHeroProps) {
  return (
    <section className="brand-panel pull-under-nav relative isolate overflow-hidden text-surface">
      <div aria-hidden="true" className="blueprint-grid absolute inset-0 -z-10" />
      <div className="shell page-hero-content">
        <p className="kicker text-green-wash!">{eyebrow}</p>
        <h1 className="mt-4 max-w-[20ch] text-head font-extrabold md:text-[clamp(2.5rem,1.6rem+3vw,4rem)]">{title}</h1>
        {standfirst ? <p className="mt-5 max-w-[60ch] text-lead leading-relaxed text-surface/80">{standfirst}</p> : null}
      </div>
    </section>
  );
}
