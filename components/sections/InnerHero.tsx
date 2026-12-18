import { PhotoFrame } from "@/components/blocks/PhotoFrame";
import type { Photo } from "@/content/types";

const photoSizes = {
  right: "(min-width: 1248px) 470px, (min-width: 1024px) 40vw, 100vw",
  left: "(min-width: 1248px) 660px, (min-width: 1024px) 55vw, 100vw",
  editorial: "(min-width: 1248px) 470px, (min-width: 1024px) 40vw, 100vw",
  compact: "(min-width: 1248px) 385px, (min-width: 1024px) 32vw, 100vw",
};

type Props = {
  /** One word, followed by a short approved line. */
  title: string;
  lead: string;
  eyebrow?: string;
  layout: keyof typeof photoSizes;
  /** Pass an available photo with optional focus. Missing photos fall back to text. */
  image?: Photo;
};

export function InnerHero({ title, lead, eyebrow, layout, image }: Props) {
  return (
    <header className="page-intro" data-layout={layout}>
      <div className="shell page-intro-layout">
        <div className="page-intro-copy">
          {eyebrow && <p className="inner-kicker">{eyebrow}</p>}
          <h1>{title}</h1>
          <p className="page-intro-lead">{lead}</p>
        </div>
        {image && (
          <div className="page-intro-photo">
            <PhotoFrame photo={image} priority sizes={photoSizes[layout]} />
          </div>
        )}
      </div>
    </header>
  );
}
