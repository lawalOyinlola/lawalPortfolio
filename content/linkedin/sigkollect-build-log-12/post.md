---
title: "SigKollect build log, part 12: the insurance cost test"
platform: linkedin
series: SigKollect build log
part: 12
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 12

Images: not made yet. Idea: one image, the ALE table for R-15 as a till receipt or a ledger: $23,000 before, $14,200 after, $8,800 saved against $20,000 a year, then the line that keeps the policy (six breach risks together). Next in the series: part 13, the risk nobody listed.

## Copy this

```text
SigKollect's cyber insurance failed its own cost test. On the risk it was bought for, it cuts the expected yearly loss by $8,800, and with its supplier checks it costs $20,000 a year.

The numbers come from an annualised loss expectancy for a breach at the fictional payments company's identity-verification supplier: 20,000 people's identity numbers exposed. Before treatment the expected loss is $23,000 a year. After the supplier assessment and the policy, $14,200.

It stayed, for a different reason. The same policy pays notification, investigation and legal costs for every breach risk in the register, not just this one, so it is now judged against six risks together. And more than half of this risk's loss is merchants who leave after the headlines, which no policy pays. Every input is a written assumption, including the $15,000 premium: there was no broker quote to source it.

Take one control you pay for each year and put its cost next to the loss it removes from the risk it was bought for. If the loss is smaller, write down what else it is for.

Next: the risk nobody listed.

#CyberSecurity #GRC #RiskManagement #CyberInsurance #SigKollectBuildLog
```

## Notes

- Drafted 2026-12-03 in LinkedIn mode (conversational-writing), with the humanizer pass. Delivers
  part 11's teaser.
- The finding is R-15 in `ale.md`: the yearly cost ($15,000 premium plus $5,000 for the supplier
  checks, TR-17) is more than the ALE drop ($8,800). "Failed its own cost test" is the ALE
  worksheet's own verdict: "No" in the "worth it on this risk alone" column.
- Limits (rule 8): every input is an assumption, and the premium has no broker quote (A-21).
- Held back: the payout-fraud ALE (R-13, about seven times its cost), which is the opposite result.
  It could be one line if Lawal wants the contrast, but it would be the post's second finding.

## Related

- Earlier: [Part 11, the residual scores](../sigkollect-build-log-11/post.md)
- Next: Part 13, the risk nobody listed (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| R-15: ALE $23,000 before, $14,200 after, drop $8,800 | `labs_infra/lab2-risk/ale.md`, results table, R-15 row |
| Yearly cost $20,000: premium $15,000 plus TR-17 $5,000 | `ale.md`, R-15 worksheet ("Yearly cost: premium and TR-17"); A-21, A-23 |
| Scenario: identity-verification supplier breached, 20,000 people's BVN and NIN | `ale.md` A-15 |
| The policy pays notification, investigation and legal costs for the other breach risks; judged against six together | `ale.md`, "But the premium is not R-15's alone"; D-82; lab 2 case study, "The ALE" |
| More than half the loss is merchants who leave ($120,000 of $230,000), which no policy pays | `ale.md`, "The largest part of the loss is not insurable here"; A-19 |
| The premium is an assumption with no broker quote | `ale.md` A-21 |
