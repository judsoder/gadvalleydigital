// Polite fetching: identify ourselves, respect robots.txt, time out, fall back to a headless browser for JS pages.
import { htmlToText } from './extract.mjs';

export const USER_AGENT =
  'VendorAIWatchBot/0.1 (+https://gadvalleydigital.com/vendor-ai-watch/methodology; weekly check of public AI policy pages)';
const TIMEOUT_MS = 30_000;
const MIN_TEXT_CHARS = 400;

const robotsCache = new Map();

export async function robotsAllows(url) {
  const u = new URL(url);
  if (!robotsCache.has(u.origin)) {
    let rules = [];
    try {
      const res = await fetch(`${u.origin}/robots.txt`, {
        headers: { 'user-agent': USER_AGENT },
        signal: AbortSignal.timeout(10_000),
      });
      if (res.ok) rules = parseRobots(await res.text());
    } catch {
      /* unreachable robots.txt = no rules */
    }
    robotsCache.set(u.origin, rules);
  }
  const path = u.pathname + u.search;
  // Longest matching rule wins (standard behavior).
  let best = null;
  for (const r of robotsCache.get(u.origin)) {
    if (path.startsWith(r.path) && (!best || r.path.length > best.path.length)) best = r;
  }
  return !best || best.allow;
}

function parseRobots(txt) {
  const rules = [];
  let applies = false;
  for (const raw of txt.split('\n')) {
    const line = raw.split('#')[0].trim();
    const m = line.match(/^(user-agent|allow|disallow)\s*:\s*(.*)$/i);
    if (!m) continue;
    const [, key, value] = m;
    if (key.toLowerCase() === 'user-agent') applies = value === '*' || /vendoraiwatch/i.test(value);
    else if (applies && value) rules.push({ allow: key.toLowerCase() === 'allow', path: value.replace(/\*$/, '') });
  }
  return rules;
}

async function renderWithBrowser(url) {
  let chromium;
  try {
    ({ chromium } = await import('playwright'));
  } catch {
    return null; // Playwright not installed: skip the fallback.
  }
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ userAgent: USER_AGENT, locale: 'en-US', extraHTTPHeaders: { 'accept-language': 'en-US,en;q=0.9' } });
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 });
    return await page.content();
  } finally {
    await browser.close();
  }
}

/** @returns {Promise<{ok: boolean, text?: string, status?: number, method?: string, error?: string}>} */
export async function fetchPage(url) {
  if (!(await robotsAllows(url))) return { ok: false, error: 'blocked by robots.txt' };
  let status;
  let text = '';
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': USER_AGENT, 'accept-language': 'en-US,en;q=0.9', accept: 'text/html,application/xhtml+xml,text/plain,text/markdown' },
      redirect: 'follow',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    status = res.status;
    if (res.ok) {
      const body = await res.text();
      const isHtml = (res.headers.get('content-type') || '').includes('html');
      text = isHtml ? htmlToText(body, url) : body.trim();
    }
  } catch (e) {
    status = status ?? 0;
  }
  if (text.length >= MIN_TEXT_CHARS) return { ok: true, text, status, method: 'fetch' };

  // Blocked, empty or JavaScript-only page: try a real browser if available.
  try {
    const html = await renderWithBrowser(url);
    if (html) {
      const rendered = htmlToText(html, url);
      if (rendered.length >= MIN_TEXT_CHARS) return { ok: true, text: rendered, status, method: 'browser' };
    }
  } catch (e) {
    return { ok: false, status, error: `browser fallback failed: ${e.message}` };
  }
  return { ok: false, status, error: text ? 'page text too short (likely JavaScript-only)' : `HTTP ${status || 'error'}` };
}
