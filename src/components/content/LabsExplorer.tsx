"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { CaretDownIcon, MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { useHeldHeight } from "@/hooks/useHeldHeight";
import { useUrlPage } from "@/hooks/useUrlPage";
import { LAB_TOPIC_IDS, LAB_TOPIC_LABELS, type LabTopic } from "@/app/constants/labs";
import { getTagColor } from "@/lib/tag-colors";
import CoverReveal from "./CoverReveal";
import Pagination from "./Pagination";
import SortControl, { type SortDir, type SortOption } from "./SortControl";

/** Labs per page. The controls stay hidden until the list runs past this. */
const PAGE_SIZE = 6;

/**
 * "Series" is the default: it keeps the grouped, Foundation-first sections.
 * The other fields flatten the labs into a single sorted grid.
 */
const LAB_SORT_OPTIONS: SortOption[] = [
  { key: "series", label: "Series" },
  {
    key: "difficulty",
    label: "Difficulty",
    asc: "Easiest",
    desc: "Hardest",
    defaultDir: "asc",
  },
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

// Named difficulties map to a rank so they sort by effort, not alphabetically
// (Easy → Medium → Hard, not Easy → Hard → Medium). Synonyms share a rank;
// anything unrecognised sorts last.
const DIFFICULTY_RANK: Record<string, number> = {
  easy: 0,
  beginner: 0,
  medium: 1,
  intermediate: 1,
  hard: 2,
  advanced: 2,
  insane: 3,
  expert: 3,
};

function difficultyRank(difficulty: string): number {
  return DIFFICULTY_RANK[difficulty.toLowerCase()] ?? Number.POSITIVE_INFINITY;
}

/** Serializable lab shape passed from the server page. */
export type LabSummary = {
  slug: string;
  title: string;
  description: string;
  platform: string;
  difficulty: string;
  target: string;
  dateISO: string;
  dateLabel: string;
  readingMinutes: number;
  tags: string[];
  /** One or two ids from LAB_TOPIC_IDS: the only values the filter offers. */
  topics: LabTopic[];
  tools: string[];
  skills: string[];
  series: string | null;
  order: number | null;
  /** Second series the lab also shows under, with its place there. */
  alsoIn: { series: string; order: number }[];
  cover: string | null;
  coverAlt: string | null;
};

export type LabSeries = {
  name: string;
  blurb: string;
  /** Short name, used in "Also in". */
  line: string;
};

/**
 * One row of the list. In the grouped view a lab with `alsoIn` appears once
 * per series, so a row is a lab plus the section it is shown under.
 */
type Entry = { lab: LabSummary; section: string | null; order: number };

function LabCard({
  lab,
  index,
  alsoIn = [],
}: {
  lab: LabSummary;
  index: number;
  /** The other series this lab is in, by short name. */
  alsoIn?: string[];
}) {
  const style = {
    ...(lab.tags[0] ? { "--post-accent": getTagColor(lab.tags[0]) } : {}),
    "--i": index,
  } as CSSProperties;

  return (
    <Link
      href={`/security/labs/${lab.slug}`}
      style={style}
      className="post-row group relative flex flex-col gap-5 py-7 pr-1 transition-colors duration-300 md:flex-row md:items-start md:gap-8 md:py-8 md:pl-2"
    >
      {/* Content first in the DOM, so on desktop it reads left of the cover. */}
      <div className="flex flex-1 flex-col gap-2.5">
        <span className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground">
          <span className="rounded-full border border-(--post-accent,#be123c)/30 bg-(--post-accent,#be123c)/5 px-2.5 py-0.5 text-(--post-accent,#be123c)">
            {lab.platform}
          </span>
          <span className="rounded-full border border-border/40 px-2.5 py-0.5">
            {lab.difficulty}
          </span>
          <span aria-hidden>·</span>
          {lab.dateLabel}
          <span aria-hidden>·</span>
          {lab.readingMinutes} min
          {alsoIn.length > 0 && (
            <>
              <span aria-hidden>·</span>
              Also in {alsoIn.join(" and ")}
            </>
          )}
        </span>
        <h3 className="max-w-[48ch] text-xl font-semibold leading-snug text-primary underline-offset-4 group-hover:underline">
          {lab.title}
        </h3>
        <span className="text-xs uppercase tracking-widest text-muted-foreground">
          Target: {lab.target}
        </span>
        <p className="max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
          {lab.description}
        </p>
      </div>

      {lab.cover && (
        <CoverReveal revealKey={lab.cover} className="relative aspect-video w-full shrink-0 self-start overflow-hidden rounded-xl bg-muted ring-1 ring-border/15 md:w-64 lg:w-72">
          <Image
            src={lab.cover}
            alt={lab.coverAlt ?? ""}
            fill
            sizes="(max-width: 768px) 100vw, 288px"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        </CoverReveal>
      )}
    </Link>
  );
}

function Grid({
  entries,
  lineOf,
}: {
  entries: Entry[];
  /** Short series name by full name, for "Also in". */
  lineOf: Map<string, string>;
}) {
  return (
    <ul className="flex flex-col divide-y divide-border/60 border-y border-border/25">
      {entries.map(({ lab, section }, index) => {
        // Under a section, name the lab's other series: its home when shown
        // as a guest, and any `alsoIn` other than this one.
        const others =
          section === null
            ? []
            : [lab.series, ...lab.alsoIn.map((a) => a.series)]
                .filter((name): name is string => !!name && name !== section)
                .map((name) => lineOf.get(name))
                .filter((line): line is string => !!line);
        return (
          <li key={`${lab.slug}|${section ?? ""}`}>
            <LabCard lab={lab} index={index} alsoIn={others} />
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Search, tag filtering and series grouping for the labs list. Mirrors
 * `BlogExplorer`: everything runs in memory over the already-rendered array.
 * Unfiltered, labs read as ordered sections (Foundation → tracks); the moment
 * someone searches or picks a tag, it collapses to a flat relevance grid.
 */
export default function LabsExplorer({
  labs,
  series,
}: {
  labs: LabSummary[];
  series: LabSeries[];
}) {
  const [query, setQuery] = useState("");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState("series");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const { page, goToPage, resetPage } = useUrlPage();
  // Below lg, search, sort and topics fold behind one toggle so the labs
  // start near the top of the screen; from lg up they sit in the sidebar.
  // The same fold as the blog's.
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

  // Filter chips come from the fixed topic list, in its own order, not from
  // the free-form tags: one chip per topic that at least one lab uses.
  const tags = useMemo(() => {
    const counts = new Map<LabTopic, number>();
    for (const lab of labs) {
      for (const topic of lab.topics) {
        counts.set(topic, (counts.get(topic) ?? 0) + 1);
      }
    }
    return LAB_TOPIC_IDS.filter((topic) => counts.has(topic)).map((topic) => ({
      tag: topic,
      count: counts.get(topic) ?? 0,
    }));
  }, [labs]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return labs.filter((lab) => {
      // Union, not intersection: two topics widen the list to labs in either.
      const matchesTags =
        activeTags.length === 0 ||
        activeTags.some((tag) => (lab.topics as string[]).includes(tag));
      if (!matchesTags) return false;
      if (!needle) return true;
      const haystack = [
        lab.title,
        lab.description,
        lab.target,
        lab.platform,
        lab.difficulty,
        ...lab.tags,
        ...lab.topics.map((topic) => LAB_TOPIC_LABELS[topic]),
        ...lab.tools,
        ...lab.skills,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [labs, query, activeTags]);

  const isFiltered = query.trim().length > 0 || activeTags.length > 0;
  const activeCount = activeTags.length + (query.trim() ? 1 : 0);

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

  function changeSort(key: string, dir: SortDir) {
    setSortKey(key);
    setSortDir(dir);
    resetPage();
  }

  function changePage(next: number) {
    goToPage(next);
    scrollToResults();
  }

  // Series rank from the declared order, so a "Series" sort over a filtered set
  // still reads Foundation-first instead of falling back to file order.
  const seriesRank = useMemo(() => {
    const m = new Map<string, number>();
    series.forEach((s, i) => m.set(s.name, i));
    return m;
  }, [series]);

  const sortedResults = useMemo(() => {
    const rankOf = (lab: LabSummary) =>
      lab.series ? (seriesRank.get(lab.series) ?? 99) : 99;
    const arr = [...results];
    arr.sort((a, b) => {
      // Series keeps its declared order regardless of direction: it is the
      // grouped default, not an A↔Z axis.
      if (sortKey === "series") {
        return (
          rankOf(a) - rankOf(b) ||
          (a.order ?? 0) - (b.order ?? 0) ||
          b.dateISO.localeCompare(a.dateISO)
        );
      }
      if (sortKey === "difficulty") {
        const ra = difficultyRank(a.difficulty);
        const rb = difficultyRank(b.difficulty);
        const aKnown = Number.isFinite(ra);
        const bKnown = Number.isFinite(rb);
        // Unknown difficulties sort last in both directions, so reversing to
        // "Hardest first" never floats an unlabelled lab to the top.
        if (aKnown !== bKnown) return aKnown ? -1 : 1;
        // Only the rank comparison follows the direction. Equal rank (and two
        // unknowns) fall back to the series order, never reversed, so the sort
        // never claims one same-rank lab is easier than another.
        if (aKnown && ra !== rb) return sortDir === "asc" ? ra - rb : rb - ra;
        return (a.order ?? 0) - (b.order ?? 0) || a.title.localeCompare(b.title);
      }
      let cmp: number;
      if (sortKey === "title") cmp = a.title.localeCompare(b.title);
      else if (sortKey === "read") cmp = a.readingMinutes - b.readingMinutes;
      else cmp = a.dateISO.localeCompare(b.dateISO);
      return sortDir === "asc" ? cmp : -cmp;
    });
    return arr;
  }, [results, sortKey, sortDir, seriesRank]);

  // The grouped sections are the resting state: only shown when nothing is
  // filtered and the default "Series" sort is active. Any other sort — or any
  // active filter — flattens to a single ordered grid.
  const showGrouped = sortKey === "series" && !isFiltered;

  const lineOf = useMemo(
    () => new Map(series.map((s) => [s.name, s.line])),
    [series],
  );

  // Grouped, a lab with `alsoIn` is listed under each of its series, at its
  // place in each; flat, every lab appears once.
  const entries = useMemo<Entry[]>(() => {
    if (!showGrouped) {
      return sortedResults.map((lab) => ({
        lab,
        section: null,
        order: lab.order ?? 0,
      }));
    }
    const known = new Set(series.map((s) => s.name));
    const list = sortedResults.flatMap((lab) => [
      {
        lab,
        section: lab.series && known.has(lab.series) ? lab.series : null,
        order: lab.order ?? 0,
      },
      ...lab.alsoIn
        .filter((a) => known.has(a.series))
        .map((a) => ({ lab, section: a.series, order: a.order })),
    ]);
    const rank = (section: string | null) =>
      section === null ? 99 : (seriesRank.get(section) ?? 99);
    return list.sort(
      (a, b) =>
        rank(a.section) - rank(b.section) ||
        a.order - b.order ||
        b.lab.dateISO.localeCompare(a.lab.dateISO),
    );
  }, [showGrouped, sortedResults, series, seriesRank]);

  const pageCount = Math.max(1, Math.ceil(entries.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = useMemo(
    () =>
      entries.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [entries, currentPage],
  );

  // Unfiltered view: group the current page by series in declared order,
  // ungrouped labs last. The page is already in series order, so a series that
  // runs across two pages simply continues under the same heading on the next.
  const grouped = useMemo(() => {
    // Only series declared in LAB_SERIES get their own section; a lab tagged
    // with an unknown series still shows up, under "More", rather than
    // silently disappearing from the page. Entries arrive in series order.
    const bySection = new Map<string, Entry[]>();
    const ungrouped: Entry[] = [];
    for (const entry of pageItems) {
      if (entry.section) {
        const arr = bySection.get(entry.section) ?? [];
        arr.push(entry);
        bySection.set(entry.section, arr);
      } else {
        ungrouped.push(entry);
      }
    }
    const sections = series
      .filter((s) => bySection.has(s.name))
      .map((s) => ({ ...s, entries: bySection.get(s.name) ?? [] }));
    return { sections, ungrouped };
  }, [pageItems, series]);


  return (
    <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start lg:gap-14">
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
              placeholder="Wazuh, phishing, UTM"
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

          {labs.length > 1 && (
            <>
              <h2 className="mt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                Sort
              </h2>
              <SortControl
                options={LAB_SORT_OPTIONS}
                sortKey={sortKey}
                sortDir={sortDir}
                onChange={changeSort}
              />
            </>
          )}

          {tags.length > 0 && (
            <>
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
                        style={{ "--tag": getTagColor(tag) } as CSSProperties}
                        className={`tag-filter ${isActive ? "tag-filter-active" : ""}`}
                      >
                        {LAB_TOPIC_LABELS[tag]}
                        <span className="ml-0.5 tabular-nums opacity-55">
                          {count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )}

          {isFiltered && (
            <button
              type="button"
              onClick={clearAll}
              className="mt-5 text-[10px] uppercase tracking-widest text-muted-foreground underline underline-offset-4 transition-colors hover:text-primary"
            >
              Clear filter{activeTags.length > 1 && "s"}
            </button>
          )}
        </div>
      </aside>

      <div ref={resultsRef} className="scroll-mt-28 lg:order-1">
        <p
          role="status"
          className="text-xs uppercase tracking-widest text-muted-foreground"
        >
          {isFiltered
            ? `${results.length} of ${labs.length} ${labs.length === 1 ? "lab" : "labs"}`
            : `${labs.length} ${labs.length === 1 ? "lab" : "labs"}`}
          {pageCount > 1 && ` · page ${currentPage} of ${pageCount}`}
        </p>

        <div ref={listHoldRef}>
          <div ref={listRef}>
            {!showGrouped ? (
              sortedResults.length > 0 ? (
                <div className="mt-6">
                  <Grid entries={pageItems} lineOf={lineOf} />
                </div>
              ) : (
                <div className="mt-6 border-y border-border/25 py-20 text-center">
                  <p className="text-base text-primary">Nothing matches that yet.</p>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    Try a looser word, or drop a filter.
                  </p>
                  <button
                    type="button"
                    onClick={clearAll}
                    className="mt-6 rounded-full border border-border/40 px-4 py-2 text-xs uppercase tracking-widest text-primary transition-colors hover:border-primary/40 hover:bg-primary/5 active:scale-[0.98]"
                  >
                    Clear filters
                  </button>
                </div>
              )
            ) : (
              <div className="mt-6 flex flex-col gap-12">
                {grouped.sections.map((section) => (
                  <section key={section.name} aria-label={section.name}>
                    <div className="mb-4 flex flex-col gap-1">
                      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                        {section.name}
                      </h2>
                      <p className="max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
                        {section.blurb}
                      </p>
                    </div>
                    <Grid entries={section.entries} lineOf={lineOf} />
                  </section>
                ))}

                {grouped.ungrouped.length > 0 && (
                  <section aria-label="More labs">
                    {grouped.sections.length > 0 && (
                      <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                        More
                      </h2>
                    )}
                    <Grid entries={grouped.ungrouped} lineOf={lineOf} />
                  </section>
                )}
              </div>
            )}
          </div>
        </div>

        <Pagination
          page={currentPage}
          pageCount={pageCount}
          onChange={changePage}
          label="Labs"
        />
      </div>
    </div>
  );
}
