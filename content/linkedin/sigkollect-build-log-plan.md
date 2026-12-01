# SigKollect build log: series plan

Status: proposal (2026-11-26), for Lawal to confirm. Covers the posts that catch the log up to where
the work is now (lab 1 published), then the log runs live with lab 2.

Rules for every part:

- One decision per post, and the reason for it. Each part ends on a teaser that the next part
  delivers by name.
- Check each fact against its source before drafting. Each post file keeps a claims table.
- Say who decided what. Many lab 1 choices were the agent's recommendation, accepted by Lawal (see
  `labs_infra/programme/decisions.md`, in the private workspace repository
  `lawalOyinlola/sigkollect-workspace`; the public account of who decided what is
  `labs/sigkollect-governance/analysis.md` in cybersecurity-portfolio). A post must not claim sole authorship of those. Part 9
  says plainly how AI was used to build the pack.
- No hashtag `#LearningInPublic`. Credit IAM ⅃AWA⅃ LTD on the images.
- Cadence: daily, or five days a week (Lawal, 2026-11-26). Parts 2 to 12 then take about two weeks.

| Part | Topic | The decision or hook | Image idea | Sources | Status |
|---|---|---|---|---|---|
| 0 | Naming the company | A whole day and six rejected names | Name-check form | `a-day-naming-a-company/` | Posted 2026-11-18 |
| 1 | What I'm building | One company, every lab feeds the next | Route card | `sigkollect-build-log-1/` | Posted 2026-11-26 |
| 2 | The company brief | Five events, none found by a control; a finding is not evidence | Carousel: ledger, finding and evidence | brief §3, D-27, D-28 | Posted 2026-11-27 |
| 3 | The gap analysis | "An approved hire is a plan, not a control" | Video (12 s) or carousel | gap analysis, D-32 | Posted 2026-11-28 (video) |
| 4 | The charter | Who the security lead reports to (the CEO), and who they escalate past the CEO to (the investor-appointed director) | Governance structure figure | charter, D-37, D-40 | Posted 2026-11-30 |
| 5 | The RACI | The questionnaire arrived through Sales, so Sales got a column; one accountable name per row | Real page 14 of the pack (evidence) | RACI, D-38, D-39 | Drafted |
| 6 | The risk appetite | A $100,000 monthly limit allows $1.2 million a year; per event and per year instead. When a risk fits two rows, the lower appetite wins | Appetite scale figure | risk appetite, D-41 to D-44 | Drafted |
| 7 | The framework choice | The scores put ISO 27001 first (41, 40, 39). The choice was NIST CSF 2.0 with CIS IG1, ISO later, and why the totals did not decide it | Score table with the two corrected rows marked | framework selection, D-45, D-46 | Drafted |
| 8 | Cadence and KPIs | The board sees five measures, not twenty | Board report page | cadence, KPIs, D-47, D-48 | Drafted |
| 9 | The AI use policy | What must never go into an AI tool, and how AI was used to build this pack | Policy page, or a do / do not card | AI use policy, D-49, NDPA s.37 | Drafted |
| 10 | Primary texts over assumptions | Three assumptions the statutes overturned: the CBN framework (banks only), PCI DSS (service provider, not merchant), the Cybercrimes Act (report immediately) | Carousel: assumption, then the text | regulatory assessment, D-52, D-53, D-55 | Drafted |
| 11 | The breach clocks | ngCERT immediately, the CBN within 24 hours (stricter reading, D-69), NDPC 72 hours, affected people on awareness, and the processor notice | Video: the 72-hour clock | doc 06, doc 09, D-61 to D-66 | Drafted |
| 12 | Governance as code | The pack went through pull requests and automated review rounds like code. What the reviews caught. Lab 1 is published; lab 2 starts | Before and after of one fix | D-54 to D-68, PRs #35 to #37, #134 | Drafted |
| 13 | One severe consequence is enough | Impact is the worst of five areas, not the average (R-13: reputation 4, money 3, so 4); likelihood bands name their evidence | Carousel: R-13's five areas, then the likelihood bands | scales, D-72, D-28 | Drafted (no images yet) |
| 14 | The residual scores | "We have a control now" is not a reason to lower impact: my first residuals corrected in review; impact-5 data risks cannot reach the appetite on likelihood alone | Carousel: the corrected scores, then the impact-5 row against the threshold | D-79, D-80, D-82, D-85 | Drafted (no images yet) |
| 15 | The baseline gap | The CIS IG1 baseline chosen in lab 1 did not cover the failures SigKollect actually had | Safeguards by implementation group | D-77 | Planned |
| 16 | The insurance cost test | The policy failed its own cost test on the risk it was bought for, and was kept for a different reason | ALE table | `ale.md`, D-81, D-82 | Planned |
| 17 | The risk nobody listed | Grouping threats by source (NIST SP 800-30 Table D-2) showed every source was an attacker or a rule, so the register had no availability risk; R-18, an untested restore, joined as the eleventh for the board | Threat catalogue table with the empty structural and environmental rows | D-86, D-87, D-88 | Planned |
| 18 | The board paper | Three decisions, not a status update; heat maps before and after; lab 2 published | Carousel: both heat maps | D-84, D-85, D-88, the board paper | Planned, after lab 2 is published |

After part 12 the log is live: lab 2 (risk register) posts follow the work as it happens. Parts 13 to 17
were proposed on 2026-12-01 and accepted by Lawal. Part 17 (the risk nobody listed) was added the same
day after R-18 (D-88), so the board paper moved to part 18.

Open choices for Lawal:

- Merge parts 8 and 9, parts 10 and 11, or both, for a shorter run (11 parts with one merge, 10 with
  both, instead of 12).
- Whether part 12 names CodeRabbit, or says "an automated reviewer".
