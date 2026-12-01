// Offline self-test: serves fake vendor pages and a fake OpenAI-compatible model locally,
// then runs the monitor three times (baseline → noise-only change → material change).
// Usage: node pipeline/test/selftest.mjs
import http from 'node:http';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const execFileP = promisify(execFile);
import { mkdtempSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';

const para = (s) => `<p>${s}</p>`;
const base = [
  'Acme AI features are included in paid plans.',
  'Admins can turn AI features off in Settings under AI controls at any time for the whole workspace.',
  'We never use customer data to train large language models, and our providers are contractually prohibited from doing so.',
  'AI summaries are stored for 30 days and then deleted from our systems automatically.',
  'Our model providers are listed on our subprocessor page, which we update before adding any new provider.',
];
let version = 'v1';
const page = () => {
  const lines = [...base];
  const updated = version === 'v1' ? 'Last updated: January 5, 2026' : 'Last updated: February 9, 2026';
  if (version === 'v3') lines[1] = 'AI features are now on by default for all new workspaces; admins can turn them off in Settings.';
  return `<html><body><nav>Home Pricing</nav><article><h1>Acme AI privacy</h1>${para(updated)}${lines.map(para).join('')}</article><footer>© 2026 Acme</footer></body></html>`;
};

const site = http.createServer((req, res) => {
  if (req.url === '/robots.txt') return res.end('User-agent: *\nDisallow: /private\n');
  res.setHeader('content-type', 'text/html');
  res.end(page());
}).listen(0);

const llm = http.createServer((req, res) => {
  let body = '';
  req.on('data', (c) => (body += c));
  req.on('end', () => {
    const material = body.includes('on by default');
    const content = JSON.stringify({
      material,
      category: material ? 'default_changed' : 'noise',
      summary: material ? 'AI features are now on by default for new workspaces.' : 'Date stamp only.',
      affected_fields: material ? ['ai_features[0].default_state'] : [],
      suggested_change: material ? 'Set default_state to on.' : '',
      confidence: 'high',
    });
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ choices: [{ message: { content } }] }));
  });
}).listen(0);

await new Promise((r) => setTimeout(r, 200));
const sitePort = site.address().port;
const work = mkdtempSync(path.join(tmpdir(), 'vaw-'));
const registry = path.join(work, 'registry.json');
writeFileSync(registry, JSON.stringify([
  { slug: 'acme', vendor: 'Acme', url: `http://localhost:${sitePort}/ai-privacy`, record: 'vendor: Acme' },
  { slug: 'acme', vendor: 'Acme', url: `http://localhost:${sitePort}/private/terms`, record: 'vendor: Acme' },
]));

// Must be async: a synchronous child would block this process's fake servers.
const run = async () => (await execFileP('node', ['pipeline/run.mjs', '--registry', registry, '--snapshots', path.join(work, 'snaps'), '--reports', path.join(work, 'reports')], {
  env: { ...process.env, MONITOR_DELAY_MS: '0', LLM_BASE_URL: `http://localhost:${llm.address().port}/v1`, LLM_MODEL: 'fake', LLM_API_KEY: '' },
  encoding: 'utf8',
})).stdout;

const r1 = await run();
assert.match(r1, /baseline saved/);
assert.match(r1, /blocked by robots\.txt/);

version = 'v2'; // only the "Last updated" line changes → normalized away
const r2 = await run();
assert.match(r2, /= acme/, 'date-only change should be treated as unchanged');

version = 'v3'; // default flips to on
const r3 = await run();
assert.match(r3, /△ acme/);
const report = readFileSync(path.join(work, 'reports', readdirSync(path.join(work, 'reports'))[0]), 'utf8');
assert.match(report, /Possibly material changes/);
assert.match(report, /now on by default/);
assert.match(report, /Couldn't read/);

console.log('selftest passed\n---- sample report ----\n' + report.slice(0, 1800));
site.close();
llm.close();
