import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every factual claim carries a source on the vendor's own site plus a short verbatim quote.
const evidence = z.object({
  url: z.string().url(),
  quote: z
    .string()
    .min(1)
    .refine((q) => q.trim().split(/\s+/).length <= 30, 'Evidence quotes must be short (≈25 words max)')
    .refine((q) => !q.includes('...') && !q.includes('…'), 'Quotes must be verbatim (no ellipses)'),
  // Who found it, and whether Claude re-fetched the page and confirmed the wording.
  found_by: z.enum(['claude', 'gemini', 'jud', 'muse', 'dot']).default('claude'),
  confirmed: z.boolean().default(false),
});

const incident = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  title: z.string(),
  summary: z.string(),
  url: z.string().url(),
});

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD');

// Access facts (the "AI access register" layer): what a feature can reach, what outside content it reads,
// what it can do, and what it can connect to. Same evidence rules as everything else. A value other than
// "unknown" must carry at least one source.
const sourced = <T extends z.ZodRawShape>(shape: T, isKnown: (v: any) => boolean) =>
  z
    .object({ ...shape, summary: z.string().min(1), evidence: z.array(evidence).default([]) })
    .refine((v) => !isKnown(v) || v.evidence.length > 0, 'A stated access fact needs at least one source');

const access = z.object({
  // supplied: only what the user hands it. user: what the signed-in user can already open.
  // assigned: what an admin grants the feature or its agent.
  reach: sourced({ scope: z.enum(['supplied', 'user', 'assigned', 'unknown']) }, (v) => v.scope !== 'unknown'),
  // Content people outside the organization can write: web pages, inbound email, shared files, customer tickets.
  outside_inputs: sourced({ status: z.enum(['yes', 'no', 'unknown']) }, (v) => v.status !== 'unknown'),
  // answers: read-only. drafts: makes content a person sends or saves. acts: can change records or send things.
  actions: sourced({ level: z.enum(['answers', 'drafts', 'acts', 'unknown']) }, (v) => v.level !== 'unknown'),
  // Third-party apps, agents or MCP servers it can link to, and who can authorise that.
  connections: sourced(
    {
      status: z.enum(['yes', 'no', 'unknown']),
      authorised_by: z.enum(['admin', 'user', 'both', 'unknown']).default('unknown'),
    },
    (v) => v.status !== 'unknown',
  ),
});

const feature = z.object({
  name: z.string(),
  what_it_does: z.string(),
  plans: z.string(),
  default_state: z.enum(['on', 'off', 'varies', 'unknown']),
  default_notes: z.string().default(''),
  controlled_by: z.enum(['admin', 'user', 'both', 'unknown']),
  how_to_turn_off: z.string(),
  evidence: z.array(evidence).default([]),
  access: access.optional(),
});

const vendors = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './data/vendors' }),
  schema: z.object({
    vendor: z.string(),
    slug: z.string(),
    category: z.string(),
    website: z.string().url(),
    last_verified: date.nullable(),
    verification: z.object({
      claude: date.nullable(),
      gemini: date.nullable(),
      jud: date.nullable(), // nothing is publicly listed until this is set
    }),
    // Separate sign-off for the access facts, so adding them never unpublishes a verified vendor page.
    // Access facts are public only once access_verification.jud is set.
    access_verification: z
      .object({ claude: date.nullable(), gemini: date.nullable(), jud: date.nullable() })
      .default({ claude: null, gemini: null, jud: null }),
    summary: z.string(),
    ai_features: z.array(feature).min(1),
    training_on_customer_data: z.object({
      status: z.enum(['no', 'yes', 'opt_out', 'opt_in', 'varies', 'unclear']),
      summary: z.string(),
      evidence: z.array(evidence).default([]),
    }),
    model_providers: z.object({
      disclosed: z.enum(['yes', 'no', 'partial']),
      providers: z.array(z.string()).default([]),
      evidence: z.array(evidence).default([]),
    }),
    ai_data_retention: z.object({
      summary: z.string(),
      evidence: z.array(evidence).default([]),
    }),
    subprocessor_list_url: z.string().default(''),
    ai_terms_url: z.string().default(''),
    pages_to_monitor: z.array(z.string().url()).default([]),
    contradictions: z.array(z.string()).default([]),
    incidents: z.array(incident).default([]),
    upcoming_changes: z
      .array(z.object({ date, change: z.string(), url: z.string().url(), confirmed: z.boolean().default(false) }))
      .default([]),
    open_questions: z.array(z.string()).default([]),
    changelog: z
      .array(z.object({ date, change: z.string(), sources: z.array(z.string()).default([]) }))
      .default([]),
  }),
});

// One file per quote check: how many sourced quotes still matched their page, and why the rest did not.
const checkRow = z
  .object({
    slug: z.string(),
    tested: z.number().int().nonnegative(),
    stale: z.number().int().nonnegative(),
    fact_changed: z.number().int().nonnegative(),
    source_gone: z.number().int().nonnegative(),
    reworded_or_moved: z.number().int().nonnegative(),
  })
  .refine((r) => r.stale <= r.tested, 'stale cannot exceed tested')
  .refine((r) => r.fact_changed + r.source_gone + r.reworded_or_moved === r.stale, 'the three buckets must add up to stale');

const checks = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './data/checks' }),
  schema: z.object({
    date,
    verified_from: date.optional(),
    verified_to: date.optional(),
    note: z.string().default(''),
    // Why the stale quotes did not match, traced after the check (VERIFY.md section 15). Must add up to the stale total.
    causes: z
      .object({
        changed_after: z.number().int().nonnegative(), // a dated record shows the page changed after sign-off
        ours_from_start: z.number().int().nonnegative(), // a dated record shows it did not match on sign-off day
        opened_unproven: z.number().int().nonnegative(), // a person opened the address on sign-off day; no saved copy
        unknown: z.number().int().nonnegative(), // no dated record either way
      })
      .optional(),
    vendors: z.array(checkRow).min(1),
  }).refine(
    (c) => !c.causes || c.causes.changed_after + c.causes.ours_from_start + c.causes.opened_unproven + c.causes.unknown === c.vendors.reduce((n, r) => n + r.stale, 0),
    'causes must add up to the stale total',
  ),
});

// A year of dated vendor changes, each with a source quote. Shown publicly only after a person signs off.
const timeline = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './data/timeline' }),
  schema: z.object({
    year: z.number().int(),
    verification: z.object({
      claude: date.nullable(),
      jud: date.nullable(),
      // How many entries the person signing off opened themselves. The page says so.
      jud_sample: z.number().int().nonnegative().optional(),
    }),
    note: z.string().default(''),
    events: z.array(
      z.object({
        date,
        precision: z.enum(['day', 'week', 'month']).default('day'),
        vendor: z.string(),
        kind: z.enum(['default_changed', 'feature_added', 'terms_changed', 'provider_changed', 'can_act', 'control_changed', 'renamed', 'pricing_changed']),
        change: z.string().min(1),
        url: z.string().url(),
        quote: z
          .string()
          .min(1)
          .refine((q) => q.trim().split(/\s+/).length <= 30, 'Evidence quotes must be short (≈25 words max)')
          .refine((q) => !q.includes('...') && !q.includes('…'), 'Quotes must be verbatim (no ellipses)'),
        where: z.string().default(''),
        date_evidence: z.string().default(''),
        date_url: z.string().url().optional(),
        // The quote and the date text were both found on the cited page in a browser.
        checked: z.boolean().default(false),
      }),
    ),
  }),
});

export const collections = { vendors, checks, timeline };
