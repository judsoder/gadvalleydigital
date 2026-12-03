import { getCollection, type CollectionEntry } from 'astro:content';

export type Vendor = CollectionEntry<'vendors'>['data'];

// Drafts (no human sign-off yet) only appear when SHOW_DRAFTS=true,
// e.g. locally and on Cloudflare preview builds. Production lists verified vendors only.
// On Cloudflare Workers Builds, preview builds of any branch other than main show drafts
// automatically (WORKERS_CI_BRANCH is set by Cloudflare). Production (main) never does.
const CI_BRANCH = import.meta.env.WORKERS_CI_BRANCH;
export const SHOW_DRAFTS =
  CI_BRANCH === 'main' ? false : import.meta.env.SHOW_DRAFTS === 'true' || Boolean(CI_BRANCH);

export const isVerified = (v: Vendor) => Boolean(v.verification.jud);

export async function getVendors(): Promise<Vendor[]> {
  const all = (await getCollection('vendors')).map((e) => e.data);
  return all
    .filter((v) => SHOW_DRAFTS || isVerified(v))
    .sort((a, b) => a.vendor.localeCompare(b.vendor));
}

export const defaultSummary = (v: Vendor): 'on' | 'off' | 'mixed' | 'unknown' => {
  const states = new Set(v.ai_features.map((f) => f.default_state));
  if (states.has('on')) return states.size === 1 ? 'on' : 'mixed';
  if (states.size === 1 && states.has('off')) return 'off';
  if (states.has('varies') || states.has('off')) return 'mixed';
  return 'unknown';
};

export const label = {
  default: { on: 'On by default', off: 'Off by default', mixed: 'Some on by default', unknown: 'Not stated' },
  state: { on: 'On', off: 'Off', varies: 'Varies', unknown: 'Not stated' },
  control: { admin: 'Admin', user: 'Each user', both: 'Admin + users', unknown: 'Not stated' },
  training: {
    no: 'No',
    yes: 'Yes',
    opt_out: 'Yes, unless you opt out',
    opt_in: 'No, unless you opt in',
    varies: 'Depends on feature',
    unclear: 'Unclear',
  },
  disclosed: { yes: 'Disclosed', no: 'Not disclosed', partial: 'Partly disclosed' },
} as const;
