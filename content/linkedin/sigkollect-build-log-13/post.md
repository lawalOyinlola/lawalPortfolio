---
title: "SigKollect build log, part 13: the risk nobody listed"
platform: linkedin
series: SigKollect build log
part: 13
companion_to: none
status: posted
posted_url: https://lnkd.in/p/eEayJV-3
posted_date: 2026-12-12
---

# LinkedIn: SigKollect build log, part 13

Post as a document (carousel): upload `carousel.pdf` (3 pages: the closed sign, the threat-source tally, then page 1 of the board paper). Fallback: a three-image post with `closed-sign.png`, `threat-tally.png` and `board-paper.png` (all 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text; the page descriptions below are the record and serve as alt text for the image fallback. Images: SVG sources here, made by `tasks/linkedin-cards-1113.py` (page 3 frames a copy of `public/images/labs/sigkollect-risk-register/board-paper-page-1.png`); render each SVG to PNG with headless Chrome (same command as part 1), then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-13 "SigKollect log 13: The register had 17 risks." closed-sign threat-tally board-paper`. Post after lab 2 is live (it is, since 2026-12-01). Next in the series: the lab 1 pack (the standalone document post in `../sigkollect-lab-1-pack/`), the day after this part; then part 14, lab 3 (identity and access).

Document title (58 characters at most; it is also the PDF's own title): **SigKollect log 13: The register had 17 risks.**

## Copy this

```text
SigKollect's risk register had 17 risks, and not one of them was about the checkout going down.

Sorting the threats by source, using the four types in NIST SP 800-30, showed it. Attackers, human mistakes and regulators were all there. The structural row, failing hardware and software, was empty, for a payments company whose merchants lose sales every minute it is offline. The evidence was already in lab 1: nightly database backups, and a restore nobody had ever tested.

That became risk 18: a 4-hour recovery target, a runbook and a timed restore every quarter. Restore tests don't stop outages, so it stays above the appetite and goes to the board with ten others.

The board paper asks for three decisions: approve 24 actions, accept those 11 risks, and buy the insurance. It ends with an empty decision record for the board to fill in. Lab 2 of this fictional payments company's programme is published.

Sort your own register by threat source. An empty row is either true, or nobody thought of it.

Next: all of lab 1 in one 44-page document.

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

## Page descriptions (the record; alt text for the image fallback)

Page 1, `closed-sign.png`:

```text
A shop door at night with a sign hanging behind the glass. Headline above it: "The register had 17 risks. Not one was about the checkout going down." The sign reads "Sorry, we're closed. The checkout is offline." A yellow sticky note on the glass, handwritten: "Not in the risk register until a threat sort found the gap. Now R-18." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 13.
```

Page 2, `threat-tally.png`:

```text
A tally sheet headed "Where the first 17 risks came from". The headline reads "Sorted by threat source, the outage rows were empty." Note: the four source types in NIST SP 800-30, plus "none" for a consequence; a risk with two sources counts in both rows. Tallies: adversarial, someone who means harm, 13; accidental, a mistake at work, 2; structural, failing hardware or software, 0, circled in red with "the checkout going down"; environmental, disaster or outside outage, 0; none, a consequence such as a missed duty, 4. A box at the foot: "Added: R-18, payments cannot be restored after an outage. A 4-hour recovery target, a runbook, a timed restore every quarter. Still above the appetite, so it goes to the board." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 13.
```

Page 3, `board-paper.png`:

```text
Headline: "Three decisions for the board. Approve 24 actions. Accept 11 risks. Buy the insurance." Below it, page 1 of the SigKollect board risk paper, version 1.0, 1 December 2026, marked as a fictional lab exercise: the three decisions asked of the board, an empty board decision record, three figures (18 risks in the register, 0 then 7 within the appetite, 11 for the board to accept) and a section on why some risks stay above the appetite. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 13.
```

## Notes

- Images (2026-12-03): page 1 is a pun on the "register" (risk register and the till) and the shop being shut; page 2 is the evidence, counted from `risk-register.csv` without R-18 (adversarial 13, accidental 2, structural 0, environmental 0, none 4; the lab 2 figure shows 13, 3, 1, 0, 4 with R-18); page 3 is the real board paper page. The tally headline says "the outage rows" because environmental was empty too, as the lab 2 page says.
- Drafted 2026-12-03 in LinkedIn mode, with the humanizer pass. Merges the old parts 17 (the risk
  nobody listed) and 18 (the board paper), so lab 2 closes in one post. Delivers part 12's teaser.
- The finding is the empty structural row, not the board paper; the board paper is the close.
- "Attackers, human mistakes and regulators": the adversarial, accidental and "none" rows (a
  regulator acting on a missed duty).
- Limits: the residual scores are targets; no action has run yet. Not in the copy, because the
  post makes no residual claim; keep it in mind for comments.

## Related

- Earlier: [Part 12, the insurance cost test](../sigkollect-build-log-12/post.md)
- Next: [the lab 1 pack](../sigkollect-lab-1-pack/post.md); then [Part 14, the HR file decides](../sigkollect-build-log-14/post.md)

## Claims

| Claim | Verified at |
| --- | --- |
| 17 risks and no availability risk; the structural row empty | `content/labs/sigkollect-risk-register.md` §9; D-86, D-88 |
| NIST SP 800-30 Rev 1, Appendix D, Table D-2: four source types | lab 2 page §9; D-86 |
| Nightly backups, restore never tested (lab 1 evidence) | lab 2 page §9; D-88 |
| R-18 treatment: 4-hour recovery target, runbook, timed restore every quarter; stays above the appetite; board accepts | lab 2 page §9; `labs_infra/lab2-risk/treatment-plan.csv` |
| 11 risks to the board; 24 actions; three decisions; empty decision record | board paper v1.0 page 1; lab 2 case study, Result |
| Lab 2 published | cybersecurity-portfolio PR #41 merged 2026-12-01; lab page live |
