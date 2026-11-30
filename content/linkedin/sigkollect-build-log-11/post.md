---
title: "SigKollect build log, part 11: the breach clocks"
platform: linkedin
series: SigKollect build log
part: 11
companion_to: none
status: draft
---

# LinkedIn: SigKollect build log, part 11

Post with one video: `breach-clock.mp4` (1080×1350, 4:5 portrait, no sound). Fallback: a single-image post with `breach-clock.png` (the video's last frame, 1080×1350). Post the video description below as the first comment, for screen-reader users. The checked-in `breach-clock.mp4` is the file to post; it needs no rebuild. Its source is a HyperFrames project in `tasks/videos/sigkollect-part11-breach-clock/`, which is gitignored and kept only on Lawal's machine: `build.py` writes `index.html`, then `hyperframes render . -q high -o ./renders/video.mp4`. If the project is gone, edit the posted video in any editor, or post the PNG fallback. Next in the series: part 12, governance as code.

## Copy this

```text
Everyone remembers the 72-hour breach deadline. When SigKollect's breach plan was mapped out, four of the six possible notices after a single phishing click were due immediately.

SigKollect is the fictional Lagos payments company I'm building a security programme for. In September a support agent typed their password into a fake login page, and because the support tool had no MFA and nobody checked its logs, no one could say whether customer records were seen. That event is the test case for the whole notification plan. Depending on what the investigation finds, it could start these notices:

• ngCERT, under the Cybercrimes Act: immediately, once a detected incident meets the section 21 test. Not reporting within 72 hours of detection is an offence
• The central bank: within 24 hours of detection. Its cybersecurity framework may not cover SigKollect at all, so this one follows the pack's rule for unclear rules, the stricter reading, until a lawyer advises
• The data protection regulator and every other relevant authority: immediately, under Nigeria's 2025 directive, where immediate information may help contain imminent breaches on a national scale, containment may be needed at any level, or the public may be affected
• Affected people: immediately, for a breach reportable to the regulator, or whenever the risk to them is high
• A merchant that engaged SigKollect to process its data: at once, on becoming aware
• The regulator's formal notification, and the EU authority where SigKollect is the controller: within 72 hours, with an internal limit of 48 and the details sent in phases

So the plan works backwards from the clock, not forwards from the investigation. A suspected breach reaches the security lead within an hour, and the CEO and the data protection officer within four, because decisions only get faster when the people who make them already know.

One reading is deliberately wide. The pack tells affected people about every breach reportable to the regulator, not only high-risk ones, under Article 33(3) of the directive. A Nigerian data protection lawyer should confirm that, and the assessment says so.

Open your incident response plan and find the first notice it sends. If it's timed in days, check the law it cites for the word "immediately".

Part 12 is how this pack was built: pull requests, an automated reviewer, and the loop it found in SigKollect's risk rules.

#CyberSecurity #IncidentResponse #GRC #DataProtection #SigKollectBuildLog
```

## First comment (video description)

LinkedIn has no alt-text field for video, and captions only cover sound (this video has none). Post this as the first comment so screen-reader users get the content:

```text
A 14-second animation on a dark background, headed "E-4, one phishing click". The headline reads "Six notices. Four are immediate." A time axis runs from 0 to 72 hours, stretched at the start so the first hours are visible. A playhead sweeps from 0 to 72 hours. At 0, four lanes light up in red, one after another: ngCERT, Cybercrimes Act section 21, immediately; every authority, GAID Article 33(4), immediately; affected people, GAID Article 33(3) and NDPA section 40(3), immediately; the merchant that engaged SigKollect, NDPA section 40(1), at once. Escalation markers light as the playhead passes them: security lead at 1 hour, CEO and data protection officer at 4 hours. A CBN lane, marked stricter reading, fills to an amber mark at 24 hours. A fifth lane, NDPC and EU authority, NDPA section 40(2) and GDPR Article 33, fills as time passes, with an amber mark at 48 hours, "internal limit", and a red mark at 72 hours, "legal limit". The last frame holds with the line "Work back from the clock, not forward from the investigation." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 11.
```

## Notes

- Drafted 2026-11-27 with parts 10 and 12, with the conversational-writing skill loaded.
- Delivers part 10's teaser: one phishing click, six notices, four immediate. Updated 2026-11-27 (D-69):
  the CBN 24-hour report under the stricter reading was added, so five notices became six.
- A real list (six notices), so bullets are right (rule 1).
- The third bullet names all three GAID Article 33(4) triggers in plain words, because a review
  flagged a summary that named only one (D-68). The first trigger keeps "imminent breaches on a
  national scale" (PR #140 review), as in doc 9 R-1 and the cadence table.
- Limits: the wide GAID 33(3) reading and the lawyer note (D-65; doc 9 R-1).
- Video, not a carousel, as the series' second motion test (part 3 is the first).

## Related

- Earlier: [Part 10, primary texts over assumptions](../sigkollect-build-log-10/post.md)
- Next: Part 12, governance as code (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| CBN within 24 hours of detection, stricter reading until advised | doc 9 R-2 and action 4; cadence notification table; risk appetite row 2; D-69 |
| E-4: September, password on a fake login page, no MFA, logs not checked | `labs_infra/sigkollect/brief.md` §3, E-4 |
| Six notices and their timing | `labs_infra/lab1-governance/final/06-governance-cadence.md` notification table; doc 9 E-4 table |
| ngCERT immediately; offence after 72 hours of detection | Cybercrimes Act s.21(1), s.21(3) as amended (doc 9 R-3; D-55) |
| Regulator and every relevant authority, three triggers | GAID Art 33(4) (D-61, D-62) |
| Affected people immediately: reportable breach, or high risk | GAID Art 33(3) read with NDPA s.40(2); NDPA s.40(3) (D-65, D-66) |
| Processor notice at once on becoming aware | NDPA s.40(1); GDPR Art 33(2) (D-63, D-64) |
| NDPC 72 hours; EU authority where controller; internal limit 48; phases | NDPA s.40(2), s.40(9); GDPR Art 33(1), 33(4); cadence table |
| Security lead within 1 hour; CEO and DPO within 4 | cadence part 3; `labs/sigkollect-governance/analysis.md` (cybersecurity-portfolio) |
| Wide reading of GAID 33(3), lawyer to confirm | doc 9 R-1 ("A Nigerian data protection lawyer should confirm it"); D-65 |
