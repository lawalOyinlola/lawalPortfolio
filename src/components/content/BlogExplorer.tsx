"use client";

import { useId, useMemo, useRef, useState } from "react";
import { CaretDownIcon, MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { useHeldHeight } from "@/hooks/useHeldHeight";
import { useUrlPage } from "@/hooks/useUrlPage";
import { getTagColor } from "@/lib/tag-colors";
import Pagination from "./Pagination";
import PostCard, { type PostSummary } from "./PostCard";
import SortControl, { type SortDir, type SortOption } from "./SortControl";

const SORT_OPTIONS: SortOption[] = [
  { key: "date", label: "Date", asc: "Oldest", desc: "Newest", defaultDir: "desc" },
  { key: "title", label: "Title", asc: "A–Z", desc: "Z–A", defaultDir: "asc" },
  {
    key: "read",
    label: "Read time",
    asc: "Shortest",
    desc: "Longest",
    defaultDir: "asc",
  },
];

/**
 * Up to SINGLE_PAGE_MAX posts read as one list with no page controls. Past
 * that, the list splits into pages of PAGE_SIZE.
 */
const SINGLE_PAGE_MAX = 15;
const PAGE_SIZE = 10;

/**
 * Search and tag filtering for the post list.
 *
 * Everything runs against the already-rendered array: the whole blog is a
 * handful of posts, so filtering in memory beats shipping an index or calling
 * out to a search service, and it keeps working with JavaScript disabled right
 * up to the point someone types.
 */
export default function BlogExplorer({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState("");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const { page, goToPage, resetPage } = useUrlPage();
  // Below lg, search, sort and topics fold behind one toggle so the posts
  // start near the top of the screen; from lg up they sit in the sidebar.
  const [filtersOpen, setFiltersOpen] = useState(false);
  const searchId = useId();
  const filtersId = useId();
  const resultsRef = useRef<HTMLDivElement>(null);
  // A short last page keeps the height of a full one, so the page controls
  // stay where they were clicked. A new search, tag or sort is a new list,
  // which may rightly be short.
  const { outerRef: listHoldRef, innerRef: listRef } = useHeldHeight(
    `${query}|${activeTags.join(",")}|${sortKey}|${sortDir}`,
  );

  /**
   * Bring the results back into view after a filter changes.
   *
   * Tied to the discrete actions (a tag, a clear) rather than to the result
   * count: scrolling the page on every keystroke while someone is still typing
   * would fight them for control of the viewport.
   */
  function scrollToResults() {
    const top = resultsRef.current?.getBoundingClientRect().top;
    if (top === undefined || top >= 0) return;
    resultsRef.current?.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag, count]) => ({ tag, count }));
  }, [posts]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return posts.filter((post) => {
      // Union, not intersection: selecting two topics widens the list to posts
      // in either, which matches both the "broaden" intent of a tag chip and
      // the count badge beside it. See the note by the sort handler.
      const matchesTags =
        activeTags.length === 0 ||
        activeTags.some((tag) => post.tags.includes(tag));
      if (!matchesTags) return false;
      if (!needle) return true;
      return (
        post.title.toLowerCase().includes(needle) ||
        post.description.toLowerCase().includes(needle) ||
        post.tags.some((tag) => tag.toLowerCase().includes(needle))
      );
    });
  }, [posts, query, activeTags]);

  const sorted = useMemo(() => {
    const arr = [...results];
    arr.sort((a, b) => {
      let cmp: number;
      if (sortKey === "title") cmp = a.title.localeCompare(b.title);
      else if (sortKey === "read") cmp = a.readingMinutes - b.readingMinutes;
      else cmp = a.dateISO.localeCompare(b.dateISO);
      return sortDir === "asc" ? cmp : -cmp;
    });
    // Pinned posts (featured, plus a Latest post under a week old) sit on top
    // of the default newest-first order, newest first, where the badge says
    // why they are out of date order. Any other sort is literal.
    if (sortKey === "date" && sortDir === "desc") {
      return [
        ...arr.filter((post) => post.pinned),
        ...arr.filter((post) => !post.pinned),
      ];
    }
    return arr;
  }, [results, sortKey, sortDir]);

  const isFiltered = query.trim().length > 0 || activeTags.length > 0;

  const pageSize =
    sorted.length > SINGLE_PAGE_MAX ? PAGE_SIZE : Math.max(sorted.length, 1);
  const pageCount = Math.ceil(sorted.length / pageSize) || 1;
  const currentPage = Math.min(page, pageCount);
  const pageItems = sorted.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  // The default view leads with one post, a size up: the featured one, or the
  // newest. Any search, filter, other sort or later page is a plain list.
  const lead =
    !isFiltered && sortKey === "date" && sortDir === "desc" && currentPage === 1 && pageItems.length > 1
      ? pageItems[0]
      : null;
  const activeCount = activeTags.length + (query.trim() ? 1 : 0);

  function changePage(next: number) {
    goToPage(next);
    scrollToResults();
  }

  function toggleTag(tag: string) {
    setActiveTags((current) =>
      current.includes(tag)
        ? current.filter((t) => t !== tag)
        : [...current, tag],
    );
    resetPage();
    scrollToResults();
  }

  function clearAll() {
    setQuery("");
    setActiveTags([]);
    resetPage();
    scrollToResults();
  }

  // Sort is a preference, not a filter: picking a new field selects it in its
  // natural direction, reselecting the active field reverses it, and clearing
  // the filters leaves it untouched.
  function changeSort(key: string, dir: SortDir) {
    setSortKey(key);
    setSortDir(dir);
    resetPage();
  }

  return (
    <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start lg:gap-14">
      {/* Mirrors the table of contents on a post page: same width, same side,
          same sticky behaviour, so the two pages feel like one system. */}
      <aside className="lg:sticky lg:top-28 lg:order-2 lg:w-76 lg:shrink-0">
        <button
          type="button"
          onClick={() => setFiltersOpen((open) => !open)}
          aria-expanded={filtersOpen}
          aria-controls={filtersId}
          className="flex w-full items-center justify-between gap-4 border-y border-border/40 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary lg:hidden"
        >
          <span>
            Search and filter
            {activeCount > 0 && (
              <span className="ml-2 font-normal tabular-nums text-muted-foreground">
                · {activeCount} on
              </span>
            )}
          </span>
          <CaretDownIcon
            size={12}
            weight="bold"
            aria-hidden
            className={`transition-transform duration-200 ${filtersOpen ? "rotate-180" : ""}`}
          />
        </button>

        <div id={filtersId} className={filtersOpen ? "pt-6 pb-2" : "hidden lg:block"}>
          <label
            htmlFor={searchId}
            className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary"
          >
            Search
          </label>
          <div className="relative mt-3">
            <MagnifyingGlassIcon
              size={15}
              weight="bold"
              aria-hidden
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                resetPage();
              }}
              placeholder="WAF, careers, tooling"
              className="search-field w-full rounded-full border border-border bg-transparent py-2 pl-9 pr-9 text-sm text-primary outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-ring"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  resetPage();
                }}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:text-primary"
              >
                <XIcon size={13} weight="bold" aria-hidden />
              </button>
            )}
          </div>

          {posts.length > 1 && (
            <>
              <h2 className="mt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                Sort
              </h2>
              <SortControl
                options={SORT_OPTIONS}
                sortKey={sortKey}
                sortDir={sortDir}
                onChange={changeSort}
              />
            </>
          )}

          <h2 className="mt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
            Topics
          </h2>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {tags.map(({ tag, count }) => {
              const isActive = activeTags.includes(tag);
              return (
                <li key={tag}>
                  <button
                    type="button"
                    onClick={() => toggleTag(tag)}
                    aria-pressed={isActive}
                    style={{ "--tag": getTagColor(tag) } as React.CSSProperties}
                    className={`tag-filter ${isActive ? "tag-filter-active" : ""}`}
                  >
                    <span aria-hidden className="opacity-55">
                      #
                    </span>
                    {tag}
                    <span className="ml-0.5 tabular-nums opacity-55">
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {isFiltered && (
            <button
              type="button"
              onClick={clearAll}
              className="mt-5 text-[10px] uppercase tracking-widest text-muted-foreground underline underline-offset-4 transition-colors hover:text-primary"
            >
              Clear Filter
              {activeTags.length > 1 && "s"}
            </button>
          )}
        </div>
      </aside>
      <div ref={resultsRef} className="scroll-mt-28 lg:order-1">
        <p
          role="status"
          className="text-xs uppercase tracking-widest text-muted-foreground"
        >
          {/* The header already counts the posts; this only speaks up when a
              filter or a page changes what is shown. */}
          {isFiltered &&
            `${results.length} of ${posts.length} ${posts.length === 1 ? "post" : "posts"}`}
          {pageCount > 1 &&
            `${isFiltered ? " · " : ""}page ${currentPage} of ${pageCount}`}
        </p>

        <div ref={listHoldRef}>
          <div ref={listRef}>
            {results.length > 0 ? (
              <ul className="mt-6 divide-y divide-border/60 border-y border-border/25">
                {pageItems.map((post, index) => (
                  <li key={post.slug}>
                    <PostCard post={post} index={index} lead={post === lead} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-6 border-y border-border/25 py-20 text-center">
                <p className="text-base text-primary">Nothing matches that yet.</p>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Try a looser word, or drop a filter. Everything here is tagged by
                  what it is actually about rather than by what it mentions once.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-6 rounded-full border border-border/40 px-4 py-2 text-xs uppercase tracking-widest text-primary transition-colors hover:border-primary/40 hover:bg-primary/5 active:scale-[0.98]"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>

        <Pagination
          page={currentPage}
          pageCount={pageCount}
          onChange={changePage}
          label="Posts"
        />
      </div>
    </div>
  );
}
