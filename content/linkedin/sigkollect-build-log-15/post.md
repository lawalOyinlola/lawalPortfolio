---
title: "SigKollect build log, part 15: what a mover keeps"
platform: linkedin
series: SigKollect build log
part: 15
companion_to: none
status: posted
posted_url: https://lnkd.in/p/e8Br2nEp
posted_date: 2026-12-18
---

# LinkedIn: SigKollect build log, part 15

Post as a document (carousel): upload `carousel.pdf` (2 pages: the key ring, then the run that moved them). Fallback: a two-image post with `key-ring.png` and `the-move.png` (both 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text; the page descriptions below are the record and serve as alt text for the image fallback. Images: SVG sources here, made by `tasks/linkedin-cards-1420.py` (page 2 frames `mover-run.png`); render each SVG to PNG with headless Chrome (same command as part 1), then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-15 "SigKollect log 15: A new job added a key." key-ring the-move`. Post after the lab 3 page is live. Next in the series: part 16, disabled, not deleted.

Document title (58 characters at most; it is also the PDF's own title): **SigKollect log 15: A new job added a key.**

## Copy this

```text
When someone changes jobs, giving them the new access is the easy part. Taking the old access away is the part that gets skipped, and nobody complains, least of all the person who moved.

Skip it for a few years and a long-serving employee holds the access of every job they ever had. That is privilege creep, and it is why SigKollect's joiners, movers and leavers script removes roles as well as adding them.

When a support team lead moved to Compliance in the HR file, the next run did both: it added the compliance role, removed the team lead role, and logged each change under the script's own service account. The team lead role could request changes to a merchant's bank details. A compliance officer has no reason to keep that.

The rule behind it is short. Compare what a person holds with what their current job needs, and remove the difference. A process that only adds can never get there.

Pick someone in your team who changed roles last year and list what they can still reach from the old job.

Next: why a leaver's account is disabled, not deleted.

#CyberSecurity #IAM #IdentityGovernance #LeastPrivilege #SigKollectBuildLog
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `key-ring.png`:

Headline: "A new job added a key. The old key has to come off in the same run." A brass key ring holds one key, labelled ROLE-COMPLIANCE, "the new job: added". A second key, labelled ROLE-OPS-LEAD, "the old job: support team lead", has slid off the ring along a dotted line, with a red stamp reading "REMOVED". Caption: "SK-0024 moved to Compliance. One run added the new role and removed the team lead role." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 15.

Page 2, `the-move.png`:

Headline: "The run that moved them. One apply run: the new role in, the old role out." Below it, a terminal running `python3 tools/jml.py --apply` as of 2026-12-02 with 43 valid HR rows: ADD ROLES SK-0024 ROLE-COMPLIANCE (mover or new role), REMOVE ROLES SK-0024 ROLE-OPS-LEAD (no longer in the HR file), DISABLE SK-0027 (status is left). Three notes follow: add roles, SK-0024 gets ROLE-COMPLIANCE for the new job; remove roles, ROLE-OPS-LEAD goes because the HR file no longer lists it; disable, SK-0027 has left, a different rule for part 16. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 15.

## Notes

- Images (2026-12-17): page 1 is an object metaphor (a key ring: each job adds a key, and the old one must come off); page 2 is the evidence, the apply run.
- Drafted 2026-12-03 in LinkedIn mode (conversational-writing), with the humanizer pass. Lab 3 posts
  are about joiners, movers and leavers concepts, one per post, at Lawal's request.
- The mover is SK-0024 (support team lead to compliance officer), Lawal's HR edit on 2026-12-02 (commit f030230 in the workspace).
- "Privilege creep" ties to lab 2 R-10.

## Related

- Earlier: [Part 14](../sigkollect-build-log-14/post.md)
- Next: part 16, disabled, not deleted (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| The script removes roles as well as adding them | `tools/jml.py` plan(): add and remove sets |
| SK-0024 moved to Compliance; the run added ROLE-COMPLIANCE and removed ROLE-OPS-LEAD, as the service account | screenshot of the 2026-12-02 apply; workspace commit f030230 |
| ROLE-OPS-LEAD can request a bank detail change | `role-catalogue.md`, ROLE-OPS-LEAD access |
