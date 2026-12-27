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

## Evidence ledger

`pipeline/evidence.mjs` is a separate tool from the weekly monitor. The monitor watches a few pages per vendor for
change. The ledger opens **every page a record cites** and keeps a dated record of whether each quoted sentence was on
it. It exists because of the Dec 25, 2026 audit (`VERIFY.md` section 15): when a quote stops matching, a saved copy
from sign-off day is the only way to tell "the vendor changed the page" from "our record was wrong."

```bash
npm run evidence                         # every vendor, written to data/evidence/<today>/
npm run evidence -- --only slack,zoom    # some vendors
npm run evidence:test                    # offline self-test
```

For each quote it writes, in `data/evidence/<date>/<vendor>.json`:

- `result`: `visible` (the exact words are in the text a reader sees), `collapsed` (on the page inside a closed
  section), `plain` (in the page as fetched without a browser), `near` (same letters, different spacing or capitals),
  `missing`, or `unreadable` (nothing is known).
- `before` and `after`: about 220 characters either side of the quote, as the page had them that day.
- `page_sha256`: a fingerprint of the page text, so a later run can say whether anything on the page changed.
- `page_dates`: any date the page or its help center states about itself (help-center created and edited dates,
  Microsoft's update stamp, the server's last-modified header, which for app-style sites is not the article's date).
- `landed_on`: where the browser ended up, if not the cited address.
- `flags`: citation faults. `locale_address`, `side_door_host`, `joined_cells`, `landed_elsewhere`,
  `in_closed_section`, `help_center_has_no_record`, `over_25_words`, `has_ellipsis`.

`SUMMARY.md` in the same folder has the totals and lists everything not found or flagged. The command exits with
status 2 when any quote is `missing` or `near`.

**How it identifies itself.** The monitor announces itself as a bot, and about a third of its pages refuse it. The
ledger loads each cited page once in a real browser with an ordinary browser identity, the way a person checking a
citation would, and obeys robots.txt. If the browser is refused it retries with a plain fetch as `VendorAIWatchBot`,
and last, where the `curl` command is installed, with curl under its own name (set `VAW_NO_CURL=1` to turn that off).
`read_with` in each record says which one worked. This is a choice Jud can change.

**What it is not.** It is not a sign-off. It says the words were at that address on that day. It cannot say the
quote supports the fact it is attached to, or that the page is the vendor's current statement.
