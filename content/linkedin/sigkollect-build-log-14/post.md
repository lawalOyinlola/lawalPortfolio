---
title: "SigKollect build log, part 14: the HR file decides"
platform: linkedin
series: SigKollect build log
part: 14
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 14

Post with one image: `orphan-and-log.png` (2400×1350, 16:9): the lab 3 cover: the 2 December apply run (mover, leaver, the HR row flagged, the orphan) with Keycloak's admin events below it. Post after the lab 3 page is live. Next in the series: part 15, what a mover keeps.

## Copy this

```text
I made one account in Keycloak by hand, the way SigKollect's IT lead does when someone asks in Slack, and gave it production admin. My own provisioning script could never remove it.

The script works from one source of truth, the HR file. Each account is linked to an employee ID, and the script makes Keycloak match the file: it creates joiners, changes movers and disables leavers. An account with no employee ID is outside its reach on purpose, because a tool that guessed who owned an account would be worse than one that asks.

So it reports it instead. The orphan report found the hand-made account the day I made it, the access review marked it for removal, and I disabled it myself, with my name in the admin log.

This is lab 3 of the security programme I'm building for SigKollect, a fictional payments company. In a real company the HR system plays the file's part, and the identity provider syncs from it on a schedule.

Count the accounts in your identity provider that no HR record explains. Each one is access nobody will remove when its owner leaves.

Next: what a mover keeps from the old job.

#CyberSecurity #IAM #IdentityGovernance #Keycloak #SigKollectBuildLog
```

## Notes

- Drafted 2026-12-03 in LinkedIn mode (conversational-writing), with the humanizer pass. Lab 3 posts
  are about joiners, movers and leavers concepts, one per post, at Lawal's request.
- The hand-made account is `temp.contractor` (Lawal's own name on it, kept by Lawal's choice 2026-12-03). It held ROLE-ENG-PLATFORM (production admin).
- Prompt line with Lawal's email cropped out of the screenshot; nothing inside the frame was edited.
- "In a real company": Microsoft documents HR-driven provisioning for Entra ID (Workday, SuccessFactors, scheduled sync); see the lab page section.

## Related

- Earlier: [Part 13](../sigkollect-build-log-13/post.md)
- Next: part 15, what a mover keeps (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| One account made by hand in the console, with production admin (ROLE-ENG-PLATFORM) | `reviews/2026-Q4/cto.csv`; D-94 |
| Accounts linked by employee ID; the script creates, changes, disables to match the HR file | `tools/jml.py` plan(); D-93, D-94 |
| An account with no employee ID is reported, not changed | `jml.py` orphan report; `access-report.py` |
| Found the day it was made; marked for removal in the review; disabled by hand, logged as bootstrap admin | access report 2026-12-02; `reviews/2026-Q4/summary.md`; admin events 2026-12-03 (screenshot) |
| Real companies: HR system as source, identity provider syncs on a schedule | learn.microsoft.com, "What is HR-driven provisioning with Microsoft Entra ID?" |
