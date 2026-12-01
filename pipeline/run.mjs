#!/usr/bin/env node
// Vendor AI Watch weekly monitor.
// Fetches every page in each vendor's `pages_to_monitor`, compares it with the last saved snapshot,
// optionally asks a model to triage the differences, and writes a review report.
//
// Usage:
//   node pipeline/run.mjs                  # all vendors
//   node pipeline/run.mjs --only slack     # one vendor
//   node pipeline/run.mjs --dry-run        # don't write snapshots or report
//   node pipeline/run.mjs --registry f.json --snapshots dir --reports dir   # (used by tests)

import { readFile, writeFile, mkdir, readdir, appendFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { createTwoFilesPatch } from 'diff';
import { fetchPage } from './lib/fetchPage.mjs';
import { triage, triageEnabled } from './lib/triage.mjs';

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const VENDOR_DIR = path.join(ROOT, 'data/vendors');
const SNAP_DIR = path.resolve(opt('snapshots', path.join(ROOT, 'pipeline/snapshots')));
const REPORT_DIR = path.resolve(opt('reports', path.join(ROOT, 'pipeline/reports')));
const ONLY = opt('only', null);
const DRY = flag('dry-run');
const DELAY_MS = Number(process.env.MONITOR_DELAY_MS ?? 2500); // be polite between requests
const MIN_CHANGED_CHARS = 40; // ignore trivially small diffs

const sha = (s) => createHash('sha256').update(s).digest('hex');
const today = new Date().toISOString().slice(0, 10);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function loadRegistry() {
  const custom = opt('registry', null);
  if (custom) return JSON.parse(await readFile(custom, 'utf8'));
  const files = (await readdir(VENDOR_DIR)).filter((f) => f.endsWith('.yaml'));
  const out = [];
  for (const f of files) {
    const raw = await readFile(path.join(VENDOR_DIR, f), 'utf8');
    const v = parseYaml(raw);
    if (ONLY && v.slug !== ONLY) continue;
    for (const url of v.pages_to_monitor || []) out.push({ slug: v.slug, vendor: v.vendor, url, record: raw });
  }
  return out;
}

function changedText(patch) {
  return patch
    .split('\n')
    .filter((l) => (l.startsWith('+') || l.startsWith('-')) && !l.startsWith('+++') && !l.startsWith('---'))
    .join('\n');
}

async function main() {
  const pages = await loadRegistry();
  const indexPath = path.join(SNAP_DIR, 'index.json');
  const index = existsSync(indexPath) ? JSON.parse(await readFile(indexPath, 'utf8')) : {};
  const results = { changed: [], baseline: [], unchanged: 0, failed: [] };

  for (const [i, p] of pages.entries()) {
    if (i > 0) await sleep(DELAY_MS);
    const key = sha(p.url).slice(0, 16);
    const file = path.join(SNAP_DIR, p.slug, `${key}.txt`);
    const prev = index[p.url];
    const res = await fetchPage(p.url);
    const now = new Date().toISOString();

    if (!res.ok) {
      results.failed.push({ ...p, error: res.error, status: res.status });
      index[p.url] = { ...(prev || {}), slug: p.slug, file: path.relative(SNAP_DIR, file), lastAttempt: now, lastError: res.error };
      console.log(`✗ ${p.slug}  ${p.url}  (${res.error})`);
      continue;
    }

    const hash = sha(res.text);
    if (!prev?.hash || !existsSync(file)) {
      results.baseline.push(p);
      console.log(`• ${p.slug}  ${p.url}  (baseline saved, ${res.method})`);
    } else if (prev.hash === hash) {
      results.unchanged++;
      console.log(`= ${p.slug}  ${p.url}`);
    } else {
      const oldText = await readFile(file, 'utf8');
      const patch = createTwoFilesPatch('previous', 'current', oldText, res.text + '\n', prev.lastChanged || prev.firstSeen || '', now, { context: 2 });
      const delta = changedText(patch);
      if (delta.replace(/[+\-\s]/g, '').length < MIN_CHANGED_CHARS) {
        results.unchanged++;
        console.log(`≈ ${p.slug}  ${p.url}  (tiny change ignored)`);
      } else {
        const t = await triage({ vendor: p.vendor, url: p.url, diff: patch, currentRecord: p.record || '' });
        results.changed.push({ ...p, patch, triage: t });
        console.log(`△ ${p.slug}  ${p.url}  ${t?.material === false ? '(model: noise)' : ''}`);
      }
    }

    if (!DRY) {
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, res.text + '\n');
    }
    index[p.url] = {
      slug: p.slug,
      file: path.relative(SNAP_DIR, file),
      hash,
      firstSeen: prev?.firstSeen || now,
      lastChanged: !prev?.hash || prev.hash !== hash ? now : prev.lastChanged,
      lastChecked: now,
      method: res.method,
    };
  }

  const report = renderReport(results, pages.length);
  if (!DRY) {
    await mkdir(SNAP_DIR, { recursive: true });
    await writeFile(indexPath, JSON.stringify(index, null, 2) + '\n');
    await mkdir(REPORT_DIR, { recursive: true });
    await writeFile(path.join(REPORT_DIR, `${today}.md`), report);
  }

  const material = results.changed.filter((c) => c.triage?.material !== false);
  console.log(`\n${pages.length} pages · ${results.changed.length} changed (${material.length} possibly material) · ${results.baseline.length} new baselines · ${results.failed.length} failed`);

  // Tell GitHub Actions whether to open a PR.
  if (process.env.GITHUB_OUTPUT) {
    const needsReview = results.changed.length > 0 || results.baseline.length > 0 || results.failed.length > 0;
    await appendFile(process.env.GITHUB_OUTPUT, `needs_review=${needsReview}\nreport=pipeline/reports/${today}.md\nmaterial_count=${material.length}\n`);
  }
}

