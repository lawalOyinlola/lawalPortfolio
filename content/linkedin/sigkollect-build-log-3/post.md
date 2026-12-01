---
title: "SigKollect build log, part 3: the gap analysis"
platform: linkedin
series: SigKollect build log
part: 3
companion_to: none
status: posted
posted_url: https://lnkd.in/p/e-Tbv2Hu
posted_date: 2026-11-28
---

# LinkedIn: SigKollect build log, part 3

Post as a document (carousel): upload `carousel.pdf` (2 pages: row 2, then all fifteen rows). Fallback: a two-image post with `row-two.png`, then `fifteen-rows.png` (both 2160×2700, 4:5 portrait). No first comment needed. Next in the series: part 4, the governance charter. The image sources are the `.svg` files; edit those and re-render, never the PNGs:

```bash
(
  cd content/linkedin/sigkollect-build-log-3
  for f in row-two fifteen-rows; do
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
      --force-device-scale-factor=2 --window-size=1080,1350 \
      --screenshot="$PWD/$f.png" "file://$PWD/$f.svg"
  done
)
```

The carousel PDF is built from the same SVGs, so its text stays vector. Rebuild it after any SVG change:

```bash
python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-3 "SigKollect log 3: Approved hire is a plan, not a control." row-two fifteen-rows
```

