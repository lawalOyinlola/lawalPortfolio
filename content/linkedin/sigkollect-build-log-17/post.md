---
title: "SigKollect build log, part 17: the review that removed something"
platform: linkedin
series: SigKollect build log
part: 17
companion_to: none
status: posted
posted_url: https://lnkd.in/p/eA2bjQJe
posted_date: 2026-12-20
---

# LinkedIn: SigKollect build log, part 17

Post as a document (carousel): upload `carousel.pdf` (2 pages: the change request, then how the review removed it). Fallback: a two-image post with `same-hand.png` and `review-path.png` (both 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text; the page descriptions below are the record and serve as alt text for the image fallback. Images: SVG sources here, made by `tasks/linkedin-cards-1420.py` (page 2 frames `review-loop.png`); render each SVG to PNG with headless Chrome (same command as part 1), then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-17 "SigKollect log 17: One person, both signatures." same-hand review-path`. Post after the lab 3 page is live. Next in the series: part 18, the 10-minute limit that did nothing (milestone 2).

Document title (58 characters at most; it is also the PDF's own title): **SigKollect log 17: One person, both signatures.**

## Copy this

```text
SigKollect's first access review removed 2 of 38 role assignments. One let a support team lead request a change to a merchant's bank details and approve that same change.

Each role owner got a sheet of everyone holding their role. Every remove needed a reason, and so did every keep on a privileged role, because a bare "keep" is how reviews turn into rubber stamps. A checker refused the review while any row was blank, had no reason where one was needed, or was reviewed by the person it was about.

The two removals took different paths. The team lead is in the HR file, so HR removed the role there and the next provisioning run took it away. Removing it in Keycloak directly would only have lasted until that run put it back. The other was the hand-made admin account from part 14. It has no HR record, so I disabled it by hand.

Lab 3's first milestone, identity lifecycle for this fictional payments company, is published.

If your last review approved every line, count how many keeps carry a written reason. That number is what the review actually checked.

Next: the 10-minute limit that did nothing.

#CyberSecurity #IAM #IdentityGovernance #AccessReview #SigKollectBuildLog
```

## First comment (links)

Post straight after the post goes live. Check first that the lab 3 page is published (`draft: false`) and that the cybersecurity-portfolio branch `lab/sigkollect-iam` is merged, or both links fail.

```text
Lab 3, milestone 1, in full:
The step-by-step guide: https://lawaloyinlola.com/security/labs/sigkollect-joiners-movers-leavers
The case study, with the scripts and the review sheets: https://github.com/lawalOyinlola/cybersecurity-portfolio/tree/main/labs/sigkollect-iam
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `same-hand.png`:

Headline: "One person, both signatures. The first access review removed 2 of 38 role assignments." A manila change request form: change, merchant bank details; "requested by" and "approved by" carry the same signature, each above "support team lead", joined by a red bracket marked "same person". A red stamp reads "ROLE REMOVED". Caption: "One role let a support team lead request a bank change and approve it. HR removed the role; the next run took it away." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 17.

Page 2, `review-path.png`:

Headline: "How the review removed it. The 2026-Q4 review: 36 keep, 2 remove, 0 problems." Below it, the lab diagram "The review changes access only through the HR file": prepare (9 sheets, 38 rows), decide (a reason for every remove and every privileged keep), check (0 problems, 36 keep, 2 remove), then two paths: SK-0025 in the HR file, removed by HR and the next `jml.py --apply`; temp.contractor with no HR record, disabled by hand. Three notes follow: check, refuses blank rows, missing reasons and self-reviews; in the HR file, HR removes the role and the next run takes it away; no HR record, disabled by hand. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 17.

## Notes

- Images (2026-12-17): page 1 is an object metaphor (one form, the same signature twice: request and approve in one person); page 2 is the evidence, the review-loop diagram.
- Drafted 2026-12-03 in LinkedIn mode (conversational-writing), with the humanizer pass. Lab 3 posts
  are about joiners, movers and leavers concepts, one per post, at Lawal's request.
- Review decisions are Lawal's, with the agent's help filling in the sheets (D-100). The post says "the review", not who filled it.
- Closes lab 3 milestone 1; post after the lab page and case study are live.

## Related

- Earlier: [Part 16](../sigkollect-build-log-16/post.md)
- Next: [Part 18](../sigkollect-build-log-18/post.md)

## Claims

| Claim | Verified at |
| --- | --- |
| 2 of 38 removed | `reviews/2026-Q4/summary.md` |
| Request-and-approve pair: ROLE-OPS-LEAD with ROLE-FIN-PAYOUT-APPROVER | `role-catalogue.md`, combinations to avoid; lab 2 R-13 |
| Reasons for every remove and privileged keep; self-review refused | `tools/access-review.py` check() |
| Team lead's role removed via HR file and the next JML run; hand-made account disabled by hand | D-100; screenshot of the 2026-12-03 apply |
