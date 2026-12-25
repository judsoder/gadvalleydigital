// Offline self-test for the evidence ledger: serves fake vendor pages locally and checks each kind of result.
// Usage: node pipeline/test/evidence.selftest.mjs
import http from 'node:http';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdtempSync, writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { matchQuote, lintCitation, landedElsewhere, helpCenterArticle } from '../lib/quotes.mjs';
const execFileP = promisify(execFile);

// Unit checks that need no browser.
assert.equal(matchQuote('Admins can turn it off.', { visible: 'Note: Admins can  turn it\u00A0off. More.' }).result, 'visible');
assert.equal(matchQuote("Figma's AWS", { visible: 'Figma\u2019s AWS environment' }).result, 'visible');
assert.equal(matchQuote('hidden words here', { visible: 'nothing', all: 'some hidden words here now' }).result, 'collapsed');
assert.equal(matchQuote('go to SettingsNotion AI', { visible: 'go to Settings Notion AI' }).result, 'near');
assert.equal(matchQuote('not on the page', { visible: 'something else entirely' }).result, 'missing');
assert.deepEqual(matchQuote('turn it off', { visible: 'Admins can turn it off today' }).excerpt, { before: 'Admins can ', after: ' today' });
assert.deepEqual(lintCitation({ url: 'https://www.notion.com/th/help/notion-ai-faqs', quote: 'x' }), ['locale_address']);
assert.deepEqual(lintCitation({ url: 'https://learn.microsoft.com/en-us/copilot/manage', quote: 'x' }), []);
assert.deepEqual(lintCitation({ url: 'https://help.figma.com/hc/en-us/articles/17725942479127', quote: 'x' }), []);
assert.deepEqual(lintCitation({ url: 'https://support.google.com/a/answer/1?hl=de', quote: 'x' }), ['locale_address']);
assert.deepEqual(lintCitation({ url: 'https://api.slack.com/trust', quote: 'A \u2022 B' }), ['side_door_host', 'joined_cells']);
assert.ok(lintCitation({ url: 'https://x.example/a', quote: Array(27).fill('w').join(' ') }).includes('over_25_words'));
assert.deepEqual(helpCenterArticle('https://help.otter.ai/hc/en-us/articles/12906714508823-Stop'), { host: 'help.otter.ai', id: '12906714508823' });
assert.equal(landedElsewhere('https://a.example/hc/en-us/articles/1-Old-title', 'https://a.example/hc/en-us/articles/1-New-title'), false);
assert.equal(landedElsewhere('https://a.example/hc/en-us/articles/1-Title', 'https://a.example/hc/en-us/articles/2-Title'), true);
assert.equal(landedElsewhere('https://a.example/x/', 'https://www.a.example/x'), false);
assert.equal(landedElsewhere('https://a.example/x', 'https://a.example/y'), true);

// End-to-end: needs a browser. Skipped (with a message) where Playwright is not installed.
const filler = '<p>' + 'Acme publishes this page about its AI features for customers and administrators. '.repeat(40) + '</p>';
const html = (body) => `<html><head><title>Acme</title><meta name="updated_at" content="2026-11-03T00:00:00Z"></head><body><article>${filler}${body}</article></body></html>`;
const site = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u === '/robots.txt') return res.end('User-agent: *\nDisallow: /private\n');
  res.setHeader('content-type', 'text/html; charset=utf-8');
  if (u === '/ai') return res.end(html('<p>AI features are on by default for all workspaces.</p><details><summary>More</summary><p>Admins can turn them off in Settings.</p></details><table><tr><td>OpenAI</td><td>AI processing</td></tr></table>'));
  if (u === '/old') { res.statusCode = 301; res.setHeader('location', '/ai'); return res.end(); }
  if (u === '/gone') { res.statusCode = 404; return res.end(html('<p>The page you were looking for does not exist.</p>')); }
  if (u === '/private/terms') return res.end(html('<p>Secret terms.</p>'));
  res.statusCode = 404; res.end('nope');
});
await new Promise((r) => site.listen(0, r));
const base = `http://localhost:${site.address().port}`;
const dir = mkdtempSync(path.join(tmpdir(), 'vaw-evidence-'));
mkdirSync(path.join(dir, 'vendors'));
const ev = (p, quote) => ({ url: base + p, quote, confirmed: true });
writeFileSync(path.join(dir, 'vendors', 'acme.yaml'), JSON.stringify({
  slug: 'acme',
  ai_features: [{ name: 'Acme AI', evidence: [
    ev('/ai', 'AI features are on by default for all workspaces.'),
    ev('/ai', 'Admins can turn them off in Settings.'),
    ev('/ai', 'AI features are off by default.'),
    ev('/ai', 'OpenAI \u2022 AI processing'),
    ev('/old', 'AI features are on by default for all workspaces.'),
    ev('/gone', 'This sentence was here once.'),
    ev('/private/terms', 'Secret terms.'),
  ] }],
}));
try {
  await execFileP('node', ['pipeline/evidence.mjs', '--vendors-dir', path.join(dir, 'vendors'), '--out', path.join(dir, 'out'), '--date', '2026-01-01'], { env: { ...process.env, HTTPS_PROXY: '', HTTP_PROXY: '' } }).catch((e) => { if (e.code !== 2) throw e; });
  const got = JSON.parse(readFileSync(path.join(dir, 'out', 'acme.json'), 'utf8')).quotes;
  if (got.every((q) => q.read_with === 'plain' || q.read_with === null)) {
    console.log('evidence selftest: unit checks passed; browser checks skipped (Playwright not installed)');
  } else {
    const [vis, col, miss, joined, moved, gone, robots] = got;
    assert.equal(vis.result, 'visible'); assert.ok(vis.before.endsWith('administrators. ') || vis.before.length > 50); assert.equal(vis.page_dates.updated_at, '2026-11-03T00:00:00Z'); assert.match(vis.page_sha256, /^[0-9a-f]{64}$/);
    assert.equal(col.result, 'collapsed'); assert.ok(col.flags.includes('in_closed_section'));
    assert.equal(miss.result, 'missing'); assert.equal(miss.before, null);
    assert.equal(joined.result, 'missing'); assert.ok(joined.flags.includes('joined_cells'));
    assert.equal(moved.result, 'visible'); assert.ok(moved.flags.includes('landed_elsewhere')); assert.equal(moved.landed_on, base + '/ai');
    assert.equal(gone.result, 'missing'); assert.match(gone.note, /404/);
    assert.equal(robots.result, 'unreadable'); assert.match(robots.note, /robots/);
    assert.match(readFileSync(path.join(dir, 'out', 'SUMMARY.md'), 'utf8'), /7 quotes on 4 pages/);
    console.log('evidence selftest passed');
  }
} finally {
  site.close();
}
