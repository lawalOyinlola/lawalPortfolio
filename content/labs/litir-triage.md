---
title: "The Email Is the Attacker: A Phishing Triage Engine, Its Misses and the Viewer Around It"
description: "A deterministic engine reads a raw email and explains its verdict rule by rule, a read-only demo shows hostile HTML behind four layers that were each tested alone, and an untuned baseline says plainly what it misses: 15.0% of real phishing caught, 23.3% of legitimate mail flagged."
date: 2026-12-31
tags: [appsec, phishing, email-security, detection-engineering, csp, iframe-sandbox, python, nextjs]
platform: "Self-hosted"
target: "Reported email at a fictional payments company (SigKollect)"
difficulty: "Medium"
os: "N/A"
categories: [appsec, detection]
tools: [Python, uv, nh3, selectolax, "YARA-X", oletools, pypdf, "Next.js", Playwright, Semgrep, Trivy, Gitleaks, Vercel]
cves: []
skills: [email-authentication, phishing-analysis, detection-engineering, secure-parsing, html-sanitisation, content-security-policy, iframe-sandboxing, false-positive-analysis]
status: own-lab
series: "AppSec labs · Securing what I build"
order: 2
alsoIn:
  - series: "The SigKollect programme · GRC and IAM"
    order: 4
draft: false
cover: /images/labs/litir-triage/coverimage.png
coverAlt: "Two screenshots framed on a dark ochre background, outlined in cream. The large one is the Litir Triage demo with the email Urgent: Need W2s open: a green CLEAN 0 stamp, the line No rule fired, so the score is 0 of 100, and four evidence boxes for sender, links, attachments and authentication, each reading No rule fired. Over its lower right corner, a terminal running uv run litir analyze corpus/ | tail -4: 554 emails analysed, 76 of 506 phishing emails flagged (detection rate 15.0%), and 7 of 30 clean emails flagged (false-positive rate 23.3%)."
---

> **⚠️ A lab, not a filter.** SigKollect is a fictional company and nothing here is client work.
> The rules are untuned on purpose, so the numbers below are a baseline, not a claim of accuracy.
> Use Litir as a second opinion that shows its reasoning, never as the thing standing between an
> inbox and a phishing email.

Sublime Security publishes six real phishing emails for testing its detection rules. My engine
called two of them clean. The first is a request for the team's W-2 tax forms, signed by the CEO
and sent from a Gmail address under the CEO's name: no link, no attachment, a score of 0. The
second shares a project outline as a Google Docs link from another Gmail account. One rule fired
on the free hosting link, worth 20 points, and 20 is under the line where "suspicious" starts.

Both emails would pass every authentication check there is, because they really were sent by
Gmail. What is fake is the person, and nothing in my rules knows who works at the company. That
miss is the most useful result in the lab, so it opens the page, and it is why the engine shows
its working instead of a bare score.

