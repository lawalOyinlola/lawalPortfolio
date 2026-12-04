---
title: "A Risk Register That Builds Its Own Board Paper"
description: "Score a fictional payments company's risks against its own history: scales tied to the risk appetite, 18 risks scored before and after treatment, an ALE that tests an insurance decision, and one script that turns two CSV files into heat maps and a board paper."
date: 2026-12-01
cover: /images/labs/sigkollect-risk-register/coverimage.png
coverAlt: "Two outputs of the risk register, framed on a dark brick-brown background and outlined in cream. On the left, page 1 of the SigKollect board risk paper, version 1.0, 1 December 2026: three decisions asked of the board, an empty board decision record, and three figures: 18 risks in the register, 0 then 7 within the appetite, and 11 for the board to accept. On the right, the heat map after treatment: a 5 by 5 grid of likelihood against impact, with seven risk IDs outlined as within the appetite and eleven filled as above it, none left in the critical corner."
tags: [grc, risk-management, risk-register, nist-csf, cis-controls, ale, nist-800-30]
platform: "Self-hosted"
target: "A fictional payments company (SigKollect)"
difficulty: "Medium"
os: "N/A"
categories: [grc, risk, compliance]
tools: ["NIST CSF 2.0", "CIS Controls v8.1", "NIST SP 800-30", Python, "Headless Chrome", CSV]
cves: []
skills: [risk-assessment, risk-scoring, risk-treatment, ale, threat-modelling, board-reporting]
status: own-lab
series: "The SigKollect programme · GRC and IAM"
order: 1
draft: false
---

> **⚠️ A lab, not advice.** SigKollect, its people, its figures and its history are invented. Nothing
> here is client work. The scales, the loss figures and the insurance premium are assumptions sized
> to the scenario, and each one is written down as an assumption. Nothing here claims that
> SigKollect, or anyone, complies with a law or a standard.

In [lab 1](/security/labs/security-governance-from-nothing) SigKollect got a governance pack. Among
other things, its risk appetite says how much risk the company will accept in seven categories,
with a score above which a risk must be treated, and its gap analysis sent a list of control gaps
on to a risk register. This lab is that register.

A risk register is easy to make and hard to make useful. The common version is a spreadsheet of
generic risks ("ransomware", "insider threat") with scores nobody can explain, reviewed once and
forgotten. The version in this lab ties every score to something that happened, every risk to the
assets it touches, every action to a test that proves it works, and every output to the data, so a
changed score shows up in the heat map and the board paper the next time the script runs.

I scored the first risks by hand and got several wrong. The mistakes are in here, at the step where
each one happened, because they are the most useful part.

## What you are building

| # | Step | Output |
|---|---|---|
| 1 | Set the scales | What each likelihood and impact score means, tied to the appetite |
| 2 | List the assets | 37 assets with IDs and owners |
| 3 | Write the scenarios | 18 risks, each one sentence of cause, event and consequence |
| 4 | Score inherent risk | Likelihood, impact and a written reason for each |
| 5 | Plan the treatment | 24 actions, each with an owner, a date and a "done when" test |
| 6 | Score residual risk | The same risks, scored as if the actions passed their tests |
| 7 | Decide what is left | More treatment, transfer, or the board accepts it |
| 8 | Put money on two risks | ALE before and after, with every input written down |
| 9 | Catalogue the threats | Threats by source, and the vulnerability each one uses |
| 10 | Build the outputs | Heat maps, the two views and a board paper, from one script |

You need a text editor, Python 3 and, for the PDF only, Google Chrome. A spreadsheet is fine for
scoring, but read step 4's warning about exporting first.

## 1. Set the scales

**Goal:** a page that says what a 3 means, so two people scoring the same risk get the same number.

Use a 5 × 5 grid. Not because it is the best scale in the abstract, but because lab 1's appetite
thresholds (4, 6, 9, 12, 14) already sit on a 1 to 25 range, and a register that cannot be compared
with the appetite is decoration.

