---
title: "SigKollect build log, part 17: the review that removed something"
platform: linkedin
series: SigKollect build log
part: 17
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 17

Post with one image: `review-loop.png` (2400×1350, 16:9): the lab's review-loop diagram: prepare, decide, check, then the two removal paths. Post after the lab 3 page is live. Next in the series: part 18, the 10-minute limit that did nothing (milestone 2).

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

## Notes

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
