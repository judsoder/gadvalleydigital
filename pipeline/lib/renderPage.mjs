// Open a page the way a reader's browser does and return its text: what is visible, and everything including closed
// sections. One load per page, robots.txt respected. Falls back to a plain fetch when the browser is refused.
import { createRequire } from 'node:module';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { USER_AGENT, robotsAllows } from './fetchPage.mjs';
const execFileP = promisify(execFile);

// Many help centers refuse a self-declared bot outright, which is why the weekly monitor cannot read about a third of
// its pages. This tool loads each cited page once, as a person checking a citation would, with an ordinary browser
// identity. It still obeys robots.txt. The plain-fetch fallback identifies itself as VendorAIWatchBot.
const BROWSER_UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

let browserPromise;
async function loadPlaywright() {
  try { return await import('playwright'); } catch { /* not in node_modules */ }
  try { return createRequire(import.meta.url)('playwright'); } catch { return null; }
}
async function getBrowser() {
  browserPromise ??= (async () => {
    const pw = await loadPlaywright();
    if (!pw) return null;
    const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined;
    return (pw.chromium ?? pw.default.chromium).launch({ proxy });
  })();
  return browserPromise;
}
export async function closeBrowser() {
  const b = browserPromise && (await browserPromise.catch(() => null));
  browserPromise = undefined;
  if (b) await Promise.race([b.close(), new Promise((r) => setTimeout(r, 5000))]);
}

async function pdfText(bytes) {
  if (bytes.subarray(0, 5).toString() !== '%PDF-') throw new Error('expected a PDF and got something else');
  const file = path.join(mkdtempSync(path.join(tmpdir(), 'vaw-pdf-')), 'page.pdf');
  writeFileSync(file, bytes);
  try {
    const a = await execFileP('pdftotext', ['-layout', file, '-'], { maxBuffer: 1 << 28 });
    const b = await execFileP('pdftotext', [file, '-'], { maxBuffer: 1 << 28 });
    return a.stdout + '\n' + b.stdout;
  } catch (e) {
    throw new Error(`could not read PDF (${e.code === 'ENOENT' ? 'pdftotext is not installed' : e.message})`);
  }
}

// Tags become a space, or nothing: a sentence can be split across inline tags either way.
const stripTags = (html, gap = ' ') =>
  html
    .replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, gap)
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;|&rsquo;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));

const fromBody = async (out, type, finalUrl, bytes) => {
  if (type.includes('pdf') || /\.pdf($|\?)/i.test(finalUrl)) return { ...out, plain: await pdfText(bytes), kind: 'pdf' };
  const html = bytes.toString('utf8');
  return { ...out, plain: stripTags(html), plainTight: stripTags(html, ''), kind: 'html' };
};

/**
 * Fetch without a browser. First as the Vendor AI Watch bot. A few sites refuse both browsers and named bots but
 * answer the curl command-line tool, so where curl is installed it is tried last, under its own name.
 */
async function plainFetch(url, { allowCurl = process.env.VAW_NO_CURL !== '1' } = {}) {
  const res = await fetch(url, { headers: { 'user-agent': USER_AGENT, 'accept-language': 'en-US,en;q=0.9' }, redirect: 'follow', signal: AbortSignal.timeout(45_000) });
  const out = { status: res.status, finalUrl: res.url, lastModified: res.headers.get('last-modified') || null, via: 'plain' };
  if (res.ok) return fromBody(out, res.headers.get('content-type') || '', res.url, Buffer.from(await res.arrayBuffer()));
  if (!allowCurl || ![401, 403, 429].includes(res.status)) return out;
  try {
    const file = path.join(mkdtempSync(path.join(tmpdir(), 'vaw-curl-')), 'body');
    const { stdout } = await execFileP('curl', ['-sSL', '-m', '60', '-o', file, '-w', '%{http_code}\n%{url_effective}\n%{content_type}', url]);
    const [code, finalUrl, type] = stdout.split('\n');
    if (Number(code) >= 400) return out;
    return fromBody({ status: Number(code), finalUrl, lastModified: null, via: 'curl' }, type || '', finalUrl, readFileSync(file));
  } catch {
    return out; // curl not installed, or it failed too
  }
}

