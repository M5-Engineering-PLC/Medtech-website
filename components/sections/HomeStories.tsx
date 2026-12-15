import { PartnerStrip } from "./PartnerStrip";
import { StoryHeading } from "@/components/sections/StoryHeading";
import Link from "next/link";
import type { NavItem, Partner, LabTile, ServiceCard } from "@/content/types";
import { PhotoFrame } from "@/components/blocks/PhotoFrame";

export function HomeStories({ heading, services, lab, tiles, links }: {
  heading: string;
  services: ServiceCard[];
  lab: { title: string; eyebrow: string };
  tiles: LabTile[];
  links: NavItem[];
}) {
  return (
    <>
      <section className="liquid-band" id="what-we-do" data-story>
        <StoryHeading title={heading} />
        <ul className="story-cards">
          {services.map((item) => (
            <li key={item.id} data-enter>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <Link href={item.href} className="story-link">{item.action}<span aria-hidden="true"> &rarr;</span></Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="liquid-band" id="lab" data-story>
        <div className="lab-heading">
          <div>
            <p data-enter>{lab.eyebrow}</p>
            <StoryHeading title={lab.title} />
          </div>
          <div className="liquid-actions" data-enter>
            {links.map((link) => <Link key={link.href} href={link.href} className="story-link">{link.label} &rarr;</Link>)}
          </div>
        </div>
        {/* SHOWCASE SLOT: lab */}
        <ul className="lab-grid">
          {tiles.map((tile, index) => (
            <li key={tile.src} data-span={tile.span}>
              <PhotoFrame photo={tile} sizes={tile.span === "big" || tile.span === "wide"
                ? "(max-width: 40rem) 90vw, 45vw"
                : index === 8 ? "(max-width: 40rem) 90vw, 23vw" : "(max-width: 40rem) 45vw, 23vw"} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function HomeFlow({ children }: { children: React.ReactNode }) {
  return <div className="liquid-home">{children}</div>;
}

export function HomePartners({ title, partners }: { title: string; partners: Partner[] }) {
  return (
    <section className="liquid-band home-partners" data-story>
      <StoryHeading title={title} />
      <div data-enter><PartnerStrip partners={partners} /></div>
    </section>
  );
}
