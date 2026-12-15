// A newsletter post: date, title, photo when there is one, and the text.
/*
  Most photos from the old site are small (158 to 420 px wide), so the photo
  sits at its own size rather than stretched across the column.
*/

import Image from "next/image";
import Link from "next/link";

import type { Photo } from "@/content/types";

export type PostBodyProps = { back: { label: string; href: string }; title: string; date?: string; image?: Photo; paragraphs: string[] };

export function PostBody({ back, title, date, image, paragraphs }: PostBodyProps) {
  return (
    <div className="shell inner-band post-shell">
      <article className="post-body mx-auto">
        <Link href={back.href} className="link-arrow text-fine">
          {back.label}
        </Link>
        {date ? <p className="meta mt-10">{date}</p> : null}
        <h1 className="mt-3 text-fg">{title}</h1>
        {image ? (
          <figure className="post-figure mt-10">
            <Image src={image.src} alt={image.alt} width={900} height={600} sizes="(max-width: 768px) 100vw, 48rem" className="mx-auto h-auto w-auto" />
          </figure>
        ) : null}
        <div className="post-text mt-10 border-t border-border-soft pt-10">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
