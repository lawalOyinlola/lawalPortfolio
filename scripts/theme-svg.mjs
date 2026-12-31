#!/usr/bin/env node
/**
 * Make a diagram SVG follow the site theme, without changing how it looks in
 * light mode.
 *
 * Adds class="dg" to the root, which tells the markdown renderer to inline the
 * file instead of linking it, and a dg-<kind>-<role> class to every element
 * whose colour has to change on a dark page. The original fill and stroke
 * attributes stay, so the file still renders as the light version anywhere CSS
 * cannot reach it: an <img>, GitHub, an editor. globals.css overrides the
 * classes under .dark.
 *
 *   node scripts/theme-svg.mjs public/images/labs/<lab>/*.svg
 *   node scripts/theme-svg.mjs --check public/images/labs/<lab>/*.svg
 *
 * Kinds: t = text fill, f = shape fill, s = stroke, m = arrowhead fill inside a
 * <marker> (kept apart because a navy arrowhead on the page has to lighten
 * while a navy box of the same colour does not). A colour that is neither
 * mapped nor deliberately kept is reported and left alone; add it to ROLES
 * (and a matching rule in globals.css) before relying on the diagram in dark
 * mode. Running it twice changes nothing.
 */

import { readFileSync, writeFileSync } from "node:fs";
import process from "node:process";

// Colours that change on a dark page, by kind. The value is the role name used
// in the class, so every lab shares one set of dark overrides in globals.css.
const ROLES = {
  t: {
    "#1a3c5e": "ink", // headings and labels on the page
    "#555555": "body", // subtitles and body copy on the page
    "#8a6d1a": "gold", // text inside a tinted callout
    "#64748b": "slate", // secondary labels
    "#94a3b8": "faint", // legends and footnotes
    "#333333": "body-strong", // list items on the page or a pale card
    "#b23b3b": "red", // warnings on the page
    "#8a2f2f": "red-deep", // text inside a pale red callout
    "#2e7d46": "green", // section labels on the page
    "#5a4a2a": "brown", // headings on a pale card
    "#777777": "muted", // captions and notes
    "#4a7a4a": "green", // labels inside a pale green panel
    "#1d2b24": "ink", // governance lab: headings and labels
    "#3d4a42": "body", // governance lab: body copy
    "#6b6a5e": "muted", // governance lab: notes and captions
    "#b3362c": "red", // governance lab: warnings and deadlines
  },
  f: {
    "#f5f2e8": "callout", // pale gold callout panel
    "#fdf2f4": "rose-tint", // pale rose highlight panel
    "#fbecec": "rose-tint",
    "#fbf2f1": "rose-tint",
    "#faf7f2": "cream", // pale cards
    "#faf4e6": "cream",
    "#f7f9fb": "mist", // pale blue-grey cards
    "#ffffff": "paper", // white cards drawn on the page
    "#f4f7f1": "green-tint", // pale green panel
    "#e8edf3": "track", // empty bar tracks and the hatch behind them
    "#f1ebdd": "cream", // governance lab: pale boxes and pills
    "#faf7f0": "cream",
    "#1d2b25": "ink-fill", // governance lab: timeline dots, and group fills that colour text
    "#6b6a5e": "muted-text", // governance lab: a group fill that colours its text
  },
  s: {
    "#c8d3e0": "line", // outlines and frames
    "#cbd5e1": "line",
    "#e3e9f1": "line",
    "#2e7d46": "green",
    "#be123c": "rose",
    "#b23b3b": "red",
    "#1a3c5e": "ink", // navy arrows and card outlines on the page
    "#5a4a2a": "brown",
    "#c7a9a9": "red-soft", // outlines inside a red-themed panel
    "#a9c7b5": "green-soft", // outlines inside a green-themed panel
    "#555555": "body", // thin outlines on small labels
    "#4a7a4a": "green",
    "#1d2b24": "ink", // governance lab: connectors and outlines
    "#6b6a5e": "body",
    "#d6cdb8": "line",
    "#3d5a4a": "line",
    "#6f8a78": "line",
    "#b3362c": "red",
    "#ecd7d3": "red-soft",
  },
  m: {
    "#1a3c5e": "ink",
    "#2e7d46": "green",
    "#6b6a5e": "ink",
    "#1d2b24": "ink", // litir triage lab: arrows between slips
  },
};

