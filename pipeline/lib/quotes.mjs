// Quotes as evidence: find every (url, quote) pair in a vendor record, match a quote against page text, flag citation faults.

/** Every evidence item in a vendor record, with the path to it. */
export function walkQuotes(doc) {
  const out = [];
  const walk = (node, where) => {
    if (Array.isArray(node)) node.forEach((n, i) => walk(n, `${where}[${i}]`));
    else if (node && typeof node === 'object') {
      if (typeof node.url === 'string' && typeof node.quote === 'string') {
        out.push({ where, url: node.url, quote: node.quote, found_by: node.found_by || 'claude', confirmed: node.confirmed === true });
      }
      for (const [k, v] of Object.entries(node)) walk(v, where ? `${where}.${k}` : k);
    }
  };
  walk(doc, '');
  return out;
}

/** Same text however it was typed: straight quotes, single spaces, no invisible characters. */
export const norm = (s) =>
  String(s ?? '')
    .normalize('NFKC')
    .replace(/[\u2018\u2019\u201B\u2032\u02BC]/g, "'")
    .replace(/[\u201C\u201D\u2033]/g, '"')
    .replace(/[\u200B-\u200D\uFEFF\u00AD]/g, '')
    .replace(/\u00A0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
const squash = (s) => norm(s).replace(/\s+/g, '');

function excerpt(text, quote, pad = 220) {
  const t = norm(text);
  const i = t.indexOf(norm(quote));
  if (i < 0) return null;
  return { before: t.slice(Math.max(0, i - pad), i), after: t.slice(i + norm(quote).length, i + norm(quote).length + pad) };
}

/**
 * Where, if anywhere, the exact words are.
 * visible: in the text a reader sees. collapsed: on the page but inside a closed or hidden section.
 * plain: only in the page as fetched without a browser. near: the same letters with different spacing or capitals.
 */
export function matchQuote(quote, page) {
  const q = norm(quote);
  if (!q) return { result: 'missing' };
  for (const [result, text] of [['visible', page.visible], ['collapsed', page.all], ['collapsed', page.allSpaced], ['plain', page.plain], ['plain', page.plainTight]]) {
    if (text && norm(text).includes(q)) return { result, excerpt: excerpt(text, quote) };
  }
  const qs = squash(quote);
  for (const text of [page.visible, page.all, page.plain]) {
    if (!text) continue;
    if (squash(text).includes(qs)) return { result: 'near', detail: 'same letters, different spacing' };
    if (squash(text).toLowerCase().includes(qs.toLowerCase())) return { result: 'near', detail: 'same letters, different capitals' };
  }
  return { result: 'missing' };
}

const LOCALES = 'af|ar|bg|bn|ca|cs|da|de|el|es|et|fa|fi|fil|fr|he|hi|hr|hu|it|ja|ko|lt|lv|ms|nb|nl|no|pl|pt|ro|ru|sk|sl|sr|sv|th|tr|uk|vi|zh';
const LOCALE_SEGMENT = new RegExp(`^(?:(?:${LOCALES})(?:[-_][A-Za-z0-9]{2,4})?|ph_fil)$`, 'i');
// A locale shows up near the front of the path: /th/help/…, /hc/de/articles/…, /sl-SI/purview/…
const hasLocale = (pathname) => pathname.split('/').filter(Boolean).slice(0, 2).some((seg) => LOCALE_SEGMENT.test(seg));
const SIDE_HOSTS = [/^preview\./, /^careers\./, /^api\.slack\.com$/, /^slack\.zendesk\.com$/, /^webcache\./, /^mc\.merill\.net$/];

/** Citation faults that do not depend on what the page says today. */
export function lintCitation({ url, quote }) {
  const flags = [];
  let u;
  try { u = new URL(url); } catch { return ['bad_address']; }
  if (hasLocale(u.pathname) || (u.searchParams.get('hl') && !/^en/i.test(u.searchParams.get('hl')))) flags.push('locale_address');
  if (SIDE_HOSTS.some((re) => re.test(u.hostname))) flags.push('side_door_host');
  if (/[\u2022\u00B7]|\s\|\s/.test(quote)) flags.push('joined_cells');
  if (/\u2026|\.\.\./.test(quote)) flags.push('has_ellipsis');
  if (norm(quote).split(' ').length > 25) flags.push('over_25_words');
  return flags;
}

/** The article ID in a Zendesk-style help-center address, if there is one. */
export function helpCenterArticle(url) {
  const m = String(url).match(/^https:\/\/([^/]+)\/hc\/(?:[a-z]{2}(?:-[a-z0-9]{2,4})?\/)?articles\/(\d+)/i);
  return m ? { host: m[1], id: m[2] } : null;
}

/** Did the browser end up somewhere other than the cited address? (A changed article slug on the same ID does not count.) */
export function landedElsewhere(cited, final) {
  if (!final) return false;
  try {
    const a = new URL(cited), b = new URL(final);
    const ha = helpCenterArticle(cited), hb = helpCenterArticle(final);
    if (ha && hb) return ha.host !== hb.host || ha.id !== hb.id;
    // Other help sites also put a numeric article ID before a title that can change: /help/articles/123-Old-title.
    const id = (x) => (x.pathname.match(/\/articles\/(\d{5,})/) || [])[1];
    if (id(a) && id(a) === id(b) && a.hostname === b.hostname) return false;
    const clean = (x) => x.hostname.replace(/^www\./, '') + x.pathname.replace(/\/+$/, '');
    if (clean(a) !== clean(b)) return true;
    for (const k of ['id', 'topicId', 'sysparm_article', 'bundleId']) if (a.searchParams.get(k) !== b.searchParams.get(k)) return true;
    return false;
  } catch { return false; }
}