**Likelihood** is over the next 12 months. Give each band a percentage, and then the part that makes
it usable: the evidence that points there.

| Score | Level | Over 12 months | Evidence that points here |
|---|---|---|---|
| 1 | Rare | Under 5% | No sign of it at SigKollect or at similar companies |
| 2 | Unlikely | 5% to under 20% | Seen at similar companies, not at SigKollect |
| 3 | Possible | 20% to under 50% | Attempts seen at SigKollect, or common at similar companies |
| 4 | Likely | 50% to 80% | It happened at SigKollect in the last two years and the cause is only partly fixed |
| 5 | Almost certain | Over 80% | It happened at SigKollect in 2026 and the cause is still open |

That last column only works because every event in the company brief has a month. "Has this
happened here, and when?" becomes a question with an answer.

**Impact** has five areas: money lost in one event, customer and merchant data, legal and
regulatory, availability of the checkout and the partner API, and reputation. Each has five bands,
tied to the appetite where it can be. Band 2 of the money scale ends at $50,000 because that is the
most the appetite lets one event cost. Band 2 of availability ends at 30 minutes because that is the
monthly downtime the appetite allows.

The rule that matters: **impact is the highest of the five areas, not the average.** A payout fraud
that costs $60,000 and makes a merchant leave is a 3 on money and a 4 on reputation. It is a 4.
Averaging would make it a 3.5 that nobody can act on, and would let a severe consequence hide
behind four mild ones.

**Checkpoint:** pick one risk and score it from the scales alone, without your gut. If you need to
explain what a 3 means, the scale is not finished.

## 2. List the assets

**Goal:** every risk can name what it puts at risk, by ID.

Group the assets the way the company works: data (card data, identity numbers, bank details, payout
reports, logs, source code), applications, infrastructure, people, processes and suppliers.
SigKollect has 37. Give each one an ID (D-01, A-04, I-03, P-01, PR-02, T-01), a single owner taken
from the charter, and a data class for the data assets.

People and processes belong here. The 34 support agents who can read customer records are an asset
with a risk against them, and so is the joiner, mover and leaver process that does not always tell
IT when someone leaves.

**Checkpoint:** every risk in step 3 names at least one asset ID, and every ID exists. The build
script in step 10 checks this and stops if one does not.

## 3. Write the scenarios

**Goal:** 15 to 20 risks, each traceable to evidence.

Write each risk as one sentence: *because* (the weakness), *something* (the event) *could happen*,
*with this result*. For example:

> Because support agents can change a merchant's bank details with no second check, an attacker
> who phishes an agent's password could redirect a merchant's payouts to an account the attacker
> controls.

Take the risks from the evidence, not from a list of famous threats. SigKollect's came from the five
events (E-1 to E-5), the control gaps that lab 1 sent on, and the governance gaps that carry real
risk, such as having no incident response plan. Each row also records the threat, the
vulnerability, the evidence, the category from the appetite and an owner.

Two settled facts changed rows before any scoring. Engineers do review each other's code, for
function rather than security, and agents can change bank details with no second check. When the
brief is silent, decide the fact, write it down, and score with it.

**Checkpoint:** cover the evidence column and read a scenario. If you cannot say which event or gap
it came from, it is a generic risk, and it will be scored on a guess.

## 4. Score inherent risk

**Goal:** a likelihood, an impact and a reason for each, as things are today.

Score with the controls that exist today and nothing else. Then write the reason as evidence mapped
to a scale row:

> E-4 shows a support agent's password can be phished, the support tool has no MFA, and agents can
> change bank details with no second check. The attacker must also know to change payout details;
> possible, 3.

My first attempt at the first three risks failed this. They shared one reason, which described the
attack in general, claimed "access to the entire system", and said one scan would find a server that
is only reachable from the internal network. In review, each risk got its own reason, and the
forgotten internal server dropped below the internet-facing checkout, which serves every merchant.

