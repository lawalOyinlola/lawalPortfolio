---
title: "Admin Rights With an End Time: Privileged Access and MFA in Keycloak"
description: "Give a fictional payments company admin accounts that hold no rights until the CTO approves a window, a scheduled job that takes the rights away when nobody is watching, MFA for every account, a passkey step-up on the admin console, and one attribute rule that keeps contractors out of customer data."
date: 2026-12-08
tags: [iam, keycloak, privileged-access, just-in-time-access, mfa, passkeys, segregation-of-duties, abac]
platform: "Self-hosted"
target: "A fictional payments company (SigKollect)"
difficulty: "Medium"
os: "N/A"
categories: [iam]
tools: [Keycloak, "Keycloak Admin REST API", "Keycloak Authorization Services", Python, launchd, "macOS Keychain", Bitwarden]
cves: []
skills: [privileged-access, just-in-time-access, break-glass, mfa, session-management, step-up-authentication, segregation-of-duties, abac]
status: own-lab
series: "The SigKollect programme · GRC and IAM"
order: 3
draft: false
cover: /images/labs/sigkollect-privileged-access/coverimage.png
coverAlt: "Two screenshots from the lab, framed on a deep indigo background and outlined in brass. On top, Keycloak's admin console for the SigKollect realm, signed in as Grace Etim under an approved elevation: the menu shows only Users, Groups and Events. Over its lower right corner, the log of the scheduled expiry job on 7 December 2026: runs at 09:07, 09:22 and 09:37 clear nothing, then the line REMOVED adm.grace.etim: manage-users, view-events, view-users (no approval in force), and the 09:52 run reports 1 admin account cleared."
---

> **⚠️ A lab, not advice.** SigKollect, its people and its history are invented. Nothing here is
> client work. Keycloak runs on one laptop, on the loopback address only, and the section on what
> this does not cover says what a real deployment would add. Nothing here claims that SigKollect,
> or anyone, complies with a law or a standard.

On 7 December I gave SigKollect's admin console a 10-minute idle limit, signed in as an admin, and
left the tab alone for longer than that. Then I clicked a menu item. The page refreshed and carried on,
with no password and no code. The setting was saved and Keycloak showed it, and it did nothing,
because a second, longer session behind it signed the console straight back in. Fixing that took
two attempts and a sign-in flow of its own, and it is the clearest example in this lab of a control
that looks switched on.

[Milestone 1](/security/labs/sigkollect-joiners-movers-leavers) ended with a list of what it left
open. Every change in the console was logged as one shared bootstrap admin, nobody had MFA, two
roles that must never meet in one person were only written down, and no rule decided who could
read customer data beyond the role itself. This milestone closes those. Admin accounts now hold no
admin rights until the CTO approves a window of at most four hours, and a scheduled job takes the
rights away when the window ends, whether or not anyone remembers. Every account uses MFA, the
admin console asks for a passkey, and one attribute from the HR file keeps contractors out of
customer records even when they hold the right role.

## How this works in a real company

Microsoft calls the pattern just-in-time access. Its Privileged Identity Management service for
Entra ID lists the parts: privileged access that is just in time, assignments with start and end
dates, approval to activate a role, MFA to activate it, a justification for each activation, and
an audit history. A person is *eligible* for a role and *activates* it when the work needs it,
instead of holding it all the time.

Keycloak has no such feature, so this lab builds the same parts by hand. That is the point of
building it: once you have decided who approves, how long a window lasts, what ends it and what
happens to a role somebody added outside the process, you know which questions to ask of a
product that does it for you.

| In this lab | In a real company |
|---|---|
| `sod-matrix.csv`, the block in `jml.py` and `sod-check.py` | Segregation of duties rules in an identity governance tool |
| `admin-accounts.csv` and the `adm.` accounts | Separate admin accounts issued through the HR process |
| `elevations.csv`, written by the CTO | An approval request in the PAM or ticketing tool |
| `elevate.py` and the 15-minute launchd job | Entra PIM, or a PAM product's just-in-time access |
| The `breakglass` account in Bitwarden | Emergency access accounts kept out of daily use |
| Keycloak flows, session limits and the step-up | Conditional access and authentication strength policies |
| `customer-data-api` in Keycloak Authorization Services | The policy engine an application asks before it returns data |

