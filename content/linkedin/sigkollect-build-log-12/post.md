---
title: "SigKollect build log, part 12: governance as code"
platform: linkedin
series: SigKollect build log
part: 12
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 12

Post as a document (carousel): upload `carousel.pdf` (2 pages: the loop as a pull request diff, then what the reviews caught and the one finding declined). Fallback: a two-image post with `the-loop.png`, then `review-ledger.png` (both 2160×2700, 4:5 portrait). Post the links below as the first comment. LinkedIn takes only a title for a document, no alt text; the page descriptions below are kept as the record and serve as alt text for the image fallback, not posted as comments (Lawal, 2026-11-30). Images: SVG sources here, made by `tasks/linkedin-cards-1012.py`; render each SVG to PNG with headless Chrome, then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-12 "SigKollect log 12: The reviewer found a loop." the-loop review-ledger`. Next: the log goes live with lab 2, the risk register. `tasks/` is gitignored; if the script is gone, put the PNGs into a PDF in any tool, one per page, in the order above.

Document title (LinkedIn asks for one when you upload `carousel.pdf`, 58 characters at most; it is also the PDF's own title): **SigKollect log 12: The reviewer found a loop.**

## Copy this

```text
An automated code reviewer found a loop in SigKollect's risk rules: a risk acceptance the CEO prepared went back to the CEO to approve.

SigKollect is the fictional Lagos payments company I'm building a security programme for, and its governance pack was built like software. Each of the ten documents is a Markdown file in a repository. The 44-page PDF and the Word version are generated from those files, so the two can never drift apart, and every change went through a pull request with an AI reviewer reading the diff.

The loop came from a rule I had added after an earlier review. Nobody approves a risk acceptance they prepared themselves, so their line manager approves it instead, and for an executive that means the CEO. The reviewer pointed out what that does when the executive who prepared it is the CEO. The rule now ends at the board.

That was one of many findings across four pull requests. The reviews tightened how a leaver's access removal is proven, which breach notices wait for a decision and which don't, and who SigKollect must tell when it processes data for a merchant. Not every finding was right. One said the Cybercrimes Act clock starts when an incident happens. The amended section 21(3) says detection, so that finding was declined, with the statute as the reason.

That is the limit of the method. A reviewer is good at contradictions, gaps and rules that loop back on themselves. It doesn't know Nigerian law, so every legal finding still had to be checked against the primary text before anything changed.

If your policies live in a shared drive, try putting one in a repository and making the next change through a pull request. The diff alone shows which promise changed, when, and who approved it.

Lab 1 is now published: the pack, a case study and a step-by-step guide. From the next post, the build log runs live with lab 2, SigKollect's risk register, where the five events from the brief become scored risks.

#CyberSecurity #GRC #SecurityGovernance #DevSecOps #SigKollectBuildLog
```

## First comment (links)

Post straight after the post goes live. Links stay out of the post body, because LinkedIn shows posts with links to fewer people. Check that cybersecurity-portfolio PR #38 is merged first, so the v1.1 PDF link works.

```text
Lab 1 in full, if you want to go through it:
The step-by-step guide: https://lawaloyinlola.com/security/labs/security-governance-from-nothing
The case study: https://github.com/lawalOyinlola/cybersecurity-portfolio/tree/main/labs/sigkollect-governance
The 44-page governance pack (PDF): https://github.com/lawalOyinlola/cybersecurity-portfolio/blob/main/labs/sigkollect-governance/sigkollect-governance-pack-v1.1.pdf
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `the-loop.png`:

```text
A light card styled as a pull request diff, headed "Files changed: 04-risk-appetite.md". The headline reads "The reviewer found a loop. The CEO approved the CEO." Two context lines: "Nobody approves their own acceptance. If the approver also prepared it, their line manager approves it". A removed line in red: "instead. For an executive, that is the CEO. This follows RACI rule 5." An added line in green: "instead. For an executive, that is the CEO. For the CEO, it is the board. This follows RACI rule 5." A review comment from "AI reviewer": "A CEO-prepared acceptance is sent back to the CEO. The approval loops to the person who prepared it." A resolved marker: "Fixed. Charter and RACI note updated to match." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 12.
```

Page 2, `review-ledger.png`:

```text
The same pull request style, headed "Review findings, four pull requests". The headline reads "Most findings were right. One was not." Accepted findings, each with a green tick: the Cybercrimes Act, report immediately, 72 hours is the offence point; the self-approval loop ends at the board; leaver removal proven by a timestamped record; all three GAID Article 33(4) triggers, every relevant authority; the processor's notice under the NDPA, not only the GDPR; affected people, the clock starts on awareness. One declined finding with a red cross: "The clock starts at occurrence." Reason: "Section 21(3) as amended says detection." Footer: "Every legal finding checked against the statute before anything changed." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 12.
```

## Notes

- Drafted 2026-11-27 with parts 10 and 11, with the conversational-writing skill loaded.
- Delivers part 11's teaser: pull requests, an automated reviewer, and the loop.
- Concedes what is true (rule 3): the reviewer was right most of the time; the post names the one
  finding it got wrong and the limit of the method.
- Image 1: the diff is the real one-line change; the review comment is a paraphrase of the finding
  (D-58), not a quote, and the alt text calls it a comment, not a quotation.
- The reviewer is CodeRabbit. Left unnamed ("an AI reviewer") until Lawal decides (open question
  from the series plan).
- "A rule I had added": Lawal chose the "one level up" rule (D-57); the third review found the CEO
  loop (D-58). The diff in image 1 is the real change (`d60f204` in the workspace).
- Closes the catch-up run: lab 1 published, the log goes live with lab 2.

- Held idea (2026-11-30), from a retired draft in the workspace (`posts/decision-log-draft.md`):
  the agent as a driving instructor, not a satnav. A satnav picks the route and you learn no roads;
  the instructor gives options, trade-offs and a recommendation, then waits. The best log entry is
  the one where the agent changed its mind after one question ("a recommendation that can't survive
  one question was never a decision, it was a default"). Use it here or in a later post if part 12
  needs a human angle on the reviews. The draft's `#LearningInPublic` tag is not carried over.

## Related

- Earlier: [Part 11, the breach clocks](../sigkollect-build-log-11/post.md)

## Claims

| Claim | Verified at |
| --- | --- |
| The CEO loop and its fix | `labs_infra/programme/decisions.md` D-58; workspace commit `d60f204` (risk-appetite diff) |
| The rule came from an earlier review, chosen by Lawal | D-57 ("Lawal chose 'one level up' for self-approval") |
| Ten Markdown documents; PDF and DOCX generated from them | `labs_infra/lab1-governance/final/`; `labs_infra/tools/build-pack.py`; guide §11 |
| 44 pages | `labs_infra/lab1-governance/dist/sigkollect-governance-pack-v1.1.pdf` |
| Four pull requests | cybersecurity-portfolio #35, #36, #37; lawalPortfolio #134 |
| Leaver proof, notices, processor path | D-57, D-58 (leavers); D-61 to D-66 (notices, processor) |
| Occurrence finding declined: s.21(3) says detection | D-55 ("Skipped: the finding that R-3's clock starts at occurrence") |
| Legal findings checked against primary text | D-55 to D-68 (each cites the statute or article) |
| Lab 1 published: pack, case study, guide | cybersecurity-portfolio `labs/sigkollect-governance/`; lawaloyinlola.com/security/labs/security-governance-from-nothing |
| Lab 2 turns the five events into scored risks | charter objective f ("Register holds every finding from E-1 to E-5"); `labs_infra/programme/plan.md` §3 |
