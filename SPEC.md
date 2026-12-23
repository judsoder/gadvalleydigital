# Vendor AI Watch — Spec

Working name. A free, public section of gadvalleydigital.com that tracks the AI features inside the software mid-sized companies already use. It exists to be genuinely useful to founders, ops leads and heads of sales, and to show the kind of governance work Gad Valley Digital sells.

## 1. Audience and the job it does

**Who:** founders, operations leads, heads of sales and IT generalists at 25–300 person B2B companies.

**The job:** "An enterprise prospect just asked which AI tools touch customer data. Which of our existing tools have AI turned on, does the vendor train on our data, and where's the off switch?"

**Success looks like:** someone lands on a vendor page from search or X, gets a sourced answer in under a minute, signs up for alerts on the tools they use, and some fraction book a call about the 2-week audit.

## 2. Scope

**Pilot (5 vendors, hand-verified by Jud before anything else scales):**
Google Workspace, Microsoft 365, Slack, Zoom, Notion.

**v1 (25 vendors):** pilot + HubSpot, Salesforce, Zendesk, Intercom, Atlassian (Jira/Confluence), Asana, Monday.com, ClickUp, Figma, Canva, Dropbox, Box, DocuSign, Grammarly, Otter.ai, Gong, Loom, Miro, GitHub, Adobe Acrobat.

**Not in v1:** personalized "your stack" reports, questionnaire mapping, Shadow AI Pulse. Each is a later lead-capture step.

## 3. Public pages

| Route | Contents |
|---|---|
| `/` | Gad Valley Digital home (services). Placeholder until the services copy is final. |
| `/vendor-ai-watch` | Intro, filterable table of all vendors (default on? trains on data? admin control?), latest changes, alert signup. |
| `/vendor-ai-watch/[slug]` | One vendor: AI features, defaults, controls, training stance, model providers, retention, how to turn off, sources, change log, last verified date. |
| `/vendor-ai-watch/changes` | Public feed of every approved change, newest first (+ RSS). |
| `/vendor-ai-watch/methodology` | How facts are gathered, verified and updated; corrections policy; disclaimer. |

## 4. Data model

One YAML file per vendor in `data/vendors/<slug>.yaml`. Git history is the audit trail.

```yaml
vendor: "Slack"
slug: "slack"
category: "Communication"
website: "https://slack.com"
last_verified: "YYYY-MM-DD"          # date a human last confirmed this file
verification:
  claude: "YYYY-MM-DD"               # primary research
  gemini: "YYYY-MM-DD"               # independent cross-check
  jud: null                          # human sign-off; required before publish
summary: ""                          # 2–3 sentence plain-English overview
ai_features:
  - name: ""
    what_it_does: ""
    plans: ""
    default_state: "on|off|varies|unknown"
    default_notes: ""
    controlled_by: "admin|user|both|unknown"
    how_to_turn_off: ""
    evidence: [{url: "", quote: ""}]
training_on_customer_data:
  status: "no|yes|opt_out|opt_in|varies|unclear"
  summary: ""
  evidence: [{url: "", quote: ""}]
model_providers:
  disclosed: "yes|no|partial"
  providers: []
  evidence: [{url: "", quote: ""}]
ai_data_retention:
  summary: ""
  evidence: [{url: "", quote: ""}]
subprocessor_list_url: ""
ai_terms_url: ""
pages_to_monitor: []
contradictions: []
open_questions: []
changelog:
  - date: "YYYY-MM-DD"
    change: "Initial entry"
    sources: []
```

**Evidence rules:** every claim carries a source URL on the vendor's own domain and a verbatim quote of 25 words or fewer. Quotes are for verification; public pages show paraphrased summaries plus the source link (no bulk reproduction of vendor docs). If no vendor statement exists, the value is `unknown`, never a guess.

## 5. Verification flow (pilot and new vendors)

1. **Claude** researches from primary sources and writes the YAML.
2. **Gemini** researches the same vendor blind, in the same schema.
3. **Claude** diffs the two field by field and produces a disagreement list.
4. **Jud** resolves only the disagreements and spot-checks a sample of agreements, then sets `verification.jud`. Nothing is published until that field is set.

Jud's time goes to disagreements, not to re-researching everything.

## 6. Ongoing monitoring pipeline

1. **Source registry:** each vendor's `pages_to_monitor`.
2. **Weekly fetch** (GitHub Actions cron): fetch each page politely (respect robots.txt, low frequency, identify the bot), extract main text, store a private snapshot, diff against last snapshot.
3. **Triage:** a model classifies each diff as noise or material (new AI feature, default changed, training stance changed, new model provider/subprocessor, retention changed, plan availability changed). Material diffs get a drafted YAML edit + changelog entry. Model: cheap API model to start; local Qwen on Jud's Mac mini later to cut cost.
4. **Review queue = GitHub pull requests.** Each PR shows old text, new text, source URL, and the proposed YAML change. Gemini reviews the PR against the source. Jud merges or closes.
5. **On merge:** site rebuilds on Cloudflare Pages; alert email to subscribers of that vendor; a draft X post is generated for Jud.
6. **Catch-all:** the scheduled agent (Muse) scans weekly for vendor AI announcements on blogs/press that aren't on monitored pages and reports them to Jud, who can open a manual update.

Pages that block automated fetching get a monthly manual check, flagged in the registry.

## 7. Guardrails

