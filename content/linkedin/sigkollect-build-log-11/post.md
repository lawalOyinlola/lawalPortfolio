---
title: "SigKollect build log, part 11: the residual scores"
platform: linkedin
series: SigKollect build log
part: 11
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 11

Images: not made yet. Idea: a document (carousel) of two pages, my three residual scores struck through and corrected in review, then the 5 by 5 grid row for impact 5 with the threshold line at 4, showing that 1 × 5 = 5 is still above it. Next in the series: part 12, the insurance cost test.

## Copy this

```text
My first residual risk scores lowered impact because a control now existed. In review, three of them went from 2, 6 and 3 to 8, 10 and 10.

A web application firewall and dependency scanning make a breach of the checkout less likely. If one still gets through, it reaches every merchant, so the impact hasn't moved. Impact only falls when an action shrinks what one event can reach: masking data, holding less of it, or stopping a fraudulent payout before it leaves.

That correction exposed a harder fact in SigKollect's risk register, lab 2 of the security programme I'm building for this fictional payments company. Customer data risks have an appetite threshold of 4 on a 25-point scale. A risk with impact 5 scores at least 5 even at the lowest likelihood, so prevention alone can never bring it inside the appetite. It needs a smaller blast radius, insurance for the money, or the board's signature.

Find a residual score in your register where impact went down, and name the action that made one event smaller. If you can't, the impact shouldn't have moved.

Next: the insurance policy that failed its own cost test.

#CyberSecurity #GRC #RiskManagement #RiskAssessment #SigKollectBuildLog
```

## Notes

- Refactored 2026-12-03 for LinkedIn mode (conversational-writing): one finding, the finding in the first 210 characters, under 1,300 characters, no repeated set-up line, humanizer pass. Lawal asked for shorter posts on relevant findings only. Series renumbered: old parts 8 (KPIs) and 13 (scales) skipped, old 10 and 11 merged. The claims table keeps rows for lines that were cut, as the record.
- Drafted 2026-12-01. Delivers part 13's teaser: "my own first attempt lowered impact for the wrong
  reason".
- Authorship, stated in the post: Lawal scored R-01 to R-04 by hand, the agent scored R-05 to R-17
  at Lawal's request and Lawal reviewed them (D-79). R-18 came later (D-88), also scored by the
  agent and accepted by Lawal, so the post says "the rest", not a number. The post owns the mistake as Lawal's.
- Load-bearing paragraph: the impact-5 finding (D-79). It is what turns a scoring correction into a
  design consequence: TREAT, TRANSFER or ACCEPT (D-80).
- Concedes what is true (rule 3): R-01 was scored right.
- Held back: the ALE and the insurance cost test (part 16), the CIS IG1 finding (part 15), the board
  paper (part 18). R-18, the eleventh, is part 17.

## Related

- Earlier: [Part 10, governance as code](../sigkollect-build-log-10/post.md)
- Next: Part 12, the insurance cost test (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| Residual = after the actions pass their "done when" tests | `labs_infra/lab2-risk/README.md`, residual step 1 |
| Lawal scored R-01 to R-04; the agent the rest, reviewed by Lawal | D-79, D-88 |
| R-01: AVOID, likelihood 1, impact unchanged at 4 | `risk-register.csv` R-01; README worked example |
| R-02, R-03, R-04: 1 × 2, 2 × 3, 1 × 3 (2, 6, 3) corrected to 2 × 4, 2 × 5, 2 × 5 (8, 10, 10) | D-79, review of Lawal's entries |
| Scanning and a WAF lower likelihood, not reach; the gate misses logic bugs; secrets leak outside the repo | `risk-register.csv` R-03 and R-04 `residual_reason` |
| Customer data and legal thresholds are 4 | `scales.md`, "Risk levels and the appetite" |
| Impact 5 scores at least 5; needs impact control, TRANSFER or ACCEPT | D-79 finding |
| Three risks treated further and within appetite; insurance; ten for the board | D-80, D-82 |
| An eleventh found later | R-18, D-88 (board paper now lists 11) |
| Reviewed every month | D-85 |
