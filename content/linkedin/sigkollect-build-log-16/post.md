---
title: "SigKollect build log, part 16: disabled, not deleted"
platform: linkedin
series: SigKollect build log
part: 16
companion_to: none
status: posted
posted_url: https://lnkd.in/p/ene79uiu
posted_date: 2026-12-20
---

# LinkedIn: SigKollect build log, part 16

Post as a document (carousel): upload `carousel.pdf` (2 pages: the disabled badge, then first match wins). Fallback: a two-image post with `disabled-badge.png` and `first-match.png` (both 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text; the page descriptions below are the record and serve as alt text for the image fallback. Images: SVG sources here, made by `tasks/linkedin-cards-1420.py` (page 2 frames `jml-rules.png`); render each SVG to PNG with headless Chrome (same command as part 1), then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-16 "SigKollect log 16: Disabled, never deleted." disabled-badge first-match`. Post after the lab 3 page is live. Next in the series: part 17, the review that removed something.

Document title (58 characters at most; it is also the PDF's own title): **SigKollect log 16: Disabled, never deleted.**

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

## Page descriptions (the record; alt text for the image fallback)

Page 1, `disabled-badge.png`:

Headline: "Disabled, never deleted. A deleted account leaves its log pointing at an ID with no name." A SigKollect staff badge with a photo outline reads: employee SK-0027, status left, account disabled, with a red "DISABLED" stamp. Beside it, a paper shredder crossed out with a red no sign, labelled "not deleted". Caption: "Kept until the log retention period ends, so every change it made still points at a person." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 16.

Page 2, `first-match.png`:

Headline: "First match wins. How jml.py decides what an account should look like today." Below it, the lab diagram "One HR row, five rules, first match wins": the HR row for SK-0042 (end date 2026-11-28 passed, status still active) stamped LEAVER, matching rule 2, "end_date has passed". The five rules: status is left; end_date has passed; status is suspended; start_date is after today; anything else. Three notes follow: status is left, disable today for a dismissal that cannot wait; end date has passed, disable even when status says active and flag HR; start date after today, no account before the first working day. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 16.

## Notes

- Images (2026-12-17): page 1 is an object metaphor (a staff badge stamped DISABLED next to a crossed-out shredder); page 2 is the evidence, the five-rule diagram. SK-0027 is on the badge because it is the leaver the 2 December run disabled; SK-0042 (the end-date case) had no account made.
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
