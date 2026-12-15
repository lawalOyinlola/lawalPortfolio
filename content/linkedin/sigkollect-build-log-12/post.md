---
title: "SigKollect build log, part 12: the insurance cost test"
platform: linkedin
series: SigKollect build log
part: 12
companion_to: none
status: posted
posted_url: https://lnkd.in/p/e3ZahbFr
posted_date: 2026-12-11
---

# LinkedIn: SigKollect build log, part 12

Post with one image: `policy-schedule.png` (2160×2700, 4:5 portrait), with the alt text below. Image: SVG source here, made by `tasks/linkedin-cards-1113.py`; render each SVG to PNG with headless Chrome (same command as part 1). Next in the series: part 13, the risk nobody listed.

## Copy this

```text
SigKollect's cyber insurance failed its own cost test. On the risk it was bought for, it cuts the expected yearly loss by $8,800, and with its supplier checks it costs $20,000 a year.

The numbers come from an annualised loss expectancy for a breach at the fictional payments company's identity-verification supplier: 20,000 people's identity numbers exposed. Before treatment the expected loss is $23,000 a year. After the supplier assessment and the policy, $14,200.

It stayed, for a different reason. The same policy pays notification, investigation and legal costs for every breach risk in the register, not just this one, so it is now judged against six risks together. And more than half of this risk's loss is merchants who leave after the headlines, which no policy pays. Every input is a written assumption, including the $15,000 premium: there was no broker quote to source it.

Take one control you pay for each year and put its cost next to the loss it removes from the risk it was bought for. If the loss is smaller, write down what else it is for.

Next: the risk nobody listed.

#CyberSecurity #GRC #RiskManagement #CyberInsurance #SigKollectBuildLog
```

## Page descriptions (the record; alt text for the image fallback)

Image, `policy-schedule.png` (alt text):

```text
An insurance policy schedule on cream paper with a navy header: "Policy schedule. Cyber insurance · SigKollect (fictional) · treatment TR-23". The headline reads "Not covered: its own cost." with a red rubber stamp, "Fails cost test on R-15 alone". Subtitle: tested on the risk it was bought for, R-15, a supplier breach that exposes 20,000 people's identity numbers. Yearly cost: premium $15,000 (assumed, no broker quote), supplier checks $5,000, total $20,000. Expected yearly loss on R-15: before $23,000, after the policy and the checks $14,200, reduction $8,800. Two bars to scale: costs $20,000, saves $8,800. Endorsement: kept, because it pays notification, investigation and legal costs for six breach risks and is judged on all six. Exclusion: $120,000 of merchants who leave after the headlines. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 12.
```

## Notes

- Image (2026-12-03): a policy schedule, using insurance terms as the frame ("not covered", endorsement, exclusion). Part 6 already used a receipt, so this avoids a second one. Figures from `ale.md` R-15 and A-21 to A-23; the six risks from the ALE note (R-03, R-04, R-05, R-07, R-12, R-15). The word "excess" is avoided: the policy's real deductible is $10,000 (A-21), so it would mislead.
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
- Next: [Part 13, the risk nobody listed](../sigkollect-build-log-13/post.md)

## Claims

| Claim | Verified at |
| --- | --- |
| R-15: ALE $23,000 before, $14,200 after, drop $8,800 | `labs_infra/lab2-risk/ale.md`, results table, R-15 row |
| Yearly cost $20,000: premium $15,000 plus TR-17 $5,000 | `ale.md`, R-15 worksheet ("Yearly cost: premium and TR-17"); A-21, A-23 |
| Scenario: identity-verification supplier breached, 20,000 people's BVN and NIN | `ale.md` A-15 |
| The policy pays notification, investigation and legal costs for the other breach risks; judged against six together | `ale.md`, "But the premium is not R-15's alone"; D-82; lab 2 case study, "The ALE" |
| More than half the loss is merchants who leave ($120,000 of $230,000), which no policy pays | `ale.md`, "The largest part of the loss is not insurable here"; A-19 |
| The premium is an assumption with no broker quote | `ale.md` A-21 |
