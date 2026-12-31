import Link from "next/link";
import type { CSSProperties } from "react";
import {
  LAB_NODES,
  LAB_SERIES,
  type LabNode,
  type LabSeriesKey,
} from "@/app/constants";

/**
 * The labs map on `/security/labs`, drawn as transit lines.
 *
 * Each series is a line and each lab a station on it, in build order. A lab
 * that belongs to two series (frontmatter `alsoIn`) is an interchange: one
 * station on both lines, at the same column, joined by a capsule when the two
 * lines sit next to each other. Columns are computed from the data, so a new
 * lab or interchange needs no layout edit.
 *
 * A server component: published stations are real links, so the map works
 * without JavaScript. Hover and focus light a line and dim the others through
 * CSS `:has()` rules in globals.css (`.lab-map`), which also hold the four line
 * colours for light and dark.
 *
 * At `lg` and up the lines run across; below it each line turns vertical, so
 * nothing scrolls sideways on a phone.
 */

/** A published lab's place on a second line, from its frontmatter. */
export type LabInterchange = {
  slug: string;
  /** The full series name, as written in `alsoIn`. */
  series: string;
  order: number;
};

type SeriesInfo = (typeof LAB_SERIES)[number];

type Station = {
  node: LabNode;
  live: boolean;
  /** Every line this station sits on, its home line first. */
  lines: LabSeriesKey[];
  /** Grid column, from 0. */
  col: number;
};

type Line = {
  series: SeriesInfo;
  stations: Station[];
  /** Labels sit above the line when the line below shares an interchange. */
  labelsAbove: boolean;
  /** The next line shares a capsule with this one, so the gap stays short. */
  pairedWithNext: boolean;
};

const lineVar = (key: LabSeriesKey) =>
  ({ "--line": `var(--line-${key})` }) as CSSProperties;

function buildLines(liveSlugs: string[], interchanges: LabInterchange[]) {
  const live = new Set(liveSlugs);
  const keyOf = new Map(LAB_SERIES.map((s) => [s.name as string, s.key]));

  // Only published labs carry frontmatter, so a planned lab becomes an
  // interchange the day it is built, not before.
  const extra = interchanges
    .map((x) => ({
      node: LAB_NODES.find((n) => n.slug === x.slug),
      line: keyOf.get(x.series),
      order: x.order,
    }))
    .filter(
      (x): x is { node: LabNode; line: LabSeriesKey; order: number } =>
        !!x.node && !!x.line && x.line !== x.node.series,
    );

  const alsoOn = new Map<string, LabSeriesKey[]>();
  for (const x of extra) {
    alsoOn.set(x.node.id, [...(alsoOn.get(x.node.id) ?? []), x.line]);
  }

  // Place on each line: home stations by declared order, interchanges by
  // their `alsoIn` order (the same scale), then index them.
  const index = new Map<string, number>(); // `${line}:${nodeId}` -> index
  const ordered = LAB_SERIES.map((series) => {
    const home = LAB_NODES.filter((n) => n.series === series.key).map(
      (node, i) => ({ node, order: i }),
    );
    const visiting = extra
      .filter((x) => x.line === series.key)
      .map((x) => ({ node: x.node, order: x.order }));
    const all = [...home, ...visiting].sort((a, b) => a.order - b.order);
    all.forEach((s, i) => index.set(`${series.key}:${s.node.id}`, i));
    return { series, nodes: all.map((s) => s.node) };
  });

  // Every line starts in the first column. Where an interchange sits further
  // along one line than the other, the shorter line is stretched: its
  // stations up to the interchange spread evenly over the extra columns, and
  // the stations after it move along by the same amount. So AppSec's first
  // three labs spread across five columns to meet the SigKollect programme at
  // lab 4, rather than the line starting part way across.
  const cols = new Map<LabSeriesKey, number[]>(
    ordered.map(({ series, nodes }) => [series.key, nodes.map((_, i) => i)]),
  );
  const stretch = (line: LabSeriesKey, at: number, target: number) => {
    const c = cols.get(line)!;
    const from = c[at];
    const shift = target - from;
    cols.set(
      line,
      c.map((col, i) =>
        i <= at
          ? at === 0
            ? col + shift
            : Math.round((col * target) / from)
          : col + shift,
      ),
    );
  };
  for (const x of extra) {
    const a = x.node.series;
    const b = x.line;
    const atA = index.get(`${a}:${x.node.id}`)!;
    const atB = index.get(`${b}:${x.node.id}`)!;
    const colA = cols.get(a)![atA];
    const colB = cols.get(b)![atB];
    if (colA < colB) stretch(a, atA, colB);
    else if (colB < colA) stretch(b, atB, colA);
  }

  const lines: Line[] = ordered
    .filter((l) => l.nodes.length > 0)
    .map(({ series, nodes }) => ({
      series,
      stations: nodes.map((node, i) => ({
        node,
        live: live.has(node.slug),
        lines: [node.series, ...(alsoOn.get(node.id) ?? [])],
        col: cols.get(series.key)![i],
      })),
      labelsAbove: false,
      pairedWithNext: false,
    }));

  lines.forEach((line, i) => {
    const next = lines[i + 1];
    if (!next) return;
    const shared = line.stations.some((s) =>
      s.lines.includes(next.series.key),
    );
    if (shared) {
      line.labelsAbove = true;
      line.pairedWithNext = true;
    }
  });

  const columns = Math.max(
    ...lines.flatMap((l) => l.stations.map((s) => s.col + 1)),
  );
  return { lines, columns };
}

