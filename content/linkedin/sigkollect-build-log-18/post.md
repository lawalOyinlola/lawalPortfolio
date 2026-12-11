---
title: "SigKollect build log, part 18: the 10-minute limit that did nothing"
platform: linkedin
series: SigKollect build log
part: 18
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 18

Post with one image: `console-sign-in.png` (2400×1350, 16:9): the lab's "three tries at a 10-minute admin console" diagram (shared flow, no Cookie step, step-up). Post after part 17. Next in the series: part 19, the built-in client that skipped all of this.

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

## Notes

- Drafted 2026-12-08 in LinkedIn mode (conversational-writing), with the humanizer pass. One
  finding: a saved session limit that a second, longer session undid.
- Opens milestone 2 of lab 3. Part 14 already said what SigKollect is, so this part names it only.
- Held back: the passkey that replaced the code (it would be a second finding), and the reload
  count. The lab page body says six reloads within ten minutes while its diagram and alt text say
  within five; check the LOGIN events and fix the page before quoting a number.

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
