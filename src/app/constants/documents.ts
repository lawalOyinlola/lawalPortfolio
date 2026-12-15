// Documents published on the site as PDFs. A PDF cannot carry Open Graph tags,
// so each document gets a landing page at /documents/<slug> with its own share
// card. Share that page, not the PDF link.

export type DocumentVersion = {
  version: string;
  date: string;
  note: string;
};

export type DocumentPart = {
  number: string;
  title: string;
  question: string;
};

export type SiteDocument = {
  slug: string;
  title: string;
  /** The page's meta description and intro. */
  summary: string;
  /** One short line for the share card. */
  shareLine: string;
  /** The PDF under /public. */
  file: string;
  version: string;
  /** ISO date of the current version. */
  date: string;
  pages: number;
  sizeLabel: string;
  /** Page 1 of the PDF as an image, under /public. */
  cover: string;
  coverAlt: string;
  labSlug: string;
  /** The editable sources (Markdown and DOCX) and the case study. */
  sourceHref: string;
  parts: DocumentPart[];
  history: DocumentVersion[];
};

export const DOCUMENTS: SiteDocument[] = [
  {
    slug: "sigkollect-governance-pack",
    title: "SigKollect Information Security Governance Pack",
    summary:
      "Ten governance documents for a fictional payments company in Lagos: a gap analysis, a charter, a RACI, a risk appetite, a framework choice, a meeting cadence, KPIs, an AI use policy and a regulatory assessment.",
    shareLine:
      "Ten governance documents for a fictional payments company in Lagos.",
    file: "/files/sigkollect-governance-pack-v1.2.pdf",
    version: "1.2",
    date: "2026-12-11",
    pages: 44,
    sizeLabel: "1.4 MB",
    cover: "/images/documents/sigkollect-governance-pack/cover.png",
    coverAlt:
      "Cover of the SigKollect Information Security Governance Pack: SigKollect Limited, a worn red stamp reading Fictional, lab exercise, and a document control table for version 1.2, 11 December 2026, issued for approval, prepared by Lawal Oyinlola of IAM LAWAL Ltd for the CEO and the Board of Directors.",
    labSlug: "security-governance-from-nothing",
    sourceHref:
      "https://github.com/lawalOyinlola/cybersecurity-portfolio/tree/main/labs/sigkollect-governance",
    parts: [
      { number: "00", title: "Company context", question: "Who is this company, and what has already gone wrong?" },
      { number: "01", title: "Governance gap analysis", question: "What governance is missing today, and what comes first?" },
      { number: "02", title: "Information security governance charter", question: "Who authorises the programme, who runs it, and what must it achieve by when?" },
      { number: "03", title: "Security RACI matrix", question: "Who does each security activity, who owns it, and who is asked or told?" },
      { number: "04", title: "Risk appetite statement", question: "How much risk will the company accept, of which kind, and who may accept it?" },
      { number: "05", title: "Framework selection", question: "Which standard does the programme follow, and why that one?" },
      { number: "06", title: "Governance cadence and board reporting", question: "Which meetings take which decisions, and what cannot wait for a meeting?" },
      { number: "07", title: "Governance KPIs", question: "How will anyone know the programme is working?" },
      { number: "08", title: "AI use policy", question: "What may staff do with AI tools, and with which data?" },
      { number: "09", title: "Regulatory applicability assessment", question: "Which laws and standards actually apply?" },
    ],
    history: [
      { version: "1.0", date: "2026-11-25", note: "First issue of the pack." },
      {
        version: "1.1",
        date: "2026-11-27",
        note: "Breach notification after the review rounds, the CBN framework read strictly for incident reporting, and consistency fixes across documents 0, 1 and 5.",
      },
      {
        version: "1.2",
        date: "2026-12-11",
        note: "Measure 10: the essentials module is due before access to customer data, and no later than the end of the first week.",
      },
    ],
  },
];

export function getDocument(slug: string): SiteDocument | undefined {
  return DOCUMENTS.find((doc) => doc.slug === slug);
}
