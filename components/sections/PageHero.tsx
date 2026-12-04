// Inner-page hero: a short green band with the page title. Text only, so it paints at once.

export type PageHeroProps = { eyebrow: string; title: string; standfirst?: string };

export function PageHero({ eyebrow, title, standfirst }: PageHeroProps) {
  return (
    <section className="brand-panel text-surface">
      <div className="shell py-14 md:py-20">
        <p className="kicker text-green-wash!">{eyebrow}</p>
        <h1 className="mt-3 max-w-[24ch] text-[2rem] font-extrabold md:text-hero">{title}</h1>
        {standfirst ? <p className="mt-4 max-w-[62ch] text-lead leading-relaxed text-surface/85">{standfirst}</p> : null}
      </div>
    </section>
  );
}
