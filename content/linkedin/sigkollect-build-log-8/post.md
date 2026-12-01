---
title: "SigKollect build log, part 8: cadence and KPIs"
platform: linkedin
series: SigKollect build log
part: 8
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 8

Post as a document (carousel): upload `carousel.pdf` (2 pages: fourteen measures with five lit, then the board's five questions). Fallback: a two-image post with `fourteen-five.png`, then `board-questions.png` (both 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text. The page descriptions below are kept as the record and serve as alt text for the image fallback; they are not posted as comments (Lawal, 2026-11-30). Images: SVG sources here, made by `tasks/linkedin-cards-789.py`; render each SVG to PNG with headless Chrome, then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-8 "SigKollect log 8: 14 measures, the board sees 5." fourteen-five board-questions`. Next in the series: part 9, the AI use policy. `tasks/` is gitignored; if the script is gone, put the PNGs into a PDF in any tool, one per page, in the order above.

Document title (LinkedIn asks for one when you upload `carousel.pdf`, 58 characters at most; it is also the PDF's own title): **SigKollect log 8: 14 measures, the board sees 5.**

## Copy this

```text
SigKollect tracks 14 security measures. Its board sees five.

SigKollect is the fictional Lagos payments company I'm building a security programme for, and its board has three directors and about 15 minutes for security each quarter. Fourteen numbers in fifteen minutes is a reading exercise, not oversight. So the board report carries only the measures that answer the board's own questions. Is the programme on track? Is any risk waiting for us to decide? Is customer data protected? Are we meeting the law? Are customers getting answers? That is five measures: charter objectives on track, risks above the appetite waiting more than 30 days for a decision, MFA on every system that holds customer data, regulator notifications sent on time, and customer questionnaires answered within 15 working days.

The other nine still matter. Leaver access, patching times, training, downtime and the rest go to the monthly steering committee and the risk review, where the people who can fix them sit.

Two rules keep the numbers honest. Every measure has a target, one owner and a meeting that looks at it, because a number nobody acts on isn't a KPI. And a measure that misses its target two months in a row goes to the steering committee as a decision, not as another update.

One gap is deliberate. SigKollect has no detection measure yet, because there is no detection to measure until that work exists. A measure with no data behind it would only ever show red.

This covers what gets reported and to whom, not how the numbers are collected. Most of the sources don't exist yet, which is why the first measurement in January 2027 is a baseline, not a score.

Try it on your own dashboard. For each number, name the meeting that acts on it and the decision a red would trigger. A number without both is decoration.

Part 9 is the AI use policy, and how AI was used to build this programme.

#CyberSecurity #GRC #SecurityGovernance #SecurityMetrics #SigKollectBuildLog
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `fourteen-five.png`:

```text
A cream annual-report page with a burgundy accent, headed "Governance KPIs". The headline reads "14 measures. The board sees 5." Fourteen numbered tiles in a grid. Five are filled in burgundy and marked "board": 1, charter objectives on track; 2, risks above the appetite without a decision; 6, MFA on systems with customer data; 12, regulator notifications on time; 14, customer questionnaires answered on time. The other nine are outlined and marked with where they go instead: 3, core policies approved, steering committee; 4, suppliers assessed, risk review; 5, systems with a named owner, risk review; 7, leaver access removed on time, risk review; 8, access review complete, steering committee; 9, critical fixes on time, risk review; 10, training complete, steering committee; 11, incidents reported within 1 hour, incident review; 13, unplanned downtime, steering committee. Footer: "Three directors. About 15 minutes for security. Five slides." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 8.
```

Page 2, `board-questions.png`:

```text
The same annual-report style, headed "What the board asks". The headline reads "Five questions. One measure each." Five rows: Is the programme on track? Measure 1, charter objectives on track, 8 of 8 green by 30 April 2027. Is any risk waiting for us? Measure 2, risks above the appetite waiting more than 30 days, target 0. Is customer data protected? Measure 6, MFA on systems with customer data, target 100%. Are we meeting the law? Measure 12, regulator notifications on time, target 100%. Are customers getting answers? Measure 14, questionnaires answered within 15 working days, target 100%. A rule at the foot: "Two months off target: it goes to the steering committee as a decision, not an update." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 8.
```

## Notes

- Drafted 2026-11-26 with parts 7 and 9, with the conversational-writing skill loaded.
- Delivers part 7's teaser: 14 measures, the board sees five.
- Authorship: the agent drafted the KPIs (D-48); Lawal decided the open points, including "no Detect
  measure until detection work exists" (D-48). The cadence template was set up by the agent and
  filled in by Lawal (D-47). The post says "SigKollect", not "I designed".
- The limits paragraph says what the post does not cover (collection), backed by the baseline note.
- Images: an annual-report look (cream, burgundy, serif headline). Different from parts 1 to 7.

## Related

- Earlier: [Part 7, the framework choice](../sigkollect-build-log-7/post.md)
- Next: Part 9, the AI use policy (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| 14 measures; the board sees 5 (measures 1, 2, 6, 12, 14) and the five questions | `labs_infra/lab1-governance/final/07-governance-kpis.md`, measures table and "What the board sees" |
| Three directors, about 15 minutes for security, quarterly | `labs_infra/lab1-governance/final/06-governance-cadence.md`, part 2 |
| Five slides | KPIs, "The board report has 5 slides" |
| Measure details (30 days, MFA, 15 working days, targets) | KPIs rows 1, 2, 6, 12, 14 |
| The other nine go to the steering committee and risk review | KPIs "Seen by" column |
| Target, owner and meeting; "a number that nobody acts on is not a KPI" | KPIs, "Purpose" |
| Two months off target goes as a decision | KPIs, "Rules for the measures", rule 2 |
| No detection measure until detection work exists | D-48 ("Detect: no measure until detection work exists (E-5). A measure with no data would only show red") |
| First measurement in January 2027 is the baseline | KPIs, "Baseline" |
