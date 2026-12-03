---
title: "Joiners, Movers and Leavers: The HR File Decides Who Gets In"
description: "Run Keycloak for a fictional payments company and let one HR file decide every account: 15 roles, 43 staff, a joiners, movers and leavers script on least-privilege service accounts, a dormant and orphaned account report, and a quarterly access review that removed two roles."
date: 2026-12-03
tags: [iam, keycloak, identity-lifecycle, access-review, rbac, least-privilege, cis-controls]
platform: "Self-hosted"
target: "A fictional payments company (SigKollect)"
difficulty: "Medium"
os: "N/A"
categories: [iam, grc, access-control]
tools: [Keycloak, PostgreSQL, "Docker Compose", Python, "Keycloak Admin REST API", "CIS Controls v8.1", CSV]
cves: []
skills: [identity-lifecycle, joiners-movers-leavers, rbac, least-privilege, access-review, service-accounts]
status: own-lab
series: "The SigKollect programme · GRC and IAM"
order: 2
draft: true
cover: /images/labs/sigkollect-joiners-movers-leavers/coverimage.png
coverAlt: "Two screenshots from the lab, framed on a deep teal background and outlined in cream. On top, a terminal running jml.py with --apply on 2 December 2026 against 43 valid HR rows: add ROLE-COMPLIANCE to SK-0024 as a mover, remove ROLE-OPS-LEAD from SK-0024 because it is no longer in the HR file, and disable SK-0027 because their status is left. It also reports SK-0042, whose end date has passed while their status still says active, for HR to fix, and the orphan account temp.contractor, created outside the HR process. It ends: Applied 3 changes, each in admin events, made by service-account-sigkollect-jml. Below, Keycloak's admin events from the next day's access review: a role mapping DELETE made by the service account, and a user UPDATE made by the bootstrap admin." 
---

> **⚠️ A lab, not advice.** SigKollect, its people and its history are invented, and so are the 43
> staff in its HR file. Nothing here is client work. Keycloak runs on one laptop, on the loopback
> address only, and the section on what this does not cover says what a real deployment would
> add. Nothing here claims that SigKollect, or anyone, complies with a law or a standard.

On 2 December I created a user in Keycloak's admin console by hand, the way SigKollect's IT lead
does when someone asks in Slack. I called it `temp.contractor` and gave it production admin. It
was the only account in the company with no owner, and the only one my own script could never
remove, because nothing in the HR file said it existed. The orphan report found it the same day,
the access review marked it for removal the next, and I disabled it by hand, with my name in the
admin log.

SigKollect's IT lead really does create accounts when someone asks in Slack, and nobody reviews
them. Its People team records joiners and leavers in the HR system, and IT is not always told. In
[lab 2](/security/labs/sigkollect-risk-register) those two sentences became three risks in the
register: leavers who keep their access, access wider than the work needs, and staff who can read
customer records with nobody looking.

This lab builds the fix for the first two, and the groundwork for the third. The idea is simple to
say and harder to hold to: one HR file decides who has an account and what it can do, and the
identity provider is changed to match the file, never the other way round. A role removed by hand in
the console comes back on the next run. A role removed in the HR file is gone on the next run. Every
change has a name in the log.

This is milestone 1 of the identity lab. Milestone 2, privileged access and the conflicts between
roles, follows it.

## How this works in a real company

In a company of any size, nobody runs a script from a laptop to create accounts. The pattern is
the same, though, and every part of this lab stands in for a part of it.

The **HR system is the source of record**. When HR enters a new hire, a transfer or a termination,
that record is what identity follows. Microsoft's documentation for Entra ID calls this
HR-driven provisioning: its provisioning service connects to an HR system such as Workday or
SAP SuccessFactors, runs scheduled synchronisations, and creates, updates, enables or disables
accounts to match. For an HR system with no ready-made connector, an inbound provisioning API
accepts the records from any automation tool. Joiners, movers and leavers is the industry's name
for exactly the three cases this lab handles.

