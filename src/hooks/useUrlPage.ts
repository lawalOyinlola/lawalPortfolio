"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

const PARAM = "page";
/** sessionStorage key prefix for the last page seen of each list. */
const STORE_PREFIX = "list-page:";

/**
 * The list's URL with the page the reader last had open in this tab, for a
 * "back to the list" link on an item page. Falls back to the bare path when
 * nothing is stored or storage is blocked.
 */
export function rememberedListHref(path: string) {
  try {
    const page = Number(window.sessionStorage.getItem(STORE_PREFIX + path));
    return Number.isInteger(page) && page > 1 ? `${path}?page=${page}` : path;
  } catch {
    return path;
  }
}

/** Fired after this hook changes the URL; pushState itself fires no event. */
const CHANGE_EVENT = "urlpagechange";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/** The `?page=` value, or 1 when it is missing or not a positive integer. */
function readPage() {
  const raw = new URLSearchParams(window.location.search).get(PARAM);
  const page = raw && /^\d+$/.test(raw) ? Number(raw) : 1;
  return page >= 1 ? page : 1;
}

function writePage(next: number, mode: "push" | "replace") {
  if (next === readPage()) return;
  const url = new URL(window.location.href);
  if (next <= 1) url.searchParams.delete(PARAM);
  else url.searchParams.set(PARAM, String(next));
  const href = `${url.pathname}${url.search}${url.hash}`;
  // Next.js folds native history calls into its router, so no navigation runs.
  if (mode === "push") window.history.pushState(null, "", href);
  else window.history.replaceState(null, "", href);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * The current page of a paginated list, kept in the URL as `?page=`.
 *
 * Opening an item and pressing back returns to the page it was opened from,
 * and a page can be linked to. The prerendered HTML is always page 1 (the
 * server snapshot), so the list still renders without JavaScript; this
 * avoids `useSearchParams`, which would push the list behind a Suspense
 * boundary and out of the initial HTML.
 *
 * - `goToPage` adds a history entry, so back steps through the pages.
 * - `resetPage` replaces the entry: a new search or filter is not a step the
 *   reader expects back to undo.
 *
 * The caller clamps the value to its page count.
 */
export function useUrlPage() {
  const page = useSyncExternalStore(subscribe, readPage, () => 1);
  const goToPage = useCallback((next: number) => writePage(next, "push"), []);
  const resetPage = useCallback(() => writePage(1, "replace"), []);

  // Remember the page for this tab, so the item page's "All labs" or "All
  // writing" link can return to it the way the back button does.
  useEffect(() => {
    try {
      const key = STORE_PREFIX + window.location.pathname;
      if (page > 1) window.sessionStorage.setItem(key, String(page));
      else window.sessionStorage.removeItem(key);
    } catch {
      // Storage blocked (private mode, site data off): the link falls back to page 1.
    }
  }, [page]);

  return { page, goToPage, resetPage };
}