Apply the likelihood scale strictly, even when the answer is uncomfortable. Two of SigKollect's
risks came out at 5: attacks going undetected and support accounts being phished. Both happened in
2026, and the cause is still open, so row 5 applies.

Before treatment, all 18 risks were above their appetite threshold. That is what a company with no
security programme should show, and a register that says otherwise is flattering someone.

> **A warning about spreadsheets.** I scored in a spreadsheet and exported to CSV. Saving the
> treatment plan the same way changed every due date to "31-Dec-26" and moved one action's risks
> into the next row. The CSV was restored from Git. Keep the CSV as the source of truth, and
> review every export as a diff before you trust it.

## 5. Plan the treatment

**Goal:** for every risk above its threshold, actions that would bring it down, each with a test.

Each risk gets an option: TREAT (reduce it), AVOID (stop the activity), TRANSFER (move the cost to
someone else) or ACCEPT (the approver named in the appetite signs it off). The forgotten server is
the one AVOID: an unsupported operating system cannot be patched, so it is switched off.

The actions go in their own file, because one action often treats several risks. Phishing-resistant
MFA on the support tool treats account takeover, payout fraud and leavers' access at once. Each
action has:

- the risks it treats, an owner and a due date;
- an effort level (Low: days with existing tools; Medium: weeks or a new tool; High: months);
- CIS Controls v8.1 safeguards with their implementation group, and NIST CSF 2.0 subcategories,
  checked against the published texts;
- a **"done when" test** that proves it works, such as "a test login with the password only is
  refused, and so is one with the password and a one-time code".

The test is the part people skip, and the part that makes the plan worth something. It also becomes
the evidence for the next customer questionnaire.

Mapping to CIS turned up a finding for lab 1. SigKollect chose CIS IG1 as its baseline, but 12 of
the 24 actions need at least one safeguard from IG2 or IG3. The company's real failures sit in
application security, central logging and supplier management, where IG1 is thin.

**Checkpoint:** read a "done when" test to someone outside security. If they could not check it, it
is a hope, not a test.

## 6. Score residual risk

**Goal:** the same risks, scored as if every action had passed its test.

This is a target, not a fact. It becomes a fact when the test passes. Then, for each action, ask one
question: does it make the event less likely, or make it hurt less?

- **Preventive controls** (MFA, patching, a WAF, a second approval) lower likelihood.
- **Detective and limiting controls** (central logs, masked data, less access) can lower impact,
  but only when they make one event smaller.

This is where I went wrong. I scored four residuals by hand. The first was right: the forgotten
server is switched off, so likelihood drops to the floor, while the payout reports it held are just
as sensitive as before. The other three I scored as if the new controls had made the data worth
less. Dependency scanning and a WAF make a breach of the checkout less likely, but if one gets
through, it still reaches every merchant. A security gate in the pipeline misses logic bugs, and
secrets leak through chat and laptops as well as code. After review, those three scores went from
2, 6 and 3 to 8, 10 and 10.

**"We have a control now" is not a reason to lower impact.** Write each residual reason as action,
then what it changes, then the score:

> TR-xx removes the password-only path, so likelihood 5 → 2. Stolen session tokens still work.
> Impact unchanged at 4: the account reaches the same data.

**Checkpoint:** find every residual where impact went down, and name the action that made one
event smaller. If you cannot, put the impact back.

## 7. Decide what is left

**Goal:** a decision for every risk still above its threshold.

After the residual scores, 13 of the first 17 risks were still above the appetite, and one finding
explained most of them. For customer data and legal risks the threshold is 4. A risk whose worst
outcome is a breach of restricted data for 1,000 people or more has impact 5, so even at likelihood
1 it scores 5. **No amount of prevention brings it within the appetite.**

![Two rows of the 5 by 5 grid against a threshold of 4. Impact 4 scores 4, 8, 12, 16 and 20 across likelihood 1 to 5, and its first cell, 4, is within the threshold. Impact 5 scores 5, 10, 15, 20 and 25, and every cell is above it, even at likelihood 1.](/images/labs/sigkollect-risk-register/impact-5-row.svg)

