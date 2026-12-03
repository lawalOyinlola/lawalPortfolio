---
title: "SigKollect build log, part 13: the risk nobody listed"
platform: linkedin
series: SigKollect build log
part: 13
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 13

Images: two existing figures from the lab 2 page, as a carousel: `public/images/labs/sigkollect-risk-register/threat-sources.svg` (risks per threat source, the empty rows) and `board-paper-page-1.png` (the three decisions and the empty decision record). Both need a 1080×1350 card frame before `tasks/linkedin-carousel.py`; not made yet. Post after lab 2 is live (it is, since 2026-12-01). Next in the series: part 14, lab 3 (identity and access).

## Copy this

```text
SigKollect's risk register had 17 risks, and not one of them was about the checkout going down.

Sorting the threats by source, using the four types in NIST SP 800-30, showed it. Attackers, human mistakes and regulators were all there. The structural row, failing hardware and software, was empty, for a payments company whose merchants lose sales every minute it is offline. The evidence was already in lab 1: nightly database backups, and a restore nobody had ever tested.

That became risk 18: a 4-hour recovery target, a runbook and a timed restore every quarter. Restore tests don't stop outages, so it stays above the appetite and goes to the board with ten others.

The board paper asks for three decisions: approve 24 actions, accept those 11 risks, and buy the insurance. It ends with an empty decision record for the board to fill in. Lab 2 of this fictional payments company's programme is published.

Sort your own register by threat source. An empty row is either true, or nobody thought of it.

Next: lab 3, where an HR file decides who gets an account.

#CyberSecurity #GRC #RiskManagement #BusinessContinuity #SigKollectBuildLog
```

## First comment (links)

Post straight after the post goes live. All three links were live on 2026-12-03.

```text
Lab 2 in full, if you want to go through it:
The step-by-step guide: https://lawaloyinlola.com/security/labs/sigkollect-risk-register
The case study: https://github.com/lawalOyinlola/cybersecurity-portfolio/tree/main/labs/sigkollect-risk
The three-page board risk paper (PDF): https://lawaloyinlola.com/files/sigkollect-board-risk-paper-v1.0.pdf
```

## Notes

- Drafted 2026-12-03 in LinkedIn mode, with the humanizer pass. Merges the old parts 17 (the risk
  nobody listed) and 18 (the board paper), so lab 2 closes in one post. Delivers part 12's teaser.
- The finding is the empty structural row, not the board paper; the board paper is the close.
- "Attackers, human mistakes and regulators": the adversarial, accidental and "none" rows (a
  regulator acting on a missed duty).
- Limits: the residual scores are targets; no action has run yet. Not in the copy, because the
  post makes no residual claim; keep it in mind for comments.

## Related

- Earlier: [Part 12, the insurance cost test](../sigkollect-build-log-12/post.md)
- Next: Part 14, lab 3 (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| 17 risks and no availability risk; the structural row empty | `content/labs/sigkollect-risk-register.md` §9; D-86, D-88 |
| NIST SP 800-30 Rev 1, Appendix D, Table D-2: four source types | lab 2 page §9; D-86 |
| Nightly backups, restore never tested (lab 1 evidence) | lab 2 page §9; D-88 |
| R-18 treatment: 4-hour recovery target, runbook, timed restore every quarter; stays above the appetite; board accepts | lab 2 page §9; `labs_infra/lab2-risk/treatment-plan.csv` |
| 11 risks to the board; 24 actions; three decisions; empty decision record | board paper v1.0 page 1; lab 2 case study, Result |
| Lab 2 published | cybersecurity-portfolio PR #41 merged 2026-12-01; lab page live |
