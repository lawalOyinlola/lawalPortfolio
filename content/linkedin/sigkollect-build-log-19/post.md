---
title: "SigKollect build log, part 19: the built-in client that skipped MFA"
platform: linkedin
series: SigKollect build log
part: 19
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 19

Image: not made yet. Suggested: a terminal screenshot of the refusal, taken with a made-up user so
no real password appears:

```bash
curl -s -d grant_type=password -d client_id=admin-cli -d username=nobody -d password=x \
  http://127.0.0.1:8080/realms/sigkollect/protocol/openid-connect/token
```

Expected: `{"error":"unauthorized_client","error_description":"Client not allowed for direct access grants"}`.
Check that the reply is that error and not `invalid_grant` before using it. Crop the prompt line.
Next in the series: part 20, one rule that tells two people with the same role apart.

## Copy this

```text
Keycloak's built-in admin-cli client took a username and password and handed back a token. For SigKollect, that went around both the MFA rule and the passkey on the admin console I had just tested.

Every Keycloak realm ships with admin-cli. It accepted direct password sign-ins through a flow that asks for a code only from people who have set one up, so anyone who had not enrolled could get a token with a password alone. An admin inside an approved elevation could get an Admin API token without the passkey or the 10-minute check. Nothing in the lab used the client, and that made it easy to miss.

An automated code reviewer flagged it on the pull request. The fix was one switch, direct access grants off, and the proof was the same request again: it now gets unauthorized_client, "Client not allowed for direct access grants".

List the clients in your identity provider that you did not create, and check which sign-in methods each one still accepts. A client nobody uses is still a way in until it is switched off.

Next: one rule that tells two people with the same role apart.

#CyberSecurity #IAM #Keycloak #MFA #SigKollectBuildLog
```

## Notes

- Drafted 2026-12-08 in LinkedIn mode (conversational-writing), with the humanizer pass. One
  finding: a default client bypassed two controls that had passed their own tests.
- Who found it: CodeRabbit's review of cybersecurity-portfolio #43 and the lab page. The series
  says "an automated code reviewer", as part 10 does.
- Held back: how a token from admin-cli could be used, step by step. The post says what was open
  and how it was closed, not how to use it.

## Related

- Earlier: [Part 18](../sigkollect-build-log-18/post.md)
- Next: [Part 20](../sigkollect-build-log-20/post.md)

## Claims

| Claim | Verified at |
| --- | --- |
| admin-cli accepted direct password sign-ins; the flow asks for a code only from enrolled users | Lab page §5; D-121 |
| Unenrolled users could get a token with a password alone; an elevated admin could get an Admin API token without the passkey or the 10-minute check | Lab page §5; interview-prep Q17 |
| Found by an automated code review | CodeRabbit review, 2026-12-08 session; D-121 |
| Direct access grants off; the same request gets unauthorized_client | Lab page §5; probe result in the 2026-12-08 session |
