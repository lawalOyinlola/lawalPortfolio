import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { z } from "zod";
import { BRAND } from "@/app/constants/brand";
import { LAB_SERIES_NAMES, LAB_TOPIC_IDS } from "@/app/constants/labs";

/**
 * File-backed content layer for `/blog` and `/labs`.
 *
 * Source of truth is `content/<collection>/<slug>.md`. Everything here runs at
 * build time inside Server Components — never ship this to the client.
 *
 * Format rule (see tasks/blog-and-labs-plan.md §2a): `.md` is the default because
 * it syndicates to dev.to byte-for-byte. `.mdx` is opt-in for site-only posts and
 * is force-excluded from syndication by `isSyndicatable()`.
 */

export const CONTENT_ROOT = path.join(process.cwd(), "content");

export const COLLECTIONS = ["blog", "labs"] as const;
export type Collection = (typeof COLLECTIONS)[number];

/**
 * Where images resolve from when a URL has to be absolute (dev.to fetches by URL
 * and cannot take relative paths). Swap this one env var to move onto Cloudinary
 * or a bucket later without touching a single post.
 */
export const ASSET_ORIGIN = process.env.NEXT_PUBLIC_ASSET_ORIGIN ?? BRAND.url;

export function toAbsoluteAssetUrl(src: string): string {
  if (/^https?:\/\//i.test(src)) return src;
  return `${ASSET_ORIGIN}${src.startsWith("/") ? "" : "/"}${src}`;
}

/* -------------------------------------------------------------------------- */
/* Frontmatter schemas                                                        */
/* -------------------------------------------------------------------------- */

const baseFrontmatter = z.object({
  title: z.string().min(1),
  description: z.string().min(1).max(320),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),
  /** Required whenever `cover` is set; enforced by requireCoverAlt below. */
  coverAlt: z.string().min(1).optional(),
  draft: z.boolean().default(false),
  /**
   * Set once the post exists on dev.to (via sync, RSS import, or migration).
   * Its presence turns an API POST into a PUT, and drops the post from the RSS
   * feed so dev.to never imports a duplicate of an article it already has.
   */
  devto_id: z.number().int().positive().nullable().default(null),
  /** dev.to slugs carry a random suffix, so the URL is recorded, never guessed. */
  devto_url: z.string().url().optional(),
  /** Status only: whether the dev.to copy is live rather than a draft. */
  devto_published: z.boolean().default(false),
});

/**
 * A cover without alt text is invisible to screen readers, and covers here
 * often carry the post's headline numbers. Applied to each final schema rather
 * than the base, because zod 4 won't `.extend()` an object that has refinements.
 */
function requireCoverAlt(
  data: { cover?: string; coverAlt?: string },
  ctx: z.RefinementCtx,
): void {
  if (data.cover && !data.coverAlt) {
    ctx.addIssue({
      code: "custom",
      path: ["coverAlt"],
      message: "coverAlt is required when cover is set",
    });
  }
}

export const blogFrontmatterSchema = baseFrontmatter
  .extend({
    /**
     * Pins the post to the top of the blog index under a Featured badge. If
     * several are marked, they lead newest first; see `toPostSummaries`.
     * Site-only: the dev.to sync builds its payload field by field and never
     * sends this.
     */
    featured: z.boolean().default(false),
    /**
     * dev.to comment ids (the `id_code` at the end of a comment's permalink)
     * to quote under the post, in this order, each with the author's reply.
     * Hand-picked on purpose: nothing a stranger writes reaches the page
     * unless it is listed here. Site-only, like `featured`.
     */
    devto_highlights: z
      .array(z.string().regex(/^[a-z0-9]{1,16}$/, "a dev.to comment id_code"))
      .max(5)
      .default([]),
  })
  .superRefine(requireCoverAlt);

/**
 * `status` is the publication gate, not decoration. HackTheBox forbids writeups
 * for active machines, so "active" is simply not a value the schema accepts —
 * a lab marked active fails `next build` instead of reaching production.
 */
