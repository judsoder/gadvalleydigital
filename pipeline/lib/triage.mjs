// Optional: ask a model whether a diff is a material AI-policy change.
// Works with any OpenAI-compatible chat endpoint: OpenAI, Gemini's OpenAI-compatible API,
// Anthropic's OpenAI SDK compatibility, or a local Qwen via Ollama / LM Studio.
//   LLM_BASE_URL  e.g. https://generativelanguage.googleapis.com/v1beta/openai  or  http://localhost:11434/v1
//   LLM_API_KEY   (may be blank for local models)
//   LLM_MODEL     e.g. gemini-2.5-flash, qwen3:14b

const CATEGORIES = [
  'new_ai_feature',
  'default_changed',
  'training_policy_changed',
  'model_provider_or_subprocessor_changed',
  'retention_changed',
  'plan_availability_changed',
  'admin_controls_changed',
  'other_material',
  'noise',
];

export const triageEnabled = () => Boolean(process.env.LLM_BASE_URL && process.env.LLM_MODEL);

export async function triage({ vendor, url, diff, currentRecord }) {
  if (!triageEnabled()) return null;
  const system = `You review changes to software vendors' public AI documentation for a tracker read by
founders and IT leads. Decide if a text diff is a MATERIAL change to: AI features, default on/off state, admin
controls, training on customer data, model providers/subprocessors, data retention, or plan availability.
Wording tweaks, navigation, formatting, unrelated product changes and date stamps are "noise".
Respond with JSON only: {"material": boolean, "category": one of ${JSON.stringify(CATEGORIES)},
"summary": "one plain-English sentence describing what changed", "affected_fields": [field names from the record],
"suggested_change": "how the tracker entry should change, or empty", "confidence": "high"|"medium"|"low"}.
Never invent facts not present in the diff.`;
  const user = `Vendor: ${vendor}\nPage: ${url}\n\nCurrent tracker record (YAML):\n${currentRecord.slice(0, 6000)}\n\nDiff (- removed, + added):\n${diff.slice(0, 12000)}`;

  const res = await fetch(`${process.env.LLM_BASE_URL.replace(/\/$/, '')}/chat/completions`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(process.env.LLM_API_KEY ? { authorization: `Bearer ${process.env.LLM_API_KEY}` } : {}),
    },
    body: JSON.stringify({
      model: process.env.LLM_MODEL,
      temperature: 0,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
    signal: AbortSignal.timeout(120_000),
  });
  if (!res.ok) return { error: `triage HTTP ${res.status}` };
  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content || '';
  const json = content.match(/\{[\s\S]*\}/)?.[0];
  try {
    const out = JSON.parse(json);
    if (!CATEGORIES.includes(out.category)) out.category = 'other_material';
    return out;
  } catch {
    return { error: 'triage returned unparseable output', raw: content.slice(0, 500) };
  }
}
