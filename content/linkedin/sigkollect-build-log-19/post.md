---
title: "SigKollect build log, part 19: the built-in client that skipped MFA"
platform: linkedin
series: SigKollect build log
part: 19
companion_to: none
status: posted
posted_url: https://lnkd.in/p/enTzH5mm
posted_date: 2026-12-22
---

# LinkedIn: SigKollect build log, part 19

Post as a document (carousel): upload `carousel.pdf` (3 pages: the side door, one switch, then the refusal in the terminal). Fallback: a three-image post with `side-door.png`, `one-switch.png` and `the-refusal.png` (all 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text; the page descriptions below are the record and serve as alt text for the image fallback. Images: SVG sources here, made by `tasks/linkedin-cards-1420.py` (page 3 frames `admin-cli-refusal.png`, Lawal's terminal screenshot); render each SVG to PNG with headless Chrome (same command as part 1), then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-19 "SigKollect log 19: The front door had a passkey." side-door one-switch the-refusal`. Next in the series: part 20, one rule that tells two people with the same role apart.

Page 3 is Lawal's terminal screenshot of the refusal (2026-12-17), taken with a made-up user so no
real password appears, after a plain `$` prompt:

```bash
PROMPT='$ ' && clear
curl -s -w '\nHTTP %{http_code}\n' -d grant_type=password -d client_id=admin-cli -d username=nobody -d password=x http://127.0.0.1:8080/realms/sigkollect/protocol/openid-connect/token
```

`PROMPT` is zsh's prompt (macOS's default shell); in bash, set `PS1='$ '` instead.

The reply was `unauthorized_client`, not `invalid_grant`, with HTTP 400. Only cropped: the row above
(the old prompt, with Lawal's email), the `PROMPT` line and the cursor line are outside the frame.

Document title (58 characters at most; it is also the PDF's own title): **SigKollect log 19: The front door had a passkey.**

## Copy this

```text
Keycloak's built-in admin-cli client took a username and password and handed back a token. For SigKollect, that went around both the MFA rule and the passkey on the admin console I had just tested.

Every Keycloak realm ships with admin-cli. It accepted direct password sign-ins through a flow that asks for a code only from people who have set one up, so anyone who had not enrolled could get a token with a password alone. An admin inside an approved elevation could get an Admin API token without the passkey or the 10-minute check. Nothing in the lab used the client, and that made it easy to miss.

An automated code reviewer flagged it on the pull request. The fix was one switch, direct access grants off, and the proof was the same request again: it now gets unauthorized_client, "Client not allowed for direct access grants".

List the clients in your identity provider that you did not create, and check which sign-in methods each one still accepts. A client nobody uses is still a way in until it is switched off.

Next: one rule that tells two people with the same role apart.

#CyberSecurity #IAM #Keycloak #MFA #SigKollectBuildLog
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `side-door.png`:

Headline: "The front door had a passkey. The built-in admin-cli client was a side door." An indigo wall with two doors. The large one, labelled ADMIN CONSOLE, is closed, with a brass fingerprint plate and "passkey · 10-minute check" under it. The small one, labelled admin-cli, stands open on a lit doorway with a sign reading "password only", and "nothing in the lab used it" under it. Caption: "It handed out tokens for a password alone. One switch closed it: direct access grants off." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 19.

Page 2, `one-switch.png`:

Headline: "One switch. Direct access grants, on Keycloak's built-in admin-cli client." Two panels. Before, direct access grants on: a username and password returned a token; no code from anyone who had not set one up; no passkey, no 10-minute check. After, direct access grants off: the same request gets unauthorized_client, "Client not allowed for direct access grants". Under them: "Found by an automated code reviewer on the pull request. Nothing in the lab used the client, which made it easy to miss." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 19.

Page 3, `the-refusal.png`:

Headline: "The same request, now. admin-cli with direct access grants off." A terminal screenshot: curl -s -w with the HTTP code, -d grant_type=password -d client_id=admin-cli -d username=nobody -d password=x, to http://127.0.0.1:8080/realms/sigkollect/protocol/openid-connect/token. The reply: {"error":"unauthorized_client","error_description":"Client not allowed for direct access grants"}, then HTTP 400. Below, "The answer, larger": the error and HTTP 400 lines from the same screenshot, enlarged. Three notes follow: the request, a password sign-in to admin-cli; unauthorized_client, not invalid_grant, the client is refused, not the password; HTTP 400, the grant is off, so no username and password get a token. Caption: "Run on 17 December 2026 against the lab's Keycloak 26.8.2, with a made-up user, so no real password appears." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 19.

## Notes

- Images (2026-12-17): page 1 is an object metaphor (a guarded front door and an open side door); page 2 is a before-and-after summary drawn from the post's own claims, not a screenshot. Page 3 (added 2026-12-17) is the real terminal screenshot, cropped, not edited; the zoom is a second crop of the same file.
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