That leaves three ways out, and each risk got one or more:

- **More treatment.** Three risks came within the appetite: continuous asset discovery, MFA
  upgraded to passkeys or security keys (a phishing page can relay a one-time code, not a passkey),
  and masked bank details in the support tool. Masking was first scored down to impact 2, and that
  was wrong: records copied one by one are still a reportable breach. Logging and sampling the full
  views lowers the likelihood instead.
- **TRANSFER.** Cyber insurance and contract clauses move the money side of a breach. They never
  move the legal duty to notify, so a transferred risk is usually accepted too.
- **ACCEPT.** The board signs it, because the appetite says only the board accepts a risk above the
  threshold. Each accepted risk is reviewed at every monthly risk review and comes back to the board
  after 12 months.

That review rule replaced a fixed date. I first gave every accepted risk the same review date, 30
June 2027, and the board paper then showed that five of them finish treatment on that same day. The
review would have happened on the day of acceptance.

The result: 7 risks within the appetite, and 10 for the board. The eighteenth risk, found in step 9,
makes it 11. Cutting further would need
SigKollect to hold or reach less data, for example by separating the checkout from the identity and
bank data. That is a larger project, written down and held for a later decision.

## 8. Put money on two risks

**Goal:** annualised loss expectancy for one or two risks, to test a decision, not decorate one.

ALE is the loss from one event (the single loss expectancy) times how often it is expected in a year
(the annual rate of occurrence). Pick risks where the money changes a decision. I picked:

- **payout fraud**, a direct loss with a cheap control;
- **a supplier breach**, to test the insurance from step 7.

Write every input as a numbered assumption with its reason. Take each rate from the likelihood band
(likelihood 2 is 5% to under 20% a year, so 0.1 sits inside it). Do not use a published "average cost of a
breach": those figures are vendor-reported and are not about your company. Build the loss from its
parts instead: notification, investigation and legal costs, merchants who leave, and a penalty
ceiling. Mine comes from the NDPC's FAQ page, which quotes section 48(2) of the Nigeria Data
Protection Act, not from an article about the Act.

| Risk | ALE before | ALE after | Drop | Yearly cost | Worth it on this risk alone? |
|---|---|---|---|---|---|
| Payout fraud | $26,400 | $1,230 | $25,170 | $3,500 | Yes, about seven times over |
| Supplier breach | $23,000 | $14,200 | $8,800 | $20,000 | No |

The second row is the useful one. The insurance premium is more than the loss it removes from the
risk it was bought for. Dropping it would leave every breach's notification and legal costs with
SigKollect, so the policy was widened to cover the six breach risks it would pay for, and judged
against all of them together. Half of the supplier breach's loss is merchants who leave, which no
policy pays.

**Checkpoint:** change the assumption you are least sure of and run the sums again. If the decision
flips, say so in the paper.

## 9. Catalogue the threats

**Goal:** threats grouped in a way that tells you something the register does not.

My first catalogue grouped threats by their wording and listed 17 threats for 17 risks, which only
repeated the register. A useful catalogue groups by **threat source**. NIST SP 800-30 Rev 1,
Appendix D, Table D-2 gives four types: adversarial (someone who means harm), accidental (a mistake
by someone doing their job), structural (failing equipment or software) and environmental (a
disaster or an outside infrastructure failure). I added "None" for a consequence that has no threat
source in that sense, such as a regulator acting on a missed duty.

Grouped that way, 17 risks fell into six groups, and the empty rows were the finding. Every source
was an attacker, a mistake or a rule. Nothing was structural or environmental, which means **the
register had no availability risk at all**, for a payments company whose merchants lose sales every
minute the checkout is down.

![Risks per threat source type. Adversarial 13, accidental 3, structural 1, environmental 0 and none 4. The single structural risk is R-18, added after the structural row was found empty. With the first 17 risks, the structural and environmental rows were both empty, so the register had no availability risk.](/images/labs/sigkollect-risk-register/threat-sources.svg)

