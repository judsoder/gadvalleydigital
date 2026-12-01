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
when the `SHOW_DRAFTS=true` environment variable is set. Set it for **preview** deployments only.

## Deploy (Cloudflare Pages)

The site is fully static, so it runs on Cloudflare Pages with no adapter: framework preset Astro, build command
`npm run build`, output directory `dist`. Add `SHOW_DRAFTS=true` under the **Preview** environment variables only, so
branch previews show drafts and production shows verified vendors only. How this joins the main gadvalleydigital.com
site depends on how that site is built (same project vs. separate project routed at `/vendor-ai-watch`).
