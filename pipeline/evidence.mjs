// Evidence ledger: open every cited page and keep a dated record of whether the quoted words were on it.
//
// Usage:
//   node pipeline/evidence.mjs                       every vendor, written to data/evidence/<today>/
//   node pipeline/evidence.mjs --only slack,zoom     some vendors
//   node pipeline/evidence.mjs --date 2026-12-25 --out some/dir --vendors-dir some/dir --concurrency 4
//   node pipeline/evidence.mjs --relint --date 2026-12-25   re-apply the citation flags to a saved ledger without
//                                                            opening any page (after the flag rules change)
//
// For each quote it records: the address the browser landed on, whether the exact words were there (visible,
// inside a closed section, or only in the plain page), the words around them, a fingerprint of the page text, any
// date the page states about itself, and citation faults. The saved excerpt is what lets a later check tell
// "the vendor changed the page" from "our record was wrong".
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { walkQuotes, matchQuote, lintCitation, helpCenterArticle, landedElsewhere, norm } from './lib/quotes.mjs';
import { renderPage, closeBrowser } from './lib/renderPage.mjs';
import { USER_AGENT } from './lib/fetchPage.mjs';

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : dflt; };
const date = opt('date', new Date().toISOString().slice(0, 10));
const vendorsDir = opt('vendors-dir', 'data/vendors');
const outDir = opt('out', path.join('data/evidence', date));
const only = opt('only', '') ? opt('only', '').split(',') : null;
const concurrency = Number(opt('concurrency', 4));
const HARD_TIMEOUT_MS = Number(opt('page-timeout', 150)) * 1000;

const relint = args.includes('--relint');

const vendors = relint ? [] : readdirSync(vendorsDir)
  .filter((f) => f.endsWith('.yaml'))
  .map((f) => ({ slug: f.replace(/\.yaml$/, ''), doc: YAML.parse(readFileSync(path.join(vendorsDir, f), 'utf8')) }))
  .filter((v) => !only || only.includes(v.slug));
let rows, pageCount;
if (relint) {
  // Rebuild the flags from what was saved. Nothing is fetched.
  rows = readdirSync(outDir).filter((f) => f.endsWith('.json')).sort().flatMap((f) => {
    const j = JSON.parse(readFileSync(path.join(outDir, f), 'utf8'));
    vendors.push({ slug: j.vendor });
    return j.quotes.map((q) => {
      const flags = lintCitation(q);
      if (landedElsewhere(q.url, q.landed_on)) flags.push('landed_elsewhere');
      if (q.result === 'collapsed') flags.push('in_closed_section');
      if (q.flags.includes('help_center_has_no_record')) flags.push('help_center_has_no_record');
      return { ...q, flags, slug: j.vendor };
    });
  });
  pageCount = new Set(rows.map((r) => r.url)).size;
} else {
  const quotes = vendors.flatMap((v) => walkQuotes(v.doc).map((q) => ({ slug: v.slug, ...q })));
  const urls = [...new Set(quotes.map((q) => q.url))];
  console.error(`${vendors.length} vendors, ${quotes.length} quotes, ${urls.length} pages`);

  // 1. Open each page once.
  const pages = new Map();
  let next = 0, done = 0;
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (next < urls.length) {
        const url = urls[next++];
        const started = new Date().toISOString();
        const r = await Promise.race([
          renderPage(url).catch((e) => ({ url, finalUrl: url, status: null, visible: '', all: '', allSpaced: '', plain: '', plainTight: '', pageDates: {}, error: String(e.message || e).slice(0, 200) })),
          new Promise((res) => setTimeout(() => res({ url, finalUrl: url, status: null, visible: '', all: '', allSpaced: '', plain: '', pageDates: {}, error: `no answer in ${HARD_TIMEOUT_MS / 1000}s` }), HARD_TIMEOUT_MS)),
        ]);
        pages.set(url, { ...r, checkedAt: started });
        if (++done % 20 === 0 || done === urls.length) console.error(`  ${done}/${urls.length} pages`);
      }
    }),
  );
  await closeBrowser();

  // 2. Help centers that publish article records: does the cited article exist, and when was it last edited?
  const helpCenter = new Map();
  for (const url of urls) {
    const a = helpCenterArticle(url);
    if (!a || helpCenter.has(`${a.host}/${a.id}`)) continue;
    let rec = { checked: false };
    try {
      const res = await fetch(`https://${a.host}/api/v2/help_center/en-us/articles/${a.id}.json`, { headers: { 'user-agent': USER_AGENT }, signal: AbortSignal.timeout(20_000) });
      const type = res.headers.get('content-type') || '';
      if (type.includes('json')) {
        const j = await res.json();
        if (j.article) rec = { checked: true, exists: true, created_at: j.article.created_at, edited_at: j.article.edited_at, title: j.article.title };
        else if (res.status === 404) rec = { checked: true, exists: false };
      }
    } catch { /* no public record on this host */ }
    helpCenter.set(`${a.host}/${a.id}`, rec);
  }

  // 3. One record per quote.
  const sha = (s) => createHash('sha256').update(s).digest('hex');
  const GONE = new Set([404, 410]);
  rows = quotes.map((q) => {
    const p = pages.get(q.url);
    const text = norm(p.all || p.plain || '');
    const readOk = text.length >= 400 && !p.error;
    const m = matchQuote(q.quote, p);
    const hasText = text.length >= 400;
    let result = m.result;
    let note = m.detail || null;
    if (result === 'missing' && GONE.has(p.status) && !p.plain) note = `the address answers ${p.status}`;
    else if (result === 'missing' && !readOk) { result = 'unreadable'; note = p.error || 'page text too short'; }
    const flags = lintCitation(q);
    if (landedElsewhere(q.url, p.finalUrl)) flags.push('landed_elsewhere');
    if (result === 'collapsed') flags.push('in_closed_section');
    const a = helpCenterArticle(q.url);
    const hc = a ? helpCenter.get(`${a.host}/${a.id}`) : null;
    if (hc && hc.checked && hc.exists === false) flags.push('help_center_has_no_record');
    return {
      where: q.where, url: q.url, quote: q.quote, found_by: q.found_by, confirmed_in_record: q.confirmed,
      result, note, flags,
      before: m.excerpt ? m.excerpt.before : null, after: m.excerpt ? m.excerpt.after : null,
      landed_on: p.finalUrl !== q.url ? p.finalUrl : null, http_status: p.status, read_with: p.method,
      page_title: p.title || null, page_chars: text.length, page_sha256: hasText ? sha(text) : null,
      page_dates: { ...p.pageDates, ...(hc && hc.exists ? { help_center_created: hc.created_at, help_center_edited: hc.edited_at } : {}) },
      checked_at: p.checkedAt, slug: q.slug,
    };
  });
  pageCount = urls.length;
}

