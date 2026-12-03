---
title: "SigKollect build log, part 5: the RACI"
platform: linkedin
series: SigKollect build log
part: 5
companion_to: none
status: posted
posted_url: https://lnkd.in/p/exkm3dsP
posted_date: 2026-12-02
---

# LinkedIn: SigKollect build log, part 5

Post as a document (carousel): upload `carousel.pdf` (2 pages: row 19, then the real page 14 of the pack). Fallback: a two-image post with `row-19.png`, then `page-14.png` (both 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text. The page descriptions below are kept as the record and serve as alt text for the image fallback; they are not posted as comments (Lawal, 2026-11-30). Images: SVG sources here, made by `tasks/linkedin-cards-456.py`; render each SVG to PNG with headless Chrome (same command as part 1), then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-5 "SigKollect log 5: The questionnaire went to Sales." row-19 page-14`. Next in the series: part 6, the risk appetite. `tasks/` is gitignored; if the script is gone, put the PNGs into a PDF in any tool, one per page, in the order above.

Document title (LinkedIn asks for one when you upload `carousel.pdf`, 58 characters at most; it is also the PDF's own title): **SigKollect log 5: The questionnaire went to Sales.**

## Copy this

```text
The security questionnaire that started SigKollect's whole programme landed with its Head of Sales. The first version of the RACI matrix had no column for Sales.

SigKollect is the fictional Lagos payments company I'm building a security programme for, and a RACI is one of its first documents. It says who does each activity (Responsible), who owns the outcome (Accountable), who is asked before the work (Consulted) and who is told after it (Informed). SigKollect's matrix has 20 activities and 12 roles, and one rule does most of the work: exactly one A in each row. Two A's means nobody is accountable, and an A with no R means nobody does the work.

Row 19, answering a customer's security questionnaire, shows why the missing column mattered. Sales owns the merchant relationship, so in practice the questionnaire arrives at Sales and the reply leaves from Sales. Without a column, the matrix pretended that route didn't exist. The review added one and settled the split: the security lead is accountable for the answers and writes them, Sales sends them, and the CTO and the Head of Compliance are consulted first. When the real question arrived, Sales passed it to the CTO, who couldn't answer it. That is the failure the row now prevents.

The other rule I'd keep anywhere is segregation of duties. Nobody approves a risk acceptance they prepared themselves. If that happens, their line manager approves it instead, and for the CEO, that means the board.

Check your own RACI for one thing: find the activity whose work arrives through a team that has no column. That row is where requests go missing.

Part 6 is the risk appetite, and the $100,000 limit that turned out to mean $1.2 million.

#CyberSecurity #GRC #SecurityGovernance #InformationSecurity #SigKollectBuildLog
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `row-19.png`:

```text
A card on squared paper, headed "RACI, row 19". The headline reads "The questionnaire went to Sales." Under it: "The first RACI had no column for Sales." Row 19, "Answer a customer's security questionnaire", is shown as a small table: CEO, I; security lead, A/R; CTO, C; Head of Compliance, C; Head of Sales, R. The Head of Sales column is marked with yellow highlighter and the note "added in review". A key explains each letter: A/R, the security lead owns the answers and writes them; R, Sales sends them; C, the CTO and Head of Compliance are asked first; I, the CEO is told after. A banner reads "Exactly one A in each row." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 5.
```

Page 2, `page-14.png`:

```text
A card headed "The real page: page 14 of 44". The headline reads "20 activities. 12 roles. One A in every row." Below it, a screenshot of the full RACI matrix from the SigKollect governance pack: rows 1 to 19 with 10a and 10b, and columns Board, CEO, SC, SL, CTO, HoE, IT, HoP, HoC, HoS, SO and Staff. Row 19 and the HoS column are outlined in yellow. Caption: "Outlined: row 19 and the Head of Sales column, added in review. Screenshot of the published pack. Nothing on the page is edited." Three rules: Rule 1, exactly one A in each row. Rule 2, at least one R in each row. Rule 5, whoever does the work is not the only one who checks it. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 5.
```

## Notes

- Drafted 2026-11-26 with parts 4 and 6.
- The hook is a fact from the brief (Kemi Fashola, Head of Sales, owns the questionnaire; E-5 she
  sent the question to the CTO) and from D-39 (the HoS column was added in review).
- Authorship: the agent set up the activities and roles, Lawal filled in the letters, the agent
  reviewed and corrected (D-38, D-39). "The first version had no column" is true of the template.
  The post does not say who left it out.
- Segregation of duties: RACI rule 5 and note 1; the "line manager, then the board" rule came from
  the CodeRabbit review rounds.
- Image 2 is a real page from the published pack (evidence), framed and outlined, not edited.
- Images: squared paper with yellow highlighter, a spreadsheet feel. Different from parts 1 to 4.

## Related

- Earlier: [Part 4, the charter](../sigkollect-build-log-4/post.md)
- Next: [Part 6, the risk appetite](https://lnkd.in/p/eYHxKSyb)

## Claims

| Claim | Verified at |
| --- | --- |
| The questionnaire landed with the Head of Sales | `labs_infra/sigkollect/brief.md` §2 (Kemi Fashola, Head of Sales and Partnerships, "Owns the EU merchant relationship and the questionnaire") |
| The first RACI had no Sales column; the review added it | `labs_infra/programme/decisions.md` D-38 (11 roles), D-39 (HoS column added) |
| 20 activities, 12 roles, one A per row, at least one R | `labs_infra/lab1-governance/final/03-raci.md` (rows 1 to 19 with 10a and 10b; 12 role columns; rules 1 and 2) |
| Row 19: SL A/R, HoS R, CTO C, HoC C, CEO I | RACI row 19 |
| Sales passed the question to the CTO, who could not answer | brief §3, E-5 |
| Nobody approves an acceptance they prepared; line manager, then the board for the CEO | RACI note 1; risk appetite, "Nobody approves their own acceptance" |
| Image 2 rules 1, 2 and 5 | RACI "Rules" (rule 5 paraphrased: "The person who does something (R) is not also the only one who checks or approves it") |
| Page 14 of 44 is the RACI | `labs_infra/lab1-governance/dist/sigkollect-governance-pack-v1.1.pdf` page 14 |
