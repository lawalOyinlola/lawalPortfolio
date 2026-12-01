---
title: "SigKollect build log, part 13: one severe consequence is enough"
platform: linkedin
series: SigKollect build log
part: 13
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 13

Images: not made yet. Idea: a document (carousel) of two pages, the five impact areas for R-13 with the highest one circled, then the likelihood bands with the evidence each one needs. Next in the series: part 14, the residual scores.

## Copy this

```text
SigKollect's risk scales score impact as the worst of five consequences, not the average of them. One severe consequence is enough.

SigKollect is the fictional Lagos payments company I'm building a security programme for, and lab 2 is its risk register: 18 risks, each scored for likelihood and impact on a 5 by 5 grid. Before a single risk got a number, the scales had to say what each number means in SigKollect's own terms. Impact has five areas: money lost, customer data, legal and regulatory, downtime of the checkout, and reputation. Each has five bands, tied to the risk appetite where it can be. Band 2 of the money scale ends at $50,000, because that is the most the appetite allows one event to cost.

The rule that mattered most is how the five areas combine. Take payouts redirected through a phished support account. The money lost scores 3, and a merchant whose payout goes to an attacker is likely to leave, which scores 4 on reputation. An average would put that risk somewhere around 3.5 and start a debate about rounding. Taking the highest gives 4, and that is the honest answer, because the merchant doesn't leave by an average.

Likelihood got the same treatment. Each band names the evidence that points to it, not just a percentage. A 5 means it happened at SigKollect in 2026 and the cause is still open. A 4 means it happened in the last two years and the cause is only partly fixed. That only works because every event in the company's history has an exact month, which looked fussy when the brief was written and pays off here: "has this happened here, and when" becomes a question with an answer.

The bands themselves are assumptions for a company of about 150 people and $6 million in revenue, not benchmarks, and the scales say so at the top.

If your risk method averages impact areas, find the risk with the biggest gap between its worst and its mildest consequence. That gap is what the average hides.

Part 14 is the residual scores, where my own first attempt lowered impact for the wrong reason.

#CyberSecurity #GRC #RiskManagement #RiskAssessment #SigKollectBuildLog
```

## Notes

- Drafted 2026-12-01, the first lab 2 post. Delivers part 12's close: "the build log runs live with
  lab 2, SigKollect's risk register".
- Authorship: the agent proposed the scales and Lawal reviewed them (D-72). The post says "the scales
  had to say", not "I designed", and does not claim who scored which risk; part 14 says that.
- The example is R-13 because its impact reason names two areas (reputation 4, financial 3).
- "5 by 5" instead of the multiplication sign, so the copy pastes cleanly everywhere.
- Held back: the availability bands and the legal bands; the appetite thresholds (part 14 uses one).

## Related

- Earlier: Part 12, governance as code (`../sigkollect-build-log-12/post.md`)
- Next: Part 14, the residual scores (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| 18 risks, 5 × 5 scoring | `labs_infra/lab2-risk/risk-register.csv`; D-72; R-18 added 2026-12-01 (D-88) |
| Impact is the highest of five areas, not the average | `labs_infra/lab2-risk/scales.md`, "How a risk is scored", step 2 |
| The five impact areas | `scales.md`, impact table columns |
| Money band 2 ends at $50,000, the appetite's limit for one event | `scales.md`, "Where the bands come from" (risk appetite row 4) |
| R-13: financial 3, reputation 4, so 4 | `risk-register.csv`, R-13 `impact_reason` |
| Likelihood 5 and 4 meanings | `scales.md`, likelihood table |
| Every event has an exact month, for likelihood | D-28; `scales.md` note under the likelihood table |
| About 150 staff, about $6 million revenue; bands are assumptions | `scales.md` header note; brief §1 |