The evidence for one was already in lab 1: nightly database backups exist, and nobody has ever
tested a restore. That became the eighteenth risk. Its treatment is a 4-hour recovery target, a
runbook and a timed restore every quarter. It still sits above the availability threshold, because
restore tests do not stop outages, so the board accepts it too.

The vulnerability list is the same data turned the other way: for each risk, the weakness, the
evidence that it is real, and the actions that close it.

## 10. Build the outputs

**Goal:** every output built from the two CSV files, so nothing can drift.

The register and the treatment plan are the source of truth. One Python script, standard library
only, reads them and:

1. checks every score is a whole number from 1 to 5, every asset ID exists, and every action a risk
   names is in the plan, and stops with the risk ID if not;
2. works out each score, level and appetite check, so nobody types them;
3. writes two heat maps as SVG, before and after treatment;
4. writes the threat catalogue and the vulnerability list as Markdown;
5. prints a three-page board paper to PDF with headless Chrome.

![The heat map before treatment: 18 risks on a 5 by 5 grid of likelihood against impact. None is within its appetite, and eight sit in the critical band, four of them at a score of 20.](/images/labs/sigkollect-risk-register/heatmap-inherent.svg)

![The heat map after treatment: seven risks outlined as within their appetite and eleven filled as above it. None is left in the critical band; the highest are three risks at a score of 10.](/images/labs/sigkollect-risk-register/heatmap-residual.svg)

On each map a risk is filled when it is above its own category's threshold and outlined when it is
within. The appetite differs by category, so it cannot be one line across the grid.

The board paper asks for three decisions, not a status update: approve the treatment plan, accept
the 11 residual risks above the appetite, and buy the insurance. It has an empty decision record
for the board to fill in, the key figures, the heat maps, each risk for acceptance with its actions
and the date its last action is due, and the ALE. It explains in plain words why some risks stay
above the appetite, because a board asked to accept a risk should know why it cannot be treated
away. Read the whole [board risk paper](/files/sigkollect-board-risk-paper-v1.0.pdf) (PDF, three
pages).

[![Page 1 of the SigKollect board risk paper, version 1.0, 1 December 2026. Three decisions asked of the board: approve the treatment plan of 24 actions, accept 11 residual risks above the appetite, and approve buying cyber insurance. Below them an empty board decision record, three figures (18 risks in the register, 0 then 7 within the appetite, 11 for the board to accept), and a section on why some risks stay above the appetite.](/images/labs/sigkollect-risk-register/board-paper-page-1.png)](/files/sigkollect-board-risk-paper-v1.0.pdf)

**Checkpoint:** change one score in the CSV, run the script, and find the change in the heat map and
in the paper. If you have to edit an output by hand, it will drift.

## What this does not cover

The register has 18 risks, not every risk SigKollect has. The residual scores are targets: no
action has been run, so no "done when" test has passed. The ALE covers two risks; the insurance is
judged against the other four as a stated judgement, not a costed one. Whether Nigerian regulatory
fines are insurable is not checked. The penalty ceiling was read on the NDPC's FAQ page only; the
text of the Act itself was not re-read for it. The data separation that would bring the impact-5 risks within the appetite is
written down, not designed.

## Lab status

This is lab 2 of the SigKollect programme. Identity and access with Keycloak (lab 3) builds the
controls behind three of these risks: leavers who keep their access, access wider than the work
needs, and staff who can read customer records with nobody looking.

## Where this sits

The [board risk paper](/files/sigkollect-board-risk-paper-v1.0.pdf) is the deliverable. The
register, the treatment plan, the build script, both heat maps and a case study of this lab are in
my
[cybersecurity portfolio](https://github.com/lawalOyinlola/cybersecurity-portfolio/tree/main/labs/sigkollect-risk).
The governance pack it scores against is
[lab 1](/security/labs/security-governance-from-nothing).
