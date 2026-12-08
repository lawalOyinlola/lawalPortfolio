---
title: "SigKollect build log, part 8: the AI use policy"
platform: linkedin
series: SigKollect build log
part: 8
companion_to: none
status: posted
posted_url: https://lnkd.in/p/eZeyCWak
posted_date: 2026-12-07
---

# LinkedIn: SigKollect build log, part 8

Post as a document (carousel): upload `carousel.pdf` (2 pages: where each class of data may go, then how AI was used on this programme). Fallback: a two-image post with `data-classes.png`, then `how-ai-was-used.png` (both 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text. The page descriptions below are kept as the record and serve as alt text for the image fallback; they are not posted as comments (Lawal, 2026-11-30). Images: SVG sources here, made by `tasks/linkedin-cards-789.py`; render each SVG to PNG with headless Chrome, then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-8 "SigKollect log 8: A prompt is a disclosure." data-classes how-ai-was-used`. Next in the series: part 9, the statute, not the summary. `tasks/` is gitignored; if the script is gone, put the PNGs into a PDF in any tool, one per page, in the order above.

Document title (LinkedIn asks for one when you upload `carousel.pdf`, 58 characters at most; it is also the PDF's own title): **SigKollect log 8: A prompt is a disclosure.**

## Copy this

```text
This week I saved the break-glass password for my lab's identity server in a .env file, inside the folder my AI coding agent works in. Whatever that agent reads there is sent to the company that runs its model.

The agent checked the file without printing the value and told me to move it, so the password now lives in a password manager. If you work with AI tools, hold them to the same rule: don't paste a password, a key or a customer's details into a chat, and keep them out of any folder an agent can read.

SigKollect's AI use policy starts from that idea: a prompt is a disclosure. So the fictional payments company sorts data by where it may go. Card data, identity numbers and bank details go only into a model it controls itself. Passwords, API keys and other secrets go into no AI tool at all, and one pasted by mistake is rotated and reported within an hour.

The second image shows how AI was used on this programme and what I decided.

Before your next session, run grep -rlE "PASSWORD|SECRET|API_KEY" . in the folder your agent works in. It prints file names, not values. Every file it lists is one your agent can read.

Next: the 72 hours everyone quotes, and what the statute says.

#CyberSecurity #GRC #AIGovernance #AISecurity #SigKollectBuildLog
```

## First comment (links)

Post straight after the post goes live. The blog post was live on 2026-12-04.

```text
I wrote about what a coding agent can reach, and how to list it, in this post: https://lawaloyinlola.com/blog/the-skill-you-installed
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `data-classes.png`:

```text
A card in a terminal style: dark background, green and amber monospace text, headed "AI use policy, section 6". The headline reads "A prompt is a disclosure." Four rows, one per data class, each showing where that data may go. Restricted (card data, BVN, NIN, bank details, secrets, incident details): only a SigKollect-controlled model, such as one in its own Azure tenant. Confidential (customer and staff records, contracts, source code): approved tools whose register entry allows it. Internal: approved AI tools. Public: any AI tool. A red line: "Secrets: never. Pasted by mistake? Rotate it and tell the security lead within 1 hour." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 8.
```

Page 2, `how-ai-was-used.png`:

```text
The same terminal style, headed "Disclosure". The headline reads "How AI was used on this programme." Two columns. "The agent drafted, I decided the open points": the charter, the KPIs, the AI use policy, the regulatory assessment. "I did the first pass, the agent reviewed": the RACI letters, the risk appetite, the framework scores, the cadence. A note under them: "Gap analysis: I wrote the first rows, the agent completed the rest." Three checks below: every decision logged with who made it; every legal claim checked against the primary text; every document through automated review before publishing. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 8.
```

## Notes

- Review note 2026-12-08 (CodeRabbit): the grep in the close is a starting point, not a full scan. It
  misses names such as TOKEN, private key files and credentials under other names, and it says
  nothing about what else the agent can reach. The copy block stays as posted; a follow-up or a
  comment can say this.
- Revised 2026-12-05 (Lawal: the post never spoke to the reader): the second paragraph now tells the reader directly what not to share with an AI tool, and the close tells them what the check shows. Incident details dropped from the restricted list to fit the length; the policy still lists them.
- Rewritten 2026-12-04 (Lawal: educational, and tied to SigKollect, in one post if it fits). The opener is a real event from lab 3 on 2026-12-04: Lawal put the break-glass password in `labs_infra/lab3-iam/.env`; the agent counted the line with `grep -c` and printed it redacted, advised a password manager, and Lawal moved it to Bitwarden (D-108). The post says only what happened; it does not claim the password was rotated. The grep check prints file names only (`-l`). The first comment links the blog post on what a coding agent can reach, whose section on where agents run says the same thing about credentials in reach.
- Refactored 2026-12-03 for LinkedIn mode (conversational-writing): one finding, the finding in the first 210 characters, under 1,300 characters, no repeated set-up line, humanizer pass. Lawal asked for shorter posts on relevant findings only. Series renumbered: old parts 8 (KPIs) and 13 (scales) skipped, old 10 and 11 merged. The claims table keeps rows for lines that were cut, as the record.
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

- Earlier: [Part 7, the framework choice](../sigkollect-build-log-7/post.md)
- Next: [Part 9, the statute, not the summary](https://lnkd.in/p/ezX6jez8)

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