function renderReport(r, total) {
  const material = r.changed.filter((c) => c.triage?.material !== false);
  const noise = r.changed.filter((c) => c.triage?.material === false);
  const lines = [
    `# Vendor AI Watch monitor — ${today}`,
    '',
    `Checked **${total}** pages. **${material.length}** possibly material change(s), ${noise.length} judged noise, ${r.baseline.length} new baseline(s), ${r.failed.length} page(s) couldn't be read, ${r.unchanged} unchanged.`,
    '',
    triageEnabled() ? '_Changes were pre-sorted by a model. Verify every item against the source before editing vendor data._' : '_No model triage configured (LLM_BASE_URL / LLM_MODEL unset); every change is listed for human review._',
    '',
    '## How to review',
    '1. For each change below, open the page and confirm the change.',
    '2. If material, update `data/vendors/<slug>.yaml` (fact, evidence quote, `changelog` entry) in this PR.',
    '3. Merge. Snapshots in this PR become the new baseline.',
    '',
  ];
  if (material.length) {
    lines.push('## Possibly material changes', '');
    for (const c of material) {
      lines.push(`### ${c.vendor} — ${c.url}`);
      if (c.triage && !c.triage.error) {
        lines.push(`- **Model's read (${c.triage.confidence ?? '?'} confidence):** ${c.triage.summary}`);
        lines.push(`- **Category:** ${c.triage.category}`);
        if (c.triage.affected_fields?.length) lines.push(`- **Fields:** ${c.triage.affected_fields.join(', ')}`);
        if (c.triage.suggested_change) lines.push(`- **Suggested update:** ${c.triage.suggested_change}`);
      } else if (c.triage?.error) {
        lines.push(`- Triage error: ${c.triage.error}`);
      }
      lines.push('', '<details><summary>Text diff</summary>', '', '```diff', c.patch.split('\n').slice(3).join('\n').slice(0, 15000), '```', '</details>', '');
    }
  }
  if (noise.length) {
    lines.push('## Judged noise (skim)', '');
    for (const c of noise) lines.push(`- ${c.vendor} — ${c.url}: ${c.triage.summary}`);
    lines.push('');
  }
  if (r.failed.length) {
    lines.push("## Couldn't read (check manually this month)", '');
    for (const f of r.failed) lines.push(`- ${f.vendor} — ${f.url} (${f.error})`);
    lines.push('');
  }
  if (r.baseline.length) {
    lines.push('## New pages now being watched', '');
    for (const b of r.baseline) lines.push(`- ${b.vendor} — ${b.url}`);
    lines.push('');
  }
  return lines.join('\n');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
