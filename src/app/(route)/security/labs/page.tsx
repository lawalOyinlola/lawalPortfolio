import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, LAB_NODES, LAB_SERIES } from "@/app/constants";
import { formatPostDate, getLabPosts } from "@/lib/content";
import LabMap, { type LabInterchange } from "@/components/content/LabMap";
import LabTripwire from "@/components/content/LabTripwire";
import LabsExplorer, {
  type LabSummary,
} from "@/components/content/LabsExplorer";
import ContactsRef from "@/components/ContactsRef";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ogImagePath } from "@/app/constants/og";

const title = "Labs";
const description = `Hands-on security lab writeups by ${BRAND.name}: self-hosted environments and retired boxes, each taken end to end from recon to root, with the defensive lesson behind every step.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/security/labs" },
  openGraph: {
    type: "website",
    url: `${BRAND.url}/security/labs`,
    title: `${BRAND.name} | ${title}`,
    description,
    siteName: BRAND.name,
    images: [
      {
        url: ogImagePath("labs"),
        width: 1200,
        height: 630,
        alt: `${BRAND.name} - ${title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} | ${title}`,
    description,
    images: [ogImagePath("labs")],
    creator: BRAND.socials.twitter.username,
  },
};

export default function LabsPage() {
  const posts = getLabPosts();

  const labs: LabSummary[] = posts.map((lab) => ({
    slug: lab.slug,
    title: lab.frontmatter.title,
    description: lab.frontmatter.description,
    platform: lab.frontmatter.platform,
    difficulty: lab.frontmatter.difficulty,
    target: lab.frontmatter.target,
    dateISO: lab.frontmatter.date.toISOString(),
    dateLabel: formatPostDate(lab.frontmatter.date),
    readingMinutes: lab.readingMinutes,
    tags: lab.frontmatter.tags,
    topics: lab.frontmatter.categories,
    tools: lab.frontmatter.tools,
    skills: lab.frontmatter.skills,
    series: lab.frontmatter.series ?? null,
    order: lab.frontmatter.order ?? null,
    alsoIn: lab.frontmatter.alsoIn,
    cover: lab.frontmatter.cover ?? null,
    coverAlt: lab.frontmatter.coverAlt ?? null,
  }));

  const liveSlugs = posts.map((lab) => lab.slug);
  const interchanges: LabInterchange[] = posts.flatMap((lab) =>
    lab.frontmatter.alsoIn.map((entry) => ({ slug: lab.slug, ...entry })),
  );
  const liveCount = LAB_NODES.filter((node) =>
    liveSlugs.includes(node.slug),
  ).length;

  return (
    <article className="min-h-screen relative bg-background z-1">
      <div className="h-24 md:h-32" aria-hidden />

      <div className="wrapper mx-auto">
        <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            as="h1"
            subtitle={
              <>
                <Link href="/security" className="hover:text-primary">
                  Security
                </Link>{" "}
                / Labs
              </>
            }
            title="Labs"
            description="A connected set of security labs, not a pile of one-off writeups. The AppSec labs add security to software as it is built, from the build pipeline to the edge to an AI feature. The home labs share one foundation on a single machine, and each track reuses it to go end to end, from recon to root or from attack to alert. Every step names the control that stops it, and the map shows how they fit together."
            descriptionClassName="max-w-[60ch] text-muted-foreground"
            className="max-w-2xl"
          />
          {/* Hidden on phones, where it would push the map and the labs a
              screen further down. */}
          <LabTripwire className="hidden shrink-0 md:block md:w-96 md:self-end lg:w-lg xl:w-2xl 2xl:w-3xl" />
        </header>

        {labs.length === 0 ? (
          <p className="mt-16 text-sm text-muted-foreground">
            First writeup is on its way.
          </p>
        ) : (
          <>
            {/* The map's legend: how much of it is live, read just above it. */}
            <dl className="mt-14 flex justify-end gap-10 border-b border-border/40 pb-4 text-[11px] uppercase tracking-widest">
              <div className="flex items-baseline gap-3">
                <dt className="text-muted-foreground">Live</dt>
                <dd className="font-mono text-sm tabular-nums text-primary">
                  {String(liveCount).padStart(2, "0")}
                </dd>
              </div>
              <div className="flex items-baseline gap-3">
                <dt className="text-muted-foreground">On the map</dt>
                <dd className="font-mono text-sm tabular-nums text-primary">
                  {String(LAB_NODES.length).padStart(2, "0")}
                </dd>
              </div>
            </dl>
            <LabMap liveSlugs={liveSlugs} interchanges={interchanges} />
            <LabsExplorer labs={labs} series={[...LAB_SERIES]} />
          </>
        )}
      </div>

      <div className="relative bg-background z-10 w-full rounded-b-[2rem] md:rounded-b-[4rem] overflow-hidden">
        <ContactsRef />
      </div>
    </article>
  );
}