// Colours that read the same on either page, so they are deliberately left
// unclassed: solid box fills, and the light text that sits on them.
const KEEP = {
  t: ["#ffffff", "#d7e0ec", "#b9c7da", "#ece2cc", "#e2d6bb", "#f3d6d6", "#9fb0c6", "#c99a2e",
    "#f1ebdd", "#d6cdb8", "#f6dcd8", "#1a2620",
    "#2b2620", "#a3302a", // joiners/movers/leavers lab: ink and stamp on manila cards
    "#232046", "#f3e6c4", // privileged access lab: indigo and cream on key tags
    "#2c2f73", "#3a3a52", "#2f6b3a", "#8a5a12"], // litir triage lab: indigo ink, stamps and LIVE tags on sorting slips
  f: ["#1a3c5e", "#2e7d46", "#5a4a2a", "#c99a2e", "#b23b3b", "none", "url(#hatch)",
    "#1d2b24", "#3d5a4a", "#6f8a78", "#b9c8b9", "#e3e9dc", "#b3362c",
    "#e9d9a8", "#2f6b6a", "#2b2620", // joiners/movers/leavers lab: manila cards, teal tabs
    "#232046", "#f3d6d6", // privileged access lab: indigo tags, the hatch over an overrun
    "#f6efdd"], // litir triage lab: sorting slips
  s: ["#c99a2e", "#3b5a7a", "none", "#b89a55", "#a3302a",
    "#2c2f73", "#d9cdb0", "#2f6b3a", "#8a5a12"], // litir triage lab: slip outlines, rules, stamps and LIVE tags
  m: ["#b23b3b", "#c99a2e", "#b3362c"],
};

const TEXT = new Set(["text", "tspan"]);
const SHAPES = new Set(["rect", "circle", "ellipse", "path", "line", "polyline", "polygon", "g"]);

const args = process.argv.slice(2);
const check = args.includes("--check");
const files = args.filter((a) => !a.startsWith("--"));
if (files.length === 0) {
  console.error("Usage: node scripts/theme-svg.mjs [--check] <file.svg>...");
  process.exit(1);
}

// Attributes are read with either quote style: a hand-edited SVG may use single
// quotes, and a colour the reader could not see would be left unthemed with no
// "unmapped" warning, which is the one failure this tool must not have.
function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`));
  return m ? (m[1] ?? m[2]).trim().toLowerCase() : null;
}

// A fill or stroke set through the style attribute, which wins over the
// presentation attribute in the cascade. Read here too, so a colour hidden in
// an inline style is themed and cannot slip past --check unhandled.
function styleColour(tag, prop) {
  const style = attr(tag, "style");
  if (!style) return null;
  // The last declaration wins in the cascade, so a repeated property resolves
  // to its final value, the same colour the browser would paint.
  const matches = [...style.matchAll(new RegExp(`(?:^|;)\\s*${prop}\\s*:\\s*([^;]+)`, "g"))];
  return matches.length ? matches[matches.length - 1][1].trim().toLowerCase() : null;
}

// Move a mapped colour out of the style attribute onto the matching
// presentation attribute. An inline style out-specifies the theme class, so the
// dark override would never apply while the colour stays in style; the
// presentation attribute still carries the light value anywhere CSS cannot
// reach. Unrelated declarations and their casing are left as they were.
function relocateStyleColour(tag, prop, colour) {
  const m = tag.match(/\sstyle=(?:"([^"]*)"|'([^']*)')/);
  if (m) {
    const kept = (m[1] ?? m[2])
      .split(";")
      .map((d) => d.trim())
      .filter(Boolean)
      .filter((d) => !new RegExp(`^${prop}\\s*:`, "i").test(d));
    tag = kept.length
      ? tag.replace(m[0], ` style="${kept.join("; ")}"`)
      : tag.replace(m[0], "");
  }
  const attrRe = new RegExp(`(\\s${prop}=)(?:"[^"]*"|'[^']*')`);
  return attrRe.test(tag)
    ? tag.replace(attrRe, `$1"${colour}"`)
    : tag.replace(/^<(\w+)/, `<$1 ${prop}="${colour}"`);
}

