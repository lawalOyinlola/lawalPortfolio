---
title: "SigKollect build log, part 18: the 10-minute limit that did nothing"
platform: linkedin
series: SigKollect build log
part: 18
companion_to: none
status: posted
posted_url: https://lnkd.in/p/eMxhgKXq
posted_date: 2026-12-22
---

# LinkedIn: SigKollect build log, part 18

Post as a document (carousel): upload `carousel.pdf` (2 pages: the open door, then three tries). Fallback: a two-image post with `session-expired.png` and `three-tries.png` (both 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text; the page descriptions below are the record and serve as alt text for the image fallback. Images: SVG sources here, made by `tasks/linkedin-cards-1420.py` (page 2 frames `console-sign-in.png`); render each SVG to PNG with headless Chrome (same command as part 1), then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-18 "SigKollect log 18: The 10-minute limit did nothing." session-expired three-tries`. Post after part 17. Next in the series: part 19, the built-in client that skipped all of this.

Document title (58 characters at most; it is also the PDF's own title): **SigKollect log 18: The 10-minute limit did nothing.**

## Copy this

```text
I gave SigKollect's admin console a 10-minute idle limit, waited longer, and clicked. The page refreshed without asking for anything. The setting was saved, and it did nothing.

Keycloak keeps two sessions for a signed-in admin: one for the console, and one for the realm that gives single sign-on. The limit ended the console's session. The realm session had time left on its 30 minutes, and the cookie step used it to start a new console session silently.

My first fix dropped the cookie step for the console. The limit worked, but the console asked for a password on every reload and new tab, which teaches admins never to reload. The fix I kept is a step-up flow where the password and the second factor each count for 10 minutes. Reloads inside that window pass quietly. After 13 idle minutes, still inside the realm's 30, the console went to the password page.

To test yours, turn on saved sign-in events (Keycloak doesn't save them by default). Set an idle limit on your admin app, and check no background token refresh keeps it alive. Wait past it, inside your SSO idle time, and load fresh data. A login with no prompt is a silent sign-in, most likely your SSO session.

Next: the built-in client that skipped all this.

#CyberSecurity #IAM #Keycloak #SessionManagement #SigKollectBuildLog
```

## First comment (links)

```text
Lab 3, milestone 2: privileged access and MFA for a fictional payments company.
The step-by-step guide: https://lawaloyinlola.com/security/labs/sigkollect-privileged-access
The case study, tools and playbook: https://github.com/lawalOyinlola/cybersecurity-portfolio/tree/main/labs/sigkollect-iam
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `session-expired.png`:

Headline: "The 10-minute limit did nothing. The realm's session signed the console back in." An indigo door stands open on a lit doorway. A sign hangs in the doorway: "SESSION EXPIRED, idle limit: 10 min". A brass tag hanging by the door frame reads "realm session, 30 min left". Caption: "The console's own session ended. The realm's had time left, and the cookie step used it to sign back in without a prompt." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 18.

Page 2, `three-tries.png`:

Headline: "Three tries. Keycloak 26.8.2: the realm idles out after 30 minutes, the console after 10." Below it, the lab diagram "Three tries at a 10-minute admin console": 1, shared flow, page refreshed with no password and no code; 2, no Cookie step, asked on every reload and new tab; 3, step-up with max age, six reloads in 5 minutes with no prompt, idle 13 minutes gave the password page. Three notes follow, one per try. Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 18.

## Notes

- Images (2026-12-17): page 1 is an object metaphor (an open door under a SESSION EXPIRED sign, the realm session's key tag still hanging); page 2 is the evidence, the three-tries diagram. Parts 18 to 20 use the privileged access palette (indigo and brass).
- Drafted 2026-12-08 in LinkedIn mode (conversational-writing), with the humanizer pass. One
  finding: a saved session limit that a second, longer session undid.
- Opens milestone 2 of lab 3. Part 14 already said what SigKollect is, so this part names it only.
- Held back: the passkey that replaced the code (it would be a second finding), and the reload
  count. The count is checked (2026-12-17): the saved LOGIN events for `security-admin-console` show
  one sign-in at 14:36:52 on 2026-12-07, just after the step-up flow was bound to the console,
  then six more in the same session by 14:41:35, within five minutes. The lab page body said "within
  ten minutes" and now says five, as the diagram, its alt text and page 2 above do.

## Related

- Earlier: [Part 17](../sigkollect-build-log-17/post.md)
- Next: [Part 19](../sigkollect-build-log-19/post.md)

## Claims

| Claim | Verified at |
| --- | --- |
| 10-minute idle limit on the console client; realm idle 30 minutes | Lab page §4 and §5; D-112; `2026-12-07-admin-console-client-session-limits.png` |
| Click after the limit refreshed with no prompt; the Cookie step re-signed the console | Lab page §5; D-113 |
| First fix without the Cookie step asked on every reload and new tab | Lab page §5; D-113 |
| Step-up: password and second factor each valid for 600 seconds | Lab page §5; D-114; `2026-12-07-admin-step-up-flow.png` |
| After 13 idle minutes the console went to the password page | Lab page §5; `2026-12-07-console-password-after-10-min-idle.png` |
