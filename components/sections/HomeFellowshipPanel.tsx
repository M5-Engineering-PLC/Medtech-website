import Link from "next/link";
import type { Photo } from "@/content/types";
import { PhotoFrame } from "@/components/blocks/PhotoFrame";
import { FellowshipLink } from "@/components/chrome/FellowshipLink";

type Props = {
  title: string;
  body: string[];
  image?: Photo;
  applyHref: string;
  applyLabel: string;
  siteHref: string;
  siteLabel: string;
};

export function HomeFellowshipPanel({ title, body, image, applyHref, applyLabel, siteHref, siteLabel }: Props) {
  return (
    <section id="fellowship" className="liquid-band fellowship-story">
      <div>
        <h2 className="story-heading">{title}</h2>
        {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <div className="liquid-actions">
          <FellowshipLink className="liquid-pill" href={applyHref}>{applyLabel}<span aria-hidden="true">&rarr;</span></FellowshipLink>
          <Link className="story-link" href={siteHref}>{siteLabel}</Link>
        </div>
      </div>
      <div className="story-photo">
        <PhotoFrame photo={image} sizes="(max-width: 900px) 100vw, 50vw" />
      </div>
    </section>
  );
}
