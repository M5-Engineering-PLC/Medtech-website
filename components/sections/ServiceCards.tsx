import type { ServiceCard } from "@/content/types";
import { DiscoverLink } from "@/components/ui/DiscoverLink";
import { PhotoFrame } from "@/components/blocks/PhotoFrame";

export function ServiceCards({ items }: { items: ServiceCard[] }) {
  return (
    <ul className="service-cards">
      {items.map((item) => (
        <li key={item.id} className="service-card card-hit">
          <PhotoFrame
            photo={item.image}
            sizes="(max-width: 56.25rem) 90vw, (max-width: 100rem) 30vw, 30rem"
            className="service-card-photo"
          />
          <div className="service-card-copy">
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <DiscoverLink href={item.href} className="stretch">{item.action}</DiscoverLink>
          </div>
        </li>
      ))}
    </ul>
  );
}
