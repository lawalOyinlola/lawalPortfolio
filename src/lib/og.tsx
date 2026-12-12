import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BRAND } from "@/app/constants/brand";

// The share card every index page and document landing page uses. Built once
// per key at build time by src/app/og/[key]/route.tsx. Blog posts, labs and
// projects keep their own covers.

export const OG_SIZE = { width: 1200, height: 630 } as const;

export type OgCard = {
  /** Small line above the title. */
  eyebrow: string;
  title: string;
  subtitle: string;
  /** The page's path, shown top right. */
  path: string;
  /** A short fact for the bottom right, for example "10 published labs". */
  stat?: string;
  /** Security pages use the site's security accent. */
  tone?: "neutral" | "security";
  /** An image under /public, shown at the right (a document's cover). */
  thumbnail?: string;
};

const INK = "#fafafa";
const MUTED = "#8e8e8e";
const SUBTLE = "#a3a3a3";
const RULE = "#1f1f1f";
const GROUND = "#0a0a0a";
// The labs use #be123c on light pages; this lighter rose reads on the dark card.
const ROSE = "#fb7185";

async function font(file: string) {
  return readFile(join(process.cwd(), "src/app/fonts", file));
}

async function publicDataUrl(path: string) {
  const data = await readFile(join(process.cwd(), "public", path));
  return `data:image/png;base64,${data.toString("base64")}`;
}

function Logo({ color }: { color: string }) {
  // public/icons/lawal-logo.svg, cropped to its letters.
  return (
    <svg width="64" height="32" viewBox="40 290 1000 500" fill={color}>
      <path
        fillRule="evenodd"
        d="M538.13 292.31 L1037.26 292.31 L1037.26 787.69 L645.31 787.69 L645.31 680.5 L538.13 680.5 Z M645.31 399.5 L645.31 680.5 L930.08 680.5 L930.08 399.5 Z"
      />
      <rect x="42.74" y="292.32" width="107.18" height="388.19" />
      <rect x="149.92" y="680.5" width="281.01" height="107.18" />
    </svg>
  );
}

export async function renderOgCard(card: OgCard): Promise<ImageResponse> {
  const [regular, semibold] = await Promise.all([
    font("PPMori-Regular.otf"),
    font("PPMori-Semibold.otf"),
  ]);
  const thumbnail = card.thumbnail
    ? await publicDataUrl(card.thumbnail)
    : null;
  const accent = card.tone === "security" ? ROSE : SUBTLE;
  const titleSize = card.title.length > 40 ? 60 : 84;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: GROUND,
          color: INK,
          fontFamily: "PP Mori",
        }}
      >
        {/* Hairline frame, like the site's grid. */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 56, height: 1, background: RULE }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 56, height: 1, background: RULE }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: 56, width: 1, background: RULE }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, right: 56, width: 1, background: RULE }} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            padding: "80px 88px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <Logo color={INK} />
              <div style={{ fontSize: 22, color: MUTED }}>lawaloyinlola.com</div>
            </div>
            <div style={{ fontSize: 22, color: MUTED }}>{card.path}</div>
          </div>

          <div style={{ display: "flex", flex: 1, alignItems: "center", gap: 56 }}>
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <div
                style={{
                  fontSize: 20,
                  color: accent,
                  textTransform: "uppercase",
                  letterSpacing: 4,
                  fontWeight: 600,
                }}
              >
                {card.eyebrow}
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontSize: titleSize,
                  fontWeight: 600,
                  lineHeight: 1.05,
                  letterSpacing: -2,
                }}
              >
                {card.title}
              </div>
              <div
                style={{
                  marginTop: 24,
                  fontSize: 28,
                  lineHeight: 1.4,
                  color: SUBTLE,
                  maxWidth: thumbnail ? 640 : 900,
                }}
              >
                {card.subtitle}
              </div>
            </div>
            {thumbnail && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={thumbnail}
                width={230}
                height={326}
                alt=""
                style={{
                  borderRadius: 6,
                  border: `1px solid ${RULE}`,
                  boxShadow: "0 24px 48px rgba(0,0,0,0.6)",
                }}
              />
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", fontSize: 22 }}>
              <span style={{ fontWeight: 600 }}>{BRAND.name}</span>
              <span style={{ color: MUTED, marginLeft: 12 }}>{BRAND.title}</span>
            </div>
            {card.stat && (
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, color: SUBTLE }}>
                <div style={{ width: 10, height: 10, borderRadius: 5, background: accent }} />
                {card.stat}
              </div>
            )}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "PP Mori", data: regular, weight: 400, style: "normal" },
        { name: "PP Mori", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
