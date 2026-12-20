import { PhotoFrame } from "@/components/blocks/PhotoFrame";
import type { Photo } from "@/content/types";

type Props = {
  /** One word, followed by a short approved line. */
  title: string;
  lead: string;
  eyebrow?: string;
  layout: "right" | "left" | "editorial" | "compact";
  /** Pass an available photo with optional focus. Missing photos fall back to text. */
  image?: Photo;
};

export function InnerHero({ title, lead, eyebrow, layout, image }: Props) {
  return (
    <header className={image ? "page-intro liquid-hero pull-under-nav" : "page-intro"} data-layout={layout}>
      {image && (
        <div className="hero-photo" data-layer="active">
          <PhotoFrame photo={image} priority sizes="100vw" />
        </div>
      )}
      <div className={image ? "hero-foreground" : "shell"}>
        <div className="page-intro-copy">
          {eyebrow && <p className="inner-kicker">{eyebrow}</p>}
          <h1>{title}</h1>
          <p className="page-intro-lead">{lead}</p>
        </div>
      </div>
    </header>
  );
}
