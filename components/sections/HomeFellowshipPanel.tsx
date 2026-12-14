import { StoryHeading } from "@/components/sections/StoryHeading";
import Link from "next/link";
import type { Photo } from "@/content/types";
import { PhotoFrame } from "@/components/blocks/PhotoFrame";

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
    <section id="fellowship" className="liquid-band fellowship-story" data-story>
      <div>
        <StoryHeading title={title} />
        {body.map((paragraph) => <p key={paragraph} data-enter>{paragraph}</p>)}
        <div className="liquid-actions" data-enter>
          <a className="liquid-pill" href={applyHref}>{applyLabel}<span aria-hidden="true">{"\u2197"}</span></a>
          <Link className="story-link" href={siteHref}>{siteLabel}</Link>
        </div>
      </div>
      {/* SHOWCASE SLOT: fellowship */}
      <div className="story-photo" data-enter>
        <PhotoFrame photo={image} sizes="(max-width: 900px) 100vw, 50vw" />
      </div>
    </section>
  );
}
