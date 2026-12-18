import { PhotoFrame } from "@/components/blocks/PhotoFrame";
import type { Photo } from "@/content/types";

type Props = {
  /** One word, followed by a short approved line. */
  title: string;
  lead: string;
  eyebrow?: string;
  /** About uses right (4:5), Studio left (3:2), Media text, Contact compact. */
  layout?: "right" | "left" | "text" | "compact";
  /** Pass an available photo with optional focus. Missing photos fall back to text. */
  image?: Photo;
};

export function InnerHero({ title, lead, eyebrow, layout = "text", image }: Props) {
  const photo = layout === "right" || layout === "left" ? image : undefined;
  const mode = photo || layout === "compact" ? layout : "text";
  return (
    <header className="page-intro" data-layout={mode}>
      <div className="shell page-intro-layout">
        <div className="page-intro-copy">
          {eyebrow && <p className="inner-kicker">{eyebrow}</p>}
          <h1>{title}</h1>
          <p className="page-intro-lead">{lead}</p>
        </div>
        {photo && (
          <div className="page-intro-photo">
            <PhotoFrame photo={photo} priority sizes={mode === "left"
              ? "(min-width: 1024px) 58vw, 100vw"
              : "(min-width: 1024px) 40vw, 100vw"} />
          </div>
        )}
      </div>
    </header>
  );
}
