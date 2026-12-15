import { PhotoFrame } from "@/components/blocks/PhotoFrame";
import type { Photo } from "@/content/types";

export type PageHeroProps = { eyebrow: string; title: string; standfirst?: string; image?: Photo };

export function PageHero({ eyebrow, title, standfirst, image }: PageHeroProps) {
  return (
    <section className="inner-hero">
      <div className="shell inner-hero-layout" data-photo={Boolean(image) || undefined}>
        <div className="inner-hero-copy">
          {eyebrow.toLowerCase() !== title.toLowerCase() && <p className="inner-kicker">{eyebrow}</p>}
          <h1>{title}</h1>
          {standfirst && <p className="inner-intro">{standfirst}</p>}
        </div>
        {image && <div className="inner-hero-photo">
          <PhotoFrame photo={image} sizes="(max-width: 48rem) 100vw, 48vw" priority />
        </div>}
      </div>
    </section>
  );
}
