/**
 * Read-only engagement from the dev.to copies of the blog posts: reaction and
 * comment counts for the Popular badge, and a few hand-picked comment threads
 * for the Discussion section under a post.
 *
 * Everything here runs on the server, at build time and then at most hourly.
 * The reader's browser never talks to dev.to (the CSP's connect-src is 'self'),
 * so no reader data reaches it. Every call fails soft: if dev.to is slow, down
 * or changes shape, the page renders without the section or the badge rather
 * than failing the build.
 */

const API = "https://dev.to/api";
const DEVTO_ORIGIN = "https://dev.to";

/** The dev.to account the posts are syndicated to. Replies from it are marked as the author's. */
export const DEVTO_USERNAME = "lawaloyinlola";

/** Matches the hourly revalidation of the blog pages. */
const REVALIDATE_SECONDS = 3600;
const TIMEOUT_MS = 5000;

/** A post at or above this many comments plus reactions on dev.to carries a Popular badge. */
export const POPULAR_THRESHOLD = 20;

/** Longest excerpt shown for one comment, in characters. */
const EXCERPT_LENGTH = 220;

export type DevtoStats = { reactions: number; comments: number };

export type DiscussionComment = {
  name: string;
  /** dev.to profile URL of the commenter. */
  profileUrl: string;
  /** dev.to permalink of this comment. */
  url: string;
  excerpt: string;
  isAuthor: boolean;
};

export type DiscussionThread = {
  comment: DiscussionComment;
  /** The author's first direct reply, when there is one. */
  reply: DiscussionComment | null;
};

/* -------------------------------------------------------------------------- */
/* Fetching                                                                   */
/* -------------------------------------------------------------------------- */

async function getJson(pathname: string): Promise<unknown> {
  try {
    const res = await fetch(`${API}${pathname}`, {
      headers: { accept: "application/vnd.forem.api-v1+json" },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    // Timeout, network error or bad JSON: the page renders without the data.
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function count(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : 0;
}

/**
 * Counts for every published article on the account, keyed by dev.to id. One
 * request covers the whole blog, and Next dedupes it across the pages that ask.
 */
export async function getDevtoStats(): Promise<Map<number, DevtoStats>> {
  const data = await getJson(
    `/articles?username=${DEVTO_USERNAME}&per_page=1000`,
  );
  const stats = new Map<number, DevtoStats>();
  if (!Array.isArray(data)) return stats;
  for (const article of data) {
    if (!isRecord(article) || typeof article.id !== "number") continue;
    stats.set(article.id, {
      reactions: count(article.public_reactions_count),
      comments: count(article.comments_count),
    });
  }
  return stats;
}

export function isPopular(stats: DevtoStats | undefined): boolean {
  return !!stats && stats.reactions + stats.comments >= POPULAR_THRESHOLD;
}

/* -------------------------------------------------------------------------- */
/* Comments                                                                   */
/* -------------------------------------------------------------------------- */

// Only values of these shapes are ever put into a URL, so a username or id from
// the API can never turn a link into something other than a dev.to page.
const USERNAME_PATTERN = /^[A-Za-z0-9_]{1,64}$/;
const ID_CODE_PATTERN = /^[a-z0-9]{1,16}$/;

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (match, entity) => {
    const lower = String(entity).toLowerCase();
    if (lower.startsWith("#")) {
      const code = lower.startsWith("#x")
        ? parseInt(lower.slice(2), 16)
        : parseInt(lower.slice(1), 10);
      return Number.isInteger(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    }
    return NAMED_ENTITIES[lower] ?? match;
  });
}

/**
 * dev.to sends comment bodies as HTML written by strangers. Only the text is
 * kept, and it is rendered by React as text, so no markup from a comment ever
 * reaches the page: a planted tag shows up as its characters, if at all.
 */
export function toPlainText(html: string): string {
  return decodeEntities(
    html
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]*>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

/** Cut at a word boundary and mark the cut, so an excerpt never ends mid-word. */
export function toExcerpt(text: string, max = EXCERPT_LENGTH): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:]+$/, "")}…`;
}

function toComment(raw: unknown): DiscussionComment | null {
  if (!isRecord(raw) || !isRecord(raw.user)) return null;
  const { id_code: idCode, body_html: bodyHtml } = raw;
  const { username, name } = raw.user;
  if (
    typeof idCode !== "string" ||
    !ID_CODE_PATTERN.test(idCode) ||
    typeof username !== "string" ||
    !USERNAME_PATTERN.test(username) ||
    typeof bodyHtml !== "string"
  ) {
    return null;
  }
  const text = toPlainText(bodyHtml);
  if (!text) return null;
  return {
    name:
      typeof name === "string" && name.trim() ? name.trim().slice(0, 80) : username,
    profileUrl: `${DEVTO_ORIGIN}/${username}`,
    url: `${DEVTO_ORIGIN}/${username}/comment/${idCode}`,
    excerpt: toExcerpt(text),
    isAuthor: username.toLowerCase() === DEVTO_USERNAME,
  };
}

function findById(nodes: unknown[], idCode: string): Record<string, unknown> | null {
  for (const node of nodes) {
    if (!isRecord(node)) continue;
    if (node.id_code === idCode) return node;
    if (Array.isArray(node.children)) {
      const found = findById(node.children, idCode);
      if (found) return found;
    }
  }
  return null;
}

/**
 * The threads picked in the post's `devto_highlights`, in that order, each with
 * the author's first direct reply. A picked comment that has since been
 * deleted, or that no longer parses, is skipped. Returns null when dev.to
 * could not be read, so the caller can tell "nothing to show" from "no data".
 */
export async function getDiscussion(
  articleId: number,
  highlights: string[],
): Promise<DiscussionThread[] | null> {
  if (highlights.length === 0) return [];
  const data = await getJson(`/comments?a_id=${articleId}`);
  if (!Array.isArray(data)) return null;

  const threads: DiscussionThread[] = [];
  for (const idCode of highlights) {
    const node = findById(data, idCode);
    const comment = node && toComment(node);
    if (!node || !comment) continue;
    const children = Array.isArray(node.children) ? node.children : [];
    const reply =
      children.map(toComment).find((child) => child?.isAuthor) ?? null;
    threads.push({ comment, reply });
  }
  return threads;
}

/**
 * Mark the summaries whose dev.to copy passed `POPULAR_THRESHOLD`. Separate
 * from `toPostSummaries`, which stays synchronous and free of network calls.
 */
export async function withPopular<T extends { slug: string; popular: boolean }>(
  summaries: T[],
  posts: { slug: string; frontmatter: { devto_id: number | null } }[],
): Promise<T[]> {
  const stats = await getDevtoStats();
  if (stats.size === 0) return summaries;
  const idBySlug = new Map(posts.map((post) => [post.slug, post.frontmatter.devto_id]));
  return summaries.map((summary) => {
    const id = idBySlug.get(summary.slug);
    return id && isPopular(stats.get(id)) ? { ...summary, popular: true } : summary;
  });
}
