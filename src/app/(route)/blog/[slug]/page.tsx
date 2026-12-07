import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BRAND } from "@/app/constants";
import {
  formatPostDate,
  getBlogPost,
  getBlogPosts,
  getRelatedPosts,
  toAbsoluteAssetUrl,
} from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import BackToListLink from "@/components/content/BackToListLink";
import Prose from "@/components/content/Prose";
import TableOfContents from "@/components/content/TableOfContents";
import ArticleJsonLd from "@/components/content/ArticleJsonLd";
import PostReactions from "@/components/content/PostReactions";
import DevtoDiscussion from "@/components/content/DevtoDiscussion";
import { getDevtoStats, getDiscussion } from "@/lib/devto";
import TagPill from "@/components/content/TagPill";
import ContactsRef from "@/components/ContactsRef";
import { getTagColor } from "@/lib/tag-colors";

// Hourly, so the comment count and the quoted threads from dev.to stay close
// to the live discussion without a deploy. See lib/devto.
export const revalidate = 3600;

export async function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const { title, description, date, updated, cover, coverAlt, tags } =
    post.frontmatter;
  const url = `${BRAND.url}/blog/${post.slug}`;
  const image = cover
    ? toAbsoluteAssetUrl(cover)
    : `${BRAND.url}${BRAND.ogImage}`;

  return {
    title,
    description,
    keywords: tags,
    // Belt and braces: even if a syndicated copy ever goes out without its
    // canonical_url set, the original still declares itself the original.
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url,
      title: `${BRAND.name} | ${title}`,
      description,
      siteName: BRAND.name,
      publishedTime: date.toISOString(),
      modifiedTime: (updated ?? date).toISOString(),
      authors: [BRAND.url],
      tags,
      images: [
        {
          url: image,
          // Only the site default is known to be 1200x630; covers vary.
          ...(!cover && { width: 1200, height: 630 }),
          alt: coverAlt ?? title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${BRAND.name} | ${title}`,
      description,
      images: [image],
      creator: BRAND.socials.twitter.username,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const {
    title,
    description,
    date,
    updated,
    tags,
    cover,
    coverAlt,
    devto_url,
    devto_id,
    devto_highlights,
  } = post.frontmatter;
  const { html, headings } = await renderMarkdown(post.body);
  const related = getRelatedPosts(post);
  // Both calls fail soft to "nothing to show", so dev.to being down never
  // breaks the page. The stats call is shared with the blog index.
  const [devtoStats, threads] = devto_id
    ? await Promise.all([
        getDevtoStats(),
        getDiscussion(devto_id, devto_highlights),
      ])
    : [null, null];
  const commentCount = (devto_id && devtoStats?.get(devto_id)?.comments) || 0;
  // The first tag's colour becomes the post's accent: links, list markers,
  // heading anchors and the active TOC entry all pick it up from here.
  const accentStyle = tags[0]
    ? ({ "--post-accent": getTagColor(tags[0]) } as CSSProperties)
    : undefined;

  return (
    <article
      className="min-h-screen relative bg-background z-1"
      style={accentStyle}
    >
      <ArticleJsonLd
        title={title}
        description={description}
        url={`${BRAND.url}/blog/${post.slug}`}
        image={cover}
        datePublished={date}
        dateModified={updated}
        tags={tags}
      />

      <div className="h-24 md:h-32" aria-hidden />

      <div className="wrapper mx-auto">
        <header className="max-w-3xl">
          <BackToListLink
            path="/blog"
            className="text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
          >
            ← All writing
          </BackToListLink>

          <h1 className="title mt-6 text-primary normal-case">{title}</h1>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
            <time dateTime={date.toISOString()}>{formatPostDate(date)}</time>
            <span aria-hidden>·</span>
            <span>{post.readingMinutes} min read</span>
            {updated && (
              <>
                <span aria-hidden>·</span>
                <span>Updated {formatPostDate(updated)}</span>
              </>
            )}
          </div>

          {tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
              {tags.map((tag) => (
                <TagPill key={tag} tag={tag} />
              ))}
            </ul>
          )}
        </header>

        {cover && (
          <div className="relative mt-12 aspect-video w-full overflow-hidden rounded-2xl border border-border/50 bg-muted">
            <Image
              src={cover}
              // The schema requires coverAlt whenever cover is set.
              alt={coverAlt ?? title}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
              preload
            />
          </div>
        )}

        <div className="mt-16 flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
          <TableOfContents
            headings={headings}
            className="lg:sticky lg:top-28 lg:order-2 lg:w-76 lg:shrink-0"
          />
          <Prose html={html} className="lg:order-1 lg:flex-1" />
        </div>

        {/* Kept inside the reading column: these belong to the article, not to
            the page, so they should not run wider than the words above them. */}
        <div className="max-w-[68ch]">
          <PostReactions
            slug={post.slug}
            title={title}
            devtoUrl={devto_url ?? null}
          />

          {devto_url && (
            <p className="mt-6 text-sm text-muted-foreground">
              This post is also published on{" "}
              <a
                href={devto_url}
                className="underline underline-offset-4 hover:text-primary"
                rel="noopener noreferrer"
                target="_blank"
              >
                dev.to
              </a>
              .
            </p>
          )}

          {devto_url && (
            <DevtoDiscussion
              threads={threads ?? []}
              commentCount={commentCount}
              devtoUrl={devto_url}
            />
          )}
        </div>

        {related.length > 0 && (
          <section
            aria-labelledby="keep-reading"
            className="mt-28 max-w-5xl border-t border-border pt-14"
          >
            <h2
              id="keep-reading"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-primary"
            >
              Keep reading
            </h2>

            {/* Two columns at desktop width so each blurb keeps a sane measure
                instead of one line running the full page. */}
            <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-border/60 sm:grid-cols-2">
              {related.map((item) => {
                const relatedAccent = item.frontmatter.tags[0]
                  ? ({
                      "--post-accent": getTagColor(item.frontmatter.tags[0]),
                    } as CSSProperties)
                  : undefined;
                return (
                  <li
                    key={item.slug}
                    style={relatedAccent}
                    className="bg-background"
                  >
                    <Link
                      href={`/blog/${item.slug}`}
                      className="group flex h-full flex-col gap-2 p-6 transition-colors duration-300 hover:bg-[color-mix(in_oklab,var(--post-accent,var(--ring))_5%,transparent)]"
                    >
                      <span className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground">
                        {formatPostDate(item.frontmatter.date)}
                        <span aria-hidden>·</span>
                        {item.readingMinutes} min
                      </span>
                      <span className="max-w-[32ch] text-base font-semibold leading-snug text-primary decoration-(--post-accent,var(--ring)) decoration-2 underline-offset-4 group-hover:underline">
                        {item.frontmatter.title}
                      </span>
                      <span className="max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
                        {item.frontmatter.description}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>

      <div className="relative bg-background z-10 w-full rounded-b-[2rem] md:rounded-b-[4rem] overflow-hidden">
        <ContactsRef />
      </div>
    </article>
  );
}
