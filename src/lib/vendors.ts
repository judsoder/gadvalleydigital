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

// Access facts have their own human sign-off. Until it is set they show only where drafts show.
export const accessVerified = (v: Vendor) => Boolean(v.access_verification.jud);
export const showAccess = (v: Vendor) => SHOW_DRAFTS || accessVerified(v);
export const hasAccess = (v: Vendor) => v.ai_features.some((f) => f.access);

export type Access = NonNullable<Vendor['ai_features'][number]['access']>;

// The three things security teams ask about together. This is a prompt to look closer, never a verdict.
export const accessSignals = (a: Access) => ({
  reads: a.reach.scope === 'user' || a.reach.scope === 'assigned',
  outside: a.outside_inputs.status === 'yes',
  // Acting is what counts. A read-only connection widens reach; it is shown but does not trip the label.
  acts: a.actions.level === 'acts',
});

export const latestChange = (v: Vendor) =>
  v.changelog.map((c) => c.date).sort().at(-1) ?? v.last_verified ?? null;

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
  reach: {
    supplied: 'Only what the user gives it',
    user: 'What the signed-in user can already open',
    assigned: 'What an admin assigns to it',
    unknown: 'Not stated',
  },
  outside: { yes: 'Yes', no: 'No', unknown: 'Not stated' },
  actions: {
    answers: 'Answers only',
    drafts: 'Drafts for a person to use',
    acts: 'Can take actions',
    unknown: 'Not stated',
  },
  connections: { yes: 'Yes', no: 'No', unknown: 'Not stated' },
  authorised: { admin: 'Admin', user: 'Each user', both: 'Admin + users', unknown: 'Not stated' },
} as const;