`tasks/` is gitignored; if the script is gone, put the PNGs into a PDF in any tool, one per page, in the order above. The IAM ⅃AWA⅃ LTD wordmark on the cards comes from `tasks/linkedin_wordmark.py` (real L's flipped with `scale(-1 1)`).

Document title (LinkedIn asks for one when you upload `carousel.pdf`, 58 characters at most; it is also the PDF's own title): **SigKollect log 3: Approved hire is a plan, not a control.**

## Copy this

```text
In the gap analysis for SigKollect, the fictional Lagos payments company I'm building a security programme for, I marked the security lead row "no gap". It was the biggest gap in the whole analysis.

The company brief says the founders had approved a security lead role. I read "approved" and moved on, because the company had decided it needed one and the gap looked closed. The review caught it. The same brief says the role is vacant, and the CTO still owns security on the side of shipping product, with nobody checking the CTO's own security work. An approved hire is a plan, not a control. A gap analysis records what exists today, not what someone intends to have, so the row went from "no gap" to "none, high priority" and ended up first on the list, next to the governance charter.

The second correction went the other way. I had rated the missing GRC team high as well, and it came down to medium. The gap isn't small, but a 150-person company doesn't need a dedicated GRC team before it has a security lead, and if every row is high, the analysis can't tell anyone where to start. The finished version has fifteen areas, seven of them high, and each row points at the line in the brief that proves it.

If you run a gap analysis, try one thing. For every row marked "in place", ask what you would show an auditor tomorrow. If the answer is an approval, a plan or a budget line, the row is still a gap.

Part 4 is the governance charter: what the programme covers, who authorises it and who answers for it.

#CyberSecurity #GRC #SecurityGovernance #RiskManagement #SigKollectBuildLog
```

## Image alt text (LinkedIn: Add alt text, one per image)

Image 1, `row-two.png`:

```text
An auditor's working paper on pale green ruled paper, headed "Working paper, gap analysis" and "Row 2 of 15". The headline reads "An approved hire is a plan, not a control." Below it, one row of the gap analysis as a form. Area: Security lead (CISO). Current state: The founders approved the role. Nobody holds it. The CTO owns security on the side of shipping product. Gap: "yes, no gap" is struck through in red pen and replaced with "None.", then: No accountable owner. Reporting line not decided. Priority: H, circled in red, with the note "first on the list, with the charter". A red pen note: "Record what exists today, not what is planned." Below the form, three boxes joined by arrows: First pass, "no gap", struck through; After review, "none"; Which makes it, "high priority", in red. Signed "Prepared by Lawal Oyinlola, IAM LAWAL LTD", SigKollect build log, Part 3.
```

Image 2, `fifteen-rows.png`:

```text
The same green ruled working paper, headed "All 15 rows". The headline reads "15 areas. 7 high." Fifteen numbered areas, each with a priority chip: 1 Governance charter, H. 2 Security lead, H, with a red note "was: no gap". 3 GRC function, M, with a red note "was: H". 4 Security policies, H. 5 Risk appetite, H. 6 Steering committee, M. 7 Adopted framework, M. 8 Board reporting, M. 9 Three lines model, L. 10 Governance KPIs, L. 11 Access reviews, H. 12 Awareness training, M. 13 Incident response plan, H. 14 Asset inventory, H. 15 Supplier risk, M. Footer: "For every row marked 'in place': what would you show an auditor tomorrow?" Signed "Prepared by Lawal Oyinlola, IAM LAWAL LTD", SigKollect build log, Part 3.
```

## First comment (video description, if posting `row-two.mp4`)

LinkedIn has no alt-text field for video, and captions only cover sound (this video has none). If you post the video instead of the carousel, post this as the first comment:

```text
Video description: a 12-second animation of one row from SigKollect's gap analysis, on green ruled working paper. The headline reads "An approved hire is a plan, not a control." The row shows Area: Security lead (CISO). Current state: the founders approved the role, nobody holds it, the CTO owns security on the side of shipping product. In red pen, "yes, no gap" is struck through and "None." is written in, then "No accountable owner. Reporting line not decided." An H is circled in red: high priority, first on the list, with the charter. A note reads "Record what exists today, not what is planned." Three boxes then appear: First pass, "no gap", struck through; After review, "none"; Which makes it, "high priority".
```

## Notes

- Delivers part 1's original teaser and part 2's teaser by name: the "no gap" row.
- Opens on the mistake, because the mistake is the lesson. 2026-11-26 (Lawal): the first line now names
  SigKollect and says it is fictional, so a reader who lands here first can follow it. "The review caught it" is accurate
  without naming who reviewed (D-31: Lawal drafted rows 1 to 6, the agent reviewed).
- The reader check is the auditor question, which works on any gap analysis in two minutes.
- Held back: rows 5 (raised to high) and 6 (wording), the three lines model, the control gaps that
  went to lab 2.
- Part 4 teaser: the charter is the next lab 1 deliverable (D-32), so part 4 can deliver it.
- Video test (2026-11-26): `row-two.mp4`, 12 s, 1080×1350, 30 fps, no audio. The row-two card in
  motion: "yes, no gap" is struck through, "None." is written in, the H is circled, the headline
  lands, then the chain "no gap → none → high priority". Source: HyperFrames project in
  `tasks/videos/sigkollect-part3-row-two/` (gitignored; `build.py` writes `index.html`, then
  `hyperframes render . -q high -o ./renders/video.mp4`). LinkedIn takes one video or a document
  per post, not both, so choose: video (tests motion) or carousel (keeps the fifteen-rows slide).
- Brand (2026-11-26, Lawal): IAM ⅃AWA⅃ LTD on every card, drawn with real L's flipped in the SVG
  (the U+2143 glyph falls back to a lower font in SF Mono). Alt text says IAM LAWAL LTD.
- Images (2026-11-26): an auditor's working paper on green ruled paper with red pen, different from
  parts 1 and 2. Image 1 is the corrected row; image 2 is all fifteen rows, with only the two
  corrections the post names marked (row 5's M to H stays unmarked, as the post holds it back).
- Posted 2026-11-28 (Saturday, about 21:20 Lagos time, read from the post's activity ID) as the 12 s video `row-two.mp4`, not the carousel. The "Next" link in part 2's Related list was restored at the same time.

## Related

- Earlier: [Part 2, the company brief](../sigkollect-build-log-2/post.md)
- Next: [Part 4, the charter](../sigkollect-build-log-4/post.md)

## Claims

| Claim | Verified at |
| --- | --- |
| Lawal marked row 2 "no gap"; the review changed it to "None, H" | `labs_infra/lab1-governance/gap-analysis.md`, review notes; D-32 |
| Approved but vacant; the CTO owns security informally alongside delivery | `brief.md` §2 table (vacant), §2 gaps; gap analysis row 2 |
| "An approved hire is a plan, not a control" | gap analysis review notes |
| Row 2 first in the top three, with the charter | gap analysis, "Your top three", item 1 |
| GRC team rated H, lowered to M, and why | gap analysis row 3 and review notes |
| Fifteen areas, seven high | gap analysis rows 1 to 15 (H: 1, 2, 4, 5, 11, 13, 14) |
| Each row cites the brief | gap analysis, Evidence column |
| Image 2: the fifteen area names and priorities | gap analysis rows 1 to 15 (names shortened: "Security lead (CISO)" to "Security lead", "GRC function or team" to "GRC function", "Security awareness training" to "Awareness training", "Supplier (third-party) risk management" to "Supplier risk", "Risk appetite statement" to "Risk appetite", "Board reporting on security" to "Board reporting") |