// 4. Write one file per vendor and a summary.
mkdirSync(outDir, { recursive: true });
const tally = (list) => list.reduce((t, r) => ((t[r.result] = (t[r.result] || 0) + 1), t), {});
for (const v of vendors) {
  const mine = rows.filter((r) => r.slug === v.slug).map(({ slug, ...r }) => r);
  writeFileSync(path.join(outDir, `${v.slug}.json`), JSON.stringify({ vendor: v.slug, date, tool: 'pipeline/evidence.mjs', counts: tally(mine), quotes: mine }, null, 1) + '\n');
}
const all = tally(rows);
const flagCount = rows.flatMap((r) => r.flags).reduce((t, f) => ((t[f] = (t[f] || 0) + 1), t), {});
const ok = (r) => r.result === 'visible' || r.result === 'collapsed' || r.result === 'plain';
const line = (r) => `| ${r.slug} | ${r.result}${r.note ? ` (${r.note})` : ''} | ${r.flags.join(', ') || ''} | ${r.quote.slice(0, 70).replace(/\|/g, '/')}${r.quote.length > 70 ? '…' : ''} | ${r.url} |`;
const md = [
  `# Evidence ledger, ${date}`,
  '',
  `${rows.length} quotes on ${pageCount} pages across ${vendors.length} vendors, opened by \`pipeline/evidence.mjs\`. One file per vendor in this folder holds the record for each quote.`,
  '',
  '| Result | Quotes | Meaning |',
  '|---|---|---|',
  `| visible | ${all.visible || 0} | the exact words are in the text a reader sees |`,
  `| collapsed | ${all.collapsed || 0} | the exact words are on the page inside a closed or hidden section |`,
  `| plain | ${all.plain || 0} | the exact words are in the page as fetched without a browser (the browser was refused, or it is a PDF) |`,
  `| near | ${all.near || 0} | the same letters with different spacing or capitals |`,
  `| missing | ${all.missing || 0} | the page opened and the words are not on it, or the address is dead |`,
  `| unreadable | ${all.unreadable || 0} | the page could not be read, so nothing is known |`,
  '',
  '## By vendor',
  '',
  '| Vendor | Quotes | Found | Near | Missing | Unreadable |',
  '|---|---|---|---|---|---|',
  ...vendors.map((v) => { const m = rows.filter((r) => r.slug === v.slug); const t = tally(m); return `| ${v.slug} | ${m.length} | ${m.filter(ok).length} | ${t.near || 0} | ${t.missing || 0} | ${t.unreadable || 0} |`; }),
  '',
  '## Not found',
  '',
  rows.some((r) => !ok(r)) ? '| Vendor | Result | Flags | Quote | Address |\n|---|---|---|---|---|\n' + rows.filter((r) => !ok(r)).map(line).join('\n') : 'None.',
  '',
  '## Citation flags',
  '',
  Object.keys(flagCount).length ? Object.entries(flagCount).sort((a, b) => b[1] - a[1]).map(([f, n]) => `- \`${f}\`: ${n}`).join('\n') : 'None.',
  '',
  '`locale_address`: the address is a translated copy, not the vendor\'s main page. `side_door_host`: a mirror, preview or third-party host. `joined_cells`: the quote joins separate table cells or list items. `landed_elsewhere`: the browser was sent to a different address. `in_closed_section`: a reader has to open a section to see the words. `help_center_has_no_record`: the vendor\'s help center does not know the cited article. `over_25_words` and `has_ellipsis` break the quote rules.',
  '',
  rows.some((r) => ok(r) && r.flags.some((f) => f !== 'in_closed_section')) ? '### Found, but flagged\n\n| Vendor | Result | Flags | Quote | Address |\n|---|---|---|---|---|\n' + rows.filter((r) => ok(r) && r.flags.some((f) => f !== 'in_closed_section')).map(line).join('\n') : '',
  '',
].join('\n');
writeFileSync(path.join(outDir, 'SUMMARY.md'), md);
console.error(JSON.stringify({ quotes: rows.length, ...all, flags: flagCount }));
console.log(outDir);
process.exit(rows.some((r) => r.result === 'missing' || r.result === 'near') ? 2 : 0);