const seriesLine = (key: LabSeriesKey) =>
  LAB_SERIES.find((s) => s.key === key)!.line;

function Kicker({ node }: { node: LabNode }) {
  return (
    <span className="mt-0.5 block text-[11.5px] leading-snug text-(--map-muted)">
      {node.track && (
        <span className="font-semibold tracking-wider">{node.track} · </span>
      )}
      {node.kicker}
    </span>
  );
}

/** Filled dot, hollow ring, or the interchange ring. */
function Marker({
  station,
  size = "h-3.5 w-3.5",
}: {
  station: Station;
  size?: string;
}) {
  if (station.lines.length > 1) {
    return (
      <span
        className={`${size} relative z-10 block rounded-full border-[3px] border-primary bg-background`}
      />
    );
  }
  return station.live ? (
    <span
      className={`${size} relative z-10 block rounded-full bg-(--line) ring-[3px] ring-background`}
    />
  ) : (
    <span
      className={`${size} relative z-10 block rounded-full border-[2.5px] border-(--line) bg-background`}
    />
  );
}

/** What a screen reader hears for a station: name, role, lines, status. */
function stationLabel(station: Station, on: LabSeriesKey = station.node.series) {
  const { label, kicker, track } = station.node;
  const also = station.lines.filter((l) => l !== on).map(seriesLine);
  return [
    label,
    track ? `${track}: ${kicker}` : kicker,
    also.length ? `Also on the ${also.join(" and ")} line` : null,
    buildsOn(station.node),
    station.live ? "View lab" : "Coming soon",
  ]
    .filter(Boolean)
    .join(". ");
}

/** "Builds on Detection & SIEM and Pentest Lab", from `needs`. */
function buildsOn(node: LabNode) {
  const names = (node.needs ?? [])
    .map((id) => LAB_NODES.find((n) => n.id === id)?.label)
    .filter(Boolean);
  return names.length ? `Builds on ${names.join(" and ")}` : null;
}

/**
 * Shown above a station on hover or keyboard focus: what clicking does, and
 * what the lab builds on. Visual only; the link's label already says both.
 */