function addClasses(tag, classes, staleKinds = []) {
  const existing = tag.match(/\sclass=(?:"([^"]*)"|'([^']*)')/);
  const have = existing ? (existing[1] ?? existing[2]).split(/\s+/).filter(Boolean) : [];

  // Drop any generated class for the kinds we are re-evaluating, so a colour
  // that changed (or now maps to KEEP) does not leave its old dg-* class
  // behind. Unrelated classes, and generated classes for other kinds, stay.
  const stale = staleKinds.map((k) => `dg-${k}-`);
  const kept = have.filter((c) => !stale.some((p) => c.startsWith(p)));
  const merged = [...kept, ...classes.filter((c) => !kept.includes(c))];

  // Unchanged: leave the tag byte-for-byte so --check and idempotency hold.
  if (merged.join(" ") === have.join(" ")) return tag;
  // Everything was stale and nothing replaces it: drop the class attribute.
  if (merged.length === 0) return tag.replace(existing[0], "");
  if (existing) return tag.replace(existing[0], ` class="${merged.join(" ")}"`);
  // Insert straight after the tag name so the attribute order stays readable.
  return tag.replace(/^<(\w+)/, `<$1 class="${merged.join(" ")}"`);
}

let problems = 0;

for (const file of files) {
  const src = readFileSync(file, "utf8");
  const unmapped = new Set();

  // Arrowheads are tagged as kind m, so record where each <marker> sits first.
  const markers = [...src.matchAll(/<marker\b[\s\S]*?<\/marker>/g)].map((m) => [
    m.index,
    m.index + m[0].length,
  ]);
  const inMarker = (offset) => markers.some(([start, end]) => offset > start && offset < end);

  const out = src.replace(/<(\w+)\b[^>]*>/g, (tag, name, offset) => {
    if (name === "svg") return addClasses(tag, ["dg"]);
    const isText = TEXT.has(name);
    if (!isText && !SHAPES.has(name)) return tag;

    const classes = [];
    const relocations = [];
    const fillKind = isText ? "t" : inMarker(offset) ? "m" : "f";
    for (const [kind, prop] of [
      [fillKind, "fill"],
      ["s", "stroke"],
    ]) {
      const styled = styleColour(tag, prop);
      const colour = styled ?? attr(tag, prop);
      if (!colour) continue;
      const role = ROLES[kind][colour];
      if (role) {
        classes.push(`dg-${kind}-${role}`);
        // A mapped colour set through the style attribute has to move onto the
        // presentation attribute, or its specificity beats the theme class.
        if (styled !== null) relocations.push([prop, colour]);
      } else if (!KEEP[kind].includes(colour)) {
        unmapped.add(`${kind} ${colour}`);
      }
    }
    // Decisions above read the original tag; apply any relocations first, then
    // the classes (passing the kinds evaluated so stale ones are cleared).
    let result = tag;
    for (const [prop, colour] of relocations) {
      result = relocateStyleColour(result, prop, colour);
    }
    return addClasses(result, classes, [fillKind, "s"]);
  });

  for (const u of unmapped) {
    console.error(`unmapped ${u}  in ${file}`);
    problems += 1;
  }

  if (check) {
    console.log(`${out === src ? "themed  " : "needs run"} ${file}`);
    if (out !== src) problems += 1;
  } else if (out !== src) {
    writeFileSync(file, out);
    console.log(`themed   ${file}`);
  } else {
    console.log(`unchanged ${file}`);
  }
}

process.exit(problems ? 1 : 0);
