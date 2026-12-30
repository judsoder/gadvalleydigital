# Pilot verification (for Jud)

> **Done.** Jud signed off all five pilot vendors on Dec 2, 2026 (via the sign-off page). Decisions: Zoom shown as off
> (per Zoom, 2023); Microsoft Dec 9 change kept as reported; new Microsoft names with "formerly" on first mention;
> Notion on, with caveat. Quotes: 7 of 9 found. The Microsoft retention quote was replaced with Learn's own wording,
> and the Slack plan quote was dropped. The rest of this file is kept for the record.

Claude and Gemini researched all five vendors separately, then Claude compared the results field by field and
re-checked every disagreement it could against the vendor's own pages. **What's left for you is short.**

In the YAML files, each quote is marked: `confirmed: true` means Claude re-read the vendor's page and found the
wording; `found_by: "gemini"` without `confirmed` means only Gemini has seen it.

When a vendor is done, set `verification.jud` and `last_verified` to today's date in its file. That's what
publishes it.

---

## 1. Decisions only you can make (about 10 minutes)

- [x] **Zoom default.** Claude says "off" (Zoom's 2023 launch statement, plus a 2026 Zoom community answer). Gemini says
      "unknown" (no current official statement). Options: (a) show "Off by default (Zoom, 2023)," (b) show "Not stated,"
      or (c) ask Zoom support. This changes the public table.
- [x] **Microsoft, Dec 9 change.** A Message Center notice (MC1546438, seen only on a third-party mirror) says Claude
      models will be **on by default for EU/EFTA tenants on Dec 9, 2026**; the UK reportedly gets the same. The page
      currently shows it as "reported, not yet confirmed." Keep it, or hold it until Microsoft's Learn page reflects it?
      (It's timely. It could be the launch post.)
- [x] **Microsoft product names.** Microsoft renamed "Microsoft 365 Copilot" to "Microsoft Copilot" and "Microsoft 365
      Copilot Chat" to "Microsoft Copilot Chat." The page uses the new names. OK?
- [x] **Notion default.** Gemini says "on" for Business/Enterprise (bundled); Claude had "unknown." Both agree there's no
      documented master off switch. Now set to "on," with that caveat. OK?

## 2. Gemini-only quotes to spot-check (9 total, one click each)

Microsoft
- [x] E7 includes Copilot → https://learn.microsoft.com/en-us/copilot/microsoft-365/licensing
- [x] Copilot data "retained indefinitely by default" → https://learn.microsoft.com/en-us/copilot/microsoft-365/privacy-compliance (wouldn't load for Claude)
- [x] Teams meeting Copilot policy options → https://learn.microsoft.com/en-us/microsoftteams/manage-copilot-meetings

Slack
- [x] Summaries and huddle notes on all paid plans → https://slack.com/help/articles/33498045392659
- [x] Advanced AI in new Business+/Enterprise+ → same page
- [x] Google Vertex AI added early 2026 → https://slack.engineering/slack-ai-the-path-to-multi-cloud/

Google
- [x] Gemini Notebook admin path → https://support.google.com/a/answer/15077274
- [x] Service terms: no training on Customer Data → https://workspace.google.com/terms/service-terms/
- [x] Gemini app history saved 18 months by default → https://support.google.com/a/answer/14620100

## 3. Resolved by Claude (FYI, no action)

- **Microsoft:** Gemini was right and Claude was wrong. Anthropic models are **on by default** for most commercial
  customers (off in the EU, EFTA and UK), and OpenAI-run models have been **on by default since July 24, 2026**. Both
  confirmed on Microsoft's pages. This is the biggest correction from the cross-check.
- **Google:** Gemini found that Gemini-in-apps depends on "smart features," which are **off by default in the EEA, UK,
  Switzerland and Japan** and which users can override. Confirmed; default changed from "on" to "varies."
- **Slack:** Confirmed Slack's own pages say both "never used to train LLMs" and "won't train generative models
  unless the customer opts in." Also confirmed: data "never leaves Slack-controlled infrastructure" vs. LLMs used
  "directly through their APIs." Both are now listed as contradictions. Retention filled in: summaries are ephemeral,
  recaps are kept 90 days.
- **Notion:** Confirmed zero data retention applies to **Enterprise only**; other plans allow providers up to 30 days.
  Confirmed and added Notion's **Nov 9 Fireworks AI incident** (AI chat transcripts exposed at a third-party vendor,
  under 1% of workspaces).
- **Zoom:** Rejected Gemini's Zoom quotes. They contained "…" ellipses and cited bare domains instead of specific pages.
  The build now refuses quotes with ellipses.

## 4. Lessons for the 25-vendor expansion

- Tell Gemini: exact page URLs only (never a bare domain), no ellipses in quotes, and flag inferred defaults as
  inferred.
- Notion's subprocessor list is a JavaScript page our fetcher can't read. The monitor needs a headless browser for
  pages like it.
- Defaults are the hardest fact to pin down and the one buyers care about most. Budget extra checking time for them.

## 5. Batch 2 (HubSpot, Atlassian, Zendesk, Salesforce, Grammarly): signed off by Jud, Dec 3, 2026

> **Done.** Salesforce on by default; HubSpot web-search contradiction and Atlassian Rovo billing included;
> Grammarly name kept. Jud corrected Zendesk to opt-out (contact support). 16 of 18 quotes found; the Salesforce
> and Grammarly quotes were paraphrases and were replaced with Jud's exact wording.

Use the batch 2 sign-off page (5 decisions, 18 quotes). What changed after comparing with Gemini:
- **Salesforce** rebuilt: Winter '27 Agentforce auto-enable now sourced to Salesforce's own release note; Einstein is
  automatically on for new orgs; global-model data access on by default per help.salesforce.com. Trade-press-only
  Pipeline Management item dropped.
- **Atlassian**: exact data-contribution defaults confirmed by both models; Rovo Chat patterns count as always-on
  metadata (no opt-out below Enterprise); Rovo Chat kept 30 days; Trello AI auto-on.
- **Zendesk**: MSA 6.4 has customers instruct Zendesk to use service data to improve its own ML (contradiction with
  trust-center messaging); full AI sub-processor list, Anthropic from Dec 10, 2026.
- **HubSpot**: AI Model Training default-on confirmed; Oct 2026 US-only web-search sub-processors (contradiction).
- **Grammarly**: company renamed Superhuman; Pro replaced Business; more providers; Azure no-retention now on a
  Grammarly page; Authorship data 10 years.

## 6. Batch 3 (Asana, monday.com, ClickUp, Miro, Figma): signed off by Jud, Dec 3, 2026

> **Done.** Decisions: ClickUp and Figma shown as on by default; Asana MCP incident included (10-K/10-Q risk
> factors); monday training "No" with review opt-out noted. Quotes: 9 of 10 found; the Figma "temporarily retained at
> OpenAI" quote was dropped and replaced with Jud's sub-processor-page quotes.

Use the batch 3 sign-off page. What changed after comparing with Gemini:
- **Asana**: Gemini found the privacy statement saying Asana trains its own ML models on domain *metadata* that power
  features for other customers, against "no training of any kind" elsewhere. Training now "varies"; contradiction
  logged. Gemini also found a June 2025 MCP data-exposure flaw disclosed in Asana's SEC filings.
- **monday.com**: Claude had training as "opt-out"; re-checking the current AI terms and FAQ showed monday's
  improvement review is explicitly *not* training, so it's now "no," with the email-only opt-out noted. Gemini found
  that opt-in Anthropic Fable 5 can keep data 30 days, contradicting the zero-retention line on the same page.
- **ClickUp**: agreed on the ByteDance/ElevenLabs exception; Gemini added that admins can switch those two off and
  that ClickUp's security policy also promises zero retention (second source for the contradiction).
- **Miro**: Gemini found Miro's AI terms let it use non-Enterprise inputs/outputs for training with a way to object
  (Claude confirmed the clause). New contradiction logged.
- **Figma**: Gemini added the Enterprise AWS-only hosting control, more providers, and a retention contradiction
  (delete after processing vs. temporarily retained at OpenAI).

Decisions and 10 Gemini-only quotes to check are on the sign-off page.

## 7. Batch 4 (Dropbox, Box, Docusign, Adobe Acrobat, Canva): signed off by Jud, Dec 3, 2026

> **Done.** Dropbox training "varies"; Docusign "opt-out" (eSignature exception); Box date Sept 8, 2026; Canva
> Free account tested by Jud: content-for-AI starts off, general usage starts on. All 17 quotes found.

Use the batch 4 sign-off page (4 decisions, 17 quotes). What changed after comparing with Gemini:
- **Dropbox** rebuilt: the "may be trained on your documents and metadata" clause now lives on dropbox.com/privacy_faq
  and covers Dropbox's own keyword/topic models; Dropbox's AI principles promise no *generative* training without
  consent (contradiction logged). Named LLM sub-processors (OpenAI, Google, AWS, Microsoft, Groq, Parallel Web).
- **Docusign** rebuilt: Iris assistant and signing AI are on by default; July 8, 2026 AI terms; Google Vertex AI added
  as an AI sub-processor (contradiction with the FAQ naming only Azure). Training changed to opt-out.
- **Box**: agree on defaults; new contradiction (no-storage FAQ vs. AI Home session history); Sept 8 vs. 11 date.
- **Adobe**: Reader also on by default; IT lock key; 12-hour cache contradicts "not retained after the session."
- **Canva**: named AI partners and terms URLs; Free/Pro training default still unconfirmed by both models.

## 8. Batch 5 (Otter.ai, Gong, Loom, Intercom, GitHub Copilot): signed off by Jud, Dec 3, 2026

> **Done.** Gong training "varies"; GitHub cloud agent "on" (the "disabled" page predates the Oct 28 policy merge);
> Copilot CLI advisories dropped (patched, no data exposure); Otter AI Chat "on"; Intercom Fin "off" until set live.
> 22 of 24 quotes found; Otter's Enterprise quote corrected to the page's wording; GitHub's 28-day retention replaced
> with the current Trust Center text (retained for the life of the account outside the IDE, app and CLI).

Use the batch 5 sign-off page (5 decisions, 24 quotes). What changed after comparing with Gemini:
- **Otter.ai**: Gemini found the Enterprise admin guide (Enterprise opted out of training by default; admins can turn
  Notetaker off) and the AI providers (Anthropic, OpenAI; no training, no storage). Claude confirmed from the court
  order that on Aug 13, 2026 the judge let the wiretap, California privacy and Illinois biometric claims proceed.
- **Gong**: Gemini found the deal-likelihood model is pre-trained across many customers, which strengthens the
  training contradiction (Claude confirmed the wording). Added AI sub-processors, 3-year retention, and an EU vs
  global AI endpoints contradiction.
- **Loom**: training changed from "unclear" to "no": Atlassian's data-contribution program excludes Loom for now
  (Claude confirmed). Gemini's "OpenAI keeps transcripts 30 days" source looks like an archived Loom page, so it's an
  open question rather than a contradiction. Providers: OpenAI (text), Google Gemini (video/audio).
- **Intercom**: Claude's contradiction was wrong: Fin's trust page does disclose fine-tuning and the opt-out.
  Replaced with "deleted within 30 days" vs "processed within 30 days". Added the pre-Sept 2025 contract exclusion,
  pricing, Copilot controls and AU-to-US processing.
- **GitHub Copilot**: the April 24, 2026 individual-plan training change is now confirmed on GitHub's blog. New: the
  default-availability policy turned unconfigured features on from Oct 22, 2026; docs contradict each other on the
  cloud agent default; Anthropic keeps Claude Fable prompts by default; two patched Copilot CLI advisories.

## 9. Access facts, first six vendors: Jud signed off Dec 22, 2026

> **Done.** Jud signed off all six vendors on Dec 22, 2026 (via the access sign-off page, all 12 quotes found).
> `access_verification.jud` is set on all six files, so the access facts publish when the branch is merged.
>
> Decisions: keep the narrowed "Review with security" rule (reads your data + reads outside content + can take
> actions). Slack huddle notes count as "drafts." Slack core AI outside content stays "not stated" until a Slack page
> says it. Microsoft Copilot (paid) keeps both outside-content reasons, web search and email. Added a Dec 1, 2026
> change-log entry for Microsoft's connector write actions. Slack enterprise search default changed from "unknown" to
> "varies," citing Slack's page. "Your register" added to the sub-navigation in `Base.astro` (Jud approved the
> one-line edit to Antigravity's file).
>
> Also fixed on Dec 22: the Slack plan quote was cited to `slack.com/help/articles/33498045392659`, which returns
> "not found." The same sentence is on `slack.com/help/articles/39264531104275` (re-read Dec 22), so the evidence link
> and the monitored page now point there.

Vendors: Microsoft 365, Google Workspace, Slack, Salesforce, Zendesk, Notion. 11 features, 44 facts, 84 quotes, every
one found word for word on a live vendor page by Claude (`confirmed: true`).

Use the access sign-off page, `tools/verify-access.html` (7 decisions, 12 quotes). What changed after comparing with
Gemini's blind pass (`gemini/access-pass`, `research/gemini-access/`):

- **Agreement:** 37 of 44 values matched before any re-checking. Salesforce, Zendesk and Notion matched on every fact.
- **Gemini's sourcing did not hold up; its conclusions mostly did.** Of the 119 quotes in its files: 23 are word for
  word at the URL cited; 29 are real wording but sit on a different live page than the one cited; 41 cite a URL that
  returns "not found" and the wording wasn't found elsewhere; 15 cite Salesforce help article IDs that don't exist; 11
  cite a page that loads but doesn't contain the quote. Its own "validated" check covered format (length, no ellipses,
  non-root URL), not whether the page exists. None of its quotes were merged as written. Seven quotes its pass led to
  are in the files under the correct live URL, marked `found_by: "gemini"`.
