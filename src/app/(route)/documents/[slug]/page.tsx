import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BRAND } from "@/app/constants";
import { DOCUMENTS, getDocument } from "@/app/constants/documents";
import { ogDocumentImagePath } from "@/app/constants/og";
import { formatPostDate, getLabPost } from "@/lib/content";
import ContactsRef from "@/components/ContactsRef";

// A landing page for a PDF. A PDF link shows no preview when it is shared, so
// this page carries the share card and links to the file.

export const dynamicParams = false;

export function generateStaticParams() {
  return DOCUMENTS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocument(slug);
  if (!doc) return {};

  const path = `/documents/${doc.slug}`;
  const image = ogDocumentImagePath(doc.slug);
  const title = `${doc.title} v${doc.version}`;

  return {
    title,
    description: doc.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: `${BRAND.url}${path}`,
      title: `${BRAND.name} | ${title}`,
      description: doc.summary,
      siteName: BRAND.name,
      images: [
        { url: image, width: 1200, height: 630, alt: `${doc.title}, version ${doc.version}` },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${BRAND.name} | ${title}`,
      description: doc.summary,
      images: [image],
      creator: BRAND.socials.twitter.username,
    },
  };
}

export default async function DocumentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getDocument(slug);
  if (!doc) notFound();

  const lab = getLabPost(doc.labSlug);
  const date = new Date(`${doc.date}T00:00:00Z`);
  const accentStyle = { "--post-accent": "#be123c" } as CSSProperties;

  return (
    <article className="min-h-screen relative bg-background z-1" style={accentStyle}>
      <div className="h-24 md:h-32" aria-hidden />

      <div className="wrapper mx-auto">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
          <header className="max-w-3xl lg:flex-1">
            {lab && (
              <Link
                href={`/security/labs/${lab.slug}`}
                className="text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
              >
                ← The lab: {lab.frontmatter.title.split(":")[0]}
              </Link>
            )}

            <p className="mt-6 text-xs font-medium uppercase tracking-widest text-(--post-accent)">
              Document · PDF
            </p>
            <h1 className="title mt-3 text-primary normal-case">{doc.title}</h1>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {doc.summary}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
              {[
                { k: "Version", v: doc.version },
                { k: "Date", v: formatPostDate(date) },
                { k: "Pages", v: String(doc.pages) },
                { k: "Size", v: `PDF, ${doc.sizeLabel}` },
              ].map((fact) => (
                <div key={fact.k} className="flex flex-col gap-1">
                  <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">
                    {fact.k}
                  </dt>
                  <dd className="text-sm font-medium text-primary">{fact.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={doc.file}
                target="_blank"
                rel="noopener"
                className="inline-flex h-11 items-center bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/80"
              >
                Open the PDF
              </a>
              <a
                href={doc.sourceHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center border border-border px-5 text-sm font-semibold text-primary transition-colors hover:bg-muted"
              >
                Markdown, DOCX and case study on GitHub
              </a>
            </div>

            <p className="mt-8 border-l-2 border-(--post-accent) pl-4 text-sm leading-relaxed text-muted-foreground">
              SigKollect, its people, its figures and its history are invented,
              and so is the consulting engagement. Nothing here is client work
              or legal advice, and nothing in the pack claims compliance.
            </p>
          </header>

          <div className="relative mx-auto w-full max-w-xs shrink-0 lg:mx-0 lg:w-80">
            <Image
              src={doc.cover}
              alt={doc.coverAlt}
              width={909}
              height={1287}
              sizes="(max-width: 1024px) 320px, 320px"
              className="h-auto w-full rounded-lg border border-border/50 shadow-xl"
              preload
            />
          </div>
        </div>

        <section className="mt-20 max-w-3xl" aria-labelledby="contents">
          <h2 id="contents" className="text-xs uppercase tracking-widest text-muted-foreground">
            What is inside
          </h2>
          <ol className="mt-6 divide-y divide-border/60 border-y border-border/60">
            {doc.parts.map((part) => (
              <li key={part.number} className="flex gap-6 py-4">
                <span className="w-8 shrink-0 font-mono text-sm text-(--post-accent)">
                  {part.number}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-primary">{part.title}</span>
                  <span className="text-sm text-muted-foreground">{part.question}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 mb-24 max-w-3xl" aria-labelledby="history">
          <h2 id="history" className="text-xs uppercase tracking-widest text-muted-foreground">
            Version history
          </h2>
          <ol className="mt-6 flex flex-col gap-4">
            {[...doc.history].reverse().map((entry) => (
              <li key={entry.version} className="flex gap-6">
                <span className="w-36 shrink-0 text-sm font-medium text-primary">
                  v{entry.version}
                  <span className="block text-xs font-normal text-muted-foreground">
                    {formatPostDate(new Date(`${entry.date}T00:00:00Z`))}
                  </span>
                </span>
                <span className="text-sm leading-relaxed text-muted-foreground">{entry.note}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="relative bg-background z-10 w-full rounded-b-[2rem] md:rounded-b-[4rem] overflow-hidden">
        <ContactsRef />
      </div>
    </article>
  );
}