export const labFrontmatterSchema = baseFrontmatter.extend({
  platform: z.enum([
    "HackTheBox",
    "TryHackMe",
    "PortSwigger",
    "PentesterLab",
    "OverTheWire",
    "Self-hosted",
  ]),
  target: z.string().min(1),
  difficulty: z.enum(["Easy", "Medium", "Hard", "Insane"]),
  os: z.enum(["Linux", "Windows", "Web", "Mixed", "N/A"]).default("N/A"),
  /** One or two topics from the fixed list in LAB_TOPIC_IDS; these drive the labs filter. */
  categories: z.array(z.enum(LAB_TOPIC_IDS)).min(1).max(2),
  tools: z.array(z.string()).default([]),
  cves: z.array(z.string()).default([]),
  skills: z.array(z.string()).default([]),
  status: z.enum(["retired", "free-room", "own-lab"]),
  /**
   * Narrative grouping for the labs landing page. Labs sharing a `series`
   * render under one section, ordered by `order` (ascending), so the portfolio
   * reads as a path (Foundation → tracks) rather than a flat list. Both are
   * optional: an ungrouped lab falls back to the date-sorted grid.
   */
  series: z.string().optional(),
  order: z.number().optional(),
  /**
   * A second series the lab also belongs to, with its place in that series
   * (the same scale as `order`). The lab keeps one home (`series`); the list
   * shows it under each `alsoIn` series too, and the map draws it as an
   * interchange. Only names declared in LAB_SERIES are accepted.
   */
  alsoIn: z
    .array(
      z.object({
        series: z.enum(LAB_SERIES_NAMES),
        order: z.number(),
      }),
    )
    .default([]),
  /**
   * Leads the lab list on /security, ahead of the newest. That list shows
   * only a few labs, so this is how an older lab keeps a place on it.
   */
  featured: z.boolean().default(false),
})
  .superRefine(requireCoverAlt)
  .superRefine((fm, ctx) => {
    fm.alsoIn.forEach((entry, i) => {
      if (entry.series === fm.series) {
        ctx.addIssue({
          code: "custom",
          path: ["alsoIn", i, "series"],
          message: "alsoIn repeats the lab's own series",
        });
      }
    });
  });

export type BlogFrontmatter = z.infer<typeof blogFrontmatterSchema>;
export type LabFrontmatter = z.infer<typeof labFrontmatterSchema>;

export type Doc<T> = {
  slug: string;
  collection: Collection;
  format: "md" | "mdx";
  frontmatter: T;
  /** Raw markdown body, frontmatter stripped. */
  body: string;
  readingMinutes: number;
};

export type BlogPost = Doc<BlogFrontmatter>;
export type LabPost = Doc<LabFrontmatter>;

/* -------------------------------------------------------------------------- */
/* Guards                                                                     */
/* -------------------------------------------------------------------------- */

const FLAG_PATTERN = /\b(?:HTB|THM|FLAG|CTF)\{([^}]*)\}/gi;
/** Deliberate redactions: "redacted", leetspeak "r3d4ct3d", ***, xxxx, snip. */
const REDACTED = /r[3e]d[4a]ct|snip|\*{3,}|x{4,}/i;

/**
 * Publishing a live flag spoils the box for everyone and breaks platform rules.
 * Redacted forms — `HTB{r3d4ct3d}` — are allowed through deliberately.
 */
function assertNoLeakedFlags(raw: string, source: string): void {
  for (const match of raw.matchAll(FLAG_PATTERN)) {
    const inner = match[1] ?? "";
    if (!REDACTED.test(inner)) {
      // Point at the line, never print the value: this message lands in CI and
      // deploy logs, which would otherwise publish the flag it's protecting.
      const line = raw.slice(0, match.index).split("\n").length;
      throw new Error(
        `[content] ${source}:${line} contains what looks like an unredacted flag.\n` +
          `Redact it (e.g. HTB{r3d4ct3d}) or remove it before publishing.`,
      );
    }
  }
}

/* -------------------------------------------------------------------------- */
/* Loading                                                                    */
/* -------------------------------------------------------------------------- */

function collectionDir(collection: Collection): string {
  return path.join(CONTENT_ROOT, collection);
}

function listFiles(collection: Collection): string[] {
  const dir = collectionDir(collection);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"))
    .filter((file) => !file.startsWith("_") && !file.startsWith("."));
}