- **Microsoft:** Gemini was right on two Copilot Chat facts. Actions are now "can take actions" (agents reached from
  Copilot Chat can act; pay-as-you-go agents are off by default for unlicensed users), and connections are authorised
  by admins and users. Added the Outlook exception to Copilot Chat's reach. Added to paid Copilot: federated
  connectors can create, update and delete data in connected systems, with the user's approval at first. Microsoft's
  release notes date that change **Dec 1, 2026**.
- **Google:** Gemini was right and Claude had missed it. Third-party connectors for Gemini in Workspace launched
  Sept 15, 2026, are on by default, are admin-controlled, and are read-only for now. Workspace integrations also
  connect the Gemini app to third-party services. Both connection facts are now "yes."
- **Slack core AI:** connections now "yes" (search answers can use enterprise search sources where enabled). Actions
  moved from "answers only" to "drafts" because huddle notes are shared in a canvas in the huddle thread; Gemini said
  "can take actions" (decision). Outside content stays "not stated": the pages Gemini cited for Slack Connect return
  "not found" and no live Slack page says it (decision).
- **The label rule was narrowed.** A read-only connection no longer counts as acting, so Slack enterprise search is no
  longer labelled. The label now fires on 8 of 11 features.

**Decisions (answered by Jud, Dec 22):**
- [x] The "Review with security" rule: keep the narrowed version. **Yes.**
- [x] Slack core AI: huddle notes are **"drafts."**
- [x] Slack core AI: outside content **stays "not stated."**
- [x] Microsoft Copilot (paid): **both** web search and email count as outside content.
- [x] Microsoft: Dec 1, 2026 change-log entry for connector write actions. **Added.**
- [x] Slack enterprise search default: **"varies,"** with Slack's sentence as the source.
- [x] "Your register" in the sub-navigation (`Base.astro`). **Added.**

**Leads from Gemini's pass, not verified and not on the site:**
- Zendesk: the Copilot product page says actions run "with agent oversight," while the help center says pre-approved
  actions run automatically. Both sentences are real; possible contradiction entry.
- Salesforce: a claimed contradiction on whether prompt-injection detection is on by default. Both URLs Gemini cited
  point to articles that don't exist.
- Notion: who can authorise AI connectors (workspace owner vs. "no admin access needed" for personal Gmail). The
  second URL returns "not found."
- Features Gemini says deserve their own entries: Copilot Studio autonomous agents, Researcher and Analyst agents,
  Google Workspace Studio, Agentforce in Slack, Slack's MCP server, Zendesk voice AI agents and QA, Notion Custom
  Agents and Notion Mail AI.

**Seen while re-checking (existing published sources):** two URLs already in the files returned "not found" on
Dec 21. The Slack one is fixed (see the note at the top of this section). Still open: Notion's AI supplementary terms
page (in `notion.yaml` `pages_to_monitor`). Worth a look at the next monitor run.

**Not assessed in this pass:** Teams meeting Copilot, Gemini Notebook, Slack's predictive features, Einstein predictive
features, and Notion's model and data-sharing settings. Those features carry no `access` block.

**Lesson for the next Gemini pass:** have it fetch each cited URL and confirm the quote is on the page before it
reports. Its quotes are often right and its links often are not.

## 10. Weekly review, Dec 22, 2026 (Muse and Dot). Jud signed off Dec 22.

