---
title: "SigKollect build log, part 9: the statute, not the summary"
platform: linkedin
series: SigKollect build log
part: 9
companion_to: none
status: posted
posted_url: https://lnkd.in/p/ezX6jez8
posted_date: 2026-12-08
---

# LinkedIn: SigKollect build log, part 9

Post as a document (carousel): upload `carousel.pdf` (2 pages: the errata slip, then where each answer came from). Fallback: a two-image post with `errata.png`, then `sources.png` (both 2160×2700, 4:5 portrait). LinkedIn takes only a title for a document, no alt text. The page descriptions below are kept as the record and serve as alt text for the image fallback; they are not posted as comments (Lawal, 2026-11-30). Images: SVG sources here, made by `tasks/linkedin-cards-1012.py`; render each SVG to PNG with headless Chrome, then `python3 tasks/linkedin-carousel.py content/linkedin/sigkollect-build-log-9 "SigKollect log 9: Errata from the primary texts." errata sources`. Next in the series: part 10, governance as code. `tasks/` is gitignored; if the script is gone, put the PNGs into a PDF in any tool, one per page, in the order above.

Document title (LinkedIn asks for one when you upload `carousel.pdf`, 58 characters at most; it is also the PDF's own title): **SigKollect log 9: Errata from the primary texts.**

## Copy this

```text
Every summary of Nigeria's Cybercrimes Act I read said "report within 72 hours". Section 21(1) says report to ngCERT immediately.

The 72 hours are in section 21(3), as amended in 2024: not reporting within 72 hours of detection is an offence. That is the point where silence becomes a crime. I only read it because the government site wouldn't load and the official text turned up on WIPO Lex.

Two more assumptions in SigKollect's regulatory scoping fell the same way. The central bank's 2024 cybersecurity framework lists banks only, so this fictional payments company follows its stricter reading until a lawyer advises. And a payment gateway is a PCI DSS service provider, not a merchant.

Mapped onto one phishing click, that left six possible notices, four of them due immediately. None of this is legal advice, and the assessment says which kind of lawyer should confirm each uncertain row.

Pick the rule your team quotes most and find the sentence in the official text it comes from. If you can't, you're following a summary.

Next: an automated reviewer that caught the CEO approving their own risk.

#CyberSecurity #GRC #Compliance #IncidentResponse #SigKollectBuildLog
```

## First comment (links)

Post straight after the post goes live. Links stay out of the post body, because LinkedIn shows posts with links to fewer people. Both links are live on main.

```text
The sources, if you want to check my reading:
The regulatory assessment, with the section each answer comes from: https://github.com/lawalOyinlola/cybersecurity-portfolio/blob/main/labs/sigkollect-governance/documents/09-regulatory-applicability.md
How I ran it, step by step: https://lawaloyinlola.com/security/labs/security-governance-from-nothing#10-check-which-laws-apply
```

## Page descriptions (the record; alt text for the image fallback)

Page 1, `errata.png`:

```text
A printed errata slip on cream paper, headed "Errata: SigKollect regulatory scoping, first draft". Three entries, each in the form "For ... read ...". R-2, CBN framework: for "The 2024 framework covers payment companies", read "It covers banks only. What covers a payment company now is unclear. Until advised, report to the CBN within 24 hours." R-5, PCI DSS: for "Choose the merchant questionnaire that fits how Checkout passes card data", read "A payment gateway is a service provider. SAQ D for Service Providers." R-3, Cybercrimes Act: for "Report within 72 hours", read "Report to ngCERT immediately, section 21(1). Not reporting within 72 hours of detection is an offence, section 21(3)." Footer: "Summaries for scoping. Primary text for decisions." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 9.
```

Page 2, `sources.png`:

```text
The same cream paper, headed "Regulatory assessment, summary". The headline reads "Seven rules. Each one says how sure it is." A table: R-1, NDPA 2023 and GAID 2025, applies, high confidence. R-2, CBN cybersecurity framework 2024, unclear, so the stricter reading applies to reporting, medium. R-3, Cybercrimes Act section 21, applies, high. R-4, EU GDPR, likely applies, medium. R-5, PCI DSS v4.0.1, applies by contract as a service provider, medium. R-6, EU DORA, not applicable, medium. R-7, EU AI Act, out of scope for this phase. Below: "Every row has a result, a confidence, a source type, an owner and a review date." Footer: "Not legal advice. Rows that need a lawyer say which kind." Signed Lawal Oyinlola, IAM LAWAL LTD, SigKollect build log, Part 9.
```

## Notes

- Refactored 2026-12-03 for LinkedIn mode (conversational-writing): one finding, the finding in the first 210 characters, under 1,300 characters, no repeated set-up line, humanizer pass. Lawal asked for shorter posts on relevant findings only. Series renumbered: old parts 8 (KPIs) and 13 (scales) skipped, old 10 and 11 merged. The claims table keeps rows for lines that were cut, as the record.
- Drafted 2026-11-27 with parts 11 and 12, with the conversational-writing skill loaded.
- Delivers part 9's teaser: three assumptions the primary legal texts overturned.
- Authorship: the first scoping (brief section 4, R-1 to R-7) was drafted by the agent and accepted
  by Lawal (D-29), and the assessment was drafted by the agent on Lawal's go-ahead (D-52), with the
  Cybercrimes Act row settled after a review (D-55). The post says "the first scoping" and "the
  assessment", not "I assumed".
- Limits: the "not legal advice" line, backed by the assessment's confidence and lawyer notes.

## Related

- Earlier: [Part 8, the AI use policy](../sigkollect-build-log-8/post.md)
- Next: Part 10, governance as code (link added when it is posted)

## Claims

| Claim | Verified at |
| --- | --- |
| Seven rules checked against primary texts | `labs_infra/lab1-governance/final/09-regulatory-applicability.md`, summary (R-1 to R-7, source type column) |
| First scoping: CBN framework, merchant SAQ, "within 72 hours" | `labs_infra/sigkollect/brief.md` §4 table (R-2, R-3, R-5), with secondary sources |
| CBN 2024 scope: commercial, merchant, non-interest and payment service banks; 2018 framework named PSPs | doc 9, R-2; `content/labs/security-governance-from-nothing.md` §10 |
| Stricter reading until advised: CBN report within 24 hours of detection | risk appetite row 2; doc 9 R-2 and action 4; `labs_infra/programme/decisions.md` D-69 |
| PCI: a payment gateway is a service provider; SAQ D for Service Providers is the only SP questionnaire | doc 9, R-5 |
| Cybercrimes Act s.21(1) immediately; s.21(3) as amended, 72 hours of detection is the offence | doc 9, R-3; D-55 (WIPO Lex records 22696 and 22699) |
| Government site would not load; WIPO Lex used | D-55 ("the ngCERT site was behind a Cloudflare challenge") |
| GAID 2025 names payment gateway providers and fintechs at the highest level; DPO, registration, audit returns | doc 9, R-1; D-52 |
| Objective h, 31 March 2027 | `labs_infra/lab1-governance/final/02-charter.md` §4 |
| Confidence and lawyer notes on each row | doc 9, summary columns and R-sections |