## What you are building

| # | Step | Output |
|---|---|---|
| 1 | Segregation of duties | Three role pairs blocked by the sync script and found by a read-only check, with exceptions treated as risk acceptances |
| 2 | Break-glass and admin accounts | One sealed server admin; `adm.` accounts for the two IT admins, with no rights and MFA from the first sign-in |
| 3 | Just-in-time elevation | Approvals in a file, a grant script, and a job that removes expired rights every 15 minutes |
| 4 | MFA and session limits | An authenticator for every account, and an 8-hour ceiling on a sign-in |
| 5 | The admin console step-up | Password and passkey, asked again after 10 minutes |
| 6 | The attribute rule | Contractors get no customer data, decided by Keycloak |

You need the set-up from milestone 1: Keycloak 26.8.2 in Docker, Python 3, and the `jml.py`
script. The new scripts again use the standard library only.

An AI assistant worked with me on this lab, the same way as in milestone 1. It drafted the
scripts and explained each part that teaches a security concept, proposed the options for every
decision, and checked my console work against the live server. I made every decision in the lab's
log, wrote the conflict rules and the HR rows, did the console work by hand, ran every command and
wrote every approval. When the assistant tried to add an approval to the file itself, the tool
that guards its actions blocked it: approvals are written by the approver.

## 1. Segregation of duties

**Goal:** no one person holds both halves of a job that needs two.

The access review in milestone 1 found a support team lead who could also approve payouts, so one
person could request a change to a merchant's bank details and approve it. That was found by eye,
once. This step turns it into a rule a script checks every run.

`sod-matrix.csv` lists the pairs. I wrote two of the reasons myself. IT admin with HR admin would
let one person control who is employed and the accounts and permissions that follow, which in an
attacker's hands is every account. IT admin with security would let IT review and approve its own
work and read its own logs. With the payout pair, that makes three rules Keycloak can see. A fourth
pair, developer and maintainer on the same change, is enforced in GitHub by branch protection, so
the matrix records it as a note, not a rule.

The control works in two places. `jml.py` will not grant the role that completes a pair, and says
so in its plan. That is the preventive half. `sod-check.py` reads Keycloak with the read-only
client and lists every pair already held, including any granted by hand in the console, and exits
with code 1 when a pair has no exception. That is the detective half, and it can stop a pipeline.

An exception is a risk acceptance, so lab 1's RACI decides who signs it. The owner of either role
approves when the risk, with a compensating control, stays within the appetite. The board approves
when it does not. Nobody approves their own. Every exception ends within 90 days, one access review
cycle, so none becomes permanent without coming back to a person.

I tested it on a scratch copy against the live realm. A joiner whose HR row asked for IT admin and
HR admin got neither. A valid 14-day exception from the CFO let the payout pair through, and an
exception of 120 days, one approved by someone who owns neither role, one self-approved, one that
had expired and one with no compensating control were each ignored with a reason. On the live
realm the check found no conflicts.

**Checkpoint:** grant both roles of a pair in the console, then run `sod-check.py`. It should exit
1 and name the person. If it exits 0, your check only sees what your script granted.

## 2. Break-glass and admin accounts

**Goal:** nobody signs in with server power for daily work, and every admin action carries a
person's name.

Keycloak's own guidance is that the bootstrap admin should exist only as long as it takes to set up
permanent, more secure admin access, and that you remove it by hand. Until this milestone every
console change in this lab was logged as that one shared account.

Server power now sits in one master-realm account, `breakglass`, used only when nothing else works.
Its password started life in the lab's `.env` file, where I had pasted it. The assistant counted
the line without printing it and I moved it to Bitwarden. The master realm's own event log was
off, so I turned it on: an emergency account whose use leaves no record is not under control.

Daily admin work happens in the `sigkollect` realm, through accounts that cannot touch the server
or any other realm. Only the two holders of the IT admin role get one. `jml.py` creates each from
`admin-accounts.csv`, linked to the same employee ID as the person's daily account, so a leaver
loses both in one run. The username is `adm.` plus the daily one, and the account is created with
no role, no password, and two required actions: set a password and enrol an authenticator.

