/**
 * The lab portfolio as transit lines: each series is a line and each lab is a
 * station on it, in build order, declared once so the map on `/security/labs`
 * can show the whole route before every lab's Markdown exists. A station whose
 * `slug` matches a published lab becomes a link; the rest read as "planned".
 *
 * Keep this in sync with `content/labs/*.md` slugs. Shipping a lab's `.md`
 * under the node's slug is all it takes to activate its station. A published
 * lab that also belongs to a second series says so in its frontmatter
 * (`alsoIn`), and the map draws it as an interchange on both lines.
 */

/**
 * Series are the sections the labs landing page groups into, and the lines of
 * the map, in this order. A lab joins one by setting `series: "<name>"` in its
 * frontmatter (the name must match exactly). Labs without a series fall to an
 * ungrouped "More" block. `line` is the short name the map and the "Also in"
 * note use.
 */
export const LAB_SERIES = [
  {
    key: "appsec",
    line: "AppSec",
    name: "AppSec labs · Securing what I build",
    blurb:
      "Security added to software as it is built: scanning and a deploy gate at build time, a WAF at runtime, and an AI feature attacked and then contained, each measured rather than assumed.",
  },
  {
    key: "sigkollect",
    line: "SigKollect programme",
    name: "The SigKollect programme · GRC and IAM",
    blurb:
      "One fictional payments company in Lagos, run as a security programme: governance and the risk register (GRC), then identity and access (IAM), with every document traced to the evidence before it.",
  },
  {
    key: "local",
    line: "Home lab",
    name: "Local labs · UTM on Apple Silicon",
    blurb:
      "One isolated network on an M-series Mac. A shared foundation, then offensive and defensive tracks that reuse the same boxes.",
  },
  {
    key: "cloud",
    line: "Cloud",
    name: "Cloud labs · Azure",
    blurb:
      "The same discipline in the cloud: securing the AI infrastructure companies are actually deploying.",
  },
] as const;

export type LabSeriesKey = (typeof LAB_SERIES)[number]["key"];

/** Full series names: the only values `alsoIn` accepts, and the names a `series` must match to get its own section. */
export const LAB_SERIES_NAMES = LAB_SERIES.map((s) => s.name) as [
  (typeof LAB_SERIES)[number]["name"],
  ...(typeof LAB_SERIES)[number]["name"][],
];

export type LabNode = {
  id: string;
  label: string;
  /** One-line role, shown under the label. */
  kicker: string;
  /** Matches a `content/labs/<slug>.md` once the lab is published. */
  slug: string;
  /** The line the station sits on: its home series. */
  series: LabSeriesKey;
  /**
   * Short discipline tag shown with the kicker, for lines that mix
   * disciplines (the SigKollect programme runs GRC and IAM labs on one company).
   */
  track?: string;
  /**
   * Stations this lab builds on, when that is not simply the one before it on
   * the line. Shown on hover, so a reader can see which labs can be skipped:
   * the Pentest and Detection labs each need only the Foundation.
   */
  needs?: string[];
};

/**
 * Stations in build order, line by line. A station's place on its line is its
 * index among the nodes of that series, the same scale as the frontmatter
 * `order`. `slug`s for planned labs are the intended final slugs; publishing a
 * lab under that slug activates the station with no code change.
 */
export const LAB_NODES: LabNode[] = [
  {
    id: "cicd",
    label: "CI/CD Pipeline",
    kicker: "Scans, policy, deploy gate",
    slug: "cicd-security-pipeline",
    series: "appsec",
  },
  {
    id: "waf",
    label: "WAF Runtime",
    kicker: "ModSecurity in front of it",
    slug: "waf-runtime-defence",
    series: "appsec",
  },
  {
    id: "litir",
    label: "Litir Triage",
    kicker: "Hostile email, read safely",
    slug: "litir-triage",
    series: "appsec",
  },
  {
    id: "aiapp",
    label: "AI Assistant",
    kicker: "Inject it, then contain it",
    slug: "ai-assistant-injection-lab",
    series: "appsec",
  },
  {
    id: "governance",
    label: "Governance",
    kicker: "Charter to regulators",
    slug: "security-governance-from-nothing",
    series: "sigkollect",
    track: "GRC",
  },
  {
    id: "risk",
    label: "Risk Register",
    kicker: "Evidence to scored risks",
    slug: "sigkollect-risk-register",
    series: "sigkollect",
    track: "GRC",
  },
  {
    id: "iam",
    label: "Identity",
    kicker: "Keycloak, joiners to leavers",
    slug: "sigkollect-joiners-movers-leavers",
    series: "sigkollect",
    track: "IAM",
  },
  {
    id: "pam",
    label: "Privileged Access",
    kicker: "Admin rights with an end time",
    slug: "sigkollect-privileged-access",
    series: "sigkollect",
    track: "IAM",
  },
  {
    id: "foundation",
    label: "Foundation",
    kicker: "UTM, network, Kali setup",
    slug: "apple-silicon-lab-foundation",
    series: "local",
  },
  {
    id: "pentest",
    label: "Pentest Lab",
    kicker: "Recon to root on a box",
    slug: "building-a-pentest-lab-on-apple-silicon",
    series: "local",
    needs: ["foundation"],
  },
  {
    id: "detection",
    label: "Detection & SIEM",
    kicker: "Wazuh, Suricata and FIM",
    slug: "detection-siem-lab",
    series: "local",
    needs: ["foundation"],
  },
  {
    id: "phishing",
    label: "Phishing Bridge",
    kicker: "Run it, then detect it",
    slug: "phishing-simulation-lab",
    series: "local",
    needs: ["detection", "pentest"],
  },
  {
    id: "aisoc",
    label: "AI-Augmented SOC",
    kicker: "Detection, run with AI",
    slug: "ai-augmented-soc",
    series: "local",
    needs: ["detection"],
  },
  {
    id: "cloud-foundation",
    label: "Cloud Foundation",
    kicker: "Azure tenant and logging",
    slug: "azure-lab-foundation",
    series: "cloud",
  },
  {
    id: "rag",
    label: "RAG Security",
    kicker: "Secure an Azure RAG app",
    slug: "azure-rag-security",
    series: "cloud",
  },
];

/**
 * The fixed topic list for the labs filter. Each lab sets one or two of these
 * ids in its frontmatter `categories`; the build rejects any other value
 * (src/lib/content.ts). Free-form `tags` stay for search, accent colour and
 * related labs, but only these become filter chips, so the filter stays short
 * as labs are added. A topic with no lab yet is not shown.
 */
export const LAB_TOPIC_IDS = [
  "appsec",
  "offensive",
  "detection",
  "homelab",
  "grc",
  "iam",
  "cloud",
] as const;

export type LabTopic = (typeof LAB_TOPIC_IDS)[number];

export const LAB_TOPIC_LABELS: Record<LabTopic, string> = {
  appsec: "AppSec",
  offensive: "Offensive",
  detection: "Detection",
  homelab: "Homelab",
  grc: "GRC",
  iam: "IAM",
  cloud: "Cloud",
};