> **Signed off, not yet merged.** Jud signed off all five vendors on Dec 22, 2026 (13 of 14 quotes found; see the note
> on quote 6 below). `last_verified` is now 2026-12-22 on the five files. Branch `vaw/weekly-2026-12-22` (PR #16),
> stacked on `vaw/access-register` (PR #15). It also carries the Microsoft Dec 9 change from PR #12, updated, so #12
> can be closed. Sign-off page: `tools/verify-weekly-2026-12-22.html`.
>
> **Quote 6, "not found":** "Users can run multi-step tasks across Google Workspace apps with the Gemini agent" is on
> Google's Gemini Beta page word for word, but inside a collapsed section (Features available today in Gemini Beta >
> Agents in Workspace > Personal and coworker agent features), so it doesn't show until that row is opened and the
> "jump to quote" link can't reach it. The connector-steps quote sits in a collapsed row too. Both kept. Lesson for
> sign-off pages: say when a quote is inside an expandable section.

**What came in.** Two independent agent reports, both first runs:
- **Muse** (Meta): 3 vendors (Microsoft 365, Google Workspace, Slack), 26 findings.
- **Dot** (OpenAI): 5 vendors (the same three plus Zendesk and Zoom), 64 findings, 19 of them "could not check."

**How their sourcing held up** (Claude re-opened every cited page):
- Dot: 40 of 42 quotes word for word at the URL given. The other two point at the right pages; the exact sentence
  wasn't found.
- Muse: every quote on the page it cited. Four stop mid-sentence with a full stop added. Its three dead links are real
  (HTTP 404). One finding (Slack's subprocessor PDF) couldn't be confirmed because the PDF text wouldn't extract.
- Dot's page reader failed on 19 pages that load for Claude, and it couldn't tell a dead link from a blocked one. Muse
  covered less ground and found fewer new capabilities.
- For comparison, Gemini's access pass had 23 of 119 quotes at the cited URL.

**The bigger finding.** Claude then tested all 136 published quotes for these five vendors in a real browser: **31 no
longer matched their cited page**, three weeks after the first sign-off (Microsoft 10, Zoom 9, Zendesk 5, Google 4,
Slack 3). *Corrected Dec 22: this first said 32 and "Slack 4." The 32nd was a Slack quote that still matched its page
and was only over the 25-word limit; it was shortened, not stale.* Causes: vendors reworded or moved pages, renamed products (Gemini Alpha to Beta, AI Companion retired),
replaced an agreement (Zendesk), and some records cited locale or mirror URLs. After the repairs, 155 of 156 quotes
are on the live pages; the one left is Microsoft's Teams meeting-policy page, which returns "not found" and is marked
`confirmed: false`.

**Caution for next time.** The pipeline's plain fetch strips some tables and notes, so a quote can look "gone" when it
isn't (four false alarms this run: two Google retention rows, Google's service terms, Zendesk's policy notice). Check
in a rendered browser before treating a quote as gone.

**Fact changes made on the branch:**
- **Microsoft 365:** Dec 9 Claude change (tenants with no selection set to "All users"; Opus 5.5 and Sonnet 5.5 inside
  the EU Data Boundary; the "(excluding EU/EFTA and UK)" wording is gone). "Anthropic models with Data Retention": off
  by default, Anthropic stores most inputs and outputs for up to 30 days. Basic/Premium naming noted. E7 confirmed. US
  government web-search default added. The contradiction PR #12 added is removed: the privacy page no longer says
  Anthropic is excluded from the EU Data Boundary.
- **Google Workspace:** Gemini Alpha is now Gemini Beta; December additions recorded (Gemini agent Dec 7, notes for
  calls outside Meet Dec 9, third-party connector steps Dec 17). "Add-ons no longer sold" removed (decision).
- **Slack:** Slackbot settings for internet search, calendar and email; Salesforce record writes on by default; AWS no
  longer named as model host; Supplemental Terms training clause cited; "future AI features" switch doesn't cover
  future Slackbot releases.
- **Zendesk:** Anthropic in effect Dec 10; customer agreement section 3.1 replaces MSA 6.4; ticket summaries on by
  default; auto assist reads internal notes; AI agents read image and PDF attachments; Feb 1, 2027 charges upcoming;
  new contradiction (custom agents GA vs. early access).
- **Zoom:** AI Companion name retired; training to "opt_in" (decision); default to "unknown" (decision); ZoomMate
  from $20; Perplexity, ElevenLabs and AWS Rekognition named; both old contradictions removed (the landing page they
  compared now redirects).
- **Schema:** `found_by` now also accepts `muse` and `dot`.

**Decisions (answered by Jud, Dec 22):**
- [x] Zoom training: **"No, unless you opt in,"** with the Contact Center / Virtual Agent scope.
- [x] Zoom default: **"Not stated"** until a current Zoom page says it.
- [x] Zoom: **yes, a fresh full research pass** (Claude re-researches, Gemini cross-checks, normal sign-off).
- [x] Google: **drop** "add-ons are no longer sold"; keep the open question.
- [x] Microsoft 365 Copilot (Basic): **its own feature entry** (Claude researches default, control, off switch).
- [x] Microsoft Teams policy source: **keep the text, marked unconfirmed**, until the new page is found.
- [x] New products: **all of them** get draft entries for the next sign-off.

**Queued for the next sign-off** (drafts only; nothing here is on the site yet):
1. Microsoft 365: a feature entry for "Microsoft 365 Copilot (Basic)" (default, who controls it, off switch).
2. Google Workspace: entries for "Gemini for business" (Dot: on by default for new self-serve Business customers)
   and Google Antigravity (Dot: on by default for eligible organizations).
3. Zendesk: entries for custom agents and advanced action flows.
4. Slack: entries or field updates for MCP server auto-authorization and regional AI inference.
5. Zoom: a fresh full research pass of the whole record, then a Gemini blind pass, then sign-off.
6. Microsoft: find the current page for Copilot's Teams meeting-policy options.

**Confirmed but not yet in the record fields** (quotes verified at the URLs Dot gave):
- Google: Gemini for business turns on by default for new self-serve Business customers (Workspace Updates blog);
  Antigravity is on by default for eligible organizations; Workspace Intelligence data sources default to on; team-plan
  chats are kept until users delete them.
- Slack: MCP server auto-authorization; recurring Slackbot tasks approved "for future runs"; regional AI inference.
- Zendesk: custom agents (no access to articles, tools or actions by default); advanced action flows.
- Zoom: "Always allow" mode for AI agents (changes without approval), an admin setting.
- Microsoft: declarative agents can query Fabric data.

**Not verified:** Slack's subprocessor PDF contents (Muse only); Google's admin-console path change beyond Notebook;
the dates Dot gave for Slack's and Zoom's December changes.

**Access facts** (signed off Dec 22) were not changed in this pass. Several findings bear on them (Slackbot email and
Salesforce writes, Zendesk attachment reading, Zoom agents) and should be folded in at the next access review.

**Not covered this week:** 20 vendors neither agent reached, and the 16 "possibly material" changes in the monitor's
open pull request #11.

## 11. Quote-check tally (published on the "Latest changes" page)

Each full quote check gets one file in `data/checks/` (schema in `src/content.config.ts`; the three buckets must add
up to `stale`). The changes page shows the newest check and a running total. Counts are quotes, not facts.

**Buckets.** *Fact changed*: the vendor now says something different. *Source gone*: no current vendor page says it.
*Reworded or moved*: same statement, new words or a new page (renames and replaced agreements count here).

**Dec 22, 2026: 31 of 136** (22 reworded or moved, 6 fact changed, 3 source gone). How each stale quote was counted:
- **Microsoft 365 (10 of 39).** Fact changed 2: the "(excluding EU/EFTA and UK)" default sentence; "Anthropic excluded
  from the EU Data Boundary." Source gone 1: the Teams meeting-policy page. Reworded or moved 7: Copilot Chat pinned by
  default, other entry points, no extra cost, "depends on licensing," the E7 licensing page, the web-search default,
  the retention sentence.
- **Google Workspace (4 of 32).** Source gone 1: "add-ons are no longer available for purchase." Reworded or moved 3:
  Gemini Alpha renamed Beta, the Notebook admin page, the Gemini app retention page.
- **Slack (3 of 34).** Fact changed 1: model hosting no longer names AWS (the old page also now needs a sign-in).
  Reworded or moved 2: the Slackbot preview sentence, "non-generative AI/ML models" now "predictive models."
- **Zendesk (5 of 21).** Reworded or moved 5: turning off AI agents, third-party models not trained, MSA 6.4 now
  customer agreement 3.1, OpenAI as provider, "No hosting of Service Data."
- **Zoom (9 of 10).** Fact changed 3: training (an opt-in exception was added), retention ("up to 30 days" replaced
  by service-linked retention), the paid add-on (Custom AI Companion at $12 replaced by ZoomMate at $20). Source gone
  1: the 2023 "off by default" launch post. Reworded or moved 5: admin controls, Zoom-hosted-only option, the provider
  list, third-party models, third-party zero retention.

Judgment calls worth knowing: Zoom's training quote still exists word for word at its new address; it is counted as
"fact changed" because the page around it gained an exception that changed the record. Google's add-ons sentence is
counted as "source gone" rather than "fact changed" because Google's page doesn't say add-ons are back on sale.

**Dec 23, 2026: 12 of 31** (11 reworded or moved, 1 fact changed, 0 source gone). Two vendors whose records were
last verified on Dec 2 and 3. How each stale quote was counted:
- **Grammarly (8 of 11).** Reworded or moved 8: four training quotes that named "Product Improvement and Training,"
  now "Data Training"; the Azure OpenAI no-retention sentence (cited twice) and the Authorship 10-year sentence, whose
  help articles moved to new addresses with the same wording; "all agents are available by default," moved and
  reworded.
- **Notion (4 of 20).** Fact changed 1: the model-provider sentence ("hosted by Notion as well as by organizations
  such as Anthropic and OpenAI") is gone from the security page, which now points to the subprocessor list.
  Reworded or moved 3: the Free and Plus trial sentence (cited on a Thai-language address; the English page still has
  it), "Premium models stay switched off" (now "High credit consumption models"), the web search setting sentence
  (now in the FAQ).

Judgment calls for Dec 23: Grammarly's renamed control also narrowed in scope (the old wording covered product
improvement); it is counted as "reworded or moved" because the defaults the record states did not change. Notion's
provider sentence is counted as "fact changed" because the record's provider list changed with it. A sixth Notion
quote differed only by a full stop the page doesn't have; it was fixed and not counted. The five vendors re-verified
on Dec 22 were re-opened the next day (155 of 156 matched; the one miss is the Teams page already counted on Dec 22)
and are left out of this file, so the public sentence "about 3 weeks after their records were verified" stays true.

*Read section 15 before using any number in this section: a mismatch is not proof the vendor changed anything.*

**Dec 25, 2026: 61 of 184** (50 reworded or moved, 9 fact changed, 2 source gone). The 18 vendors not yet
re-opened, all last verified Dec 3. With this check all 25 vendors have been re-opened once: 104 of 351 across the
three checks. How each stale quote was counted:
- **Adobe Acrobat (6 of 7).** Reworded or moved 6: the Windows lockdown reference (the entry is now only on the Mac
  page), three quotes from the retired "data usage and handling" page (enterprise licence, chat history, training),
  the security white paper (now a "security fact sheet" PDF at a new address), the 12-hour cache sentence (new page).
  Not counted: the "enabled by default" sentence, whose old address forwards to a page with the same words; and the
  business blog quote, whose site could not be opened that day (so 7 tested, not 8).
- **Asana (0 of 10), Canva (0 of 6), HubSpot (0 of 13).** All matched. One Canva quote and one HubSpot quote were
  shortened to the words that sit together on the page; not counted.
- **Atlassian (5 of 16).** Fact changed 1: the admin path (now AI and Rovo > Access; it was Apps > AI settings >
  AI-enabled apps). Reworded or moved 4: "automatically activated" (now in Rovo terms), the Trello activation page
  (new address), dynamic routing (now on the AI Trust Center), Rovo Chat storage (new address).
- **Box (2 of 7).** Reworded or moved 2: the ChatGPT and Claude announcement (retitled, marked launched), the AI Home
  session history page (docs.box.com restructured).
- **ClickUp (5 of 9).** Fact changed 2: the trial sentence ("in all Workspaces" is now "on existing paid plans"); the
  model list (adds DeepSeek, Moonshot AI and NVIDIA). Source gone 1: "you will still be billed for ClickUp AI."
  Reworded or moved 2: the workspace toggle article and the model FAQ (new addresses).
- **Docusign (5 of 9).** Fact changed 1: the no-storage statement (was about Azure OpenAI, now about third-party model
  providers in general). Reworded or moved 4: "turned on by default" (new topic), summarization availability (now on
  Docusign Learn), the consent sentence (now in the Iris guide), the standalone eSignature carve-out (now a footnote).
- **Dropbox (6 of 7).** Fact changed 1: the admin opt-out path ("Preferences" is now "Products and features").
  Reworded or moved 5: the admin toggle step, two privacy FAQ sentences, the sub-processor row, the stacks note (all
  at new addresses).
- **Figma (8 of 11).** Fact changed 1: who can turn AI off (the article naming Organization and Enterprise is gone;
  the current page names Enterprise only). Reworded or moved 7: the July 24, 2025 sentence, two hosting-control
  sentences (article re-issued), two training sentences (small rewording), the provider sentence (approach page
  rewritten), the provider deletion sentence (new address).
- **GitHub Copilot (3 of 12).** Reworded or moved 3: the default-policy sentences (page rewritten after Oct 22), the
  retention line (trust center moved), the data residency sentence (moved).
- **Gong (1 of 10).** Reworded or moved 1: the automatic review setting (article rewritten).
- **Intercom (6 of 11).** Fact changed 1: the list of customers excluded from training (rewritten; now includes trial
  accounts). Reworded or moved 5: Fin pricing, two Copilot articles and the EU/AU article (new addresses), the OpenAI
  sub-processor line (now one line per region).
- **Loom (1 of 10).** Source gone 1: Loom AI turning on automatically when Loom is enabled in Confluence.
- **Miro (3 of 9).** Reworded or moved 3: the no-training sentence and the provider sentence (trust pages now forward
  to a new trust center), the hosting sentence (new address).
- **monday.com (2 of 12).** Fact changed 1: where the account-wide switch lives and what the Enterprise-only tab
  covers. Reworded or moved 1: the sprint summary default (new address).
- **Otter.ai (5 of 9).** Reworded or moved 5: the five addresses we recorded no longer open; the same wording is on
  articles at other addresses. *Corrected Dec 25: this first said Otter "re-issued" the articles on Dec 22. Otter's
  help center shows the articles at their current addresses since 2020 to 2023; see section 15.*
- **Salesforce (3 of 16).** Fact changed 1: the Agentforce release note ("we plan to" is now reported as done).
  Reworded or moved 2: two Trust Layer sentences (not on the cited overview article; word for word on a sibling
  page).

Judgment calls for Dec 25: GitHub's default-policy quote is counted as "reworded or moved" although the page no
longer says the policy starts as enabled; the record's default did not change, the note now says the starting value
is not stated, and it is an item on the sign-off page. Adobe's enterprise licence sentence has no word-for-word
successor ("paid or trial license" is gone); it is counted as "reworded or moved" because Adobe's current page still
says admins must assign the licence. Salesforce's help center and Adobe's help pages cannot be read by the stock
checker (framework files answer 400 in headless Chrome; Adobe answers 403 to a browser user agent). They were read
with a second renderer and by direct fetch, and every "still there" verdict on those pages was re-run by Claude: 12
Salesforce quotes are still on their cited pages and are not counted as stale.

## 12. Weekly review, Dec 23, 2026 (monitor and queue). Jud signed off Dec 23.

> **Signed off, not yet merged.** Jud signed off all six vendors on Dec 23, 2026 (24 of 24 quotes found, all twelve
> decisions as Claude had drafted them). `last_verified` is now 2026-12-23 on the six files. Branch
> `vaw/weekly-2026-12-23` (PR #18), based on `main`. Sign-off page: `tools/verify-weekly-2026-12-23.html`. Zoom is not
> part of this sign-off: Gemini's blind pass arrived the same day (branch `gemini/zoom-pass`) and the comparison and
> Zoom sign-off follow separately.

**What came in.**
- **Monitor:** the Dec 21 report in open pull request #11 (branch `vaw/monitor-run`): 16 "possibly material" changes
  on 169 pages. It compares against the Dec 3 baseline, so it overlaps with what the Dec 22 review already fixed.
- **Muse and Dot:** nothing. Gmail had no message from the last 8 days with "VAW weekly review" in the subject, and
  this file had no section for this week's reports. Last week's track-record comparison is not updated.
- **Queue:** the six items from section 10. All six were reached.

**Monitor findings: 16 in, 9 confirmed and recorded, 7 set aside.** Claude opened each page in headless Chrome.
- Confirmed and recorded (9): Google privacy hub (Gemini for business team plan, Dec 7; Gemini Notebook now saves chat
  history, Dec 10); Google's two Admin console pages (settings moved from "Generative AI" to "AI and agents >
  Settings"; two entries); Google's old retention link (now redirects to the Admin Help home page; dropped from the
  monitor list); Grammarly ("Product Improvement and Training" renamed "Data Training"); Notion (owners can require
  Auto and let named groups choose a model); Slack's AI feature table (image alt text generation); Slack's
  subprocessor PDF (new version dated Dec 15); Zendesk's AI features page (quality score, agentic analytics, AI agents
  "included in Suite").
- Already in the records since Dec 22 (3): both Microsoft pages (Dec 9 Claude change), Zoom's training wording.
- Noise (3): a Google page fetched in Portuguese last time, newsletter-form text on Google's service terms, a "last
  updated" stamp on a Zoom page.
- Held (1): Zoom's new "Self-Hosted Models" paragraph, which is covered in the parked Zoom draft.
- Not material to the records: Google's Gemini app page changed model names and limits and no longer lists
  Enterprise Starter; the record names neither.

**The monitor could not read 59 of 169 pages.** Its browser fallback failed on every JavaScript-only page ("Executable
doesn't exist ... chromium_headless_shell-1260"): the workflow installs the browser with one copy of Playwright and
runs another. The Dec 3 run did not have this error. A one-line workflow fix is on the branch as its own commit.

**Queue, in order.**
1. **Microsoft 365 Copilot (Basic):** entry drafted. Microsoft doesn't publish who gets it, a default, or a dedicated
   off switch; default is "unknown." The 2,000-seat cut-off seen in forum posts is not on any Microsoft page we could
   read and is not in the record.
2. **Google:** entries for Gemini for business (default "varies": on for new direct customers, off for existing ones
   until an admin opts in; rollout through January 2027) and Google Antigravity (on by default for eligible
   organizations). Most of the quotes come from the two pages Dot found last week.
3. **Zendesk:** entries for custom agents and advanced action flows (both default "off": nothing runs until an admin
   activates an agent or publishes a flow), plus two from the monitor: quality score (on by default) and agentic
   analytics (turned on automatically for Explore customers).
4. **Slack:** entry for the Slack MCP server (default "unknown"; automatic authorization on Enterprise plans);
   regional AI inference added to the retention summary; recurring Slackbot tasks added to the Advanced AI entry.
5. **Zoom:** Claude's fresh pass is done and parked in `research/zoom-2026-12-23/claude-pass.yaml` (six entries, 139
   quotes, all found in a browser). `data/vendors/zoom.yaml` is unchanged, so merging this pull request does not
   publish a record Gemini has not cross-checked. The Gemini prompt is in `research/zoom-2026-12-23/gemini-prompt.md`.
6. **Microsoft Teams policy page:** found. The same sentence is on
   `learn.microsoft.com/en-us/microsoftteams/copilot-teams-transcription`, so the quote is confirmed again. That page
   also says the policy default is "On with saved transcript required" and that "Off" only sets the organizer's
   default.

**Other fact changes on the branch.**
- **Slack model providers:** Salesforce's subprocessor list for Slack (published Dec 15, 2026, pages 91 to 95 of the
  PDF) names OpenAI, Microsoft Azure and Google as providers of generative AI services and You.com for Slackbot web
  search. Anthropic isn't named. Last week's open question from Muse is replaced. We can't tell whether the OpenAI
  and Microsoft rows are new: the monitor stored the old PDF as raw bytes.
