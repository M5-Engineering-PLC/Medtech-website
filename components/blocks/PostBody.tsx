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
    <article className="shell band-y max-w-3xl">
      <Link href={back.href} className="text-fine font-bold text-green hover:text-green-live">
        {back.label}
      </Link>
      {date ? <p className="kicker mt-8 text-blue!">{date}</p> : null}
      <h1 className="mt-3 text-head font-extrabold text-ink">{title}</h1>
      {image ? (
        <div className="mt-8 overflow-hidden rounded-card bg-green-wash">
          <Image src={image.src} alt={image.alt} width={900} height={600} sizes="(max-width: 768px) 100vw, 48rem" className="mx-auto h-auto max-h-[28rem] w-auto" />
        </div>
      ) : null}
      <div className="mt-8 flex flex-col gap-5 text-lead leading-relaxed text-ink-2">
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
