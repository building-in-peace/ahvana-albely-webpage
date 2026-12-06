import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LightboxGallery from "@/components/Lightbox";
import { dreams, formatDate } from "@/content/dreams";
import { basePath } from "@/lib";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return dreams.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const d = dreams.find((x) => x.slug === slug);
  if (!d) return {};
  return { title: d.title, description: d.paragraphs[0] };
}

export default async function DreamPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = dreams.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const d = dreams[i];
  const prev = dreams[i - 1];
  const next = dreams[i + 1];

  return (
    <article className="dream wrap narrow">
      <p className="eyebrow"><a href={`${basePath}/#dreams`}>← Dreams</a></p>
      <h1>{d.title}</h1>
      <p className="muted">{formatDate(d.date)}</p>
      {d.images.length ? (
        <LightboxGallery
          className={`gallery gallery--dream gallery--n${d.images.length}`}
          sizes="(min-width: 800px) 360px, 90vw"
          items={d.images.map((k, n) => ({ k, alt: `${d.title}, image ${n + 1}`, caption: d.title }))}
        />
      ) : null}
      <div className="prose dream__text">
        {d.paragraphs.map((p, n) => (
          <p key={n}>{p}</p>
        ))}
      </div>
      <nav className="dream__nav" aria-label="More dreams">
        {prev ? <a href={`${basePath}/dreams/${prev.slug}/`}>← {prev.title}</a> : <span />}
        {next ? <a href={`${basePath}/dreams/${next.slug}/`}>{next.title} →</a> : <span />}
      </nav>
    </article>
  );
}