function Tip({ station }: { station: Station }) {
  const builds = buildsOn(station.node);
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-1.5 w-max max-w-56 -translate-x-1/2 rounded-md border border-border/60 bg-background px-2.5 py-1.5 text-center text-[11px] leading-snug opacity-0 shadow-sm transition-opacity duration-150 ease-out group-hover/st:opacity-100 group-focus-visible/st:opacity-100 motion-reduce:transition-none"
    >
      <span
        className={`block font-semibold ${station.live ? "text-primary" : "text-(--map-muted)"}`}
      >
        {station.live ? "View lab →" : "Coming soon"}
      </span>
      {builds && <span className="block text-(--map-muted)">{builds}</span>}
    </span>
  );
}

/* ---------------------------------------------------------------- desktop */

function Segment({
  dashed,
  side,
  short = false,
}: {
  dashed: boolean;
  side: "in" | "out";
  /** Stop at the capsule's edge instead of the station's centre. */
  short?: boolean;
}) {
  return (
    <span
      aria-hidden
      className={`absolute top-1/2 h-0 -translate-y-1/2 border-t-[3px] border-(--line) ${
        dashed ? "border-dashed" : "border-solid"
      } ${side === "in" ? "left-0" : "right-0"}`}
      style={
        side === "in"
          ? { right: short ? "calc(50% + 0.625rem)" : "50%" }
          : { left: short ? "calc(50% + 0.625rem)" : "50%" }
      }
    />
  );
}

