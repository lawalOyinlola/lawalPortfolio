---
title: "SigKollect build log, part 9: the AI use policy"
platform: linkedin
series: SigKollect build log
part: 9
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 9

Post as a document (carousel): upload `carousel.pdf` (2 pages: where each class of data may go, then how AI was used on this programme). Fallback: a two-image post with `data-classes.png`, then `how-ai-was-used.png` (both 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text. The page descriptions below are kept as the record and serve as alt text for the image fallback; they are not posted as comments (Lawal, 2026-11-30). Images: SVG sources here, made by `tasks/linkedin-cards-789.py`; render each SVG to PNG with headless Chrome, then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-9 "SigKollect log 9: A prompt is a disclosure." data-classes how-ai-was-used`. Next in the series: part 10, primary texts over assumptions. `tasks/` is gitignored; if the script is gone, put the PNGs into a PDF in any tool, one per page, in the order above.

Document title (LinkedIn asks for one when you upload `carousel.pdf`, 58 characters at most; it is also the PDF's own title): **SigKollect log 9: A prompt is a disclosure.**

## Copy this

```text
A prompt is a disclosure. Whatever someone pastes into an AI tool has been sent to the company that runs it, and that one sentence shapes most of SigKollect's AI use policy.

SigKollect is the fictional Lagos payments company I'm building a security programme for, and its risk appetite is open to new technology, including AI. The policy exists so that openness never reaches customer data. It sorts data into four classes and says where each may go. Restricted data, meaning card data, BVN and NIN numbers, bank details, secrets and incident details, goes only into a model SigKollect controls itself, such as one in its own cloud tenant. Confidential data goes only into approved tools whose terms allow it. Passwords and API keys never go into any AI tool, and one pasted by mistake gets rotated and reported to the security lead within an hour.

Two other principles carry over to any company. An AI agent gets only the access its task needs, and a person approves any action that leaves the company. And text from outside, such as an email, a web page or a customer's file, is data, not instructions, because that is exactly where prompt injection hides.

The first principle is that a person owns every AI output, so here is how AI was used on this programme. An AI agent drafted the charter, the KPIs, this policy and the regulatory assessment, and I decided the open points in each. For the gap analysis I wrote the first rows and the agent completed the rest; for the RACI, the risk appetite and the framework scores, I did the first pass and the agent reviewed it. Every decision is logged with who made it, every legal claim was checked against the primary text, and each document went through automated review before it was published.

This is a starting policy for a 150-person company. It doesn't settle how the EU AI Act applies, which sits in the regulatory assessment instead.

Try one check: list the AI tools your team actually uses and the accounts they sign in with. Any tool used through a personal account sits outside every control the company manages, even where the policy forbids it.

Part 10 is the regulatory assessment, and three assumptions the primary legal texts overturned.

#CyberSecurity #GRC #AIGovernance #AISecurity #SigKollectBuildLog
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `data-classes.png`:

```text
A card in a terminal style: dark background, green and amber monospace text, headed "AI use policy, section 6". The headline reads "A prompt is a disclosure." Four rows, one per data class, each showing where that data may go. Restricted (card data, BVN, NIN, bank details, secrets, incident details): only a SigKollect-controlled model, such as one in its own Azure tenant. Confidential (customer and staff records, contracts, source code): approved tools whose register entry allows it. Internal: approved AI tools. Public: any AI tool. A red line: "Secrets: never. Pasted by mistake? Rotate it and tell the security lead within 1 hour." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 9.
```

Page 2, `how-ai-was-used.png`:

```text
The same terminal style, headed "Disclosure". The headline reads "How AI was used on this programme." Two columns. "The agent drafted, I decided the open points": the charter, the KPIs, the AI use policy, the regulatory assessment. "I did the first pass, the agent reviewed": the RACI letters, the risk appetite, the framework scores, the cadence. A note under them: "Gap analysis: I wrote the first rows, the agent completed the rest." Three checks below: every decision logged with who made it; every legal claim checked against the primary text; every document through automated review before publishing. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 9.
```

## Notes

- Drafted 2026-11-26 with parts 7 and 8, with the conversational-writing skill loaded.
- The disclosure paragraph is the honesty commitment from the series plan. Lawal may want to name
  the tools (for example the coding agent and the review bot). Left generic for now; say which.
- "Every document went through automated review before it was published": the published pack and
  case study went through CodeRabbit review on PRs #35 to #37 and #134 (D-55 to D-68). The
  documents in the private workspace were not all reviewed one by one before that point, so the
  claim is limited to "before it was published".
- Principles quoted from the policy, section 4 (1, 2, 4, 5). Restricted and Confidential rules from
  section 6 and D-49 (D-b).
- The EU AI Act is R-7 in the regulatory assessment; the limits line points there.
- Images: a terminal look (dark, green and amber mono). Different from parts 1 to 8.

## Related

- Earlier: [Part 8, cadence and KPIs](../sigkollect-build-log-8/post.md)

## Claims

| Claim | Verified at |
| --- | --- |
| "A prompt is a disclosure to the tool's supplier" | `labs_infra/lab1-governance/final/08-ai-use-policy.md` §4 principle 2 |
| Technology change, including AI, is "open"; never overrides customer data | AI use policy §1; risk appetite rows 1 and 6 |
| Four classes and where each may go | AI use policy §3 data classes, §6 table; D-49 (D-b) |
| Secrets never; rotate and report within 1 hour | AI use policy §6 rule 1 |
| Least access for agents; a person approves actions that leave SigKollect | AI use policy §4 principle 4 |
| Outside text is data, not instructions (prompt injection) | AI use policy §4 principle 5 |
| A person owns every AI output | AI use policy §4 principle 1 |
| Agent drafted the charter, KPIs, AI policy, regulatory assessment; Lawal decided the open points | `labs_infra/programme/decisions.md` D-36 and D-37, D-48, D-49, D-52 and D-53 |
| Gap analysis: Lawal's rows 1 to 6, the agent completed the rest | `labs_infra/lab1-governance/gap-analysis.md` header note; D-31, D-32 |
| Lawal's first pass, agent review: RACI letters, risk appetite, framework scores, cadence | D-38, D-41, D-45, D-47 |
| Every decision logged with who made it | `labs_infra/programme/decisions.md` (D-1 to D-68, each with "who") |
| Legal claims checked against primary texts | regulatory assessment (primary sources); D-52, D-55 |
| Automated review before publishing | PRs #35, #36, #37 (cybersecurity-portfolio) and #134 (lawalPortfolio); D-55 to D-68 |
| EU AI Act sits in the regulatory assessment | regulatory assessment R-7 |
