# Vendor AI Watch monitor

Every Monday, GitHub Actions fetches each page listed in the vendors' `pages_to_monitor`, compares it with last week's
saved text, and, if anything changed, opens a pull request containing a review report plus the updated snapshots.
Nothing reaches the live site until a person updates the vendor's YAML and merges.

```
data/vendors/*.yaml (pages_to_monitor)
        │
        ▼
 fetch politely ──► extract main text ──► compare with snapshot ──► (optional) model triage
 (robots.txt,        (strips nav, dates,     (ignores tiny diffs)      material vs. noise
  headless fallback)  cookie banners)
        │
        ▼
 pipeline/reports/YYYY-MM-DD.md + snapshots  ──►  pull request "Vendor AI Watch: weekly check"
                                                      │
                              Gemini reviews against source; Jud updates YAML and merges
```

## One-time setup (Jud, ~5 minutes)

1. **Let Actions open pull requests:** GitHub repo → Settings → Actions → General → Workflow permissions → select
   "Read and write permissions" and tick "Allow GitHub Actions to create and approve pull requests."
2. **First run:** Actions tab → "Vendor AI Watch weekly monitor" → Run workflow. The first run saves a baseline for every
   page and opens a PR. Merge it; from then on only changes show up.
3. **Optional, model triage** (pre-sorts noise from material changes). Add three repository secrets
   (Settings → Secrets and variables → Actions):
   - `LLM_BASE_URL`: any OpenAI-compatible endpoint, e.g. Gemini's
     `https://generativelanguage.googleapis.com/v1beta/openai`
   - `LLM_API_KEY`: the API key for that endpoint
   - `LLM_MODEL`: e.g. a fast, cheap Gemini Flash model
   Without these, every change is listed for human review, which is fine at this size.

## Running it yourself

```bash
npm run monitor                      # all vendors (writes snapshots + report)
npm run monitor -- --only slack      # one vendor
npm run monitor -- --dry-run         # look, don't write
npm run monitor:test                 # offline self-test with fake pages and a fake model
```

**Local Qwen option:** GitHub can't reach a model on your Mac mini. To use Qwen instead of an API key, run the monitor on
the Mac mini on a weekly schedule with `LLM_BASE_URL=http://localhost:11434/v1 LLM_MODEL=<your qwen model>` (Ollama) and
push the branch. That's a later optimization.

## Notes

- **Snapshots are private working copies** of vendor pages, used only for comparison. They must stay in a private repo.
  Public pages only ever show paraphrased summaries and short quotes.
- Pages that fail (blocked, JavaScript-only even with the browser fallback) are listed under "Couldn't read" in each
  report. Check them by hand monthly.
- The monitor only watches listed pages. Vendors often announce AI features in blog posts first. That's the job of the
  weekly Muse scan, which reports to Jud separately.