function parseFile<T>(
  collection: Collection,
  file: string,
  schema: z.ZodType<T>,
): Doc<T> {
  const fullPath = path.join(collectionDir(collection), file);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const source = `content/${collection}/${file}`;

  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`)
      .join("\n");
    throw new Error(`[content] Invalid frontmatter in ${source}:\n${issues}`);
  }

  // The whole file, frontmatter included: a flag in the title or description
  // would reach the page, its metadata and the RSS feed just the same.
  assertNoLeakedFlags(raw, source);

  // The slug becomes a URL path segment in every link to the page. Holding it
  // to lowercase kebab case keeps a stray filename from reaching an href.
  const slug = file.replace(/\.mdx?$/, "");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(
      `[content] ${source}: the filename must be lowercase kebab case`,
    );
  }

  return {
    slug,
    collection,
    format: file.endsWith(".mdx") ? "mdx" : "md",
    frontmatter: parsed.data,
    body: content,
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
  };
}

/** Drafts stay visible in `next dev` and never reach production. */
function isVisible(doc: Doc<{ draft: boolean }>): boolean {
  return process.env.NODE_ENV === "development" || !doc.frontmatter.draft;
}

function byNewestFirst(
  a: Doc<{ date: Date }>,
  b: Doc<{ date: Date }>,
): number {
  return b.frontmatter.date.getTime() - a.frontmatter.date.getTime();
}

/**
 * Cached for the build (every page would otherwise re-read the whole directory),
 * but never in dev — a cache there means editing a post does nothing until the
 * server restarts.
 */
const SHOULD_CACHE = process.env.NODE_ENV === "production";

let blogCache: BlogPost[] | null = null;
let labCache: LabPost[] | null = null;

export function getBlogPosts(): BlogPost[] {
  if (blogCache && SHOULD_CACHE) return blogCache;

  const posts = listFiles("blog")
    .map((file) => parseFile("blog", file, blogFrontmatterSchema))
    .filter(isVisible)
    .sort(byNewestFirst);

  blogCache = posts;
  return posts;
}

export function getLabPosts(): LabPost[] {
  if (labCache && SHOULD_CACHE) return labCache;

  const posts = listFiles("labs")
    .map((file) => parseFile("labs", file, labFrontmatterSchema))
    .filter(isVisible)
    .sort(byNewestFirst);

  labCache = posts;
  return posts;
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((post) => post.slug === slug);
}

export function getLabPost(slug: string): LabPost | undefined {
  return getLabPosts().find((post) => post.slug === slug);
}

/**
 * What the RSS feed (and so dev.to's importer) is allowed to pick up: published
 * Markdown that dev.to doesn't have yet. MDX can't render there, and anything
 * with a `devto_id` already exists there — including every migrated post —
 * so re-offering it would create a duplicate draft.
 */
export function isSyndicatable(post: BlogPost): boolean {
  return (
    post.format === "md" &&
    !post.frontmatter.draft &&
    post.frontmatter.devto_id === null
  );
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const tags = new Set(post.frontmatter.tags);
  return getBlogPosts()
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      candidate,
      overlap: candidate.frontmatter.tags.filter((tag) => tags.has(tag)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export function formatPostDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** The parts of a post the index lists need, flattened so it can cross to a client component. */
export type PostSummary = {
  slug: string;
  title: string;
  description: string;
  dateISO: string;
  dateLabel: string;
  readingMinutes: number;
  tags: string[];
  cover: string | null;
  /** See `toPostSummaries` for which posts carry one. */
  badge: "Featured" | "Latest" | null;
  /** Engagement on the dev.to copy passed the threshold; see `withPopular` in lib/devto. */
  popular: boolean;
  /**
   * Held above the rest in newest-first order: marked `featured: true`, or the
   * Latest post while it is within `LATEST_WINDOW_MS`.
   */
  pinned: boolean;
};

/**
 * Flatten a post for the lists. The Date objects and the raw file body stay
 * on the server where they belong.
 */
function toPostSummary(post: BlogPost): PostSummary {
  return {
    slug: post.slug,
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    dateISO: post.frontmatter.date.toISOString(),
    dateLabel: formatPostDate(post.frontmatter.date),
    readingMinutes: post.readingMinutes,
    tags: post.frontmatter.tags,
    cover: post.frontmatter.cover ?? null,
    badge: null,
    popular: false,
    pinned: false,
  };
}

/** How long a new post leads the list as Latest before featured posts take the top slot back. */
export const LATEST_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Flatten a newest-first list and call out what leads it. Every post marked
 * `featured: true` takes a Featured badge and moves to the top, newest
 * featured first, ahead of the rest in their usual newest-first order.
 *
 * The newest post, if not featured itself, is labelled Latest when nothing is
 * featured, or when it is less than `LATEST_WINDOW_MS` old. A fresh post leads
 * above the featured ones; after the window it drops back into date order and
 * loses its badge. Pages calling this must revalidate, or `now` stays frozen
 * at build time.
 */
export function toPostSummaries(
  posts: BlogPost[],
  now: Date = new Date(),
): PostSummary[] {
  const featured: PostSummary[] = [];
  const rest: PostSummary[] = [];
  for (const post of posts) {
    if (post.frontmatter.featured) {
      featured.push({ ...toPostSummary(post), badge: "Featured", pinned: true });
    } else {
      rest.push(toPostSummary(post));
    }
  }
  const newest = posts[0];
  if (!newest || newest.frontmatter.featured) return [...featured, ...rest];

  // A future-dated post is live (only drafts are hidden) but has not reached
  // its date yet, so its week has not started.
  const age = now.getTime() - newest.frontmatter.date.getTime();
  const fresh = age >= 0 && age < LATEST_WINDOW_MS;
  if (fresh) {
    const [latest, ...others] = rest;
    return [{ ...latest, badge: "Latest", pinned: true }, ...featured, ...others];
  }
  if (featured.length === 0) {
    rest[0] = { ...rest[0], badge: "Latest" };
  }
  return [...featured, ...rest];
}