- Describe what the vendor says, as of a date, linked. No legal conclusions, no "this is safe/compliant."
- Paraphrase; short evidence quotes only. Snapshots used for diffing stay private.
- Vendor names used descriptively; no logos; "not affiliated with or endorsed by any vendor listed."
- Visible corrections policy and "report an error" link. Corrections are logged in the public change feed.
- Disclaimer on every vendor page: informational, may be out of date, verify with the vendor, not legal advice.

## 8. Tech

- **Site:** Astro (static), deployed on Cloudflare Pages from `judsoder/gadvalleydigital` (drafts visible on preview deployments only).
- **Data:** YAML in repo, validated against a schema at build time (build fails on missing evidence or invalid enum values).
- **Monitoring:** Node scripts in `pipeline/`, run by GitHub Actions on a schedule; snapshots in a private store (repo is private, or a separate private bucket if the repo goes public).
- **Email:** newsletter provider with per-vendor tags and double opt-in (Buttondown, Kit or Resend — decide at launch).
- **Analytics:** privacy-friendly (Cloudflare Web Analytics or Plausible).

## 9. Roles

| Who | Does |
|---|---|
| Claude (Claude Code) | Builds site + pipeline; primary research; diffs Claude vs Gemini findings; drafts PRs. |
| Gemini | Blind independent research; reviews spec, PRs and code. |
| Muse (Meta) and Dot (OpenAI) | Weekly independent reviews: check published quotes against their pages and look for new AI features. Read-only; they report to Jud. Claude re-checks every finding before anything changes (first run Dec 22, 2026; see VERIFY section 10). |
| Qwen (local) | Later: low-cost diff triage. |
| Jud | Resolves disagreements; approves every published change; writes the posts. |

## 10. Order of work

Model work runs whenever; Jud's verification is the bottleneck, so everything is ordered around getting him a short, focused review.

1. Spec, schema, site scaffold, pilot research (Claude) + blind pilot research (Gemini).
2. Disagreement report → Jud verifies pilot.
3. Adjust schema based on what the pilot taught us; expand to 25 vendors with the same two-model flow.
4. Launch section publicly with alert signup.
5. Turn on the monitoring pipeline and PR review flow.

## 11. Open decisions

- Final name (working: Vendor AI Watch).
- Email provider.
- Whether the repo stays private (needed while snapshots live in it).

## 12. AI access register (added Dec 21, 2026)

The step after v1: turn the public tracker into each company's own record. Two layers and a wire between them.

**Public layer: access facts.** Each AI feature can carry an optional `access` block with four sourced facts:

| Field | Question | Values |
|---|---|---|
| `reach` | What data can it read? | `supplied` (only what the user hands it), `user` (what the signed-in user can already open), `assigned` (what an admin grants the feature or its agent), `unknown` |
| `outside_inputs` | Does it read content people outside the organization can write (web pages, inbound email, shared files, customer tickets)? | `yes`, `no`, `unknown` |
| `actions` | What can it do? | `answers`, `drafts`, `acts`, `unknown` |
| `connections` | Can it link to third-party apps, agents or MCP servers, and who can authorise that? | `yes`/`no`/`unknown` + `authorised_by` |

Same evidence rules as section 4. The build fails if a stated value has no source. Access facts have their own sign-off, `access_verification` (claude, gemini, jud), so adding them never unpublishes a vendor page that is already verified. They are public only when `access_verification.jud` is set; drafts show on local and preview builds, same as vendor drafts.

First six vendors: Microsoft 365, Google Workspace, Slack, Salesforce, Zendesk, Notion. The other 19 show "Not yet assessed" in the register until researched.

**Private layer: `/vendor-ai-watch/register`.** A visitor picks their tools; rows pre-fill from the public data for every verified vendor. They add: in use or not (per feature), kinds of data the tool holds, owner, approver, date reviewed, notes. Stored only in the visitor's browser (`localStorage`, key `vaw-register-v1`). No account, no server, nothing sent to us. Export to CSV, backup and restore as JSON, print.

**The wire.** A tool shows "Re-review" when no review date is recorded, when the vendor's newest change-log entry is dated after the review date, or when an announced change is dated after it.

**The label.** (Narrowed Dec 21 after Gemini's pass: a read-only connection no longer counts as acting. Jud confirmed the narrowed rule Dec 22.) A feature that reads the organization's data (`reach` is `user` or `assigned`), reads outside content (`outside_inputs` is `yes`) and can act (`actions` is `acts`) is labelled "Review with security." This restates the vendor's documentation and is a prompt to look closer. Per section 7 it is never a "safe" or "unsafe" verdict, and the page says so.

**Later:** alert emails keyed to a saved register (needs the email provider decision in section 11), a one-page board summary, an off-switch runbook export, and a tabletop scenario drawn from the highest-priority row.

## 13. Quote-check tally

Each time every sourced quote for a set of vendors is re-tested against the live pages, the result is recorded in
`data/checks/YYYY-MM-DD.yaml`: per vendor, quotes `tested`, how many were `stale` (exact wording no longer on the cited
page in a browser), and three buckets that must add up to `stale`: `fact_changed`, `source_gone`,
`reworded_or_moved`. The "Latest changes" page shows the newest check and a running total. The point is to show, with
our own numbers, how quickly an approved record stops matching what the vendor says. Counts are quotes, not facts;
how each stale quote was bucketed is written up in VERIFY.md so the numbers can be audited. First check: Dec 22, 2026.
