---
title: "SigKollect build log, part 15: what a mover keeps"
platform: linkedin
series: SigKollect build log
part: 15
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 15

Post with one image: `mover-run.png` (2400×1350, 16:9): the 2 December apply run cropped to ADD ROLES and REMOVE ROLES for SK-0024 and DISABLE for SK-0027. Post after the lab 3 page is live. Next in the series: part 16, disabled, not deleted.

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

## Notes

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
