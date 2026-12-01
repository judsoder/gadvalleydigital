# Pilot verification (for Jud)

Claude and Gemini researched all five vendors separately, then Claude compared the results field by field and
re-checked every disagreement it could against the vendor's own pages. **What's left for you is short.**

In the YAML files, each quote is marked: `confirmed: true` means Claude re-read the vendor's page and found the
wording; `found_by: "gemini"` without `confirmed` means only Gemini has seen it.

When a vendor is done, set `verification.jud` and `last_verified` to today's date in its file. That's what
publishes it.

---

## 1. Decisions only you can make (about 10 minutes)

- [ ] **Zoom default.** Claude says "off" (Zoom's 2023 launch statement, plus a 2026 Zoom community answer). Gemini says
      "unknown" (no current official statement). Options: (a) show "Off by default (Zoom, 2023)," (b) show "Not stated,"
      or (c) ask Zoom support. This changes the public table.
- [ ] **Microsoft, Dec 9 change.** A Message Center notice (MC1546438, seen only on a third-party mirror) says Claude
      models will be **on by default for EU/EFTA tenants on Dec 9, 2026**; the UK reportedly gets the same. The page
      currently shows it as "reported, not yet confirmed." Keep it, or hold it until Microsoft's Learn page reflects it?
      (It's timely. It could be the launch post.)
- [ ] **Microsoft product names.** Microsoft renamed "Microsoft 365 Copilot" to "Microsoft Copilot" and "Microsoft 365
      Copilot Chat" to "Microsoft Copilot Chat." The page uses the new names. OK?
- [ ] **Notion default.** Gemini says "on" for Business/Enterprise (bundled); Claude had "unknown." Both agree there's no
      documented master off switch. Now set to "on," with that caveat. OK?

## 2. Gemini-only quotes to spot-check (9 total, one click each)

Microsoft
- [ ] E7 includes Copilot → learn.microsoft.com/en-us/copilot/microsoft-365/licensing
- [ ] Copilot data "retained indefinitely by default" → learn.microsoft.com/en-us/copilot/microsoft-365/privacy-compliance (wouldn't load for Claude)
- [ ] Teams meeting Copilot policy options → learn.microsoft.com/en-us/microsoftteams/manage-copilot-meetings

Slack
- [ ] Summaries and huddle notes on all paid plans → slack.com/help/articles/33498045392659
- [ ] Advanced AI in new Business+/Enterprise+ → same page
- [ ] Google Vertex AI added early 2026 → slack.engineering/slack-ai-the-path-to-multi-cloud/

Google
- [ ] Gemini Notebook admin path → support.google.com/a/answer/15077274
- [ ] Service terms: no training on Customer Data → workspace.google.com/terms/service-terms/
- [ ] Gemini app history saved 18 months by default → support.google.com/a/answer/14620100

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
