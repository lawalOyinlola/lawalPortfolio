---
title: "SigKollect build log, part 7: the framework choice"
platform: linkedin
series: SigKollect build log
part: 7
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 7

Post as a document (carousel): upload `carousel.pdf` (2 pages: the scoreboard, then the decision and its tie-breaker). Fallback: a two-image post with `scoreboard.png`, then `tie-breaker.png` (both 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text. The page descriptions below are kept as the record and serve as alt text for the image fallback; they are not posted as comments (Lawal, 2026-11-30). Images: SVG sources here, made by `tasks/linkedin-cards-789.py`; render each SVG to PNG with headless Chrome (same command as part 1), then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-7 "SigKollect log 7: 18 points became 1." scoreboard tie-breaker`. Next in the series: part 8, cadence and KPIs. `tasks/` is gitignored; if the script is gone, put the PNGs into a PDF in any tool, one per page, in the order above.

Document title (LinkedIn asks for one when you upload `carousel.pdf`, 58 characters at most; it is also the PDF's own title): **SigKollect log 7: 18 points became 1.**

## Copy this

```text
My first scoring of security frameworks for SigKollect gave ISO 27001 an 18-point lead. After I fixed two mistakes in the sheet, the lead was 1 point, and SigKollect went with NIST CSF 2.0 instead.

SigKollect is the fictional Lagos payments company I'm building a security programme for, and it needs one framework to structure the work. I scored three candidates, ISO/IEC 27001, NIST CSF 2.0 and the CIS Controls, against eight criteria tied to its situation: the EU customer questionnaire that started everything, cost, effort to start, governance, concrete controls for engineers, Nigerian rules and the charter's 2027 dates.

The first mistake was giving every criterion a weight of 3. Equal weights are the same as no weights, so "answers the customer's questionnaire" counted no more than "helps with Nigerian rules". The second was scoring cost and effort as amounts instead of fit, so the most expensive, heaviest framework scored highest on cost. Fixing both, plus three scores that didn't match my own notes on the candidates, moved the totals from ISO 63, NIST 45 and CIS 42 to ISO 41, CIS 40 and NIST 39.

A near tie means the totals don't decide, so the tie-breaker has to be written down first. SigKollect's was its situation: no security budget and no security lead until April 2027, so ease of starting comes before certification. NIST CSF 2.0 structures the programme, the CIS Controls (Implementation Group 1) give engineers the concrete steps, and ISO 27001 certification comes later, once there is a running programme to certify rather than paperwork.

That is not a verdict on the frameworks. A company with a security team in post and a customer demanding a certificate could score the same sheet and rightly pick ISO first.

If you have a scoring matrix, check two things: whether every weight is the same, and whether "cost" rewards the cheaper option. Either one can decide the result before anyone argues about it.

Part 8 is cadence and KPIs: SigKollect tracks 14 security measures, and its board sees five.

#CyberSecurity #GRC #NISTCSF #ISO27001 #SigKollectBuildLog
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `scoreboard.png`:

```text
A dark scoreboard with amber dot-matrix figures, headed "Framework selection". The headline reads "18 points became 1." Two panels. First pass: ISO 27001, 63; NIST CSF 2.0, 45; CIS Controls, 42. After fixes: ISO 27001, 41; CIS Controls, 40; NIST CSF 2.0, 39. Between them, the two fixes: "every weight was 3, which means no weights" and "cost and effort scored backwards". Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 7.
```

Page 2, `tie-breaker.png`:

```text
The same scoreboard style, headed "Decision". The headline reads "The totals did not decide. The tie-breaker did." The tie-breaker: "Ease of starting and completing comes before certification. Certify later." Three rows: Primary, NIST CSF 2.0, structures the programme and the questionnaire answers. Technical baseline, CIS Controls v8.1 IG1, tells engineers how to close the gaps behind the five events. Later target, ISO/IEC 27001:2022, certification once the programme has run under a security lead. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 7.
```

## Notes

- Drafted 2026-11-26 with parts 8 and 9, with the conversational-writing skill loaded.
- Delivers part 6's teaser: "my own scoring put ISO 27001 first". The corrected totals still put
  ISO first (41), which is why the tie-breaker matters.
- Authorship: Lawal set the weights and scores (D-45) and chose the tie-breaker and option B on the
  agent's recommendation (D-46). The review found the weight and direction mistakes. "I fixed" is
  fair: Lawal accepted and owns the corrected sheet; the post does not claim they found them alone.
  Lawal can change it to "the review found" if they prefer.
- The limits paragraph (rule 8) says the result is situational, which the document's own "Revisit
  when" list supports.
- Images: an amber dot-matrix scoreboard. Different from parts 1 to 6.

## Related

- Earlier: [Part 6, the risk appetite](../sigkollect-build-log-6/post.md)
- Next: Part 8, cadence and KPIs (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| First totals 63, 45, 42 (ISO 18 points ahead); corrected 41, 40, 39 | `content/labs/security-governance-from-nothing.md` (framework section); `labs_infra/programme/decisions.md` D-46 |
| Three candidates, eight criteria, as listed | `labs_infra/lab1-governance/final/05-framework-selection.md`, criteria table |
| Every weight 3; cost and effort scored the wrong way; three scores (rows 1, 6, 8) | D-46 "Review corrections" |
| Tie-breaker: ease of starting and completion before certification | D-46; framework selection, "Decision" |
| No security budget; no security lead until April 2027 | framework selection criteria 3 and 4; charter objective a |
| NIST CSF 2.0 primary, CIS IG1 baseline, ISO later | framework selection, decision table |
| "Certify paperwork" | framework selection, "Rejected": "Today SigKollect would only certify paperwork" |
| A security team and a certificate demand would change the answer | framework selection, "Revisit when" |
| Part 8 teaser: 14 measures, board sees 5 | `labs_infra/lab1-governance/final/07-governance-kpis.md`, "What the board sees" |