The **identity provider** (Entra ID, Okta, or Keycloak when a company hosts its own) holds the
accounts and the roles, and signs people in to every application through single sign-on. Many
applications then get their accounts from the identity provider rather than from IT, usually
through SCIM, a standard protocol for creating and removing users in another system. Remove the
person in one place and they lose every application at once.

**Reviews and reports** live in an identity governance tool, or in the identity provider's own
governance features: scheduled access reviews sent to owners, and reports of accounts that have
not signed in. Keycloak itself has added Workflows, rules that can warn and then disable an
account nobody uses; they are fully supported from Keycloak 26.6, according to the project's own
announcements.

So the day-to-day work of IT is not pressing the button. The sync runs on a schedule, and people
handle what it cannot decide: the clash, the orphan, the row HR got wrong. Every change carries a
name in the log, a person's or a service account's, never a shared admin login.

| In this lab | In a real company |
|---|---|
| `data/hr-export.csv` | The HR system (Workday, SuccessFactors, or an export through an API) |
| Keycloak | The identity provider: Entra ID, Okta, or self-hosted Keycloak |
| `jml.py` on a service account | The provider's HR-driven provisioning, or an identity governance tool |
| `access-report.py` | Inactive-account reports, or Keycloak Workflows |
| `access-review.py` and the CSV sheets | Access review campaigns sent to role owners |
| The admin console | Break-glass and one-off fixes, logged by name |

Building the logic by hand, against an API, is what makes the products legible. When Entra ID
says it "disables" a leaver, you know the questions to ask: what happens to their sessions, their
roles and the audit trail. You have had to decide each one yourself.

## What you are building

| # | Step | Output |
|---|---|---|
| 1 | Define the roles | 15 roles from job functions, 7 of them privileged |
| 2 | Decide the HR file's columns | 13 columns, and 43 fictional staff in that shape |
| 3 | Run Keycloak | Keycloak 26.8.2 and PostgreSQL 18 in production mode, on the loopback address |
| 4 | Fill it three ways | A realm import, the admin console by hand, and the Admin REST API |
| 5 | Give the scripts their own accounts | Two service accounts: one changes users, one only reads |
| 6 | Joiners, movers and leavers | A script that makes Keycloak match the HR file, dry run by default |
| 7 | Find dormant and orphaned accounts | A report against the 45-day rule in CIS Controls v8.1 safeguard 5.3 |
| 8 | Review access every quarter | One sheet per role owner, a checker, and removals through the HR file |

You need Docker (I use Colima on macOS), Python 3 and a text editor. The scripts use the standard
library only, so there is nothing to install for them.

An AI assistant worked with me on this lab, the same way as in the first two. At my request it
drafted the role catalogue and the HR file's columns, generated the 43 staff, and wrote the four
scripts, explaining each part that teaches a security concept. I answered the open questions in the
drafts, made every decision in the lab's log, did the console work by hand, ran every command, and
made the review decisions, with the assistant helping fill in the sheets.

## 1. Define the roles

**Goal:** a role is a job function, not a person and not a team.

Two people in Customer Operations can need different access. A support agent answers tickets and
sees customer records with bank details masked. A team lead handles escalations, sees full bank
details with each view logged, and can request a change to a merchant's bank details. That is two
roles, not one "Customer Operations" role that gives every agent the lead's access.

The catalogue was built top down, from the job functions in the company brief and the systems in
lab 2's asset inventory, rather than mined from the access people hold today. At SigKollect the
access people hold today is the problem, so copying it would have written the problem down as the
design. The structure is the NIST role-based access control model: users get roles, roles carry
permissions.

Each role names its systems by inventory ID and a level: `use`, `read`, `write`, `approve` or
`admin`. Each has one owner, the person who approves who joins it and answers for it in the review.
A role is privileged when it can change production, change other people's access, or move money,
and 7 of the 15 are.

Two rules came out of this step that the rest of the lab depends on. Being an executive grants no
access by itself, so the CTO holds no production admin. And no owner approves their own access: the
CTO owns the platform and IT admin roles, so the CTO cannot also hold them. The catalogue also
lists four pairs of roles that one person must never hold together, such as requesting a bank
detail change and approving it. Milestone 2 turns those into a check; this milestone only writes
them down.

