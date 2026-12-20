---
title: "SigKollect build log, part 14: the HR file decides"
platform: linkedin
series: SigKollect build log
part: 14
companion_to: none
status: posted
posted_url: https://lnkd.in/p/eB4McvME
posted_date: 2026-12-17
---

# LinkedIn: SigKollect build log, part 14

Post as a document (carousel): upload `carousel.pdf` (2 pages: the lost-property tag, then the run that found it). Fallback: a two-image post with `lost-property.png` and `the-run.png` (both 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text; the page descriptions below are the record and serve as alt text for the image fallback. Images: SVG sources here, made by `tasks/linkedin-cards-1420.py` (page 2 frames `orphan-and-log.png`, the lab 3 cover); render each SVG to PNG with headless Chrome (same command as part 1), then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-14 "SigKollect log 14: One account, made by hand." lost-property the-run`. Post after the lab 3 page is live. Next in the series: part 15, what a mover keeps.

Document title (58 characters at most; it is also the PDF's own title): **SigKollect log 14: One account, made by hand.**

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

## First comment (links)

Post straight after the post goes live. Both links were live on 2026-12-17.

```text
Lab 3 in full, if you want to go through it:
The step-by-step guide: https://lawaloyinlola.com/security/labs/sigkollect-joiners-movers-leavers
The case study: https://github.com/lawalOyinlola/cybersecurity-portfolio/tree/main/labs/sigkollect-iam
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `lost-property.png`:

Headline: "One account, made by hand. My own provisioning script could never remove it." A brass key hangs by a string from a manila luggage tag with a teal band reading "LOST PROPERTY". The tag lists: account, temp.contractor; access, production admin; employee, none; owner, unknown. The last two are underlined in red, and a red stamp across the foot of the tag reads "NO HR RECORD". Caption: "It has no HR record, so the script reports it. A person has to remove it." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 14.

Page 2, `the-run.png`:

Headline: "The run that found it. The apply run: three changes made, one HR row and one account reported." Below it, the lab 3 cover: a terminal running `python3 tools/jml.py --apply` as of 2026-12-02 with 43 valid HR rows. It adds a role for SK-0024 (mover), removes SK-0024's old role, disables SK-0027 (left), flags SK-0042's HR row (end date passed, status still active) and reports temp.contractor as an orphan with no employee ID. Under the terminal, Keycloak's admin events list. Four notes follow: add, remove, disable, for accounts the HR file names; HR data, a row whose columns disagree goes back to HR; orphan, no employee ID, reported and not removed; admin events, the script's changes logged under its own service account. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 14.

## Notes

- Drafted 2026-12-03 in LinkedIn mode (conversational-writing), with the humanizer pass. Lab 3 posts
  are about joiners, movers and leavers concepts, one per post, at Lawal's request.
- The hand-made account is `temp.contractor` (Lawal's own name on it, kept by Lawal's choice 2026-12-03). It held ROLE-ENG-PLATFORM (production admin).
- Images (2026-12-17): page 1 is an object metaphor (a key with a lost-property tag: access nobody can trace to a person); page 2 is the evidence, the lab 3 cover. Parts 14 to 17 share the lab 3 palette (manila, teal, a red stamp).
- Prompt line with Lawal's email cropped out of the screenshot; nothing inside the frame was edited.
- "In a real company": Microsoft documents HR-driven provisioning for Entra ID (Workday, SuccessFactors, scheduled sync); see the lab page section.

## Related

- Earlier: [the lab 1 pack](../sigkollect-lab-1-pack/post.md); before it, [Part 13](../sigkollect-build-log-13/post.md)
- Next: [Part 15, what a mover keeps](../sigkollect-build-log-15/post.md)

## Claims

| Claim | Verified at |
| --- | --- |
| One account made by hand in the console, with production admin (ROLE-ENG-PLATFORM) | `reviews/2026-Q4/cto.csv`; D-94 |
| Accounts linked by employee ID; the script creates, changes, disables to match the HR file | `tools/jml.py` plan(); D-93, D-94 |
| An account with no employee ID is reported, not changed | `jml.py` orphan report; `access-report.py` |
| Found the day it was made; marked for removal in the review; disabled by hand, logged as bootstrap admin | access report 2026-12-02; `reviews/2026-Q4/summary.md`; admin events 2026-12-03 (screenshot) |
| Real companies: HR system as source, identity provider syncs on a schedule | learn.microsoft.com, "What is HR-driven provisioning with Microsoft Entra ID?" |
