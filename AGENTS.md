# Working agreement for AI agents in this repo

Two agents work here: **Antigravity (Gemini)** builds the main Gad Valley Digital site; **Claude (Claude Code)**
builds and maintains Vendor AI Watch. Jud approves everything that goes live.

## Stack (don't change without Jud's OK)
- Astro, static output (`npm run build` → `dist/`), hosted on Cloudflare Workers (static assets, `wrangler.jsonc`).
- No server runtime, no client framework unless a page truly needs one. Plain CSS in `src/layouts/Base.astro` (global
  styles) or component `<style>` blocks.

## Who owns what
| Area | Owner | Others may… |
|---|---|---|
| `src/pages/index.astro` and all other non-Vendor-AI-Watch pages | Antigravity | — |
| `src/layouts/Base.astro` (header, footer, global CSS) | Antigravity | Claude may make small fixes; keep the footer disclaimer |
| `src/pages/vendor-ai-watch/**` | Claude | Antigravity may restyle via shared CSS, not edit content or logic |
| `data/vendors/**`, `src/content.config.ts`, `src/lib/vendors.ts` | Claude | Read only |
| `SPEC.md`, `VERIFY.md` | Claude | Gemini reviews and comments; Jud decides |

## Workflow
- Never commit directly to `main`. Work on a branch (`site/...` for Antigravity, `vaw/...` for Claude) and open a pull
  request. Jud merges.
- `npm run build` must pass before opening a PR. The build validates vendor data and fails on bad evidence.
- Preview builds of non-`main` branches show drafts automatically; `main` never does. Never add `SHOW_DRAFTS` as a Cloudflare build variable.

## Content guardrails (public copy)
- Jud is **not a practicing attorney**. Don't write "passed the NY Bar," don't offer contract redlines or legal advice.
  Use "JD, Columbia Law School" and "flag high-risk AI terms for your counsel to review."
- No invented statistics or testimonials. Claims need a source or must be Jud's own experience.
- Vendor AI Watch describes what vendors say, as of a date, with links; never "safe" or "compliant" verdicts.