One finding from the standard itself: CIS Controls v8.1 safeguard 6.8, define and maintain
role-based access control, sits in implementation group 3. Lab 1 chose group 1 as SigKollect's
baseline, so this lab builds a control the baseline does not ask for. That is the same gap lab 2
found: SigKollect's failures sit where group 1 is thin.

**Checkpoint:** for every `write` and `admin` in your catalogue, ask what breaks if the role only
had `read`. If nothing breaks, lower it.

## 2. Decide the HR file's columns

**Goal:** the script must be able to tell, for each person, whether they are employed, since when,
until when, in which job, and with which roles.

The file has 13 columns. The script trusts five of them: `employee_id`, `roles`, `start_date`,
`end_date` and `status`. Everything else is for people to read. Each Keycloak account is linked to
`employee_id`, not to a name or an email address, because names and addresses change and repeat.

Two choices here were mine. Access ends at the end of the last working day, so the account is
disabled from the day after `end_date`. A dismissal that must cut access at once sets `status` to
`left`, which the script acts on the same day. And the file has one row per person, changed when
they move, with the history kept in Git and in Keycloak's admin events.

The export leaves out what access decisions do not need: date of birth, home address, salary, bank
details, the Nigerian identity numbers, and personal email. The last one matters most. A password
reset that goes to a personal address is a way back in for a leaver.

The 43 fictional staff include the cases a lifecycle script must get right: a joiner who starts next
week, a contractor with an end date, a suspended agent, two people who have already left, and one
person whose `status` still says active although their `end_date` has passed.

## 3. Run Keycloak

**Goal:** an identity provider set up the way production would be, on one laptop.

Keycloak 26.8.2 and PostgreSQL 18 run in Docker Compose, both pinned by image digest so a re-tagged
image cannot change under the lab. Keycloak starts with `start`, its production mode, not
`start-dev`, whose defaults are for development only.

```yaml
ports:
  # Loopback only: the console and the API are not reachable from the LAN.
  - "127.0.0.1:8080:8080"
```

The database has no published port and sits on an internal Docker network with no route out. I
checked each of those from outside: port 5432 is closed from the host, port 8080 is closed on the
laptop's LAN address, and the database container cannot reach the internet. Secrets live in a
gitignored `.env`, made with `openssl rand`, and a secret scan of the folder finds them nowhere
else.

The realm turns on brute-force detection with a temporary lockout after 5 failures. Not a permanent
lockout, because anyone who knows a username could then lock its owner out on demand. Passwords
must be 12 characters and not the username or the email. Sign-in events and admin events are
recorded, with details.

## 4. Fill it three ways

**Goal:** see each way of changing Keycloak once, and learn what each is for.

| Way | What it did here | What it suits |
|---|---|---|
| Realm import (JSON) | Created the realm and the 15 roles on first start | Repeatable set-up |
| Admin console (by hand) | I looked at what the import made and created one user by clicking, the way IT does after a Slack request | Looking, and one-off changes |
| Admin REST API (script) | Loaded the HR file and made Keycloak match it | Anything that must match a source of truth |

The realm file is generated from the role catalogue by a script, so each role is typed once. The
script refuses any cell containing `${`, because Keycloak expands `${NAME}` in an imported file from
any environment variable, the database password included. On a restart the import is skipped,
because the realm already exists, and the log says so.

The user I made by hand, `temp.contractor`, is the point of the middle row. It has no
`employee_id`, because nobody in HR knows it exists. Step 7 finds it.

## 5. Give the scripts their own accounts

**Goal:** the script that changes access can change users and nothing else, and the log names it.

The easy way to run a script against Keycloak is the admin password. That account controls every
realm, and every change it makes looks like a person made it. Instead, I created a confidential
client, `sigkollect-jml`, with a service account that holds only the user-management roles it
needs. A second client, `sigkollect-reports`, can only read users and events. A report should not be
able to change access, and the account that changes access does not need everyone's sign-in history.

