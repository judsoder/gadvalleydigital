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
  found_by: z.enum(['claude', 'gemini', 'jud']).default('claude'),
  confirmed: z.boolean().default(false),
});

const incident = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  title: z.string(),
  summary: z.string(),
  url: z.string().url(),
});

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD');

const feature = z.object({
  name: z.string(),
  what_it_does: z.string(),
  plans: z.string(),
  default_state: z.enum(['on', 'off', 'varies', 'unknown']),
  default_notes: z.string().default(''),
  controlled_by: z.enum(['admin', 'user', 'both', 'unknown']),
  how_to_turn_off: z.string(),
  evidence: z.array(evidence).default([]),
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

export const collections = { vendors };