function DesktopLine({
  line,
  columns,
  capsuleBelow,
}: {
  line: Line;
  columns: number;
  /** Station ids drawn as a capsule reaching down to the next line. */
  capsuleBelow: Set<string>;
}) {
  const { series, stations, labelsAbove } = line;
  const first = stations[0].col;
  const allPlanned = stations.every((s) => !s.live);

  return (
    <div
      className="grid"
      style={{
        gridTemplateColumns: `12rem repeat(${columns}, minmax(0, 1fr))`,
        ...lineVar(series.key),
      }}
    >
      {/* The line's name sits just before its first station. */}
      <p
        data-line={series.key}
        data-lights={series.key}
        className={`lab-map-dim flex justify-end pr-3 text-[13px] font-bold uppercase tracking-[0.14em] text-primary ${
          labelsAbove ? "items-end" : "items-start"
        }`}
        style={{ gridColumnStart: first + 1, gridRowStart: 1 }}
      >
        <span className="flex min-h-4 flex-wrap items-center justify-end gap-x-2 text-right leading-4">
          {series.line}
          {allPlanned && (
            <span className="font-normal normal-case tracking-normal text-(--map-muted)">
              planned
            </span>
          )}
        </span>
      </p>

      <ol role="list" aria-label={`${series.line} line`} className="contents">
        {/* Track through empty columns, where a stretched line runs on
            between two stations. Drawn only, never read out. */}
        {stations.slice(1).flatMap((station, i) => {
          const from = stations[i].col;
          return Array.from(
            { length: station.col - from - 1 },
            (_, k) => from + 1 + k,
          ).map((col) => (
            <li
              key={`run-${col}`}
              role="presentation"
              aria-hidden
              data-line={series.key}
              className={`lab-map-dim flex h-full flex-col ${
                labelsAbove ? "justify-end" : "justify-start"
              }`}
              style={{ gridColumnStart: col + 2, gridRowStart: 1 }}
            >
              <span className="relative block h-4">
                <span
                  className={`absolute inset-x-0 top-1/2 h-0 -translate-y-1/2 border-t-[3px] border-(--line) ${
                    station.live ? "border-solid" : "border-dashed"
                  }`}
                />
              </span>
            </li>
          ));
        })}
        {stations.map((station, i) => {
          const prev = stations[i - 1];
          const next = stations[i + 1];
          const interchange = station.lines.length > 1;
          const isHome = station.node.series === series.key;
          // The second appearance of an interchange is drawn, not labelled:
          // the capsule from the line above already names and links it.
          const silent = interchange && !isHome && !labelsAbove;
          const capsule = capsuleBelow.has(station.node.id);

          const track = (
            <span aria-hidden className="relative flex h-4 items-center justify-center">
              {prev && (
                <Segment side="in" dashed={!station.live} short={silent} />
              )}
              {next && (
                <Segment side="out" dashed={!next.live} short={silent} />
              )}
              {capsule ? (
                <span
                  className="absolute left-1/2 z-10 w-5 -translate-x-1/2 rounded-full border-[3px] border-primary bg-background"
                  style={{
                    top: "-0.125rem",
                    height: "calc(2.25rem + var(--pair-gap))",
                  }}
                />
              ) : silent ? null : (
                <Marker station={station} />
              )}
            </span>
          );

          const label = silent ? null : (
            <span className={`block px-1.5 text-center ${labelsAbove ? "pb-2.5" : "pt-2.5"}`}>
              <span
                className={`lab-map-title block text-[13px] font-semibold leading-snug underline-offset-4 ${
                  station.live ? "text-primary" : "text-(--map-muted)"
                }`}
              >
                {station.node.label}
              </span>
              <Kicker node={station.node} />
            </span>
          );

          const tip = silent ? null : <Tip station={station} />;
          const body = labelsAbove ? (
            <>
              {tip}
              {label}
              {track}
            </>
          ) : (
            <>
              {tip}
              {track}
              {label}
            </>
          );

          const cell = `relative flex h-full flex-col ${
            labelsAbove ? "justify-end" : "justify-start"
          }`;

          return (
            <li
              key={station.node.id}
              role="listitem"
              data-line={station.lines.join(" ")}
              className={`lab-map-dim ${cell}`}
              style={{ gridColumnStart: station.col + 2, gridRowStart: 1 }}
            >
              {station.live && !silent ? (
                <Link
                  href={`/security/labs/${station.node.slug}`}
                  aria-label={stationLabel(station)}
                  data-lights={station.lines.join(" ")}
                  className={`group/st ${cell} rounded-md outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary [&:hover_.lab-map-title]:underline`}
                >
                  {body}
                </Link>
              ) : silent ? (
                <span aria-hidden className={cell}>
                  {body}
                </span>
              ) : (
                <span className={`group/st ${cell}`}>
                  <span className="sr-only">{stationLabel(station)}</span>
                  <span aria-hidden className={cell}>
                    {body}
                  </span>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ phone */

function PhoneLine({ line }: { line: Line }) {
  const { series, stations } = line;
  const allPlanned = stations.every((s) => !s.live);
  return (
    <section style={lineVar(series.key)} aria-label={`${series.line} line`}>
      <p className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.14em] text-primary">
        <span aria-hidden className="h-[3px] w-5 rounded-full bg-(--line)" />
        {series.line}
        {allPlanned && (
          <span className="font-normal normal-case tracking-normal text-(--map-muted)">
            planned
          </span>
        )}
      </p>
      <ol role="list" className="mt-3">
        {stations.map((station, i) => {
          const prev = stations[i - 1];
          const next = stations[i + 1];
          const others = station.lines.filter((l) => l !== series.key);
          const inner = (
            <>
              <span aria-hidden className="relative flex w-5 shrink-0 justify-center">
                {prev && (
                  <span
                    className={`absolute top-0 h-[0.8125rem] w-0 border-l-[3px] border-(--line) ${
                      station.live ? "border-solid" : "border-dashed"
                    }`}
                  />
                )}
                {next && (
                  <span
                    className={`absolute top-[0.8125rem] bottom-0 w-0 border-l-[3px] border-(--line) ${
                      next.live ? "border-solid" : "border-dashed"
                    }`}
                  />
                )}
                <span className="mt-1.5">
                  <Marker station={station} />
                </span>
              </span>
              <span className="block pb-4">
                <span
                  className={`lab-map-title block text-sm font-semibold leading-snug ${
                    station.live ? "text-primary" : "text-(--map-muted)"
                  }`}
                >
                  {station.node.label}
                </span>
                <Kicker node={station.node} />
                {!station.live && (
                  <span className="mt-1 block text-xs text-(--map-muted)">
                    Coming soon
                  </span>
                )}
                {others.length > 0 && (
                  <span className="mt-1 block text-xs text-(--map-muted)">
                    Also on the {others.map(seriesLine).join(" and ")} line
                  </span>
                )}
              </span>
            </>
          );
          return (
            <li key={station.node.id} role="listitem">
              {station.live ? (
                <Link
                  href={`/security/labs/${station.node.slug}`}
                  aria-label={stationLabel(station, series.key)}
                  className="flex gap-3 rounded-md outline-offset-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-primary [&:hover_.lab-map-title]:underline"
                >
                  {inner}
                </Link>
              ) : (
                <div className="flex gap-3">
                  <span className="sr-only">{stationLabel(station, series.key)}</span>
                  <span aria-hidden className="contents">
                    {inner}
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ----------------------------------------------------------------- figure */

export default function LabMap({
  liveSlugs,
  interchanges = [],
}: {
  liveSlugs: string[];
  interchanges?: LabInterchange[];
}) {
  const { lines, columns } = buildLines(liveSlugs, interchanges);

  // A capsule joins an interchange's two stations when its lines are
  // neighbours; it hangs from the upper line's station.
  const capsules = lines.map((line, i) => {
    const next = lines[i + 1];
    return new Set(
      next
        ? line.stations
            .filter((s) => s.lines.includes(next.series.key))
            .map((s) => s.node.id)
        : [],
    );
  });

  const interchangeNames = lines
    .flatMap((l) => l.stations)
    .filter(
      (s, i, all) =>
        s.lines.length > 1 &&
        all.findIndex((t) => t.node.id === s.node.id) === i,
    )
    .map(
      (s) =>
        `${s.node.label} is an interchange on the ${s.lines.map(seriesLine).join(" and ")} lines.`,
    );

  return (
    <figure className="lab-map mt-5 mb-10 border-y border-border/25 pt-14 pb-8 sm:pb-10">
      <figcaption className="sr-only">
        The labs as {lines.length} lines, one per series:{" "}
        {lines.map((l) => l.series.line).join(", ")}. Each station is a lab, in
        build order. Published labs are links; the rest are planned.{" "}
        {interchangeNames.join(" ")}
      </figcaption>

      {/* Across, from lg up. */}
      <div className="hidden flex-col lg:flex">
        {lines.map((line, i) => (
          <div
            key={line.series.key}
            style={
              line.pairedWithNext
                ? { marginBottom: "var(--pair-gap)" }
                : i < lines.length - 1
                  ? { marginBottom: "3.5rem" }
                  : undefined
            }
          >
            <DesktopLine
              line={line}
              columns={columns}
              capsuleBelow={capsules[i]}
            />
          </div>
        ))}
      </div>

      {/* Down, below lg: one line per column on a tablet, stacked on a phone. */}
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:hidden">
        {lines.map((line) => (
          <PhoneLine key={line.series.key} line={line} />
        ))}
      </div>

      {/* Legend */}
      <div
        aria-hidden
        className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-(--map-muted)"
      >
        <span className="flex items-center gap-2">
          <span className="block h-3 w-3 rounded-full bg-primary" />
          Published
        </span>
        <span className="flex items-center gap-2">
          <span className="block h-3 w-3 rounded-full border-2 border-(--map-muted)" />
          Planned
        </span>
        <span className="flex items-center gap-2">
          <span className="block h-5 w-3 rounded-full border-[2.5px] border-primary" />
          Interchange: one lab in two series
        </span>
      </div>
    </figure>
  );
}
