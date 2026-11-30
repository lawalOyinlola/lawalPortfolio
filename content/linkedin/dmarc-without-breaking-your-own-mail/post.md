---
title: "The bouncer who lets everyone in"
platform: linkedin
series: standalone
companion_to: ../../blog/dmarc-without-breaking-your-own-mail.md
status: posted
posted_url: https://lnkd.in/p/evxKu_yk
posted_date: 2026-11-11
style: conversational, flowing prose, no em dashes
draws_on: content/blog/dmarc-without-breaking-your-own-mail.md, Trakkam EMAIL_SETUP.md, Trakkam PR #243
---

# The bouncer who lets everyone in

A standalone post, outside the 30-post security-protocols series. It is the LinkedIn version of the
DMARC blog post, and the blog link goes in the first comment.

## Copy this

Everything inside the fence is plain text. Paste it anywhere, no markdown to strip.

```text
My domain had a bouncer who checked every ID, wrote the failures down in a neat daily report, and then let everyone in anyway. In DMARC, that bouncer is called p=none.

It is a fine place to start, because the reports are genuinely useful. But it asks for nothing when mail fails authentication, so anyone could have sent a password reset in my app's name with their own link in it, and my domain would not have asked a single inbox to stop it.

Teaching the bouncer to say no turned up two things I did not know were broken. My SPF record needed eleven DNS lookups when the limit is ten, one over and failing so quietly that nobody noticed. And my mail relay signs nothing, so the app now signs DKIM itself and refuses to start in production without the key.

Then I moved to quarantine and read the evidence before going further: 59 days of reports, 3,718 messages, zero failures. On 10 November the record went to p=reject.

Two traps before you touch yours. Adding sp=none to look tidy switches the policy off for every subdomain that relies on the main record. Adding a second DMARC record instead of editing the first makes receivers ignore both, which is two bouncers arguing while nobody watches the door.

One honest caveat: every report came from Google, so Outlook and company inboxes are still unmeasured. Under reject that matters, because a receiver that honours it refuses a failing message instead of filing it in spam. It just never arrives.

Check your own door in under a minute:

dig +short TXT _dmarc.[yourdomain].com

Nothing back means no bouncer at that door, and for a subdomain, check the main domain's door too. Two DMARC records mean no bouncer either. And p=none means yours is still taking notes.

The full write-up is in the first comment.

#ApplicationSecurity #CyberSecurity #EmailSecurity #DMARC #DevSecOps
```

## Image

`bouncer.png` (this folder, 2160x2700, 4:5 portrait for the feed). Source: `bouncer.svg`.

## First comment

Post this straight after publishing:

```text
The full write-up, including the rollback plan and what the reports did not prove: https://lawaloyinlola.com/blog/dmarc-without-breaking-your-own-mail
```

## Notes

**Posted 2026-11-11** (about 11:26 Lagos time, read from the post's activity ID). **Edited live 2026-11-30** with the corrected copy above. Moved here from `tasks/` on 2026-11-30.

**The opening is a figure, not a fact.** The bouncer who checks IDs and lets everyone in is what p=none does,
in a form a non-email reader gets at once. The closing lines pay it off: two bouncers arguing, one taking notes.

**The forged password reset is the load-bearing image.** It turns "fails authentication" into a
concrete harm a non-email person understands, and the closing line returns to it.

**The Google-only limit stays in.** It is the line that makes the 3,718 figure trustworthy, and it
sets up why reject is less forgiving than quarantine.

**The check is meant for the organisational domain.** For a subdomain an empty result falls back to the parent's
record, which the blog explains. The post itself says `yourdomain.com` and does not spell this out (see the review notes).

**Held back:** alignment, `rua=`, the 60-second TTL rollback, RFC 9989 and `pct`, the second
provider trap. All are in the blog.

## Review notes (2026-11-30, after posting)

A review of PR #140 found five places where the posted text was simpler than the standard. The copy
block above is the corrected text. Lawal edited the live post to match on 2026-11-30, and wrote the
domain in the dig line as `[yourdomain]` so it reads as a placeholder. The changed paragraphs, as
first posted on 2026-11-11:

- "But it tells every inbox to deliver mail that fails authentication as if it had passed, so anyone
  could have sent a password reset in my app's name with their own link in it."
- "Adding sp=none to look tidy switches the policy off for every subdomain. Adding a second record
  instead of editing the first makes receivers ignore both, ..."
- "Under reject that matters, because a failing message does not land in spam. It just never
  arrives."
- "Nothing back means no bouncer. Two records mean no bouncer either. ..."
- The dig line read `_dmarc.yourdomain.com`.

Why each changed:

- **p=none** expresses no preference ("The Domain Owner offers no expression of preference", RFC
  9989 section 4.7). Receivers still apply their own filtering.
- **sp=none** applies to existing subdomains that rely on the organisational domain's record. A
  subdomain with its own DMARC record uses that record, and non-existent subdomains follow `np` when
  it is set (RFC 9989 section 4.7).
- **p=reject**: final handling is always the receiver's local policy (RFC 9989 section 5.4), so the
  post now says "a receiver that honours it".
- **The dig check**: an empty answer at a subdomain does not mean no policy, because discovery walks
  up to the organisational domain (RFC 9989 section 4.10).
- **Two records**: two DMARC records are both discarded (RFC 9989 section 4.10, step 2). An
  unrelated TXT record is discarded on its own and does no harm, so the post now says "DMARC
  records".

The image (`bouncer.png`) stays as posted: its policy lines are the post's figure of speech, not a
claim about every receiver.

The blog post got the matching edits on the same day (`updated: 2026-11-30`).

## Claims in this post, and where they are checked

| Claim | Source |
| --- | --- |
| p=none expresses no preference; receivers keep their own filtering | RFC 9989 section 4.7; blog post |
| SPF needed 11 lookups; flattening brought it to 5 | Trakkam `EMAIL_SETUP.md` |
| Over 10 lookups may return a permanent error, counted as an SPF failure | RFC 7208 section 4.6.4 |
| The relay does not sign; the app signs with DKIM | Trakkam `backend/src/mail/mail.service.ts` |
| Production refuses to start without the DKIM key | Trakkam PR #243, merged and deployed 2026-11-10 |
| 59 days, 3,718 messages, 0 DKIM and SPF failures, all reports from Google | Trakkam `EMAIL_SETUP.md` (60 reports, 11 Sep to 8 Nov) |
| p=reject on 10 November | Trakkam `EMAIL_SETUP.md`; `dig` on 2026-11-10 |
| sp= overrides the inherited policy for subdomains that rely on the main record | RFC 9989 section 4.7 |
| Two DMARC records: receivers discard both | RFC 9989 section 4.10, step 2 |
| A receiver that honours reject refuses failing mail; final handling is local policy | RFC 9989 sections 4.7 and 5.4 |
| An empty answer at a subdomain falls back to the organisational domain | RFC 9989 section 4.10 |
