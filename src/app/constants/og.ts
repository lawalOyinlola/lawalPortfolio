// Share cards built by src/app/og/[key]/route.tsx. A page's metadata points at
// ogImagePath(key); the route renders the card at build time.

export const OG_PAGE_KEYS = [
  "home",
  "about",
  "faq",
  "security",
  "blog",
  "labs",
] as const;

export type OgPageKey = (typeof OG_PAGE_KEYS)[number];

export function ogImagePath(key: OgPageKey): string {
  return `/og/${key}.png`;
}

export function ogDocumentImagePath(slug: string): string {
  return `/og/document-${slug}.png`;
}