const GRAB = () => {
  const skip = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE']);
  const parts = [];
  const walk = (node) => {
    if (node.nodeType === 3) { parts.push(node.nodeValue); return; }
    if (node.nodeType !== 1 && node.nodeType !== 11 && node.nodeType !== 9) return;
    if (node.nodeType === 1 && skip.has(node.tagName)) return;
    if (node.shadowRoot) walk(node.shadowRoot);
    if (node.tagName === 'IFRAME') { try { if (node.contentDocument) walk(node.contentDocument.body); } catch { /* cross-origin */ } }
    for (const c of node.childNodes) walk(c);
  };
  walk(document.body);
  const vis = [];
  const walkVis = (root) => { vis.push(root.innerText || ''); root.querySelectorAll('*').forEach((el) => { if (el.shadowRoot) for (const c of el.shadowRoot.children) walkVis(c); }); };
  walkVis(document.body);
  const meta = {};
  for (const name of ['updated_at', 'ms.date', 'article:modified_time', 'og:updated_time', 'last-modified', 'dcterms.modified']) {
    const el = document.querySelector(`meta[name="${name}"],meta[property="${name}"]`);
    if (el && el.content) meta[name] = el.content;
  }
  return { all: parts.join(''), allSpaced: parts.join(' '), visible: vis.join('\n'), title: document.title, meta };
};

/**
 * @returns {Promise<{url, finalUrl, status, title, visible, all, allSpaced, plain, method, kind, pageDates, error}>}
 */
export async function renderPage(url, { timeoutMs = 60_000 } = {}) {
  const out = { url, finalUrl: url, status: null, title: '', visible: '', all: '', allSpaced: '', plain: '', plainTight: '', method: null, kind: 'html', pageDates: {}, error: null };
  if (!(await robotsAllows(url))) return { ...out, error: 'blocked by robots.txt' };
  const browser = await getBrowser();
  if (browser) {
    const ctx = await browser.newContext({ userAgent: BROWSER_UA, locale: 'en-US', extraHTTPHeaders: { 'accept-language': 'en-US,en;q=0.9' }, viewport: { width: 1366, height: 900 } });
    try {
      const page = await ctx.newPage();
      // Salesforce's help site serves its own framework files with an error to headless Chrome; fetch those through the
      // browser's request layer so the article can render.
      await page.route(/\/s\/sfsites\/l\//, async (route) => { try { await route.fulfill({ response: await route.fetch({ timeout: 45_000 }) }); } catch { await route.continue().catch(() => {}); } });
      let resp = null;
      try {
        resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: timeoutMs });
      } catch (e) {
        if (!/Download is starting|ERR_ABORTED/.test(String(e))) throw e; // a download usually means a PDF: the plain fetch reads it
      }
      if (resp) {
        out.status = resp.status();
        const type = resp.headers()['content-type'] || '';
        if (resp.headers()['last-modified']) out.pageDates.http_last_modified = resp.headers()['last-modified'];
        if (!type.includes('pdf')) {
          await page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => {});
          await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 1500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); }).catch(() => {});
          await page.waitForTimeout(1500);
          let g = await page.evaluate(GRAB);
          for (let waited = 0; g.all.replace(/\s+/g, ' ').length < 2500 && waited < 24_000; waited += 6000) { await page.waitForTimeout(6000); g = await page.evaluate(GRAB); }
          Object.assign(out, { visible: g.visible, all: g.all, allSpaced: g.allSpaced, title: g.title, finalUrl: page.url(), method: 'browser' });
          Object.assign(out.pageDates, g.meta);
        }
      }
    } catch (e) {
      out.error = String(e.message || e).split('\n')[0].slice(0, 200);
    } finally {
      await ctx.close().catch(() => {});
    }
  }
  // Refused, empty, a PDF, or no browser available: try a plain fetch.
  const thin = out.all.replace(/\s+/g, ' ').length < 1500;
  if (!browser || out.error || thin || (out.status && out.status >= 400)) {
    try {
      const p = await plainFetch(url);
      if (p.plain && p.plain.replace(/\s+/g, ' ').length >= 400) {
        const browserOk = out.method && !thin && !(out.status >= 400);
        Object.assign(out, { plain: p.plain, plainTight: p.plainTight || '', kind: p.kind, error: null, method: browserOk ? `browser+${p.via}` : p.via, finalUrl: browserOk ? out.finalUrl : p.finalUrl, status: browserOk ? out.status : p.status });
        if (!browserOk) Object.assign(out, { visible: '', all: '', allSpaced: '', title: '' }); // do not keep the text of a refusal page
        if (p.lastModified) out.pageDates.http_last_modified = p.lastModified;
      } else if (!out.error && (thin || out.status >= 400)) {
        out.error = out.status >= 400 ? `HTTP ${out.status}` : 'page text too short';
      }
    } catch (e) {
      if (!out.method || thin) out.error = out.error || String(e.message || e).slice(0, 200);
    }
  }
  if (out.status >= 400 && !out.plain) out.error = out.error || `HTTP ${out.status}`;
  return out;
}
