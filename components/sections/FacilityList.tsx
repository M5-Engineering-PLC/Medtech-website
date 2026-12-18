import { FacilityPlate, type Facility } from "@/components/blocks/FacilityPlate";
import { PhotoStudy } from "@/components/blocks/PhotoStudy";
import { StudioGallery, type Gallery } from "@/components/blocks/StudioGallery";
import { DiscoverLink } from "@/components/ui/DiscoverLink";

export function StudioHeading({ title, standfirst }: { title: string; standfirst: string }) {
  return (
    <header className="shell studio-heading">
      <h1 className="story-heading">{title}</h1>
      <p>{standfirst}</p>
    </header>
  );
}

type Props = {
  gallery: Gallery;
  mode: string;
  facility?: string;
  items: readonly Facility[];
  visit: { title: string; body: string; action: { href: string } };
};

export function FacilityList({ items, visit, mode, facility, gallery }: Props) {
  const entries = items.map(({ id, name, summary, photo }) => ({ id, title: name, detail: summary, photo }));
  return (
    <div className="shell study-catalogue">
      {mode === "plate" ? <FacilityPlate initial={facility} items={items} /> : <PhotoStudy mode={mode} items={entries} />}
      <StudioGallery {...gallery} />
      <div className="cta-panel studio-visit">
        <h2><DiscoverLink href={visit.action.href}>{visit.title}</DiscoverLink></h2>
        <p>{visit.body}</p>
      </div>
    </div>
  );
}
