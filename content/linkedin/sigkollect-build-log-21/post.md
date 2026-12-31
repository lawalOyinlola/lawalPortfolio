---
title: "SigKollect build log, part 21: the policy that let the refresh through"
platform: linkedin
series: SigKollect build log
part: 21
companion_to: none
status: ready
---

# LinkedIn: SigKollect build log, part 21

First part of lab 4 (Litir Triage, the phishing triage tool). Lab 4 milestone 1 is published
(31 December 2026). Lawal posts it on 4 January 2027.

Post as a single image: `punched-card.png` (2160×2700, 4:5 portrait), with the alt text below. Image:
SVG source here, made by `tasks/linkedin-cards-21.py`; render it to PNG with headless Chrome (same
command as part 1).

## Copy this

```text
My email viewer's Content Security Policy blocked every script and every outside image in a hostile test email. One meta refresh tag still sent the frame to the fake login page.

A CSP decides what a page may load. Being sent somewhere else is navigation, and the frame's own policy did not stop it. The empty sandbox attribute on the iframe did, along with every script and form. It let the tracking pixel load, which only the CSP blocked.

So the viewer in Litir Triage, the phishing triage tool for the fourth SigKollect lab, has three layers. The email's HTML is cleaned at build time, the iframe is sandboxed, and the frame carries its own CSP. Playwright tests each one alone, after a control run with all three off.

Turning the app into a static demo added a fourth. A srcdoc frame inherits the page's CSP, whose default-src 'none' also covers frame-src, so it stops the refresh too. It first allowed inline scripts, since Next.js writes its own, and with no sandbox the email's script ran. Now each page's CSP lists only its own script hashes.

If you render untrusted HTML, switch off every defence but one and load the worst sample you have. In my tests, each one stopped something the others let through.

#CyberSecurity #AppSec #WebSecurity #ContentSecurityPolicy #SigKollectBuildLog
```

## First comment (links)

```text
Lab 4, milestone 1, in full:
The walkthrough: https://lawaloyinlola.com/security/labs/litir-triage
The read-only demo: https://litir.lawaloyinlola.com
The code and tests: https://github.com/lawalOyinlola/litir-triage
The case study: https://github.com/lawalOyinlola/cybersecurity-portfolio/tree/main/labs/litir-triage
```

## Alt text, `punched-card.png`

A punched card titled "One tag got through the CSP." A punched hole means the attack got past that
layer with every other layer off. Columns: script, tracking pixel, meta refresh. The control row,
every layer off, has all three holes punched. Layer 1, cleaned at build, has none. Layer 2, the
empty sandbox, has one hole: the tracking pixel. Layer 3, the frame's CSP, has one hole, ringed in
red: the meta refresh. Layer 4, the page's CSP, has none. A note says layer 1 is tested by pytest
and layers 2 to 4 by Playwright, and that layer 4 stops the script because each page's CSP lists
only its own script hashes.

## Notes

- Drafted 2026-12-30 in LinkedIn mode (conversational-writing), with the humanizer pass. One
  finding: each layer of the email view stops something the others let through, and only a
  test with the others off shows which. The meta refresh is the hook because it surprised me.
- Load-bearing line: "Being sent somewhere else is navigation, and the frame's own policy did not
  stop it." It says what the tests show, nothing more: the copy does not explain the CSP spec's
  history on navigation (`navigate-to` was proposed and is not in browsers), because I have not
  checked that in a primary source.
- "Static demo": the read-only demo of task 18 (D-155), online since 31 December 2026 at
  litir.lawaloyinlola.com.
- Held back: the PR #17 review fixes (the remote-image count), the 404 that was a 200 under
  streaming, and the security audit around the hash fix (task 19, D-156).
- Image (Lawal chose a new card in its own style, 2026-12-31, over reusing the lab's layers
  diagram): a punched test card. A hole is an attack that got through, so the shape carries the
  data; the control row proves the attacks work with every layer off. Its own look (buff card on
  a dark slate ground), not the lab page's mailroom slips or the lab 3 key tags.
- Teaser: part 20 closes lab 3 and its notes leave room for a lab 4 teaser. One line there could
  promise this post: "Next, lab 4: a policy that blocked every script in a phishing email still
  let one tag send it to a fake login page."

## Related

- Earlier: [Part 20](../sigkollect-build-log-20/post.md)

## Claims

| Claim | Verified at |
| --- | --- |
| The frame CSP blocks scripts and outside images, not the meta refresh | litir-triage `ui/tests/e2e/sandbox.spec.ts`, "layer 3 alone" (outside requests: only the refresh URL) |
| The empty sandbox stops scripts, the form and the refresh, not the image | same file, "layer 2 alone" |
| Frame CSP value | `ui/lib/body.ts`, `FRAME_CSP`: `default-src 'none'; img-src data:; style-src 'unsafe-inline'` |
| Three layers: nh3 at build, sandbox, frame CSP; each tested alone after a control run | `docs/stack.md` (email view row); sandbox.spec.ts "control"; D-153 |
| A srcdoc frame inherits the page CSP, which stops loads and the refresh | sandbox.spec.ts "layer 4 alone" (no outside request); `ui/headers.json` (`default-src 'none'`); D-155 |
| It first allowed inline scripts, and the email's script ran | PR #18 (8afb989): `script-src 'self' 'unsafe-inline'`, and "layer 4 alone" expected "script ran"; D-155 |
| Now each page's CSP lists only its own script hashes | PR #19: `ui/scripts/csp.mjs`, `headers.json` `script-src 'self'`; "layer 4 alone" now expects no message; demo.spec.ts opens every page with no CSP violation; D-156 |
| Next.js writes its own inline scripts | `out/index.html` (inline `<script>` tags in the static export) |
| Litir Triage is the fourth SigKollect lab | programme plan §3 (lab 4, "Mailroom"); handoff PS-14 |