- **Notion:** the AI security page no longer names its model providers and points to the subprocessor list; the
  provider list now follows that list and no longer says some models are hosted by Notion. Premium models are now
  "high credit consumption models."
- **Grammarly:** the control is "Data Training," described as covering AI model training by Grammarly and the
  Superhuman family of companies, for Grammarly and Go. Defaults by account type are unchanged.
- **Zendesk AI agents:** plans changed from "Essential and Advanced tiers" to "included in Suite and Support plans."
- **Google:** the retention summary said Notebook chats weren't kept after the session; Google now says they are
  saved in each notebook.

**Quotes.** After the edits, every quote in the six changed files is on its cited page in a browser (302 quotes; one
existing Microsoft quote still cites a Message Center mirror and stays marked `confirmed: false`). Quotes
inside collapsed sections are named on the sign-off page.

**Decisions (answered by Jud, Dec 23; he took the first option in each):**
- [x] Copilot in Teams meetings default: **"on"** (Microsoft states the policy default) or keep "varies."
- [x] Microsoft 365 Copilot (Basic) off switch: **name the connected-experiences policy with its caveats** or say
      only "not documented."
- [x] Gemini for business default: **"varies"** or "off."
- [x] Zendesk custom agents and advanced action flows default: **"off"** or "varies" (the capability arrives
      automatically).
- [x] Zendesk quality score and agentic analytics: **their own entries** or one line each in the Suite entry.
- [x] Slack MCP server: **its own entry, default "unknown"** or fold into Advanced AI.
- [x] Slack: the subprocessor list versus "customer data never leaves Slack-controlled infrastructure": **open
      question** or contradiction.
- [x] Tally: **count Grammarly's four renamed training quotes as "reworded or moved"** or as "fact changed"; and
      **leave the five vendors re-verified on Dec 22 out of this week's public number** or include them.
- [x] Zoom: **wait for Gemini's pass** or publish Claude's pass now.
- [x] Access facts for the eight new entries: **next access review** or now.
- [x] Month-only dates in "upcoming changes" (Google "through January 2027," Zendesk "end of February 2027"):
      **keep, with the last day of the month and a note** or drop.
- [x] Monitor workflow fix: **keep in this pull request** or drop the commit.

**Unverified leads** (not in the records):
- Microsoft: the 2,000-seat rule for Copilot (Basic); a note on the overview that Anthropic subprocessors "aren't
  available to all users by default" (now an open question in the record); pages titled for SpaceXSI and Mistral in
  the Copilot docs menu (titles only).
- Google: three pages name three different governing terms for the Gemini for business team plan; Google's Cloud docs
  name Anthropic and OpenAI partner models for team plans (off by default).
- Slack: three different plan lists for managing MCP access through an identity provider; a June 2026 Slack blog post
  says Slackbot's MCP client is off until an admin enables it; the Core AI entry is named for "search answers," which
  Slack's plan table lists for Business+ and Enterprise+ only (now said in its plans text).
- Zendesk: any price for custom agents, action flows or agentic analytics; whether an account-wide off switch exists.
- Zoom: Zoom's release notes date the "AI Companion" retirement to June 22, 2026, so the live Dec 22 change-log entry
  reads later than Zoom's own date. Left as is until the Zoom sign-off.

**Instructions found in vendor pages** (not followed): Zoom's library.zoom.com pages end with an "Agent Instructions"
block inviting AI agents to query a GitBook "ask" endpoint and MCP server; docs.slack.dev pages carry a footer link
"LLM? Read llms.txt."

**Queued for the next sign-off:**
1. Zoom: Gemini's blind pass, Claude's field-by-field comparison, then sign-off of the new record.
2. Access facts for the eight new entries (Copilot Basic, Gemini for business, Antigravity, custom agents, advanced
   action flows, quality score, agentic analytics, Slack MCP server), plus last week's access leads (Slackbot
   email and Salesforce writes, Zendesk attachment reading).
3. A browser quote check of the 18 vendors not re-tested since Dec 2 and 3. The two tested this week were 39% stale.
4. Microsoft: which experiences the "aren't available to all users by default" note covers; the SpaceXSI and Mistral
   pages.
5. Google: the governing terms for the Gemini for business team plan; third-party models in Gemini for business.
6. Slack: plans for the MCP server and for identity-provider-managed access; Slackbot's MCP client default.
7. The 59 pages the monitor could not read on Dec 21 (re-run after the workflow fix).

## 13. Zoom: fresh full pass, Dec 23, 2026 (Claude and Gemini). Jud signed off Dec 23.

