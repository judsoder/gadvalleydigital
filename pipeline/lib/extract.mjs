// Turn a vendor page's HTML into stable, comparable plain text.
import { parseHTML } from 'linkedom';
import { Readability } from '@mozilla/readability';

// Lines that change constantly but say nothing about AI policy.
const NOISE = [
  /^(last )?(updated|modified|reviewed)\b.*\d{4}/i,
  /^©|copyright \d{4}/i,
  /cookie(s)?\b.*(accept|preferences|settings|consent)/i,
  /^(was this (article|page) helpful|yes\s*no|thanks for your feedback)/i,
  /^(skip to (main )?content|sign in|log in|get started|request a demo|download)$/i,
  /^(share|print|copy link|on this page|in this article|in this help doc)$/i,
];

const BLOCKS = 'p,li,h1,h2,h3,h4,h5,h6,tr,dt,dd,blockquote,pre,section,article,div,br,td,th';

// textContent loses paragraph breaks; put a newline after every block element first.
function blockText(root) {
  root.querySelectorAll(BLOCKS).forEach((el) => el.append('\n'));
  return root.textContent || '';
}

export function htmlToText(html, url) {
  const { document } = parseHTML(html);
  let text = '';
  try {
    const article = new Readability(document.cloneNode(true), { charThreshold: 200 }).parse();
    if (article?.content) text = blockText(parseHTML(`<html><body>${article.content}</body></html>`).document.body);
  } catch {
    text = '';
  }
  if (text.trim().length < 300) {
    // Fallback: whole body minus obvious chrome.
    document.querySelectorAll('script,style,noscript,nav,header,footer,svg,form').forEach((n) => n.remove());
    text = document.body ? blockText(document.body) : '';
  }
  return normalize(text);
}

export function normalize(text) {
  return text
    .replace(/ /g, ' ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .split(/\n+|(?<=[.!?])\s{2,}/)
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter((l) => l.length > 1)
    .filter((l) => !NOISE.some((re) => re.test(l)))
    .join('\n');
}
