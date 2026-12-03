---
title: "SigKollect build log, part 6: the risk appetite"
platform: linkedin
series: SigKollect build log
part: 6
companion_to: none
status: posted
posted_url: https://lnkd.in/p/eYHxKSyb
posted_date: 2026-12-03
---

# LinkedIn: SigKollect build log, part 6

Post as a document (carousel): upload `carousel.pdf` (2 pages: the receipt, then the appetite scale and its two rules). Fallback: a two-image post with `receipt.png`, then `appetite-scale.png` (both 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text. The page descriptions below are kept as the record and serve as alt text for the image fallback; they are not posted as comments (Lawal, 2026-11-30). Images: SVG sources here, made by `tasks/linkedin-cards-456.py`; render each SVG to PNG with headless Chrome (same command as part 1), then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-6 "SigKollect log 6: A monthly limit is a yearly budget." receipt appetite-scale`. Next in the series: part 7, the framework choice. `tasks/` is gitignored; if the script is gone, put the PNGs into a PDF in any tool, one per page, in the order above.

Document title (LinkedIn asks for one when you upload `carousel.pdf`, 58 characters at most; it is also the PDF's own title): **SigKollect log 6: A monthly limit is a yearly budget.**

## Copy this

```text
$100,000 a month sounded like a strict loss limit for SigKollect, until I multiplied it out: $1.2 million a year, a fifth of the company's revenue.

A monthly cap also misses the real danger, which is one large event. So the line in this fictional payments company's risk appetite now reads: no more than $50,000 for any single security event, and $100,000 a year in total. One person, the CFO, can accept a risk against it.

One more rule holds the table together. When a risk fits two categories, the lower appetite wins, so a new AI feature that reads customer data is judged as customer data, not as innovation.

If your appetite has a monthly or quarterly limit, multiply it to a year and put it next to revenue. Unless another limit caps it, that is what your board signed.

Next: my framework scores put ISO 27001 first, and SigKollect chose NIST CSF 2.0.

#CyberSecurity #GRC #RiskManagement #SecurityGovernance #SigKollectBuildLog
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `receipt.png`:

```text
A paper receipt on a dark desk. Above it, the headline: "A monthly limit is a yearly budget." The receipt is headed IAM LAWAL LTD, "Risk appetite, row 4, financial loss from security events". First pass: limit per month $100,000, times 12 months, per year $1,200,000, 20% of revenue. A red stamp across it reads "Revised". Final: per event $50,000, per year $100,000, 1.7% of revenue, accepted by the CFO. Footer: revenue about $6,000,000 a year, prepared by Lawal Oyinlola, SigKollect build log, Part 6, and a barcode.
```

Page 2, `appetite-scale.png`:

```text
A dark card headed "Seven categories. One scale." It shows the figure from the SigKollect governance pack: the appetite scale from averse to eager, with the seven categories placed on it. Customer and merchant data and legal and regulatory compliance at averse; availability, financial loss, third parties and reputation at minimal; technology change, including AI, at open. The figure itself notes: "When a risk fits two categories, the lower appetite wins. An AI feature that reads customer data is handled under row 1, not row 6." Below, two rules. "Every category names one person who may accept a risk in it. Customer data: the CEO only. Financial loss: the CFO. Technology change: the CTO." "Zero tolerance is not a threshold of zero. Zero is the outcome: no confirmed exposure. The threshold, 4, is the risk that may remain." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 6.
```

## Notes

- Refactored 2026-12-03 for LinkedIn mode (conversational-writing): one finding, the finding in the first 210 characters, under 1,300 characters, no repeated set-up line, humanizer pass. Lawal asked for shorter posts on relevant findings only. Series renumbered: old parts 8 (KPIs) and 13 (scales) skipped, old 10 and 11 merged. The claims table keeps rows for lines that were cut, as the record.
- Drafted 2026-11-26 with parts 4 and 5.
- "My first limit" is accurate: Lawal set $100,000 a month; the review changed it to $50,000 per
  event and $100,000 a year, with the CFO as acceptor, and Lawal accepted (D-43). The post says the
  row "now reads", not who rewrote it.
- Revenue ($6 million) and the 1.7% check come from D-44 (assumptions, not sourced benchmarks; the
  company is fictional).
- Images: a thermal receipt for the money row (the receipt is the credit: IAM ⅃AWA⅃ LTD as the
  shop name), then the pack's own appetite figure as evidence. Different from parts 1 to 5.
- Teaser: Lawal set the weights and scores (D-45); the totals put ISO/IEC 27001 first (41, 40,
  39) and the choice was NIST CSF 2.0 with CIS IG1 (D-46). Part 7 must deliver that.

## Related

- Earlier: [Part 5, the RACI](../sigkollect-build-log-5/post.md)
- Next: Part 7, the framework choice (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| First limit $100,000 a month; now $50,000 per event and $100,000 a year; the CFO accepts | `labs_infra/programme/decisions.md` D-43; `labs_infra/lab1-governance/final/04-risk-appetite.md` row 4 |
| Seven categories, five-level scale, a treat-above score and one acceptor each | risk appetite: scale, risk scores and the main table |
| Customer data and legal at averse, threshold 4; technology change at open, 12 | risk appetite rows 1, 2 and 6 |
| Scores from 1 to 25 (likelihood × impact) | risk appetite, "Risk scores" |
| Revenue about $6 million; $1.2 million is a fifth; $100,000 is about 1.7% | `labs_infra/sigkollect/brief.md` §1 (annual revenue); D-44 |
| The lower appetite wins; the AI-feature example | risk appetite, "Rules for using the appetite" |
| Image 2: one acceptor per category; CEO only for customer data, CFO for financial loss, CTO for technology change | risk appetite, "Who may accept within the appetite" column, rows 1, 4 and 6 |
| Zero tolerance versus a threshold of 4 | risk appetite, "Zero tolerance and the score" |
| Part 7 teaser: Lawal's scoring put ISO first; the choice was NIST CSF 2.0 | D-45 (Lawal scores), D-46 (totals 41, 40, 39; choice B) |