> **Signed off, not yet merged.** Jud signed off the new Zoom record on Dec 23, 2026 (14 of 14 quotes found; all seven
> decisions as the branch showed them). `verification.jud` and `last_verified` are now 2026-12-23 on the Zoom file.
> Branch `vaw/zoom-2026-12-23` (PR #19), stacked on `vaw/weekly-2026-12-23` (PR #18): merge #18 first. Sign-off page:
> `tools/verify-zoom-2026-12-23.html`. Working files: `research/zoom-2026-12-23/`.

**What came in.** Jud asked on Dec 22 for the Zoom record to be re-researched from scratch. Claude's pass: six
entries, 139 quotes. Gemini's blind pass (branch `gemini/zoom-pass`, commit 850cc92): six entries, 41 quotes.

**How Gemini's sourcing held up.** Claude re-opened all 41 quotes in a browser: **40 were word for word on the cited
page.** The one miss is on `zoom.us/pricing`, inside the expandable comparison table. For comparison, Gemini's access
pass on Dec 21 had 23 of 119.

**Where the two passes agree** (the headline facts):
- No current Zoom page states whether any main AI setting starts on or off. Every feature default is "unknown,"
  ZoomMate included (the live record says "off").
- Training: "no, unless you opt in," in the whitepaper, the Terms of Service (section 10.2, effective Dec 7, 2026) and
  the Privacy Statement. The only opt-in is the Zoom AI Enhancement Program for Contact Center and Virtual Agent.
- Zoom dates the retirement of the "AI Companion" name to June 22, 2026.
- ZoomMate: $16.67 per user per month billed annually, 2,200 AI credits a month, with a free limited tier.
- Admin path: Admin Center > Settings > Zoom AI, with the same setting names.
- Deployment: accounts hosted in the EU or Australia use ZM+ unless they choose ZMO; everyone else is told to ask
  Zoom support for their default.

**Gemini found, Claude had missed** (each confirmed by Claude on Zoom's page and merged in):
- The account-wide switch, "Allow Zoom AI on this account" (Zoom's "universal toggle"). The most useful single find.
- A support article updated Dec 17, 2026 that still documents Custom AI Companion as a paid add-on.
- Team Chat's "Summarize with AI" is on for users by default once an admin enables it.
- ZoomMate is available only to customers hosted on Zoom's US infrastructure and supports only English.
- Deleted My Notes sit in the trash for 30 days.
- Suki AI and Sumit-AI on the subprocessor list, each with what Zoom says it does.

**Claude found, Gemini had missed:** AI agents' approval settings and "Always allow" mode; that hosts on other
platforms can't stop an attendee using My Notes, and the admin setting that limits it; the stated deployment regions;
two contradictions (ZoomMate for healthcare and education; free-plan meeting summaries); the transcript-access change
due by February 2027.

**Where they differ** (answered by Jud, Dec 23; he took the first option in each):
- [x] Grouping: **Claude's six entries with Gemini's findings folded in**, or Gemini's grouping.
- [x] Off switch: **lead with the account-wide switch, with its limits**, or mention it after the per-feature ones.
- [x] ZoomMate default: **"unknown"** (both passes) or keep "off."
- [x] Custom AI Companion: **a note, a contradiction and an open question**, or its own entry (Gemini).
- [x] Suki AI and Sumit-AI: **listed as providers, marked "per the subprocessor list"** (Gemini), or an open question
      only (Claude).
- [x] `zoom.us/pricing`: **not cited** (it served two versions of its plan cards minutes apart), or cited (Gemini).
- [x] Size: **publish all 148 quotes** or trim to about 60 first.

**Set aside from Gemini's pass.** Its two "upcoming changes" are dated in the past (June 22 and Dec 7, 2026), so they
are in the change log text instead. Its third contradiction (zero-retention controls not compatible with My Notes)
is a limitation Zoom discloses, not two pages disagreeing; it is in the My Notes evidence. Its category label was not
taken. Plan details it sourced only to `zoom.us/pricing` ("unlimited" My Notes, no AI for Basic users on paid
accounts) are left out pending the decision above.

**Quotes.** All 148 quotes in the merged record were found on Zoom's pages in a browser after the merge. None is over
25 words.

**Note for the public change log.** The live Dec 22 entry says Zoom "has retired the 'AI Companion' name" without a
date. The new Dec 23 entry gives Zoom's own date, June 22, 2026. The Dec 22 entry is left as written.

**Instructions found in Zoom's pages** (both passes saw them; neither followed them): library.zoom.com pages carry a
banner pointing AI agents to `llms.txt` and a GitBook MCP server, and an "Agent Instructions" block that tells agents
to query the documentation with `?ask=` and `&goal=` parameters.

**Queued for the next sign-off:** items 2 to 7 of section 12's list, plus one from here: trim the Zoom record's
148 quotes if they prove heavy to keep current.

## 14. The year so far and the last 18 vendors, Dec 25, 2026. Jud signed off Dec 26.

> **Signed off, not yet merged.** Jud signed off on Dec 26, 2026 via the sign-off page (answers read from the page's
> database and matched against the copy he pasted). All seven decisions as the branch had them. All 18 quotes found:
> the 8 behind the record changes and 10 sampled from the timeline. All eight sign-offs ticked. `last_verified` is now
> 2026-12-26 on the 18 vendors, and `verification.jud` is set on the timeline with `jud_sample: 10`, which the
> "2026 in vendor AI" page states in words.
>
> Two things went wrong on the page and were fixed the same day. Stamps and ticks did nothing once saved answers
> were reloaded (the database returns saved documents frozen; the page now loads a copy; fixed in every sign-off
> page). And Jud could not find the Figma quote: it is on the page, inside a closed "Enterprise plan" tab that the
> jump link and Ctrl+F cannot reach. The card now says which tab to open. Sign-off pages should say so for every
> quote the ledger marks as inside a closed section.

Branch `vaw/year-2026`, stacked on the talk-page branch. Two pieces of work, both done by research agents working
from written briefs, with every quote re-opened by Claude afterwards. Nothing here sets `verification.jud`,
`access_verification.jud` or `last_verified`.

### 14.1 What came in

**A. Timeline backfill.** Five agents searched each vendor's own release notes, changelogs, admin help and terms for
dated AI changes in 2026 (five vendors each). They returned 169 events, each with a quote for what changed, a quote
or location for the date, and a kind (default changed, feature added, can now act, terms changed, provider changed,
control changed, pricing changed, renamed).

**B. Quote check of the last 18 vendors.** The stock checker opened all 185 quotes for the 18 vendors last verified
Dec 3. 82 were not found on the first run. Three agents then classified each of the 82 and proposed a replacement
where the vendor still says the same thing.

### 14.2 What was confirmed

- **Timeline.** Claude re-opened all 336 quote and date pairs fresh. 326 were found. The 10 misses were all on Figma
  release-note pages that load unreliably; retries recovered some. **164 of 169 events are marked `checked: true`.**
  Five are kept in the file with `checked: false` and do not show anywhere: Figma Feb 23, Mar 11 and Mar 24 (page
  would not load), monday.com Mar 30 and May 17 (date not confirmed on the vendor's page).
- **Quote check.** Of the 82 not found: 61 stale (section 11 has the bucket for each), 19 still on their page (a
  checker limitation: 12 Salesforce, 2 Canva, 2 Figma, 2 Gong, 1 HubSpot), 1 forwards to a page with the same words
  (Adobe), 1 unreadable (Adobe's business blog). After the repairs every quote in the 18 records was re-opened:
  182 found, 1 unreadable (the Adobe blog post, left as it was), and the 2 "source gone" quotes were removed.
  Three sentences were then added as evidence for the changed text (two from Salesforce's release note, one from
  Intercom's training article), each found on its page, so the 18 records now hold 186 quotes.
- **Record changes beyond swapping a quote** (each is an item on the sign-off page):
  1. **Figma.** Turning AI off is now described as Enterprise only; the default note, turn-off steps and summary say
     so. Was: Organization and Enterprise.
  2. **Salesforce.** Agentforce is reported as enabled by default for all orgs with access; the separate setting was
     removed the week of Nov 16, 2026, except in Government Cloud. Was: "plans to."
  3. **ClickUp.** Trial activation is "on existing paid plans"; providers add DeepSeek, Moonshot AI (Kimi), NVIDIA
     (Nemotron), with Vercel AI Gateway and Amazon Bedrock named as hosting for some models; the "billing continues"
     statement is removed.
  4. **GitHub Copilot.** The default note no longer says the default policy is "enabled by default," because GitHub's
     page no longer says it.
  5. **Docusign.** The retention summary follows the new statement about third-party model providers.
  6. **Atlassian, monday.com, Dropbox.** Turn-off steps follow the vendors' new admin paths.
  7. **Intercom.** Trial accounts added to the customers excluded from training.
  8. **Loom.** The Confluence auto-enable sentence is removed.
  9. **Adobe Acrobat.** The note on organizations uses Adobe's current wording.
- **Monitored pages.** Where a repaired quote moved to a new address, the matching entry in `pages_to_monitor` (and
  Dropbox's sub-processor link) now points to the new address.

### 14.3 What was discarded or not acted on

- 19 "not found" results that were the checker's fault, not the vendor's (above).
- Agents ran read-only `git status` and `git log` although the brief said not to run git. Nothing changed; the
  commands only read. Noted because the brief was a request and the control was the re-check.
- **Leads not yet verified by Claude and not in any record** (from the agents' notes; the full list is in
  `research/2026-12-25/repair-*.json` under `other_findings`). The ones most worth a look:
  Dropbox says Dash retires Feb 12, 2027 and its data is deleted after that date; ClickUp lists one model as an
  exception to zero data retention; Docusign's AI FAQ now names Google Vertex AI, its sub-processor address returns
  404, and its admin setting was renamed "AI assistant and Agent Studio"; Salesforce lists model providers through
  Amazon Bedrock and Google Vertex AI and a per-provider switch; Salesforce's developer guide no longer conflicts
  with its help center, so the recorded contradiction may be out of date; Adobe's 2026 security overview names
  Google services; Adobe describes `bEnableGentech` as "Not lockable" and for signed-out Reader users; Box's
  current page shows a default for Box AI Home that may conflict with its announcement; Miro's reference page now
  lists Google models, so half of the recorded contradiction no longer holds; Figma says content training cannot be
  switched on for Organization and Enterprise for now, and names open-weight models; Intercom's list names two
  text-to-speech processors and a second Copilot price; Otter's per-member Notetaker toggle depends on a
  workspace setting; GitHub still gives 28 days for one retention case; Canva's Terms of Use carry a new effective
  date (Dec 11, 2026); Atlassian has a new access control for Enterprise.

### 14.4 Instructions found in vendor pages (not followed)

Pages opened during this work carried text addressed to AI agents: library.zoom.com ("Agent Instructions," a
`?ask=` query form and an MCP server), docs.slack.dev ("LLM? Read llms.txt"), asana.com and monday.com ("Hey AI,
learn about us"), help.gong.io (fetch llms.txt), docs.box.com (use the search API; fetch llms.txt), and llms.txt
links on Microsoft Learn and Salesforce developer pages. None was followed.

### 14.5 Decisions for Jud (sign-off page `tools/verify-year-2026-12-25.html`)

Private page: https://claude.ai/artifact/RmgMiqSjXnD6ZqwpSCmYQu (seven decisions, 18 quotes, eight sign-offs after
the cause audit in section 15, which added the changes-page tally as a decision; answers
at `verify/year-2026-12-25`; hand-back phrase "year answers are in").

- [x] Publish "2026 in vendor AI" as checked by machine and spot-checked by Jud, with that stated on the page
- [x] The nine record changes in 14.2: accepted as the branch had them (Figma: Enterprise only; Salesforce: recorded
      as done; ClickUp: all three; GitHub Copilot: keep the default with the new note; the six smaller changes)
- [x] Sign off the repaired records: all 18 vendors, `last_verified` 2026-12-26
- [x] Publish the cause breakdown on the changes page (section 15), as drafted, including "our own errors"

### 14.6 Queue

Carried from sections 12 and 13, plus: verify the leads in 14.3 and record the ones that hold; a Gemini blind pass
on the same 18 vendors has not been run for these repairs (the replacements are Claude's alone); add a renderer for
Salesforce help and Adobe help to the weekly monitor so they stop reading as unreadable; retry the three Figma and
two monday.com timeline events; Microsoft's flex routing default for tenants created after March 25, 2026 is in
the timeline but not in the Microsoft record.

## 15. Cause audit of the three quote checks, Dec 25, 2026

Jud asked whether 104 stale quotes in three weeks could be right: "have we been making that big of mistakes or have
that many things changed." The count stands (104 of 351 quotes did not match the cited page when opened in a browser).
What it means does not: Claude had presented it as how fast vendor pages change, and it had not checked that.

### 15.1 Method

For each of the 104, Claude looked for a dated record of what the page said on the day of sign-off:
- **Saved copies.** The monitor read 58 of 61 pages on Dec 3 (ten vendors) and 112 of 170 on Dec 21
  (`vaw/monitor-run`).
- **Vendor edit dates.** Help centers built on Zendesk publish created and last-edited dates for each article
  (Otter, Figma, ClickUp, Miro, monday.com, Box, Grammarly, Zendesk). Microsoft Learn pages carry an update
  timestamp. Some pages print a date (Intercom, Gong, Docusign, Box).
- **Jud's sign-off pages.** Which exact address and wording Jud was asked to open on sign-off day.
- Archived copies would settle most of the rest. The Wayback Machine is blocked from this workspace.

Rules. *Changed after sign-off*: a saved copy from sign-off day has our wording, or the vendor's record shows an edit
after sign-off. *Ours from the start*: a saved copy from sign-off day already has the vendor's current wording and
not ours, or the vendor's record shows the page last changed before sign-off and our wording is not on it. *Not
proven*: neither. A saved copy that merely lacks our wording is not counted as proof, because the plain fetch drops
some notes and tables.

### 15.2 Result

| Check | Stale | Changed after sign-off | Ours from the start | Not proven: Jud opened it that day | Not proven: no record |
|---|---|---|---|---|---|
| Dec 22 (5 vendors) | 31 | 2 | 14 | 5 | 10 |
| Dec 23 (2 vendors) | 12 | 4 | 3 | 4 | 1 |
| Dec 25 (18 vendors) | 61 | 2 | 7 | 36 | 16 |
| **All** | **104** | **8** | **24** | **45** | **27** |

One row per quote, with its evidence: `research/2026-12-25/stale-audit.md` (and `.json`).

**The 16 "fact changed" quotes**, which are the ones that matter to a reader:
- Changed after sign-off, 3: Microsoft's Dec 9 change (Claude on by default in the EU; the Dec 3 saved copy still has
  the old sentence), ClickUp's trial sentence (article edited Dec 17) and model list (edited Dec 11). The two ClickUp
  rows rest on the edit date alone: it shows the article was edited, not which sentence.
- Ours from the start, 5: monday.com (article last edited Sep 14), Atlassian (the Dec 3 saved copy already gives the
  new admin path), Slack (Slack's own page already had the current wording on Dec 3; we cited a mirror), Notion (the
  English security page already lacked our sentence on Dec 3; we cited a Danish-locale address), Microsoft (the EU
  Data Boundary sentence was not on the page we cited on Dec 3; that page only pointed to another one).
- Not proven, 8: Docusign and Salesforce (Jud opened both on Dec 3); Figma and Intercom (the evidence suggests ours:
  Figma's settings page, which says Enterprise, was last edited Nov 3, and Intercom's article is dated Sep 8; neither
  is proof); Dropbox; and three Zoom quotes.

**Who found the stale quotes.** Claude 58: 8 changed after, 22 ours, 28 not proven. Gemini 43: 2 ours, 41 not proven
(Jud opened all 41 on sign-off day). Jud 3: not proven. The proven errors are almost all Claude's own quotes, marked
`confirmed: true` before the word-for-word browser check existed (it began Dec 22).

### 15.3 What stays unresolved

Forty-five quotes rest on Jud having opened that exact address on sign-off day. Jud's recollection (asked Dec 25):
the pages opened fine. Thirty-two of the 104 are the same words at a different address. For 14 of those, on six help
centers (Otter, Figma, ClickUp, Miro, monday.com, Grammarly), the help center has no record of the address we cited
and shows the article with our words at its current address since before sign-off (created between May 2020 and
November 2026). Intercom shows the same pattern for three more. For the five Claude tried, a web search finds the
current address and not the cited one. Both things can be true only if each vendor kept a second copy of the article
and removed it within the same three weeks. Claude cannot prove either reading. An archived copy of one cited
address from early December would settle it.

### 15.4 What Claude got wrong, and what was corrected

- Called 104 of 351 "the drift number for the talk." It is a count of mismatches, with at least 24 of them ours.
- Wrote that Otter "re-issued its help articles under new addresses (re-stamped December 22, 2026)." That came from a
  research agent's note and was not checked. Otter's articles have been at their current addresses since 2020 to
  2023. Corrected in the Otter change log and in section 11.
- Change-log entries for Figma, Atlassian, monday.com, Intercom, Box, Gong, Docusign, Dropbox and GitHub Copilot
  described record corrections as vendor changes. Reworded to say what the page says and, where known, since when.
- The changes page headed the tally "How fast these records go out of date." Now "What re-opening every quote
  showed," with the cause counts and the sentence "A mismatch is not proof the vendor changed anything."
- The 2026 page counted Dec 25 quote-check entries as dated vendor changes (193). They are left out now (184), and
  December entries are labelled "Recorded" because the date is ours, not the vendor's.
- In chat on Dec 25 Claude suggested the Gemini-found addresses were probably never real. That was also ahead of the
  evidence: Jud opened them. It is recorded above as unresolved.

### 15.5 Independent review

A second agent was given the evidence for all 104 rows and the rules, but not Claude's conclusions, and told to open
the raw evidence for anything it called proven. It returned 9 changed after, 24 ours, 45 opened by Jud, 26 unknown.
Claude's first pass had 9, 22, 45, 28. After comparing:
- Taken from the reviewer: three more "ours" that it found in saved copies Claude had not linked (Slack's privacy
  page, Zoom's provider list, Microsoft's web-search sentence at a Norwegian-locale address). Figma and Intercom moved
  from "ours" to "not proven," because the cited Figma article cannot be dated and Intercom's date is when the article
  was written. Microsoft's EU Data Boundary quote moved from "changed after" to "ours": the saved copy of the cited
  page is the same on Dec 3 and Dec 21 and never had the sentence.
- Not taken: Dropbox as "changed after" (the page prints "Updated Dec 22," but the Dec 21 saved copy already has the
  current wording); one Zoom quote as "ours" (the saved copy of the cited address is only a front page).
- Left as Claude had it, reviewer disagreeing: Gong as "ours" (Claude read "Updated on Nov 22, 2026" on the page; the
  reviewer did not find a date).
- Final: **8, 24, 45, 27.** The two sets of calls differ on 3 rows of 104 (shown in the audit table).

The reviewer's cautions, which stand: 10 of the 24 "ours" rows are for the five pilot vendors, signed off Dec 2, and
rest on copies made about 15 hours after that sign-off. Two "changed after" rows rest on an edit date alone. Three
"ours" rows rest on a date printed on the page (Docusign's version date, Intercom's effective date, Gong's updated
date). Jud's "found" stamp records that the page said it, not that the exact string was at that exact address: two
stamped quotes are table cells joined together, on pages the vendor has not edited since before sign-off. Commit
times show the batch 5 sign-off page went up 18 minutes before its sign-off was recorded, for 24 quotes.

### 15.6 Changes to how we work (proposed; none is in place yet)

- [ ] Save a dated copy of every cited page at sign-off, so the next check can tell a vendor change from our error.
      (Started Dec 25: the evidence ledger in section 16 saves an excerpt and a fingerprint for every quote.)
- [ ] Cite the vendor's main English address only: no locale copies, mirrors or preview sites.
- [ ] Quotes must be continuous text from the page: no stitching table cells together.
- [ ] `confirmed: true` only from the word-for-word browser check, with the date it ran.
- [ ] Change-log entries from a quote check say "the record said X; the page says Y," and name the vendor as having
      changed something only with a date to show for it.
- [ ] The Dec 22 and Dec 23 change-log entries (already signed) have the same wording problem in places, for example
      Notion's and Slack's. Left as signed; reword with Jud's OK.

## 16. Evidence ledger, Dec 25, 2026

Built the night of the cause audit, as the first of the process changes in 15.6. Branch `vaw/evidence-ledger`,
stacked on `vaw/year-2026`.

**What it is.** `pipeline/evidence.mjs` opens every page a record cites, in a browser, and writes one record per
quote to `data/evidence/<date>/<vendor>.json`: whether the exact words were there, about 220 characters either
side of them, a fingerprint of the page text, any date the page states about itself, where the browser landed, and
citation flags. `pipeline/README.md` has the details, including how the tool identifies itself to vendor sites.
`npm run evidence:test` is an offline self-test.

**First run, Dec 25 (06:04 to 06:21 UTC).** 636 quotes on 294 pages across the 25 records as they stand on this
branch.

| Result | Quotes |
|---|---|
| Visible on the page | 586 |
| On the page inside a closed section | 32 |
| Found without a browser (browser refused, or a PDF) | 17 |
| Not exact, or missing | 0 |
| Page could not be read | 1 |

The unreadable one is Adobe's business blog post (the site answers with an error from this workspace), the same
quote left as it was in section 14.

**A second source for 123 of them.** For quotes on help centers that publish article data, the article body from the
vendor's own interface was checked for the same words: 122 of 123 are in it. The other is a notice on Zendesk's
sub-processor page that sits outside the article body.

**What the flags found** (nothing was changed in any record):
- 52 quotes, on 29 pages, cite an address that forwards to another one. The words are at the landing address today.
  These are the next ones to break if the vendor drops the forward. Microsoft accounts for half (its Copilot pages
  moved from `/copilot/microsoft-365/` to `/copilot/plan/`, `/implement/` and `/manage/`); also Google's admin help
  (now on knowledge.workspace.google.com), Asana's help center, Gong, HubSpot and others. The list is in
  `data/evidence/2026-12-25/SUMMARY.md`.
- 1 translated copy still cited (Atlassian, a Hungarian address that forwards to the English page). 2 side-door
  hosts (Slack's `api.slack.com` mirror, kept in the Dec 22 repair; and the third-party Message Center mirror for
  Microsoft, already marked unconfirmed). 2 Zoom pricing quotes that contain a middle dot between items.
- No cited help-center article is unknown to its help center.

**What it is not.** It is Claude's tool reading pages; it is not a person, and it is not a sign-off. It records that
the words were at that address on that day. It cannot say a quote supports the fact it is attached to.

**Jud's check of the tool.** A private page (https://claude.ai/artifact/5CmFhtqZaXPmiTS1VBWT9f) lists the whole
ledger and 20 quotes drawn at random from the ones the tool says it found. Stamps save to `ledger/2026-12-25`;
hand-back phrase "ledger stamps are in". The stamps separate "found at this address" from "the words are there, at
a different address." The page is rebuilt with `node tools/make-ledger-page.mjs data/evidence/2026-12-25`.

**Result of Jud's check, Dec 25.** Jud stamped all 20 sampled quotes "Found, word for word, at this address"
(18 the tool called visible, 2 inside a closed section). 20 of 20 agree with the tool. Twenty clean samples rule out
a badly wrong tool; they cannot rule out a small error rate (by the usual rule of thumb, up to about one in seven).

**Sign-off-day record, Dec 26.** When Jud signed off the 18 vendors (section 14), the tool was run on those records
the same hour and saved to `data/evidence/2026-12-26/`: 186 quotes on 131 pages; 157 visible, 14 inside a closed
section, 14 found without a browser, 0 missing, 1 unreadable (the same Adobe blog post). This is the first sign-off
with a dated record of every quote behind it.

**Decisions for Jud**
- [x] The tool presents as an ordinary browser, obeys robots.txt, and falls back to a named bot and then curl. Keep,
      or restrict it to the named bot (which a third of pages refuse)? **Jud, Dec 27: keep as is.**
- [ ] Update the 52 forwarding addresses to where they land? Each is in the ledger with the words found there.
- [ ] Keep only excerpts and fingerprints (now), or also keep the full page text at sign-off?
- [ ] Run the ledger as part of every sign-off from now on, and weekly in Actions?



## 17. Held until after the talk

Jud asked on Dec 27 not to be pulled into this project before his talk on January 20, 2027. Until then the weekly task
logs here and reaches him only for a material change: an AI feature's default, the training status, whether a feature
can still be turned off, whether it can act, a dated future change to one of those, or a new feature shipped on by
default. Everything in this section waits for the first sign-off after the talk. Nothing here is live.

### Dec 29, 2026: Dot's and Muse's reports

**The Dec 29 reports from Dot and Muse are handled here.** Jud handed both to Claude in chat. Do not expect them in
Gmail and do not redo them. No monitor report was read for this entry. Neither report asked Claude to do anything.

**What came in.** Dot: 12 vendors, 42 findings (29 with a quote, 13 "could not check"). Muse (signing itself Astro):
4 vendors, 8 findings and one unverified lead. Two findings overlap (Adobe's PDF editing; Adobe's blog wording), so 48
distinct.

**What was opened.** 41 quoted statements on 37 pages (the agents' quotes, plus three recorded quotes they said
they could not find or load), each in a browser with `pipeline/lib/renderPage.mjs`: 33 visible, 2 inside a closed
section, 3 read without a browser, 0 missing, and 3 on the 2 pages this workspace could not open (Adobe's business
blog, HTTP 502; box.com/legal/subprocessors, HTTP 403).

**Every recorded quote for the 12 vendors was re-opened too** (118 quotes): 116 found, 2 unreadable (the same Adobe
blog post; Canva's AI product terms, HTTP 403 today, visible on Dec 26). None missing. So none of Dot's "could not
check" items is a missing quote; they are pages Dot could not load. Muse could not load two Canva help pages; both
open here and both recorded quotes are on them.

**Nothing in either report is a vendor change to a default, a training status, an off switch or an ability to act
since sign-off.** Three findings showed the record itself was wrong, incomplete or not supported by its quote on
sign-off day. Jud asked on Dec 29 to deal with these now and not hold them, so all three are drafted on this branch
and have a sign-off page (below):

- **Box, AI Home default.** The record said off, from Box's model-controls announcement (last edited November 10,
  2026), which still says so. Box's settings page lists "Enable for all managed users (Default)" under the Box AI
  Home heading. The ledger shows that text under that heading on Dec 25 and on Dec 26, and the page fingerprint is
  the same on Dec 29: Box's two pages already disagreed when Jud signed off, and the record cited only one. The
  record's first Box feature quotes that same line, and the first place it appears on the page is the AI Home
  section. Draft: `default_state` "unknown", both statements shown, an open question added. Found by Muse.
- **Figma, content training and plans.** The record said admins on every plan can change content training at any
  time. Figma's settings page (last edited November 3, 2026) says it "can't be toggled on right now" for
  Organization and Enterprise. The Dec 26 ledger has those words directly after the quote the record already cites,
  so this was on the page at sign-off. The same page says higher education and bootcamp users have AI tools and
  Government accounts have Figma Make; the record said neither had AI. `training_on_customer_data.status` stays
  "varies". Draft: summary and plans corrected, three quotes added. Found by Dot.
- **Docusign, AI tools in signing.** The record said on by default. Its one quote says only that the features are
  available on all plans. Claude opened Docusign's AI control settings page, its Signing Experience Settings page,
  two release-note pages and its blog post on the signing experience: none states the default. The settings page
  says "To disable AI-assisted mode and continue using Basic mode, unselect this setting", which suggests on without
  saying it. One release-note page describes the off switch for "customers on direct plans"; that sentence is 32
  words, too long to quote, so it is an open question in the record with its address. Draft: `default_state`
  "unknown", note and turn-off steps reworded, one quote added. Raised by Dot.

All three changelog entries begin "Quote check" so the 2026 page and the phone page do not list them as vendor
changes. `data/evidence/2026-12-29/` holds the ledger record for the three vendors as drafted (32 quotes, all found,
3 inside a closed section).

**Sign-off page:** `tools/verify-weekly-2026-12-29.html`, private page
https://claude.ai/artifact/H6iMqwTVjSspE79Ft4PZQi; answers at `verify/weekly-2026-12-29`; hand-back phrase "weekly
answers are in". Three decisions, seven quotes, three sign-offs.

> **Signed off by Jud on Dec 29, 2026** (answers read from the page's database and matched against the copy he
> pasted). All three decisions as drafted. All seven quotes found, including the Figma one inside a closed tab.
> Box, Figma and Docusign signed off. `last_verified` is now 2026-12-29 on those three files; `verification.jud` is
> unchanged, as on Dec 26. The ledger was run again after his answers and saved to `data/evidence/2026-12-29/` as
> the sign-off-day record.

**Decisions**
- [x] Box AI Home default: "unknown", with both of Box's statements shown.
- [x] Figma: both corrections accepted as drafted.
- [x] Docusign, AI tools in signing: "unknown" until a Docusign page states the default.

**Quotes Jud checked** (7, all found): Box's two default statements; Figma's three new quotes (the training one is
under "Adjust AI content training settings", inside the closed tab "Organization or Enterprise plans"); Docusign's
availability quote and its "unselect this setting" quote.

**Not part of this sign-off, still held:** everything below.

**Confirmed statements** (36; the three marked "record corrected" are applied in the drafts above, the rest are
not applied; address as the browser landed on it, then the words found there):

- **ClickUp** (Dot). Fable 5.2 named as a model without zero data retention. Retention, not training. No date on the page.
  https://help.clickup.com/hc/en-us/articles/15428419095831-ClickUp-AI-models-privacy-and-security-FAQ
  "Claude Fable 5.2 also doesn't offer zero data retention."
- **ClickUp** (Dot). Shared Artifact connections can run the owner's tools, including write tools. For the access pass.
  https://help.clickup.com/hc/en-us/articles/40440126306199-Create-custom-apps-dashboards-prototypes-and-other-Artifacts
  "people who open that Artifact can run the tools you share, as you."
- **GitHub Copilot** (Dot). Opus 5.6 joins Fable among the Anthropic models outside the zero-retention agreement by default.
  https://docs.github.com/en/copilot/reference/ai-models/model-hosting
  "Claude Opus 5.6 are not covered by this agreement by default."
- **GitHub Copilot** (Dot). Opus 5.6 needs an admin to enable it unless the enterprise is approved for zero retention. The recorded default for these models (off) does not change.
  https://docs.github.com/en/enterprise-cloud@latest/copilot/concepts/enterprise/default-availability
  "Claude Opus 5.6, unless your enterprise has been approved for zero data retention (ZDR) access."
- **Asana** (Dot). External coding agents in Command; Asana may pass on GitHub or GitLab tokens. For the access pass.
  https://help.asana.com/s/article/coding-agents-in-command-by-asana?language=en_US
  "Depending on the agent, Asana may also share the GitHub or GitLab access tokens you have given Asana."
- **Box** (Dot). Guardrails extended to 12 more MCP write tools (posted Dec 17). Enterprise Advanced; not configured by default.
  https://support.box.com/hc/en-us/articles/58710585566355-Security-Guardrails-for-more-Box-MCP-Server-tools-Dec-2026
  "We have expanded Security Guardrails for the Box MCP Server to 12 more write tools."
- **Gong** (Dot). Agents run from outside tools can create or update Gong or CRM data. Inside a closed section of the page. For the access pass.
  https://help.gong.io/docs/enable-supported-ai-tools-for-gong
  "An agent's actions can create or update data in Gong or the CRM."
- **Gong** (Dot). Custom agents callable as MCP tools (December release notes, rolling out).
  https://help.gong.io/docs/our-monthly-updates
  "External systems and AI agents can now call your custom Gong agents as MCP tools to trigger Gong actions and insights."
- **Dropbox** (Dot). Admins can turn AI actions off for all or some members (page updated Dec 22). Default not stated.
  https://help.dropbox.com/view-edit/ai-actions
  "Admins can turn off access to AI actions for all or individual team members in the admin console."
- **Adobe Acrobat** (Dot, Muse). AI Assistant can edit PDFs from a typed request. Read without a browser (Adobe refuses the browser). For the access pass.
  https://helpx.adobe.com/acrobat/desktop/whats-new/whats-new-acrobat-desktop.html
  "Edit PDFs using natural-language requests to add or delete text, fix spelling and grammar, and insert or duplicate pages."
- **Atlassian** (Dot). Usage-based billing started Dec 3, 2026. Confirms the unconfirmed `upcoming_changes` entry. Billing, not an AI default.
  https://support.atlassian.com/organization-administration/docs/what-is-platform-usage/
  "Usage-based billing started December 3, 2026"
- **Atlassian** (Dot). Pay-as-you-go is "on" by default. Billing.
  https://support.atlassian.com/rovo/docs/rovo-usage-limits/
  "Check your pay-as-you-go settings (“on” by default)"
- **Figma** (Dot). Figma agent in Slack needs a workspace owner to approve new permissions.
  https://help.figma.com/hc/en-us/articles/45482664579095-Add-the-Figma-app-to-Slack
  "a workspace owner needs to approve these permissions and re-authorize the app before members can use the Figma agent in Slack."
- **Figma** (Dot). Only organization admins can create custom MCP connectors by default.
  https://help.figma.com/hc/en-us/articles/36343926263703-Manage-MCP-connectors-for-the-Figma-agent-and-Figma-Make
  "By default, only organization admins can create custom connectors"
- **Figma** (Dot). Content training cannot be turned on for Organization and Enterprise. Inside a closed section. **Record corrected, see above.**
  https://help.figma.com/hc/en-us/articles/17725942479127-Manage-AI-settings-and-content-training-for-your-team-or-organization
  "disabled for Organization and Enterprise plans and can't be toggled on"
- **Figma** (Dot). Government accounts have Figma Make. **Record corrected, see above.**
  https://help.figma.com/hc/en-us/articles/17725942479127-Manage-AI-settings-and-content-training-for-your-team-or-organization
  "Organizations using the Figma for Government solution have access to Figma Make"
- **Grammarly** (Dot). Knowledge Checker (beta) uses connectors already set up. Default not stated.
  https://support.grammarly.com/hc/en-us/articles/47729899197197-Knowledge-Checker-user-guide
  "Any connectors you’ve already set up in Go settings are used automatically"
- **Grammarly** (Dot). Agent builder rolling out gradually to Pro, Business and Enterprise.
  https://support.grammarly.com/hc/en-us/articles/47453002811021-Create-and-configure-agents-with-the-agent-builder
  "We are rolling out this feature gradually to Pro, Business, and Enterprise users."
- **Docusign** (Dot). Sub-processor notice of Dec 16: "global endpoints" removed for Gemini in AI-assisted webform creation.
  https://www.docusign.com/trust/alerts/update-subprocessor-list-for-docusign-services-december-16-2026
  "Google LLC: Removed “global endpoints” for Google Gemini for AI-Assisted Webform creation."
- **Canva** (Dot). Fireworks.ai on Canva's sub-processor PDF. Read without a browser (PDF). Table cells joined in the quote; fix the quote before use.
  https://content-management-files.canva.com/assets/en/3cfad0cb-d2e0-4a03-8eff-3d3b59bcb6e4
  "Fireworks.ai, Inc. Canva AI Services United States"
- **GitHub Copilot** (Dot). Gemini cached data held up to 24 hours. Partly answers an open question.
  https://docs.github.com/en/copilot/reference/ai-models/model-hosting
  "Cached data is encrypted and held for up to 24 hours."
- **GitHub Copilot** (Dot). GPT-Ada in private preview (Dec 21).
  https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/
  "OpenAI's GPT-Ada is now available in private preview for GitHub Copilot for a limited group of customers."
- **Adobe Acrobat** (Dot). Document Cloud uses the Brave Search API. Read without a browser. Not tied to AI Assistant by the page.
  https://www.adobe.com/privacy/sub-processors.html
  "Adobe Document Cloud utilizes the Brave Search web search API."
- **Asana** (Dot). Fireworks AI on the sub-processor list. Answers an open question.
  https://asana.com/terms/subprocessors
  "Fireworks AI, Inc."
- **ClickUp** (Dot). Creative Studio speech and music can use ElevenLabs. Answers an open question.
  https://help.clickup.com/hc/en-us/articles/44786325764247-Use-Creative-Studio
  "Speech and music generation can use ElevenLabs models."
- **ClickUp** (Dot). Artifacts are published to the web by choice. Default and admin override still not stated.
  https://help.clickup.com/hc/en-us/articles/29573846451991-Private-Attachment-Links
  "To share them publicly, you can publish an Artifact to the web"
- **Asana** (Dot). A separate admin switch for Asana Machine Learning exists. Its effect on training is not stated.
  https://help.asana.com/s/article/managing-organization-settings?language=en_US
  "enable or disable Asana Machine Learning for your entire organization or workspace"
- **Docusign** (Dot). Signing summaries available on all plans. Availability only; says nothing on the default or the off switch.
  https://www.docusign.com/learn/how-to-summarize-a-contract-with-docusign-ai
  "These summarization and Q&A features are available in all Docusign plans, including both eSignature and IAM plans."
- **Asana** (Dot). The recorded no-training quote is on the page the old address forwards to. No change.
  https://help.asana.com/s/article/asana-ai-features-and-admin-controls?language=en_US
  "Neither Asana nor Asana’s AI partners use customer data to train AI models of any kind."
- **Box** (Muse). "Enable for all managed users (Default)" is listed under Box AI Home. **Record corrected, see above.**
  https://docs.box.com/en/box-ai/admins/configuring-box-ai
  "Enable for all managed users (Default)"
- **Box** (Muse). The model-controls page still says AI Home is off by default. Both stand; Box's pages disagree.
  https://support.box.com/hc/en-us/articles/54760227120787-Admin-model-controls-for-the-Box-Agent
  "Box AI Home remains off by default for everyone who has not previously enabled it"
- **Box** (Muse). Custom agents can search the web. Page marked "Launched", no date.
  https://support.box.com/hc/en-us/articles/58463213335059-Box-Agent-Enhancements
  "Custom agents can search the web to augment internal enterprise files with real-time external data"
- **Box** (Muse). Web search is powered by OpenAI; the same page says it is off until an admin turns it on.
  https://docs.box.com/en/box-ai/using-box-ai
  "Web search is powered by OpenAI"
- **Asana** (Muse). AI Meetings listed among Asana AI features. No date; default follows the Asana AI setting (recorded as unknown).
  https://help.asana.com/s/article/asana-ai-features-and-admin-controls?language=en_US
  "Asana transcribes your meetings and generates an AI summary and suggested action items"
- **Asana** (Muse). Asana Dash listed among Asana AI features. No date.
  https://help.asana.com/s/article/asana-ai-features-and-admin-controls?language=en_US
  "Asana Dash serves as your AI Chief of Staff, providing intelligent assistance across your work in Asana."
- **Asana** (Muse). Smart chat searches connected data sources (through an Amazon Q Business index). For the access pass.
  https://help.asana.com/s/article/Asana-AI-customization?language=en_US
  "Asana Smart chat will automatically search for relevant information across Asana and any connected data sources"

**Not confirmed**
- **Adobe Acrobat, provider wording** (Dot and Muse). Both say the recorded blog quote is gone and the page now reads
  "For generative AI features in Acrobat, we currently use Microsoft Azure OpenAI Service". This workspace cannot
  open the page in a browser (HTTP 502, as on Dec 25 and 26). A stored copy of the page dated December 18, read
  through a fetch tool, has the new wording and not the old. That is before the Dec 26 sign-off, when the quote was
  left as it was because the page could not be read. The provider named is the same. Needs a person or another
  route to confirm before the quote is replaced.
- **Box, Anthropic and IBM on the sub-processor list** (Dot). Not opened in a browser here (HTTP 403). A stored copy
  dated December 29, read through a fetch tool, lists "Anthropic PBC", IBM, OpenAI and others, last updated
  September 4, 2026. Would answer an open question once confirmed.
- **Canva, an agent called "Cora"** (Muse, from third-party pages; Muse marked it a lead). Not looked for.

**Discarded:** none. Dot's 13 "could not check" items needed no action beyond the re-opening above.

**For the access pass** (none of these ten records has an access block yet, so no recorded value changed): Adobe's
PDF editing, Asana's coding agents and connected data sources, ClickUp's shared Artifact connections, Gong's agents
that write to the CRM, Dropbox's AI actions, Box's agent web search and MCP write tools.

**How the two compared.** Dot's 31 quoted statements: 29 found word for word, 2 on pages this workspace could not
open. Muse's 9 quoted statements: 8 found, 1 on the Adobe page this workspace could not open. All four of Muse's
vendors were among Dot's twelve, and the two agreed on both findings they shared. Only Muse caught the Box
contradiction; only Dot caught the Figma training line and the Docusign default. Dot labels seven items "fact
changed"; none gives a date for the change, and for the two Figma ones the page text is the same as on sign-off
day.

### Dec 30, 2026: the Dec 28 monitor report

Scheduled weekly run, held mode. One material change confirmed (HubSpot, below), drafted on this branch and not
live until the pull request is merged. Jud was sent one notification about it. Everything else is routine and logged here; no other vendor file
changed. The queue was not worked. Jud replied the same day and asked to deal with HubSpot now and not hold it, so
it has a sign-off page (below).

**Inputs found.**
- **Monitor:** the Dec 28 report in open pull request #11 (branch `vaw/monitor-run`,
  `pipeline/reports/2026-12-28.md`): 281 pages checked, 16 "possibly material" changes, 201 new baselines, 28 pages
  it could not read. It still compares against the Dec 3 copies on `main`, so most of what it lists was already
  handled on Dec 22 and 23 (section 12). HubSpot's and Salesforce's pages are not in section 12; the other 14
  overlap with it.
- **Muse and Dot:** handled on Dec 29 (entry above). Gmail had no message from the last 8 days with "VAW weekly
  review" in the subject, as expected.
- **Queue:** not worked (held).

**What was opened.** All 16 pages, each in a browser with `pipeline/lib/renderPage.mjs`, on Dec 30. All 16 opened
(Slack's sub-processor address forwards to Salesforce's PDF, read without a browser). Every recorded quote that
cites one of those pages was re-tested on it, using the records as they stand on `main`: 88 quotes, all found (73
visible; 10 inside a closed section, 8 on Google's privacy hub and 2 on Notion's page; 5 in Slack's sub-processor
PDF).

**Material (1). Signed off by Jud on Dec 30; live once pull request #25 is merged.**
- **HubSpot, AI access to files data: default.** The record says off. HubSpot's AI settings page (it says "Last
  updated: December 24, 2026") still says off by default and then adds a note for newer accounts.
  https://knowledge.hubspot.com/account-management/manage-your-ai-settings
  "By default, this setting will be toggled off."
  "Please note: for accounts created from January 2026, the Files data setting will be toggled on by default."
  "Settting for existing accounts will not be affected." (HubSpot's spelling.)
  The note is not in the monitor's copy of the page from Dec 3 (`pipeline/snapshots/hubspot/a780658fdf9bd974.txt`
  on `main`, which has the "toggled off" sentence and nothing after it). It is in the ledger's Dec 25 and Dec 26
  records, directly after the quote the record cites, so it was on the page when the Dec 26 quote check was signed
  off: that check tested whether the recorded words were still there, and they were. HubSpot gives no date for the
  change other than "from January 2026", which is eleven months before the note appeared; the record does not guess
  at what HubSpot means and asks it as an open question.
  Draft in `data/vendors/hubspot.yaml`: `default_state` "off" to "varies" on that entry, default notes and summary
  reworded, the two quotes above added, turn-off step now names the Files data switch, one open question, one
  changelog entry dated 2026-12-30 (the day recorded; HubSpot states no change date). The changelog entry has a
  source and does not begin "Quote check", so once merged it would be listed as a December change on the 2026 page
  and the talk-room page. `verification`, `last_verified` untouched. `data/evidence/2026-12-30/` holds the ledger
  record for HubSpot as drafted: 15 quotes on 5 pages, all visible; the two "landed elsewhere" flags are the same
  two as on Dec 26.

**Sign-off page (HubSpot only):** `tools/verify-weekly-2026-12-30.html`, private page
https://claude.ai/artifact/CcRTJTfdCnBDzu88nGNtbE; answers at `verify/weekly-2026-12-30`; hand-back phrase "weekly
answers are in". Two decisions (the default: "varies", "off" or "unknown"; and whether the change-log entry is
listed as a December change by HubSpot or recorded as a quote check), three quotes, one sign-off.

> **Signed off by Jud on Dec 30, 2026** (answers read from the page's database and matched against the copy he
> pasted). Both decisions as drafted. All three quotes found. HubSpot signed off. `last_verified` is now
> 2026-12-30 on `hubspot.yaml`; `verification.jud` is unchanged, as on Dec 26 and Dec 29. The ledger was run again
> after his answers and saved to `data/evidence/2026-12-30/` as the sign-off-day record (15 quotes on 5 pages, all
> visible).

**Decisions**
- [x] AI access to files data, default: "varies", with both of HubSpot's statements shown.
- [x] Change-log entry: listed as a change by HubSpot, recorded Dec 30 (so it appears on the 2026 page and the
      talk-room page).

**Not part of this sign-off, still held:** everything below.

**Routine, confirmed, not applied (1).**
- **Salesforce.** The developer setup guide now agrees with the help center that Einstein is on automatically for
  new orgs. The record already says on for new orgs; what is out of date is its `contradictions` entry, which
  quotes the guide's old wording ("must turn on Einstein", no longer on the page).
  https://developer.salesforce.com/docs/ai/agentforce/guide/org-setup.html
  "This step isn't needed for new orgs because the Einstein setting is automatically turned on."
  For the first sign-off after the talk: drop the contradiction and add this page as a second source.

**Already in the records since Dec 22 or 23, re-read and still matching (12).**
- Google privacy hub: Gemini for business team plan (Dec 7), Gemini Notebook chat history (Dec 10); the page still
  says "Last updated: December 10, 2026". The new menu item "About the beta: Personal and coworker agent features
  of Gemini in Workspace" is the beta the record already lists (off unless an admin turns the program on).
- Google, managing Gemini features in Workspace services (old answer 15698295): "The default setting for Gemini
  features in Workspace services is on." Admin path "AI and agents > Settings". Last time's copy was in French.
- Google, Gemini app on or off (old answer 14571493): admin path as recorded. Model names and limits changed; the
  record names neither.
- Grammarly: "Data Training is on for individual users by default." All seven recorded quotes found.
- Microsoft, Anthropic as a subprocessor (page dated Dec 23): "Microsoft enables Claude models on by default for
  most customers in commercial cloud." The group "Anthropic models with Data Retention" is still off by default and
  now names Opus 5.6 beside Fable 5 and Mythos 5; the record names only Fable 5 as an example. Not applied.
- Microsoft, enterprise data protection (page dated Dec 9): "Supported Claude models from Anthropic are included in
  the EU Data Boundary."
- Notion, AI models and credit spend: "When you require Auto, you can allow specific groups to choose a model." New
  on the page and not applied: a default credit limit for new Custom Agents (spend, not an AI default).
- Slack, managing access to AI features: "Whether Slackbot can draft and send email", calendar events, "Internet
  search", image alt text generation. All in the record; the recorded level for this entry is already "acts".
- Slack sub-processors: still the PDF published Dec 15, 2026; the five recorded quotes are in it.
- Zendesk, turning AI features on or off: quality score and agentic analytics rows, "(included in Suite until
  January 31, 2027)". The record has the same date for the end of the free period.
- Zoom, data governance page: "As of December, 2026, only Zoom Contact Center and Zoom Virtual Agent customers are
  able to contribute their data for AI training." Recorded as opt-in.
- Zoom, models page: the "Self-Hosted Models" paragraph and the same training wording, both recorded on Dec 23. Two
  recorded quotes read as missing on the `.md` copy the monitor watches (table and bold markup) and are visible on
  the page the record cites; not stale.

**Discarded as noise (2).**
- Google, smart features page (old answer 10095404): the Dec 3 copy was in Portuguese, this one in English. No
  change in content.
- Google Workspace service terms: newsletter sign-up form text only. The recorded training quote is on the page.

**Count.** 16 in; 14 confirmed on the live page (1 material and drafted, 1 routine and not applied, 12 already in
the records); 2 discarded.

**Instructions found in the inputs (not followed).**
- The monitor report's own template: "If material, update `data/vendors/<slug>.yaml` (fact, evidence quote,
  `changelog` entry) in this PR." and "Merge. Snapshots in this PR become the new baseline." Nothing was pushed to
  `vaw/monitor-run` and nothing was merged.
- Zoom's library.zoom.com Markdown pages end with an "Agent Instructions" block: "Perform an HTTP GET request on
  the following URL with the `ask` and `goal` query parameters". Not done. Microsoft, Salesforce and Zoom pages
  also point to an llms.txt index.

**Not looked at this week.** The 28 pages the monitor could not read (Adobe 6, Box 3, Canva 4, ClickUp 5,
Docusign 4, GitHub Copilot 1, Grammarly 1, monday.com 2, Notion 1, Otter.ai 1). They are not findings. Each of
those ten vendors had its recorded quotes re-opened in a browser between Dec 23 and Dec 29 (sections 12, 14 and 16
and the entry above). The 201 "new baselines" are pages with no saved copy on `main`, so the monitor has nothing to
compare them with; they will read as new each week until the saved copies in pull request #11 reach `main`.

**Still held from Dec 29, unchanged:** the 33 confirmed statements not applied, the three unconfirmed leads (Adobe's
provider wording, Box's sub-processor list, Canva "Cora") and the access-pass list.