Litir Triage reads a raw `.eml` file and returns a score out of 100, a label (clean, suspicious or
phishing), every rule that fired with its reason, and every indicator defanged, so `paypal.com`
comes out as `paypal[.]com` and nobody can click it by accident. The verdict comes from fixed
rules, not a model: offline, the same email gets the same answer every time, and with `--live`
it changes only when a lookup answer does. A read-only demo of the
triage screen is live at [litir.lawaloyinlola.com](https://litir.lawaloyinlola.com), loaded with
54 analysed emails, and the code is public at
[github.com/lawalOyinlola/litir-triage](https://github.com/lawalOyinlola/litir-triage).

The rest of the page follows one idea. Every byte of a reported email was written by the person
attacking you, including the parts aimed at the tool reading it. So each section below is a trick
an email plays, and the check that answers it.

![Litir's pipeline as eight sorting slips. 1, Parse: Python's email package on the bytes only, with limits of 25 MB, 10 levels and 200 parts, and a malformed part recorded as evidence rather than a crash. 2, Sender: SPF, DKIM, DMARC and ARC checked by Litir itself (live only), Reply-To or Return-Path on another domain, brand names and lookalikes (UTS #39). 3, Links: each host read the way a browser reads it, link text that names one domain while the link goes to another, shorteners and free hosts. 4, Attachments: the real type from the bytes, double extensions and RTLO names, macros and YARA-X rules, PDF text read in a child process killed at 5 seconds. 5, Threat intel (live only): URLhaus and VirusTotal, lookups only, answers cached for a day. 6, Rules: 22 rules in YAML, each with emails that must fire it and must not, weights added and capped at 100, suspicious from 30 and phishing from 70. 7, Verdict: score, label, every rule and why, every indicator defanged by type. 8, The demo: 54 emails analysed at build, a static read-only site with no uploads and no server. A note says the live steps run only with --live, because their lookups can tell the sender someone is checking.](/images/labs/litir-triage/one-run.svg)

An AI assistant worked with me on this lab, as on the others. It wrote most of the code and
explained each part that carries a security idea, offered options for every decision, and
reviewed its own work against the tests. I made the decisions in the lab's log, read the first
email headers by hand before any code read them, ran the tests and broke each safety layer on
purpose to see a test fail.

## It lies about who sent it

The `From:` line is a text field the sender fills in, so the first job is checking the claim
against something the sender cannot write. SPF, DKIM, DMARC and ARC do that, and Litir works them
out itself instead of trusting the `Authentication-Results` header, which is just more text in the
email. SPF only means something against the IP address that handed the mail to your own servers,
so Litir walks the `Received` headers from the top and stops at the first hop it does not run. A
forged `Received` line lower down is ignored, because only your own servers' lines can be trusted.
(Why DMARC matters for your own domain is in
[DMARC without breaking your own mail](/blog/dmarc-without-breaking-your-own-mail).)

The other half is the name people read. A display name that says "PayPal" over an address
somewhere else, or holds a second email address, is a rule. So are lookalike domains, which need
more than an edit distance: `paypa1` is one edit from `paypal`, but so is `pаypal` with a Cyrillic
`а`, and `rn` passes for `m`. Unicode's confusables list (UTS #39) maps all of those to one
skeleton string. It has to repeat until the string stops changing and run in both letter cases,
because a capital `I` looks like `l` and `M` folds to `m`, which maps to `rn`.

On the 500 real phishing emails from Phishing Pot, the sender checks fired most: Return-Path on
another domain on 102 emails, Reply-To on 86. Those counts hide a problem. Plenty of
legitimate bulk mail has a Return-Path on its sending service's domain, so that rule weighs 10
points, and alone it never makes an email suspicious. The W-2 email trips none of this, because
the account it came from is real.

## It hides where a link goes

Python's `urlsplit` reads `https://evil[.]example\@paypal[.]com` as a link to PayPal. A browser
reads the backslash as a slash and goes to `evil[.]example`. A checker that parses links
differently from the browser that will follow them checks a different link, so Litir reads hosts
the browser's way: backslashes, user names, percent escapes such as `%70aypal`, and IDNA2008
instead of Python's built-in IDNA2003 codec, which turns `faß` into `fass`, a different domain.

With the real host in hand, the rule that matters is the mismatch: link text that names one
domain while the link goes to another, worth 40 points. Shorteners and free hosting are 20 each,
from Sublime's maintained lists of about 360 shorteners and 520 free hosts, pinned to a commit and
checked by hash. On Phishing Pot they fired on 39 and 31 emails, and the mismatch on 26. The
Google Docs email from the opening is the free hosting rule at work: right signal, too small a
weight to matter on its own.

## It disguises a file

An attachment's name, its declared type and its bytes can all disagree, and only the bytes are
honest. Litir reads the real type from them and flags `invoice.pdf.exe`, and the right-to-left
override character that makes `invoice<U+202E>fdp.exe` display as `invoiceexe.pdf`. It finds VBA
and Excel 4 macros, runs YARA-X rules for HTML login pages, HTML smuggling and PDFs that run
script, and lists the names inside a ZIP without unpacking it. Nothing is opened, run or written
to disk.

Two of the tools needed watching. olevba treats any file it does not recognise as VBA source, so
a plain text file came back as "has macros"; Litir only trusts its answer for a real Office
container. puremagic calls every ZIP a Word document, so Litir reads the ZIP's directory itself
before deciding which one it has.

## It attacks the analyzer

An email can be built to hurt the program reading it, so every parser here assumes it will be.
The parser stops at 25 MB, 10 levels of nesting and 200 parts, and records a malformed part as
evidence instead of crashing, because the attacker often broke it on purpose. Some attacks only
show up as time. Punycode encoding is quadratic, and a 16,000-character label took 15 seconds, so
overlong domains are not converted. A scan for addresses in display names was quadratic too, and
pypdf checks no clock inside a page, so PDF text is read in a child process that is killed at
five seconds. A check that gives up scores as "scan incomplete", worth 30 points, because a file
built to make the scanner quit should not come out clean.

The output is guarded the same way. The verdict model has a `Defanged` type that refuses a dot,
an `@`, a `://` or a live scheme outside brackets, so a verdict holding a clickable link cannot be
built at all, rather than relying on every code path to remember a defang call. That matters
twice over here: the demo reads verdicts, and so will the assistant in milestone 2.

Outbound requests get the same suspicion. Domain age over RDAP and the URLhaus and VirusTotal
lookups only run with `--live`, because a lookup of an attacker's domain can tell them someone is
looking. When they run, the RDAP server comes only from IANA's list of registries, the domain must
be plain letters, digits and hyphens before it goes into the URL, redirects are refused, and
intel lookups never upload anything.

## It tries to run in the viewer

The demo shows each email's HTML, and that HTML is the attacker's. The obvious answer is an
iframe with a strict Content Security Policy, and a test showed it is not enough. A CSP limits what a page loads, not where its frame goes, so a
`<meta http-equiv="refresh">` in the email still took the frame to the phishing page.

So the viewer has four layers, and the tests switch on one at a time, against a body that has not
been cleaned, after a control run with every layer off shows the script running and the pixel
loading:

![A table of four layers against four things a hostile email tries. Layer 1, nh3 at build, tested by pytest, removes a script or event handler, a remote image, a form posted by a script and a meta refresh. Layer 2, the empty sandbox, stops the script, the form and the refresh, but the remote tracking pixel loads. Layer 3, the frame's own CSP, stops the script, the image and the form, but the meta refresh goes through. Layer 4, the page's CSP, stops all four. A note explains that a CSP limits what a page loads, not where its frame goes, and that the page's CSP stops the refresh because a srcdoc frame inherits that policy and its default-src 'none' covers frames too.](/images/labs/litir-triage/layers.svg)

Layer 4 turned up in testing. A `srcdoc` frame inherits the CSP of the page that holds it, and
the page's `default-src 'none'` covers frames, so the page's own policy stops the refresh that the
frame's policy let through. The security audit then found the page's policy was weaker than it
looked: it allowed `'unsafe-inline'` scripts, because Next.js writes inline scripts that differ on
every page and a static export cannot add a nonce. The frame inherited that permission. Each page
now gets its own CSP, which allows the site's own files and the SHA-256 hash of each of that
page's inline scripts, nothing else, and a
Playwright test shows a script and an event handler in an email do not run under the page's
policy alone.

Hosting found two more, both on the first day live. Vercel showed its own 404 page instead of the
app's, whose inline script my CSP blocked, and an address with a slash on the end got the right
page under the 404 page's CSP. Both failed closed: the page broke and nothing opened up. Both
are fixed. Local tests passed on all of it, because the local server and Vercel
route requests differently.

## The numbers, untuned

The whole corpus runs offline in about six seconds on a laptop:

```text
$ uv run litir analyze corpus/ | tail -4
Emails analysed: 554
Phishing tier: 506 emails, 76 flagged (detection rate 15.0%): 15 phishing, 61 suspicious
Clean tier: 30 emails, 7 flagged (false-positive rate 23.3%): 0 phishing, 7 suspicious
Not in a tier: 18 emails, 10 flagged (flagged 55.6%): 3 phishing, 7 suspicious
```

A 15% detection rate looks bad, and as a filter it would be. Two things explain it. Offline, the
heaviest rules cannot fire: a URLhaus listing or many VirusTotal detections are 70 points each and
a new domain is 30, and all of them need `--live`. And the most common hits are the weak ones, a
10-point Return-Path or a 20-point Reply-To, alone under the 30-point line.

The 23.3% is all hard cases. The clean tier is 30 legitimate emails I wrote: 20 everyday ones,
none flagged, and 10 built to look like phishing to a rule, of which 7 were flagged as suspicious.
Click tracking trips the link mismatch, an encrypted payslip ZIP trips the archive rule, a
Factur-X e-invoice trips a YARA rule on its embedded XML. I did not change a weight after seeing
those results. Tuning against the same 30 emails would make the rate measure nothing; tuning
needs a fresh set held back to measure on.

Back to the two misses. The W-2 email has no link, no attachment and an authentic sender, and
Litir has no rule that reads body text or knows staff names. The watchlist protects five brands,
not people. The fix I would build next is a rule for a display name that matches someone inside
the company on an address outside it. It is not built, and the 0 on the demo stays until it is.

## Run it yourself

This takes about two minutes on macOS or Linux with [uv](https://docs.astral.sh/uv/) installed.
The clone and `uv sync` need the network; the analysis itself runs offline:

```bash
git clone https://github.com/lawalOyinlola/litir-triage
cd litir-triage
uv sync
uv run litir analyze corpus/public/sublime/
```

Six lines come back, one per email, with its label and score. Four are flagged, including FedEx
and Robinhood impersonations at 100. The two at `clean 0` and `clean 20` are the misses this page
opened with. Give `analyze` one file instead of a folder and you get that email's full verdict as
JSON, every rule and reason included. For your own mail, export a
message as `.eml` and analyse that file instead. Litir reads it as text and opens nothing, so a
real phishing email is safe to run. Think before adding `--live`: it sends the email's domains,
links and file hashes to outside services, which matters for company mail and can tip off the
sender.

## What this does not cover

- SPF, DKIM, DMARC and ARC are worked out and shown, but no rule scores them yet.
- No rule reads body text, so plain-text CEO fraud and urgent payment requests score low.
- The watchlist protects five brands. The brand and lookalike counts measure that list as much as
  the check.
- Link wrappers other than Microsoft Safe Links, such as Proofpoint and Mimecast, are not
  unwrapped.
- The weights are reasoned defaults, not tuned, and the detection rate is measured offline only.
- The demo is read only: no uploads, by design. Analysing your own mail happens on your machine.
- Scaling, a mail gateway integration and a reporting button for staff are out of scope.

## Lab status

This is milestone 1 of Litir Triage, lab 4 of the SigKollect programme: the analyzer and the
read-only demo. Milestone 2 adds a local LLM assistant that explains each verdict, built
vulnerable on purpose, attacked with prompt injection through the emails themselves, then
contained by design. The rules will keep deciding the verdict, so an email that takes over the
assistant still cannot talk its way to "clean".

## Where this sits

The CI that gates every pull request here runs the same scanners as the
[CI/CD security lab](/security/labs/cicd-security-pipeline): Semgrep, Trivy and a secret scan,
required before anything reaches `main`. The [Phishing Bridge](/security/labs/phishing-simulation-lab)
lab sends phishing and detects the click; this one reads the email before anyone clicks. And the
design milestone 2 follows is argued in
[Prompt injection is an authority problem](/blog/prompt-injection-is-an-authority-problem): the
model never holds the authority to decide.

The case study, with the findings and limits in one place, is in my
[cybersecurity portfolio](https://github.com/lawalOyinlola/cybersecurity-portfolio/tree/main/labs/litir-triage).
