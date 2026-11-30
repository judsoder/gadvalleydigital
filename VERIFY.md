# Pilot verification checklist (for Jud)

**How to use this:** don't re-research everything. Once Gemini's independent YAML is back, Claude will add a
"Disagreements" section at the top of this file. Check those first. Then work through the high-impact claims
below, the ones that drive the public table. Each needs one click to the vendor's page and a yes/no.
When a vendor is done, set `verification.jud` and `last_verified` to the date in its YAML file.

Evidence quotes were captured with a web-reading tool. Confirm that the wording actually appears on the page,
not just that the meaning matches.

---

## Google Workspace — `data/vendors/google-workspace.yaml`
- [ ] Gemini features in Workspace apps are **on by default** → support.google.com/a/answer/15698295
- [ ] Gemini add-ons no longer sold; included in Business and Enterprise editions → support.google.com/a/answer/14571493
- [ ] Gemini app available by default to licensed users over 18 → same page
- [ ] No training on Workspace data without permission → Generative AI Privacy Hub
- [ ] Retention: 90 days–indefinite (Workspace) / up to 36 months (Gemini app) → Privacy Hub table
- [ ] **Resolve:** can Business-edition admins turn Gemini off app by app? (the per-service control page lists Enterprise editions only)

## Microsoft 365 — `data/vendors/microsoft-365.yaml`
- [ ] Copilot Chat is **pinned by default** for most eligible users, and unpinning doesn't fully remove access → learn.microsoft.com/copilot/manage
- [ ] Copilot Chat is no extra cost for eligible Entra users → same page
- [ ] Web search (Bing) is on by default unless the policy is configured → same page
- [ ] Prompts, responses and Graph data aren't used to train foundation LLMs → Copilot privacy page
- [ ] Anthropic models are a subprocessor, opt-in by admin, outside the EU Data Boundary → Copilot privacy page
- [ ] **Decide:** product names. Microsoft renamed "Microsoft 365 Copilot" to "Microsoft Copilot." Do we lead with the new names, the old ones, or both?

## Slack — `data/vendors/slack.yaml`
- [ ] AI features included in paid plans; admins can turn each one off → slack.com/trust/ai-principles + help article 28244420881555
- [ ] "Always allow access to new AI features" setting exists (new features may auto-enable) → help article
- [ ] Customer data never used to train LLMs → AI principles
- [ ] Predictive ML: workspaces aren't opted out by default; opt-out by contacting Slack → privacy principles + Slack blog
- [ ] **Resolve the contradiction:** privacy principles (customer data analyzed for global ML models) vs help article (reportedly says no customer data used for global model training). Which wording does each page actually use today?
- [ ] **Resolve:** are core AI features on by default for new paid workspaces?

## Zoom — `data/vendors/zoom.yaml`
- [ ] Included at no extra cost with paid Zoom Workplace accounts → news.zoom.com/zoom-agentic-ai
- [ ] Admins control it at the account and group level → Zoom IT leader's guide (preview.zoom.com)
- [ ] No training on communications-like customer content → AI whitepaper
- [ ] Models: Zoom-hosted + Anthropic + OpenAI (+ Google Gemini per the documentation library) → library.zoom.com
- [ ] ZMO option keeps data away from third-party models → AI whitepaper
- [ ] **Resolve:** is AI Companion still **off by default** for new accounts? Only a 2023 statement was found. This is the most important open item for Zoom, because it changes the public table.

## Notion — `data/vendors/notion.yaml`
- [ ] Notion AI available on Business and Enterprise; limited trial on Free/Plus → notion.com/help/notion-ai-faqs
- [ ] Not used for training by default; AI LEAP is opt-in → security practices + AI safety pages
- [ ] Premium models off by default since Sept 10, 2026 → manage-ai-models page
- [ ] Most models zero-retention; Free/Plus/Business providers retain 30 days or fewer → security practices page
- [ ] **Resolve:** is Notion AI on by default for Business workspaces, and can owners fully disable it?

---

## Disagreements with Gemini
_(Claude fills this in after Gemini's YAML comes back.)_
