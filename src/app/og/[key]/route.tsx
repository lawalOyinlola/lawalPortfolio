import { notFound } from "next/navigation";
import { BRAND } from "@/app/constants/brand";
import { DOCUMENTS } from "@/app/constants/documents";
import { OG_PAGE_KEYS, type OgPageKey } from "@/app/constants/og";
import { getBlogPosts, getLabPosts } from "@/lib/content";
import { renderOgCard, type OgCard } from "@/lib/og";

// Every card is rendered at build time. Any other key is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...OG_PAGE_KEYS.map((key) => ({ key: `${key}.png` })),
    ...DOCUMENTS.map((doc) => ({ key: `document-${doc.slug}.png` })),
  ];
}

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

function pageCard(key: OgPageKey): OgCard {
  const labs = getLabPosts().length;
  const posts = getBlogPosts().length;

  switch (key) {
    case "home":
      return {
        eyebrow: "Portfolio",
        title: BRAND.name,
        subtitle:
          "Builds the product, hardens the systems behind it, and secures the people and process in between.",
        path: "/",
        stat: `${plural(labs, "security lab")} · ${plural(posts, "post")}`,
      };
    case "about":
      return {
        eyebrow: "About",
        title: "About",
        subtitle: BRAND.description,
        path: "/about",
      };
    case "faq":
      return {
        eyebrow: "FAQ",
        title: "Working together",
        subtitle:
          "Engagement models, stack, process, performance and accessibility.",
        path: "/faq",
      };
    case "security":
      return {
        eyebrow: "Security",
        title: "Application security from the builder's side",
        subtitle:
          "Hands-on lab writeups and the method behind them: permission, scope, and a report anyone can act on.",
        path: "/security",
        stat: plural(labs, "published lab"),
        tone: "security",
      };
    case "blog":
      return {
        eyebrow: "Blog",
        title: "Writing",
        subtitle:
          "Software and frontend engineering, performance, accessibility and security, and the communication that holds technical work together.",
        path: "/blog",
        stat: plural(posts, "post"),
      };
    case "labs":
      return {
        eyebrow: "Security labs",
        title: "Labs",
        subtitle:
          "Hands-on security labs on self-hosted environments, with the defensive lesson behind every step.",
        path: "/security/labs",
        stat: plural(labs, "published lab"),
        tone: "security",
      };
  }
}

function cardFor(key: string): OgCard | null {
  const name = key.replace(/\.png$/, "");
  if ((OG_PAGE_KEYS as readonly string[]).includes(name)) {
    return pageCard(name as OgPageKey);
  }
  const doc = DOCUMENTS.find((d) => `document-${d.slug}` === name);
  if (!doc) return null;
  return {
    eyebrow: "Document · PDF",
    title: doc.title,
    subtitle: doc.shareLine,
    path: `/documents/${doc.slug}`,
    stat: `v${doc.version} · ${doc.pages} pages`,
    tone: "security",
    thumbnail: doc.cover,
  };
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ key: string }> },
) {
  const { key } = await params;
  const card = cardFor(key);
  if (!card) notFound();
  return renderOgCard(card);
}
