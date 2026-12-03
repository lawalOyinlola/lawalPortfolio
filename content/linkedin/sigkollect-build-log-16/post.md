---
title: "SigKollect build log, part 16: disabled, not deleted"
platform: linkedin
series: SigKollect build log
part: 16
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 16

Post with one image: `jml-rules.png` (2400×1350, 16:9): the lab's "one HR row, five rules" diagram with SK-0042 stamped LEAVER. Post after the lab 3 page is live. Next in the series: part 17, the review that removed something.

## Copy this

```text
SigKollect's identity script disables a leaver's account and never deletes it. A deleted account leaves its admin events pointing at an ID nobody can put a name to.

Three rules decide when. Access ends at the end of the last working day, so nobody is cut off mid-handover. A dismissal that can't wait sets the HR status to "left", and the script acts the same day. And when two HR columns disagree, the safer one wins: one engineer's end date had passed while their status still said active, so the script treated them as a leaver and flagged the row for HR.

Joiners get the mirror rule. No account exists before the first working day, so a new hire starting next week has nothing to phish yet.

The disabled account is meant to be deleted once the log retention period ends. Until then, every change it made still points at a person.

Ask how your offboarding handles a status that says active and a last day in the past. If the answer depends on which column someone reads first, write the rule down.

Next: the access review that removed something.

#CyberSecurity #IAM #IdentityGovernance #Offboarding #SigKollectBuildLog
```

## Notes

- Drafted 2026-12-03 in LinkedIn mode (conversational-writing), with the humanizer pass. Lab 3 posts
  are about joiners, movers and leavers concepts, one per post, at Lawal's request.
- "An ID nobody can put a name to" is an inference: Keycloak admin events record the acting user's ID, and a deleted user's ID no longer resolves. Not tested.
- Deletion after log retention is the design in `hr-columns.md`; no deletion job exists yet.

## Related

- Earlier: [Part 15](../sigkollect-build-log-15/post.md)
- Next: part 17, the review that removed something (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| Leavers disabled, never deleted | `jml.py` apply(): disable; `hr-columns.md` |
| Access ends at the end of the last day; status left acts the same day | D-93; `jml.py` desired_state() |
| Safer column wins: SK-0042 end date passed, status active, treated as leaver and flagged | `jml.py` desired_state(); dry run 2026-12-02 |
| No account before the first working day | `jml.py` desired_state() "future"; SK-0020 not created on 2026-12-02 |
| Deleted after log retention | `hr-columns.md`, leaver row (design, not built) |
