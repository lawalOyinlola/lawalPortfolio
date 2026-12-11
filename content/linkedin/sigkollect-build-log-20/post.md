---
title: "SigKollect build log, part 20: same role, different access"
platform: linkedin
series: SigKollect build log
part: 20
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 20

Post with two images, in this order: `1-hauwa-permit.png` (Keycloak's Evaluate tab: both policies
vote PERMIT, decision Permit) and `2-shadrach-deny.png` (the same check for Shadrach: "employees
only" votes DENY, the role policy PERMIT, decision Deny under Unanimous). Both are real screenshots
from the lab evidence. Last part of lab 3.

## Copy this

```text
Hauwa and Shadrach both hold SigKollect's support agent role. Asked whether each may read customer records, Keycloak permits Hauwa and denies Shadrach, because he is a contractor and one rule checks for that.

Roles say what a job needs. They can't say that an agent from an outsourcing firm should not see what an employee in the same job sees, short of a second set of contractor-only roles. So the identity script now copies employment type from the HR file onto each account, and Keycloak's Authorization Services make the call: one policy for the customer operations roles, one that accepts only "employee", joined by one permission set to unanimous.

Two settings carry the rule. A new client's authorization tab starts with a default permission that allows everything, so I deleted it before writing anything. And unanimous means every policy must agree; on affirmative, Shadrach's role alone would let him in.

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

## Notes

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
