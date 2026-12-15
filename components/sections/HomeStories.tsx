import { PartnerStrip } from "./PartnerStrip";
import Link from "next/link";
import { Rail, type RailLabels } from "@/components/blocks/Rail";
import type { Partner, LabTile, ServiceCard } from "@/content/types";
import { PhotoFrame } from "@/components/blocks/PhotoFrame";

export function HomeStories({ heading, services, lab, tiles, railLabels }: {
  heading: string;
  services: ServiceCard[];
  lab: { title: string };
  tiles: LabTile[];
  railLabels: RailLabels;
}) {
  return (
    <>
      <section className="liquid-band" id="what-we-do">
        <h2 className="story-heading">{heading}</h2>
        <ul className="story-cards">
          {services.map((item) => (
            <li key={item.id}>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <Link href={item.href} className="story-link">{item.action}<span aria-hidden="true"> &rarr;</span></Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="liquid-band" id="lab">
        <div className="lab-heading">
          <h2 className="story-heading">{lab.title}</h2>
        </div>
        <Rail mosaic glide={false} label={lab.title} labels={railLabels} items={tiles.map((tile) => ({
          key: tile.src,
          span: tile.span,
          node: <PhotoFrame photo={tile} sizes={tile.span === "big" || tile.span === "wide"
            ? "(max-width: 47.99rem) 84vw, 45vw" : "(max-width: 47.99rem) 84vw, 23vw"} />,
        }))} />
      </section>
    </>
  );
}

export function HomeFlow({ children }: { children: React.ReactNode }) {
  return <div className="liquid-home">{children}</div>;
}

export function HomePartners({ title, partners }: { title: string; partners: Partner[] }) {
  return (
    <section className="liquid-band home-partners">
      <h2 className="story-heading">{title}</h2>
      <PartnerStrip partners={partners} />
    </section>
  );
}
