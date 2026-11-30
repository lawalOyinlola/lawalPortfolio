---
title: "SigKollect build log, part 4: the charter"
platform: linkedin
series: SigKollect build log
part: 4
companion_to: none
status: posted
posted_url: https://lnkd.in/p/e3uZtsDf
posted_date: 2026-11-30
---

# LinkedIn: SigKollect build log, part 4

Post as a document (carousel): upload `carousel.pdf` (2 pages: the reporting line, then every high gap and its answer). Fallback: a two-image post with `reporting-line.png`, then `gap-answers.png` (both 2160×2700, 4:5 portrait). No first comment needed. Images: SVG sources here, made by `tasks/linkedin-cards-456.py`; render each SVG to PNG with headless Chrome (same command as part 1), then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-4 "SigKollect log 4: The security lead reports to the CEO." reporting-line gap-answers`. Next in the series: part 5, the RACI. `tasks/` is gitignored; if the script is gone, put the PNGs into a PDF in any tool, one per page, in the order above.

Document title (LinkedIn asks for one when you upload `carousel.pdf`, 58 characters at most; it is also the PDF's own title): **SigKollect log 4: The security lead reports to the CEO.**

## Copy this

```text
Who does the security lead report to? At SigKollect, the fictional payments company I'm building a security programme for, the answer is the CEO, and the reason is the most useful line in the whole charter.

The obvious home was the CTO. The CTO already owns security informally, knows the systems and runs the engineers who would fix most findings. But the CTO also owns delivery, and security has to be able to say "this isn't safe" about the CTO's own area without asking the CTO's permission first. So the charter puts the security lead under the CEO, adds a quarterly report to the board, and opens one more route: if the executive team can't resolve a concern, the security lead can take it straight to the investor-appointed director.

A charter sounds like paperwork, so here is the test it has to pass. The gap analysis found seven high-priority gaps, and every one of them has to map to a section or an objective in the charter, with a measure and a date. A security lead in post by 30 April 2027. An asset inventory with a named owner for every system by 31 March. An incident response plan tested in a tabletop exercise by 30 April. Eight objectives in all, due between February and April 2027. A high gap with no answer in the charter means the charter isn't finished.

Try it on your own organisation. Pick the riskiest thing your security team might need to escalate, and trace who it has to pass through to reach someone who can act. If that path runs through the person whose work it criticises, the reporting line is the gap.

Part 5 is the RACI, and the column the first version didn't have: the team that received the questionnaire that started all of this.

#CyberSecurity #GRC #SecurityGovernance #InformationSecurity #SigKollectBuildLog
```

## Image alt text (LinkedIn: Add alt text, one per image)

Image 1, `reporting-line.png`:

```text
A blueprint-style drawing on a dark blue grid, headed "Charter, section 3, Authority". The headline reads "The security lead reports to the CEO. Not the CTO." An org diagram: the Board of Directors and the investor-appointed director at the top, the CEO in the middle, the security lead and the CTO at the bottom. An amber line marked "reports to" runs from the security lead to the CEO. A grey line runs from the CEO to the CTO, marked "runs delivery". A red dashed line from the security lead to the CTO is crossed out with an X and marked "not through the CTO". A dotted line runs from the security lead to the board, marked "quarterly report". An amber dashed line runs to the investor-appointed director, marked "escalation, when the executive team cannot resolve it". Below: "Why: the CTO owns delivery. Security must be able to raise risks in the CTO's area without passing them through the CTO." A title block in the corner reads "Drawn by Lawal Oyinlola, IAM LAWAL LTD, sheet 1 of 2". Source: SigKollect governance charter, section 3.
```

Image 2, `gap-answers.png`:

```text
The same blueprint grid, headed "Charter, Annex A". The headline reads "Every high gap has an answer." Seven high-priority gaps on the left, each joined by a line to its answer in the charter on the right: row 1, governance charter, to this charter; row 2, security lead, to objective a, 30 April 2027; row 4, security policies, to objective c, 30 April 2027; row 5, risk appetite, to objective f, 31 March 2027; row 11, access reviews, to objective e, 30 April 2027; row 13, incident response plan, to objective d, 30 April 2027; row 14, asset inventory, to objective b, 31 March 2027. Below: "Plus g, answer the EU merchant's questionnaire, 28 February 2027, and h, register with the NDPC, 31 March 2027." Title block: "Drawn by Lawal Oyinlola, IAM LAWAL LTD, sheet 2 of 2".
```

## Notes

- Posted 2026-11-30 (about 10:50 Lagos time, read from the post's activity ID) as a document with the title "SigKollect log 4: The security lead reports to the CEO." (the post URL carries the title). The "Next" link in part 3's Related list was restored at the same time.
- Drafted 2026-11-26 with parts 5 and 6, from the series plan (`../sigkollect-build-log-plan.md`).
- The decision is the reporting line; the reason (independence from delivery) is the load-bearing
  sentence. The second half shows the charter is tested against the gap analysis, not written as a
  template.
- Authorship: the charter was drafted by the agent (D-36) and Lawal decided its five open points,
  including the reporting line and the escalation route (D-37). The post says "the charter puts", not
  "I wrote".
- Images: a blueprint look (dark blue grid, white line work, amber for the chosen line, red for the
  blocked one), with an engineering title block as the credit. Different from parts 1 to 3.
- Held back: the scope table, the principles, the review triggers, the steering committee.
- The teaser is accurate: the RACI's Head of Sales column was added in review (D-39).

## Related

- Earlier: [Part 3, the gap analysis](../sigkollect-build-log-3/post.md)
- Next: Part 5, the RACI (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| The security lead reports to the CEO, because the CTO owns delivery | `labs_infra/lab1-governance/final/02-charter.md` §3 Authority |
| The CTO owns security informally today | `labs_infra/sigkollect/brief.md` §1 "Security state today"; gap analysis row 2 |
| Quarterly report to the board; direct route to the investor-appointed director | charter §3, "Direct line to the board" |
| Seven high-priority gaps, each mapped to the charter | gap analysis (H: rows 1, 2, 4, 5, 11, 13, 14); charter Annex A |
| Security lead by 30 April 2027; inventory with named owners by 31 March; incident response plan tested in a tabletop by 30 April | charter §4, objectives a, b, d |
| Eight objectives, due between February and April 2027 | charter §4, objectives a to h (28 February to 30 April 2027) |
| Image 2 dates and objectives | charter §4 and Annex A |
| The RACI's first version had no Sales column | `labs_infra/programme/decisions.md` D-39 ("Added: a Head of Sales and Partnerships (HoS) column") |
