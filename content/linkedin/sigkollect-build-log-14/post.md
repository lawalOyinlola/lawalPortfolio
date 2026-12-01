---
title: "SigKollect build log, part 14: the residual scores"
platform: linkedin
series: SigKollect build log
part: 14
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 14

Images: not made yet. Idea: a document (carousel) of two pages, my three residual scores struck through and corrected in review, then the 5 by 5 grid row for impact 5 with the threshold line at 4, showing that 1 × 5 = 5 is still above it. Next in the series: part 15, the security baseline.

## Copy this

```text
My first residual scores for SigKollect were too low, and the mistake is one of the most common in risk work: I lowered the impact because a control now existed.

SigKollect is the fictional Lagos payments company I'm building a security programme for. Its register scores each risk twice: as things are today, and as they will be once the treatment plan's actions are done and each has passed the test that proves it works. I scored the first four residuals by hand, and an AI agent scored the rest for me to review. One of mine was a forgotten server we decided to switch off, and I got it right: the scenario can no longer happen, so likelihood drops to the floor, while the payout reports it held are just as sensitive as before. The other three I scored as if the new controls had made the data worth less.

They hadn't. Dependency scanning and a web application firewall make a breach of the checkout less likely, but if one gets through, it still reaches every merchant. A security gate in the pipeline misses logic bugs, and secrets leak through chat and laptops as well as code. Impact only falls when an action shrinks what one event can reach: masking data, holding less of it, or stopping the fraud before the payout goes out. After review, those three scores went from 2, 6 and 3 to 8, 10 and 10.

That correction exposed a harder fact. For customer data and legal risks, SigKollect's appetite threshold is 4 on a 25-point scale. A risk whose impact is 5 scores at least 5, even at the lowest likelihood, so no amount of prevention brings it within the appetite. It needs a control that makes one event smaller, insurance for the money side, or the board accepting it in writing.

So the plan changed. Three risks got stronger treatment and came within the appetite, insurance took the money side of the breach risks, and ten risks now go to the board to accept, each reviewed every month. A later check found an eleventh, and that one gets its own post.

Try it on your own register. Find a residual score where the impact went down, and name the action that made one event smaller. If you can't, the impact shouldn't have moved.

Part 15 is the security baseline I chose in lab 1, and why it didn't cover the failures SigKollect actually had.

#CyberSecurity #GRC #RiskManagement #RiskAssessment #SigKollectBuildLog
```

## Notes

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

- Earlier: Part 13, one severe consequence is enough (`../sigkollect-build-log-13/post.md`)
- Next: Part 15, the security baseline (link added when it is posted)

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
