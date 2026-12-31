---
title: "SigKollect build log, part 20: same role, different access"
platform: linkedin
series: SigKollect build log
part: 20
companion_to: none
status: posted
posted_url: https://lnkd.in/p/euXA7Eei
posted_date: 2026-12-22
---

# LinkedIn: SigKollect build log, part 20

Post as a document (carousel): upload `carousel.pdf` (3 pages: two lanyards, then Hauwa permitted, then Shadrach denied). Fallback: a three-image post with `two-lanyards.png`, `hauwa-permit.png` and `shadrach-deny.png` (all 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text; the page descriptions below are the record and serve as alt text for the image fallback. Images: SVG sources here, made by `tasks/linkedin-cards-1420.py` (pages 2 and 3 frame the two screenshots); render each SVG to PNG with headless Chrome (same command as part 1), then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-20 "SigKollect log 20: Same role, different answer." two-lanyards hauwa-permit shadrach-deny`. Last part of lab 3.

Document title (58 characters at most; it is also the PDF's own title): **SigKollect log 20: Same role, different answer.**

## Copy this

```text
Hauwa and Shadrach both hold SigKollect's support agent role. Asked whether each may read customer records, Keycloak permits Hauwa and denies Shadrach, because he is a contractor and one rule checks for that.

Roles say what a job needs. They can't say that an agent from an outsourcing firm should not see what an employee in the same job sees, short of a second set of contractor-only roles. So the identity script now copies employment type from the HR file onto each account, and Keycloak's Authorization Services make the call: one policy for the customer operations roles, one that accepts only "employee", joined by one permission set to unanimous.

Two settings carry the rule. A new client's authorization tab starts with a default permission that allows everything, so I deleted it first. And unanimous means every policy must agree. On affirmative, Shadrach's role alone would make Keycloak return Permit.

In the test, Hauwa was permitted, Shadrach was denied by the attribute policy, and an employee engineer was denied by the role policy. That closes lab 3 for this fictional payments company.

Before you write the first rule in a policy engine, check what it already allows. A new Keycloak client allowed everything.

#CyberSecurity #IAM #ABAC #Keycloak #SigKollectBuildLog
```

## First comment (links)

```text
Lab 3, milestone 2, in full:
The step-by-step guide: https://lawaloyinlola.com/security/labs/sigkollect-privileged-access
The case study, tools and playbook: https://github.com/lawalOyinlola/cybersecurity-portfolio/tree/main/labs/sigkollect-iam
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `two-lanyards.png`:

Headline: "Same role. Different answer. One rule tells a contractor apart from an employee." Two SigKollect lanyard badges, both "support agent", both asking "read customer records?". Hauwa's badge has an EMPLOYEE band and a green "PERMIT" stamp. Shadrach's has a striped CONTRACTOR band and a red "DENY" stamp. Caption: "Both hold the support agent role. The employment type comes from the HR file, and every policy must agree." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 20.

Page 2, `hauwa-permit.png`:

Headline: "Hauwa: permitted. Keycloak's Evaluate tab: both policies vote PERMIT." Below it, the screenshot `1-hauwa-permit.png`: client customer-data-api, Authorization, Evaluate; customer records with scope read, overall result Permit; permission "read customer records", decision strategy Unanimous; "employees only" voted to PERMIT, "customer operations roles" voted to PERMIT. Two notes: customer operations roles, PERMIT, she holds the support agent role; employees only, PERMIT, her employment type is employee. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 20.

Page 3, `shadrach-deny.png`:

Headline: "Shadrach: denied. The same check. Under Unanimous, one DENY decides." Below it, the screenshot `2-shadrach-deny.png`: the same evaluation, overall result Deny, denied scope read; "employees only" voted to DENY, "customer operations roles" voted to PERMIT. Two notes: employees only, DENY, his employment type is contractor; customer operations roles, PERMIT, but on its own that is not enough. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 20.

## Notes

- Images (2026-12-17): page 1 is an object metaphor (two identical lanyards, one with a contractor stripe); pages 2 and 3 are the two real Evaluate screenshots.
- Drafted 2026-12-08 in LinkedIn mode (conversational-writing), with the humanizer pass. One
  finding: the same role gives different access once one attribute decides.
- The people are fictional SigKollect staff from the lab's HR file.
- No application asks `customer-data-api` for a decision yet (lab page, limits). The copy says
  Keycloak permits or denies. It must not say that the records are blocked.
- Held back: the spreadsheet app that rewrote every HR date (a separate finding), and the client
  scope fix that put the claim in every staff app's token.
- Closes lab 3. A teaser for lab 4 can go here once lab 4 has a finding to promise.

## Related

- Earlier: [Part 19](../sigkollect-build-log-19/post.md)

## Claims

| Claim | Verified at |
| --- | --- |
| Hauwa and Shadrach hold the same support agent role; Shadrach is a contractor | Lab page §6 table; lab 3 HR file |
| `jml.py` copies `employment_type` from the HR file | Lab page §6; D-116 |
| Role policy and attribute policy joined by one Unanimous permission | Lab page §6; `2026-12-07-abac-permission-unanimous.png` |
| New client's default resource, policy and permission allow everything; deleted first | Lab page §6; D-116 |
| Affirmative lets one passing policy through | Keycloak Authorization Services decision strategies; lab page §6 checkpoint |
| Hauwa permit, Shadrach deny (attribute), Bola deny (role) | `2026-12-08-abac-*-shared-scope.png` |
