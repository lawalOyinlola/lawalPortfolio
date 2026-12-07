import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { DiscussionComment, DiscussionThread } from "@/lib/devto";

/**
 * A preview of the conversation on the dev.to copy: a few threads picked in
 * the post's `devto_highlights`, quoted as short plain-text excerpts that link
 * to the originals, then a way into the whole thread.
 *
 * Initials stand in for profile photos, so the page loads nothing from dev.to
 * and nobody's photo is copied here. Excerpts are React text, never HTML.
 */

const EXTERNAL = {
  target: "_blank",
  // ugc + nofollow: the links point at pages strangers wrote.
  rel: "noopener noreferrer nofollow ugc",
} as const;

function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .map((word) => word.match(/\p{L}|\p{N}/u)?.[0] ?? "")
    .filter(Boolean);
  return (letters.length > 1 ? letters[0] + letters.at(-1) : letters[0] ?? "?")
    .toUpperCase();
}

/**
 * One comment, drawn as a node in a tree. When it has a reply, a line runs
 * down from its avatar through the gap below, so the reply visibly hangs off
 * this comment rather than reading as the next one in the list.
 */
function Comment({
  comment,
  hasReply = false,
}: {
  comment: DiscussionComment;
  hasReply?: boolean;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex w-8 shrink-0 flex-col items-center">
        <span
          aria-hidden
          className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
            comment.isAuthor
              ? "bg-(--post-accent,var(--ring)) text-background"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {initials(comment.name)}
        </span>
        {hasReply && <span aria-hidden className="mt-1.5 w-0.5 flex-1 bg-border" />}
      </div>
      <div className={`min-w-0 flex-1 ${hasReply ? "pb-5" : ""}`}>
        <p className="flex flex-wrap items-center gap-x-2 text-sm">
          <a
            href={comment.profileUrl}
            {...EXTERNAL}
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            {comment.name}
          </a>
          {comment.isAuthor && (
            <span className="rounded-full bg-muted px-2 py-px text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Author
            </span>
          )}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          “{comment.excerpt}”{" "}
          <a
            href={comment.url}
            {...EXTERNAL}
            className="whitespace-nowrap text-xs text-primary underline underline-offset-4"
          >
            Read on dev.to
            <span className="sr-only"> (comment by {comment.name})</span>
          </a>
        </p>
      </div>
    </div>
  );
}

/**
 * The reply sits one step in, joined to the line above by an elbow that ends
 * at its avatar. The elbow's left edge lines up with the parent avatar's
 * centre (ml-4 is half of the 2rem avatar).
 */
function Reply({ comment }: { comment: DiscussionComment }) {
  return (
    <div className="relative ml-4 pl-7 sm:pl-9">
      <span
        aria-hidden
        className="absolute left-[-1px] top-0 h-4 w-5 rounded-bl-xl border-b-2 border-l-2 border-border sm:w-7"
      />
      <Comment comment={comment} />
    </div>
  );
}

export default function DevtoDiscussion({
  threads,
  commentCount,
  devtoUrl,
}: {
  threads: DiscussionThread[];
  commentCount: number;
  devtoUrl: string;
}) {
  if (threads.length === 0 && commentCount === 0) return null;

  return (
    <section aria-labelledby="discussion" className="mt-16 border-t border-border pt-10">
      <h2
        id="discussion"
        className="flex flex-wrap items-baseline gap-x-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
      >
        Discussion
        {commentCount > 0 && (
          <span className="font-normal tracking-widest text-muted-foreground">
            {commentCount} {commentCount === 1 ? "comment" : "comments"} on dev.to
          </span>
        )}
      </h2>

      {threads.length > 0 && (
        <ul className="mt-8 flex flex-col gap-10">
          {threads.map(({ comment, reply }) => (
            <li key={comment.url}>
              <Comment comment={comment} hasReply={!!reply} />
              {reply && <Reply comment={reply} />}
            </li>
          ))}
        </ul>
      )}

      <a
        href={devtoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="reaction-chip mt-8 inline-flex"
      >
        {commentCount > 1
          ? `Read all ${commentCount} comments and join in on dev.to`
          : commentCount === 1
            ? "Read the comment and join in on dev.to"
            : "Join the discussion on dev.to"}
        <ArrowUpRightIcon size={14} weight="bold" aria-hidden />
      </a>

      {threads.length > 0 && (
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Excerpts quoted from public comments on dev.to, with links to the
          originals. If one is yours and you would like it removed, get in touch
          through the links below.
        </p>
      )}
    </section>
  );
}
