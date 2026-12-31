# SigKollect build log: series plan

Status: proposal (2026-11-26), for Lawal to confirm. Renumbered 2026-12-03: posts are short, one finding each, and weak parts are skipped (Lawal). Covers the posts that catch the log up to where
the work is now (lab 1 published), then the log runs live with lab 2.

Rules for every part:

- One decision per post, and the reason for it. Each part ends on a teaser that the next part
  delivers by name.
- Check each fact against its source before drafting. Each post file keeps a claims table.
- Say who decided what. Many lab 1 choices were the agent's recommendation, accepted by Lawal (see
  `labs_infra/programme/decisions.md`, in the private workspace repository
  `lawalOyinlola/sigkollect-workspace`; the public account of who decided what is
  `labs/sigkollect-governance/analysis.md` in cybersecurity-portfolio). A post must not claim sole authorship of those. Part 8
  (the AI use policy) says plainly how AI was used to build the pack, in its second image.
- No hashtag `#LearningInPublic`. Credit IAM ⅃AWA⅃ LTD on the images.
- Cadence: daily, or five days a week (Lawal, 2026-11-26). Parts 2 to 12 then take about two weeks.

| Part | Topic | The decision or hook | Image idea | Sources | Status |
|---|---|---|---|---|---|
| 0 | Naming the company | A whole day and six rejected names | Name-check form | `a-day-naming-a-company/` | Posted 2026-11-18 |
| 1 | What I'm building | One company, every lab feeds the next | Route card | `sigkollect-build-log-1/` | Posted 2026-11-26 |
| 2 | The company brief | Five events, none found by a control; a finding is not evidence | Carousel: ledger, finding and evidence | brief §3, D-27, D-28 | Posted 2026-11-27 |
| 3 | The gap analysis | "An approved hire is a plan, not a control" | Video (12 s) or carousel | gap analysis, D-32 | Posted 2026-11-28 (video) |
| 4 | The charter | Who the security lead reports to (the CEO), and who they escalate past the CEO to (the investor-appointed director) | Governance structure figure | charter, D-37, D-40 | Posted 2026-11-30 |
| 5 | The RACI | The questionnaire arrived through Sales, so Sales got a column; one accountable name per row | Real page 14 of the pack (evidence) | RACI, D-38, D-39 | Posted 2026-12-02 |
| 6 | The risk appetite | $100,000 a month is $1.2 million a year; per event and per year instead; the lower appetite wins | Receipt, then the appetite figure | risk appetite, D-41 to D-44 | Posted 2026-12-03 |
| 7 | The framework choice | An 18-point lead became 1 after fixing equal weights and a backwards cost row; NIST came third and was chosen | Scoreboard, then the tie-breaker | D-45, D-46 | Posted 2026-12-04 |
| 8 | The AI use policy | A prompt is a disclosure; restricted data only into a model the company controls; how AI was used | Data classes, then the disclosure card | AI use policy, D-49 | Posted 2026-12-07 |
| 9 | The statute, not the summary | Summaries say 72 hours; section 21(1) says immediately; two more assumptions fell; six notices, four immediate | Errata slip, then sources | D-52, D-53, D-55, D-61 to D-69 | Posted 2026-12-08 |
| 10 | Governance as code | The reviewer found the CEO approving their own risk; a finding declined by citing the statute. Lab 1 done | The loop, then the review ledger | D-54 to D-68 | Posted 2026-12-09 |
| 11 | The residual scores | Lowering impact because a control exists is wrong (2, 6, 3 became 8, 10, 10); impact-5 risks cannot reach the appetite | Carousel: the marked exam script ("Marked up."), then the impact-5 floor | D-79, D-80, D-82, D-85 | Posted 2026-12-10 |
| 12 | The insurance cost test | Cuts $8,800 a year from the risk it was bought for and costs $20,000; kept for six risks together | One image: a policy schedule, "Not covered: its own cost." | `ale.md`, D-81, D-82 | Posted 2026-12-11 |
| 13 | The risk nobody listed | 17 risks and none about the checkout going down; R-18; the board paper's three decisions; lab 2 published | Carousel: a "closed" sign, the threat-source tally, then board paper page 1 | D-84 to D-88, the board paper | Posted 2026-12-12 |
| — | Lab 1 pack (standalone document post) | The training exception that covered every new joiner; one of eight mistakes the reviews caught; the 44-page pack attached | The pack PDF itself | D-48, case study "What I got wrong and fixed" | Posted 2026-12-15, `sigkollect-lab-1-pack/`; part 13's teaser points to it; its own teaser points to part 14 |
| 14 | The HR file decides (lab 3) | One hand-made admin account the script could never remove; orphans are reported, not guessed | Lab 3 cover | D-93, D-94, D-100 | Posted 2026-12-17 |
| 15 | What a mover keeps | Privilege creep: the script removes the old role as well as adding the new | The mover run, cropped | D-93, f030230 | Posted 2026-12-18 |
| 16 | Disabled, not deleted | Leavers disabled, end of the last day, the safer column wins; joiners get no account before day one | The five-rules diagram | D-93 | Posted 2026-12-20 |
| 17 | The review that removed something | 2 of 38 removed, one a request-and-approve pair; two removal paths. Lab 3 milestone 1 published | The review loop diagram | D-99, D-100 | Posted 2026-12-20 |
| 18 | The 10-minute limit that did nothing (lab 3 milestone 2) | Saved, shown, and undone by the 30-minute SSO session; the step-up fix; 13 idle minutes to the password page | The lab's console sign-in diagram | D-112 to D-114 | Posted 2026-12-22 |
| 19 | The built-in client that skipped MFA | admin-cli took a password and returned a token around MFA and the passkey; one switch, unauthorized_client | Carousel: the side door, one switch, then the terminal screenshot of the refusal (taken 2026-12-17) | D-121 | Posted 2026-12-22 |
| 20 | Same role, different access | Hauwa and Shadrach share a role; the attribute rule refuses the contractor; the default permission allowed everything. Lab 3 done | Evaluate screenshots: permit, then deny | D-116 | Posted 2026-12-22 |
| 21 | The policy that let the refresh through (lab 4) | The frame's CSP blocked every script and image; a meta refresh still sent the frame to the fake login page; the sandbox stopped it; the page CSP, inherited by the srcdoc frame, did too, but not scripts | Punched test card: layers by attack (script, tracking pixel, meta refresh), a hole where it got through | D-153, D-155, litir-triage `sandbox.spec.ts` | Ready 2026-12-31 (lab 4 published); to post 2027-01-04 |
| — | Programme summary (after the last lab) | Everything built across the SigKollect labs in one post: what each lab produced, the numbers, and what was got wrong | To decide | All labs' case studies | Planned (Lawal, 2026-12-31); write when the programme's last lab is published |

Earlier numbering (before 2026-12-03): parts 13 to 18 covered lab 2. The old open choices (merge 8 and
9, merge 10 and 11, whether to name CodeRabbit) are settled: 10 and 11 merged, the KPI part skipped, and
part 10 says "an automated code reviewer".

Skipped on 2026-12-03 (Lawal: only relevant topics, short): old part 8 (cadence and KPIs), old part 13 (the scales) and old part 15 (the baseline gap). Merged: old 10 and 11 into 9, old 17 and 18 into 13. The skipped drafts stay in Git history.

Dropped on 2026-12-08: the optional Keycloak 401 part (narrow and version-specific; parts 18 to 20 carry milestone 2).