One console step comes before either client is used. Keycloak stores only the user attributes its
user profile declares, so I declared `employee_id` in Realm settings > User profile, viewable and
editable by admins only. Without it, Keycloak drops the script's `employee_id` and no account links
to its HR row. Declaring it by hand also keeps `manage-realm`, which could change the profile
itself, out of the script's roles.

Then the script failed, and the failure was the most useful thing in the lab. Every call returned
401. Keycloak's debug log said `Expected audience not available in the token`. Keycloak 26.8.2, a
patch release, began checking that a token sent to the Admin API was issued for the Admin API. Its
upgrading guide says custom service accounts need the `kc-admin-api` client scope. I added it in the
console and the calls went through.

The second failure was smaller. Assigning a role needs the role's ID, and a mapping by name returned
404. Reading role IDs needs `view-realm`, which is read-only, so I added that rather than hard-coding
IDs into the import file.

I then tested what the account cannot do. Listing users returns 200. Changing realm settings,
creating a client and reading the master realm all return 403.

**Checkpoint:** decode your service account's token and read its `aud` claim. If the Admin API's URL
is not in it, your version of Keycloak may refuse the call.

## 6. Joiners, movers and leavers

**Goal:** one command makes Keycloak match the HR file, and says what it will do before it does it.

`jml.py` is a dry run unless you add `--apply`. It reads the HR file, decides what each account
should look like today, compares that with Keycloak, and prints the plan.

![How jml.py reads one HR row: five rules in order, first match wins. 1, status is left: a leaver, disabled today. 2, end_date has passed: a leaver, disabled even when status still says active. 3, status is suspended: disabled, with the roles kept. 4, start_date is after today: no account yet. 5, anything else: active, so create the account or add missing roles and remove extra ones. The example card is SK-0042, Ese Ighalo, an engineer whose end_date of 28 November 2026 has passed while status still says active; it is stamped LEAVER, no account was made, and the status was flagged for HR to fix. Accounts are disabled, never deleted. The first run created 38 accounts, and 5 rows got none.](/images/labs/sigkollect-joiners-movers-leavers/jml-rules.svg)

The order of the rules is the design. When two columns disagree, the safer reading wins: an
`end_date` in the past makes a leaver even if `status` says active, and the plan lists the row so HR
can fix it. Leavers are disabled, never deleted, so their admin events keep a name until the log
retention period ends.

The first run created 38 accounts. Five rows got none: the joiner who starts next week, the
suspended agent, and three people who had left. It also reported `temp.contractor` as an orphan.
The script handles one more case a careless one gets wrong, although this run did not meet it: if
an unlinked account already holds a new joiner's username, linking the two by name would hand the
joiner whatever that account holds, so the script reports the clash for a person to decide.

Then I made two edits to the HR file by hand. One person moved from support team lead to the
Compliance team, and one support agent left. The next run added the compliance role and removed the
team lead role from the mover, and disabled the leaver. Removing is the part that matters. A script
that only adds roles gives every mover the access of every job they ever held.

Run it a second time and it says `No changes: Keycloak matches the HR file.` Each change it made is
in Keycloak's admin events, made by `service-account-sigkollect-jml`.

**Checkpoint:** remove a role from someone in the console, then run the dry run. It should plan to
put the role back. If it does not, the HR file is not your source of truth.

## 7. Find dormant and orphaned accounts

**Goal:** list the accounts nobody is using and the accounts nobody owns.

`access-report.py` signs in as the read-only client and reports three things: enabled accounts with
no sign-in for more than 45 days, from CIS Controls v8.1 safeguard 5.3; orphans, accounts with no
`employee_id` or one HR does not list; and leavers whose account is still enabled. It changes
nothing. Each finding needs a person's decision.

Keycloak keeps no last-sign-in date on a user, so the report reads the realm's `LOGIN` events. That
makes event retention part of the control. If events expire after 30 days, a person who signed in
40 days ago looks dormant, so the report warns when events expire before the 45-day limit. An
account with no sign-in on record counts from the day it was created, and the report says "no
sign-in on record" rather than "never", because a missing event is not proof.

On 2 December the report found one orphan, `temp.contractor`, and nothing dormant: every account
was a day old. Run with `--today 2027-01-17`, 46 days on, every enabled account was dormant,
including the one person who had signed in on the first day. One sign-in does not keep an account
active for ever.

