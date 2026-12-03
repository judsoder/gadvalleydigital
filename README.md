# gadvalleydigital.com

Company site for Gad Valley Digital, including **Vendor AI Watch** (`/vendor-ai-watch`), a sourced, human-verified tracker of AI features in common business software.

- **Spec:** [SPEC.md](SPEC.md)
- **Pilot verification checklist:** [VERIFY.md](VERIFY.md)
- **Vendor data:** `data/vendors/*.yaml`, one file per vendor, validated at build time by `src/content.config.ts`

## Run locally

```bash
npm install
SHOW_DRAFTS=true npm run dev     # shows unverified drafts with a banner
npm run build                    # production build: verified vendors only
```

## Publishing rule

A vendor appears on the production site only when `verification.jud` is set in its YAML. Drafts are visible
locally with `SHOW_DRAFTS=true`, and automatically on Cloudflare preview builds of any branch other than `main`.

## Deploy (Cloudflare Workers Builds)

The site is fully static. Cloudflare Workers Builds runs `npm run build` and deploys `dist/` as static assets using
`wrangler.jsonc` (the Worker name there must match the dashboard: `gadvalleydigital`). Pushes to `main` deploy
production; other branches get preview versions, which show drafts because Cloudflare sets `WORKERS_CI_BRANCH`.
**Do not add `SHOW_DRAFTS` as a Cloudflare build variable**: build variables apply to every branch, production included.
`main` builds ignore it anyway as a safeguard. How this joins the main gadvalleydigital.com
site depends on how that site is built (same project vs. separate project routed at `/vendor-ai-watch`).