The first `--apply` failed. I had given the admin account the last name "Nnaji (admin)", and
Keycloak refused it with `error-person-name-invalid-character`. Nothing had been created, so the
fix was to keep the person's own name and let the `adm.` prefix mark the account.

On first sign-in Keycloak asked for an authenticator code and then a new password. Once signed in,
the admin console refused the account: it holds no admin role. With the admin accounts tested and
the break-glass account in Bitwarden, I deleted the bootstrap admin, and later took its variables
out of the Compose file. Keycloak creates that account only on the first start, when the master
realm does not exist yet, so a restart does not bring it back.

## 3. Just-in-time elevation

**Goal:** admin rights exist only inside a window the CTO approved, and end on their own.

An elevation starts as a row in `elevations.csv`: who, which profile, why, who approved it, where
the approval is written, and a start and end time with a time zone. There are two profiles. `users`
gives the user-management screens for account work, and `realm` gives full realm admin for
settings. `elevate.py grant` checks every row before it acts on any: the person has an admin
account, the approver is the CTO and not the person, the reason and reference are filled, and the
window is at most four hours. A row that fails grants nothing and the script says why.

![The elevation window for EL-3 on 7 December 2026. The CTO approved Grace Etim's users profile from 09:30 to 09:40 UTC. At 09:30 elevate.py granted manage-users, view-users and view-events. The launchd expiry job ran at 09:22, before the grant, and at 09:37, inside the window, and cleared nothing. The window closed at 09:40 with nothing running. At 09:52 the job found no approval in force and removed the three roles, 12 minutes after the window. With a 15-minute schedule, a role can outlast a window by up to 15 minutes, so while the job runs the longest elevation is 4 hours and 15 minutes; a missed run leaves the roles longer.](/images/labs/sigkollect-privileged-access/elevation-window.svg)

The harder part was the end. Granting runs while a person watches, but expiry has to run when
nobody is. I first planned for the job to sign in with the everyday sync account, which already had
user management. A test settled it: that account was refused with a 403 both when adding and when
removing an admin role, and could not even see one. Changing admin roles in either direction needs
admin power.

So the job signs in as the elevation client, which holds realm admin, with its secret read from the
macOS Keychain. Only `expire` may read it from there. `grant` refuses the Keychain and always asks
for the secret from Bitwarden. That rule lives in my script, not in Keycloak: the secret holds realm
admin, and anything running as my macOS user can read the Keychain item and use it directly. It keeps
the scheduled job honest, and it is not a security boundary.
The job removes any admin role on an `adm.` account that no approval covers, including one added by
hand in the console, and reports admin roles on any other account for a person to decide.

The first approval I wrote failed for a reason I did not expect: I had copied a `+01:00` time zone
from an example on a Mac set to UTC, so the window had already ended. The script refused it, which
is the right answer. EL-2, written in UTC, granted Grace's account the `users` profile, and her
console, which had refused her before the grant, showed only Users, Groups and Events.

The test that mattered was EL-3. I approved a 10-minute window, granted it, and ran nothing else.
The job at 09:37 left her roles alone, because the approval was in force, and the job at 09:52
removed them. It also worked on real work: later that day an approval ended while I was still
changing settings as Uche, and the console refused him mid-task until a new one was written. That is
annoying, and it is the control doing its job.

Two findings came out of using it. One approval was used for a task it did not name: I declared a
new user attribute under an elevation the CTO had approved for the passkey step. The window was
valid and the purpose was not, so the log records it as an audit finding. And a grant command run
twice wrote the same approval twice with different windows. The script ignored the second copy and
let the first grant, while `jml.py` treats a repeated employee ID as invalid in every copy. The two
now agree: a repeated approval ID grants nothing until the approver fixes the file.

**Checkpoint:** approve a 10-minute window, grant it, and do nothing. If the rights are still there
15 minutes after the window ends, nothing is ending your elevations.

## 4. MFA and session limits

**Goal:** a password alone signs nobody in, and no sign-in lasts longer than a working day.

Keycloak's default browser flow asks for a one-time code only from users who have already set one
up. That makes MFA optional for everyone who never does. I copied the flow, made its two-factor
step required for everyone, removed the conditions that skipped it, and bound the copy as the
realm's browser flow.

Tobi, the head of Customer Operations, had no authenticator. He signed in with his password and
was stopped at "You need to set up Mobile Authenticator to activate your account", and reached his
account page only after enrolling. The screenshot of that page in the lab's evidence has the QR code covered, because the
code is his authenticator secret.

Sessions got two limits. A staff sign-in now ends after 30 idle minutes, as before, and after 8 hours
at most, down from Keycloak's default of 10. The admin console got its own: 10 idle minutes and 1
hour at most, set on the console's client. Then I tested the idle limit, and the opening of this
page happened.

## 5. The admin console step-up

**Goal:** an idle admin console asks for proof again, without asking on every page load.

![Three versions of the admin console's sign-in, tested on 7 December 2026. First, the shared flow with a 10-minute limit on the console: after more than 10 idle minutes a click only refreshed the page, because the 30-minute single sign-on session signed the console back in through the Cookie step. Second, a copy of the flow without the Cookie step: every reload asked for the password and code, so the limit worked but admins would avoid reloading. Third, a step-up flow that keeps the Cookie step and adds two levels, the password and then a second factor (a one-time code in this test, a passkey since), each valid for 600 seconds: six reloads within five minutes passed without a prompt, and a reload after 13 idle minutes asked for the password again.](/images/labs/sigkollect-privileged-access/console-sign-in.svg)

Keycloak keeps two sessions for a signed-in person: one for the realm, which gives single sign-on,
and one for each application. The 10-minute limit ended the console's own session. The realm session
was still inside its 30 minutes, and the browser flow's Cookie step used it to sign the console back
in without a question. A limit on the application's session only works if the realm session cannot
quietly start a new one.

The first fix was a copy of the flow without the Cookie step, used for the console only. Now the idle
console asked for a password and a code, and so did every reload and every new tab. A control that
interrupts that often teaches admins to keep tabs open and avoid reloading, which works against the
idle limit it was meant to enforce.

The fix that stayed uses Keycloak's step-up mechanism. The console's flow keeps the Cookie step and
adds two levels of authentication: level 1 is the password and level 2 the second factor, each valid
for 600 seconds. The console asks for level 2 by default. Its sign-in log showed six reloads within
ten minutes, some two seconds apart, with no form shown. After the console sat idle for 13 minutes,
well inside the realm's 30, a reload went to the password page.

One setting here protects the rest. A page asks for its level in the address, and Keycloak's guide
warns that anyone can edit that address to ask for less. A minimum level set on the client makes
the server refuse any sign-in that stops below level 2, whatever the address says.

A code review then found a way around all of it. Keycloak's built-in `admin-cli` client still
accepted a username and password directly, through a flow that asks for a code only from people who
have set one up. Anyone who had not enrolled could get a token with a password alone, and an
elevated admin could get an Admin API token without the passkey or the 10-minute check. Nothing in
the lab used that client, so I switched its password sign-in off. The same request now gets
`unauthorized_client`, "Client not allowed for direct access grants".

Last, the code became a passkey. A six-digit code works on any page you type it into, including a
copy of the real one that passes it on. A passkey is made for one site and will not sign in to any
other. I swapped the code for a passkey at level 2 of the console's flow, and Uche's next console
sign-in asked him to register one. macOS saved it in Apple Passwords rather than Bitwarden, and I
kept it there: his password is in Bitwarden, so the two factors sit in two stores. Had both gone in
one vault, whoever opened it would have both.

**Checkpoint:** set an idle limit on your admin application, leave it for longer than the limit and
less than the realm's idle time, and click. If you are still in, your realm session is signing you
back in.

## 6. The attribute rule

**Goal:** the same role gives different access depending on a fact about the person.

Lab 2's register had a risk the role model alone does not treat: staff who can read customer
records with nobody looking. Roles say what a job needs. They cannot say that a support agent from
an outsourcing firm should not see what an employee in the same job sees, short of a second set of
contractor-only roles. This step adds one rule on top of the roles: reading customer records needs a
customer operations role and `employment_type` set to `employee` in the HR file.

The attribute comes from the HR file like everything else. `jml.py` now copies `employment_type`
onto each account, and on a change it updates the attribute before any new role, so a person who
becomes a contractor never holds a new role while still labelled an employee. Keycloak drops an
attribute its user profile does not declare, without an error, so I declared it, admin-only, with
the two allowed values, and the script stops before changing anything if the declaration is
missing.

To test the rule I added a contractor support agent to the HR file by hand. I edited the file in a
spreadsheet app, and saving it rewrote every date in all 44 rows from `2023-09-11` to `11/09/2023`.
The script accepts only the first form, so every row would have been rejected, and rejected rows
change nothing. The dates went back to their old form, the diff showed one new row, and the next run
labelled 37 existing accounts and created two: the contractor, and a joiner whose start date had
arrived.

The decision is made by Keycloak's Authorization Services on a client called `customer-data-api`.
It holds a resource, customer records, with one scope, `read`, and two policies: one for the two
customer operations roles, and one that reads `employment_type` from the token and accepts only
`employee`. One permission needs both, with the decision strategy set to unanimous. A new client's
authorization tab starts with a default resource, policy and permission that allow everything, so I
deleted them first.

The attribute reaches the token through a client scope, `employment-type`, that holds the mapper.
I first put the mapper on `customer-data-api` alone, which made the tests pass but would have left
every token from a real staff app without the claim, so the rule would have denied everyone. A
realm default scope reaches only clients created after it, so existing staff apps get the scope by
hand: `account-console`'s token now lists `employment_type` among its mappers.

| Person | `employment_type` | Role | Decision | What decided it |
|---|---|---|---|---|
| Hauwa, support agent | employee | support agent | Permit | both policies passed |
| Shadrach, support agent | contractor | support agent | Deny | the attribute policy |
| Bola, engineer | employee | engineer | Deny | the role policy |

Shadrach holds the same role as Hauwa, and only the attribute stops him. Hauwa's permit also proves
the attribute reaches the token, because without it the attribute policy would refuse her too.

**Checkpoint:** switch the permission's decision strategy to affirmative and evaluate the contractor
again. One passing policy is then enough, and the attribute rule stops meaning anything. Then set it
back to unanimous and evaluate both again: the contractor is denied and the employee permitted.

## What this does not cover

- Keycloak serves plain HTTP on the loopback address only; a real deployment terminates TLS.
- Approvals are rows in a CSV file. The script checks who is named as approver, but nothing proves
  the CTO wrote the row. A real system takes approvals from an identity-checked workflow.
- The expiry job runs on a laptop. While the Mac sleeps it does not run, so an elevation can outlast
  its window by more than 15 minutes. The realm admin secret it uses sits in that laptop's Keychain,
  readable by anything that runs as my user; a real set-up gives the job an identity that can only
  remove.
- Whether an access token issued before the job removes a role keeps working until it expires (5
  minutes here) was not tested, and neither was session revocation for disabled accounts.
- Only Uche has registered a passkey. The WebAuthn policy is Keycloak's default, so user
  verification (the fingerprint) is not required by the server.
- `customer-data-api` makes decisions, but no application asks it for one. Keycloak is the decision
  point here; the API that would hold customer data and enforce the answer is not built.
- The break-glass account is not yet tested on a schedule, and no report watches its sign-ins.
- A partial export of the realm keeps the flows, limits and clients. It leaves out people,
  passwords, codes and passkeys, so after a wipe everyone enrols again.

## Lab status

This is lab 3, milestone 2, of the SigKollect programme, and the end of the identity lab. The
programme continues with the next lab in its plan.

## Where this sits

The scripts, the approvals, the realm export and the evidence are in my
[cybersecurity portfolio](https://github.com/lawalOyinlola/cybersecurity-portfolio/tree/main/labs/sigkollect-iam),
with a case study of the identity lab. The accounts this milestone protects come from
[milestone 1](/security/labs/sigkollect-joiners-movers-leavers), the risks it treats are in
[lab 2](/security/labs/sigkollect-risk-register), and the RACI that decides who approves an
exception is in [lab 1](/security/labs/security-governance-from-nothing).