## 8. Review access every quarter

**Goal:** each role owner confirms or removes every person who holds their role, with reasons, and
the removals happen through the HR file.

![The 2026-Q4 access review, 3 December 2026. Step 1, prepare: access-review.py reads who holds what in Keycloak and writes 9 sheets, one per role owner, with 38 rows, one per role held; ROLE-BASE and disabled accounts are left out. Step 2, decide: the role owner marks keep or remove, with a reason for every remove and every privileged keep, and nobody reviews their own row. Step 3, check: blank decisions, missing reasons and self-reviews stop it; 0 problems, 36 keep, 2 remove. Then two paths. SK-0025, a support team lead who could also approve payouts, has the role removed in the HR file and the next jml.py run takes it away, logged as the service account. temp.contractor, made by hand with production admin and with no HR row, is disabled by hand, logged as the bootstrap admin. The next run of jml.py reports no changes.](/images/labs/sigkollect-joiners-movers-leavers/review-loop.svg)

Owners review, not line managers, because the owner knows what the role unlocks and managers tend
to approve everything. `access-review.py prepare` writes one CSV sheet per owner. `check` refuses
the review while any row is blank, any remove or privileged keep has no reason, or anyone has
reviewed their own access. An owner's own row goes to their line manager. The sheets are editable,
so `check` trusts none of their control columns: whether a role is privileged and who owns it come
from the catalogue, and `prepare` also writes a `manifest.csv` of every row it handed out. A row an
owner deleted, copied or moved to another sheet fails the review. (I added the manifest after a
code review of the 2026-Q4 run, and built that quarter's manifest from the committed sheets.)

The review kept 36 rows and removed 2. The first was a support team lead who also held the payout
approver role, so one person could request a bank detail change and approve it. That is the fraud
lab 2 scored as R-13, with the second check removed. The second was `temp.contractor`, which held
production admin with no HR record behind it.

The two removals took different paths, and that is the design. The team lead is in the HR file, so
HR edited the `roles` cell and the next `jml.py --apply` removed the role. Removing it in the
console would have lasted until that run put it back. `temp.contractor` has no HR row, so the script
can never act on it, and I disabled it by hand. The admin log shows both: the first by the service
account, the second by the bootstrap admin.

The review has one honest limit. Every account was created on 2 December, so "never signed in"
means nothing yet. In a real review an unused privileged account is a reason to remove it.

**Checkpoint:** after the removals, run `jml.py` again. "No changes" means the review, the HR file
and Keycloak now agree.

## What this does not cover

Keycloak serves plain HTTP, on the loopback address only; a real deployment terminates TLS. The
bootstrap admin is still in use, and its changes show in the log as one shared account, not a
person. The `sigkollect-jml` client still has "Full scope allowed" switched on, and new users get the
realm's default roles, which include `offline_access`. Nobody has MFA yet. Events never expire,
which keeps the dormant check honest and lets storage grow without limit. Whether a disabled user's
existing sessions and tokens end at once was not tested. The script compares realm roles and the
enabled state only, so a client role granted by hand, a group membership, or a name or email change
in the HR file is not picked up. The roles exist in Keycloak, but no
SigKollect application reads them, so the access levels in the catalogue are a design, not an
enforced control. The HR file is a CSV, not an HR system, and nothing runs the script on a
schedule. Milestone 2 takes most of this list.

## Lab status

This is lab 3, milestone 1, of the SigKollect programme. Milestone 2 adds the conflict check for the
four role pairs, privileged access with named admin accounts, break-glass and time-limited
elevation, temporary grants that expire on their own, and MFA and session policies.

## Where this sits

The scripts, the Compose file, the realm, the HR file and the review sheets are in my
[cybersecurity portfolio](https://github.com/lawalOyinlola/cybersecurity-portfolio/tree/main/labs/sigkollect-iam),
with a case study of this lab. The register whose risks it treats is
[lab 2](/security/labs/sigkollect-risk-register), and the governance pack behind both is
[lab 1](/security/labs/security-governance-from-nothing).
