/**
 * The lab portfolio as a graph: the full narrative (Foundation → tracks),
 * declared once so the interactive map on `/security/labs` can render the whole
 * story before every lab's Markdown exists. A node whose `slug` matches a
 * published lab lights up and becomes clickable; the rest read as "planned".
 *
 * Keep this in sync with `content/labs/*.md` slugs. The map treats a node as
 * live purely by whether its `slug` is in the published set — so shipping a
 * lab's `.md` is all it takes to activate its node.
 */

export type LabEnv = "appsec" | "local" | "cloud" | "grc" | "iam";

/**
 * Series are the sections the labs landing page groups into, in this order.
 * A lab joins one by setting `series: "<name>"` in its frontmatter (the name
 * must match exactly). Labs without a series fall to an ungrouped "More" block.
 */
export const LAB_SERIES = [
  {
    name: "AppSec labs · Securing what I build",
    blurb:
      "Security added to software as it is built: scanning and a deploy gate at build time, a WAF at runtime, and an AI feature attacked and then contained, each measured rather than assumed.",
  },
  {
    name: "Local labs · UTM on Apple Silicon",
    blurb:
      "One isolated network on an M-series Mac. A shared foundation, then offensive and defensive tracks that reuse the same boxes.",
  },
  {
    name: "Cloud labs · Azure",
    blurb:
      "The same discipline in the cloud: securing the AI infrastructure companies are actually deploying.",
  },
  {
    name: "The SigKollect programme · GRC and IAM",
    blurb:
      "One fictional payments company in Lagos, run as a security programme: governance and the risk register (GRC), then identity and access (IAM), with every document traced to the evidence before it.",
  },
] as const;

export type LabNode = {
  id: string;
  label: string;
  /** One-line role, shown under the label and in the tooltip. */
  kicker: string;
  /** Matches a `content/labs/<slug>.md` once the lab is published. */
  slug: string;
  env: LabEnv;
  /** Foundation nodes anchor their environment; tracks branch from them. */
  kind: "foundation" | "track";
  /**
   * Short discipline tag shown on the node, for groups that mix disciplines
   * (the SigKollect programme runs GRC and IAM labs on one company).
   */
  track?: string;
};

export type LabEdge = {
  from: string;
  to: string;
  /** A dashed edge is a soft relationship (shared topology), not a hard dependency. */
  soft?: boolean;
};

/**
 * Nodes in reading order. `slug`s for planned labs are the intended final
 * slugs; publishing a lab under that slug activates the node with no code change.
 */
export const LAB_NODES: LabNode[] = [
  {
    id: "cicd",
    label: "CI/CD Pipeline",
    kicker: "Scans, policy, deploy gate",
    slug: "cicd-security-pipeline",
    env: "appsec",
    kind: "foundation",
  },
  {
    id: "waf",
    label: "WAF Runtime",
    kicker: "ModSecurity in front of it",
    slug: "waf-runtime-defence",
    env: "appsec",
    kind: "track",
  },
  {
    id: "litir",
    label: "Litir Triage",
    kicker: "Hostile email, read safely",
    slug: "litir-triage",
    env: "appsec",
    kind: "track",
  },
  {
    id: "aiapp",
    label: "AI Assistant",
    kicker: "Inject it, then contain it",
    slug: "ai-assistant-injection-lab",
    env: "appsec",
    kind: "track",
  },
  {
    id: "foundation",
    label: "Foundation",
    kicker: "UTM, network, Kali setup",
    slug: "apple-silicon-lab-foundation",
    env: "local",
    kind: "foundation",
  },
  {
    id: "pentest",
    label: "Pentest Lab",
    kicker: "Recon to root on a box",
    slug: "building-a-pentest-lab-on-apple-silicon",
    env: "local",
    kind: "track",
  },
  {
    id: "detection",
    label: "Detection & SIEM",
    kicker: "Wazuh, Suricata and FIM",
    slug: "detection-siem-lab",
    env: "local",
    kind: "track",
  },
  {
    id: "phishing",
    label: "Phishing Bridge",
    kicker: "Run it, then detect it",
    slug: "phishing-simulation-lab",
    env: "local",
    kind: "track",
  },
  {
    id: "aisoc",
    label: "AI-Augmented SOC",
    kicker: "Detection, run with AI",
    slug: "ai-augmented-soc",
    env: "local",
    kind: "track",
  },
  {
    id: "cloud-foundation",
    label: "Cloud Foundation",
    kicker: "Azure tenant and logging",
    slug: "azure-lab-foundation",
    env: "cloud",
    kind: "foundation",
  },
  {
    id: "rag",
    label: "RAG Security",
    kicker: "Secure an Azure RAG app",
    slug: "azure-rag-security",
    env: "cloud",
    kind: "track",
  },
  {
    id: "governance",
    label: "Governance",
    kicker: "Charter to regulators",
    slug: "security-governance-from-nothing",
    env: "grc",
    kind: "foundation",
    track: "GRC",
  },
  {
    id: "risk",
    label: "Risk Register",
    kicker: "Evidence to scored risks",
    slug: "sigkollect-risk-register",
    env: "grc",
    kind: "track",
    track: "GRC",
  },
  {
    id: "iam",
    label: "Identity",
    kicker: "Keycloak, joiners to leavers",
    slug: "sigkollect-joiners-movers-leavers",
    env: "iam",
    kind: "track",
    track: "IAM",
  },
  {
    id: "pam",
    label: "Privileged Access",
    kicker: "Admin rights with an end time",
    slug: "sigkollect-privileged-access",
    env: "iam",
    kind: "track",
    track: "IAM",
  },
];

export const LAB_EDGES: LabEdge[] = [
  { from: "cicd", to: "waf" },
  { from: "waf", to: "litir" },
  { from: "litir", to: "aiapp" },
  { from: "foundation", to: "pentest" },
  { from: "foundation", to: "detection" },
  { from: "detection", to: "phishing" },
  { from: "detection", to: "aisoc" },
  { from: "pentest", to: "phishing", soft: true },
  { from: "cloud-foundation", to: "rag" },
  { from: "governance", to: "risk" },
  { from: "risk", to: "iam" },
  { from: "iam", to: "pam" },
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
