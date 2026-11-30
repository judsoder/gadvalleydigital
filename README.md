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
when the `SHOW_DRAFTS=true` environment variable is set. On Vercel, set it for **Preview** deployments only.

## Deploy (Vercel)

Import the repo in Vercel (framework: Astro, build `npm run build`, output `dist`). Add the environment variable
`SHOW_DRAFTS=true` scoped to Preview. Point gadvalleydigital.com at the project when ready.
