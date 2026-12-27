// Build a one-file page for browsing an evidence ledger and spot-checking a random sample of it.
// Usage: node tools/make-ledger-page.mjs data/evidence/2026-12-25 > ledger.html
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('usage: node tools/make-ledger-page.mjs data/evidence/<date>'); process.exit(1); }
const date = path.basename(dir);
const names = Object.fromEntries(readdirSync('data/vendors').filter((f) => f.endsWith('.yaml')).map((f) => { const t = readFileSync(path.join('data/vendors', f), 'utf8'); const m = t.match(/^vendor:\s*"?([^"\n]+)"?/m); return [f.replace('.yaml', ''), m ? m[1].trim() : f]; }));
const rows = readdirSync(dir).filter((f) => f.endsWith('.json')).sort().flatMap((f) => { const j = JSON.parse(readFileSync(path.join(dir, f), 'utf8')); return j.quotes.map((q) => ({ v: j.vendor, ...q })); });
const slim = rows.map((r, i) => ({ i, v: r.v, u: r.url, q: r.quote, r: r.result, n: r.note || '', f: r.flags, b: r.before || '', a: r.after || '', l: r.landed_on || '', w: r.read_with || '', d: r.page_dates || {}, fb: r.found_by, t: r.checked_at }));

// A fixed random sample of 20 found quotes: the same 20 for everyone who opens this date's page.
const found = slim.filter((r) => ['visible', 'collapsed', 'plain'].includes(r.r));
let seed = [...date].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);
const rand = () => { seed = (seed + 0x6d2b79f5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pool = [...found];
const sample = [];
const want = Math.min(20, pool.length);
while (sample.length < want) sample.push(pool.splice(Math.floor(rand() * pool.length), 1)[0].i);

const count = (k) => slim.filter((r) => r.r === k).length;
const nice = new Date(date + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const data = JSON.stringify({ date, names, rows: slim, sample }).replace(/</g, '\\u003c');

process.stdout.write(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Evidence ledger, ${nice}</title>
<meta name="claude:search" content="Evidence ledger for Vendor AI Watch on ${nice}: every quote in the vendor records, whether its exact words were on the cited page that day, the words around it, and citation flags. Includes a random sample of 20 to check by hand. A browsable audit table, also called a verification log or citation check.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@600;700&family=Red+Hat+Text:wght@400;500;600&display=swap" rel="stylesheet">
<style>
/* VOICE: a plain record a careful reader can test. IDEA: a ledger: one line per quote, each line checkable.
   COLOUR and TYPE: oxford blue band, white panels, magenta for what needs attention; Red Hat Display + Text. */
:root{color-scheme:light dark;
--bg:light-dark(#f4f6fb,#070f26);--panel:light-dark(#ffffff,#0e1a3a);--ink:light-dark(#0b1f4b,#e8ecf7);
--soft:light-dark(#4a5a80,#a8b3d1);--line:light-dark(#d9dfec,#22305a);--band:#0b1f4b;--hot:light-dark(#c40e53,#ff6fa3);
--ok:light-dark(#0b7a4b,#4fd39a);--okbg:light-dark(#e6f6ee,#0f2e22);--warnbg:light-dark(#fde8ef,#3a0f20);--chip:light-dark(#eef1f8,#16244a);--mark:light-dark(#fff3bf,#4a4210)}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Red Hat Text",system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:"Red Hat Display",system-ui,sans-serif;line-height:1.1;margin:0;text-wrap:balance}
a{color:inherit}
.top{background:var(--band);color:#fff;padding:clamp(24px,4vw,48px) max(5vw,16px) 24px}
.top h1{font-size:clamp(30px,5vw,44px)}
.top p{max-width:66ch;margin:10px 0 0;color:#cdd6ef}
main{max-width:920px;margin:0 auto;padding:8px 16px 80px}
section{margin-top:34px}
h2{font-size:26px}
.lead{color:var(--soft);margin:6px 0 16px;max-width:68ch}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-top:18px}
.tile{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:14px}
.tile b{display:block;font:700 30px "Red Hat Display";font-variant-numeric:tabular-nums}
.tile span{font-size:14px;color:var(--soft)}
.tile.warn b{color:var(--hot)}
.card{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:16px;margin:10px 0}
.card.done{border-color:var(--ok)}
.meta{font-size:14px;color:var(--soft);display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center}
.pill{display:inline-block;padding:2px 9px;border-radius:999px;font-size:12.5px;font-weight:600;border:1px solid var(--line);background:var(--chip)}
.pill.ok{color:var(--ok);border-color:var(--ok);background:var(--okbg)}
.pill.bad{color:var(--hot);border-color:var(--hot);background:var(--warnbg)}
.ex{margin:10px 0 8px;padding:12px 14px;border-left:4px solid var(--band);background:var(--chip);border-radius:0 8px 8px 0;font-size:15px;overflow-wrap:anywhere}
.ex .ctx{color:var(--soft)}
.ex mark{background:var(--mark);color:inherit;padding:1px 2px;border-radius:3px}
.links{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0}
.links a,.btn{display:inline-flex;align-items:center;min-height:40px;padding:8px 14px;border-radius:8px;border:1px solid var(--line);background:var(--chip);text-decoration:none;font:600 14px "Red Hat Text";color:var(--ink);cursor:pointer}
.links a:hover,.btn:hover{border-color:var(--ink)}
.small{font-size:13.5px;color:var(--soft);overflow-wrap:anywhere}
.stamps{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.stamp{min-height:44px;padding:8px 14px;border-radius:8px;border:1px solid var(--line);background:transparent;font:600 14px "Red Hat Text";color:var(--ink);cursor:pointer}
.stamp[aria-pressed=true].yes{background:var(--okbg);border-color:var(--ok);color:var(--ok)}
.stamp[aria-pressed=true].no{background:var(--warnbg);border-color:var(--hot);color:var(--hot)}
.filters{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}
.filters label{font-size:13px;color:var(--soft);display:grid;gap:4px}
select,input[type=search]{min-height:42px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);font:16px "Red Hat Text"}
.score{background:var(--band);color:#fff;border-radius:12px;padding:16px 18px;margin:14px 0}
.score b{font:700 22px "Red Hat Display"}
.score p{margin:6px 0 0;color:#cdd6ef}
.save{font-size:13px;color:#cdd6ef}
:focus-visible{outline:3px solid var(--hot);outline-offset:2px}
</style>
</head>
<body>
<header class="top">
  <h1>Evidence ledger, ${nice}</h1>
  <p>Every quote in the 25 vendor records, opened by machine on this date: whether the exact words were on the cited page, and the words around them. It is a record you can test, not a sign-off. It cannot say a quote supports the fact it is attached to.</p>
</header>
<main>
  <div class="tiles">
    <div class="tile"><b>${slim.length}</b><span>quotes</span></div>
    <div class="tile"><b>${count('visible')}</b><span>visible on the page</span></div>
    <div class="tile"><b>${count('collapsed')}</b><span>inside a closed section</span></div>
    <div class="tile"><b>${count('plain')}</b><span>found without a browser</span></div>
    <div class="tile${count('near') + count('missing') ? ' warn' : ''}"><b>${count('near') + count('missing')}</b><span>not found or not exact</span></div>
    <div class="tile${count('unreadable') ? ' warn' : ''}"><b>${count('unreadable')}</b><span>page could not be read</span></div>
  </div>

  <section>
    <h2>Check ${want} at random</h2>
    <p class="lead">These ${want} were drawn at random from the quotes the machine says it found. Open each one and stamp what you see. The score below is yours: how often the machine's "found" held up when a person looked. "Close enough" is not found.</p>
    <div class="score" role="status"><b id="score">0 of ${want} checked</b><p id="scorenote">Your stamps save as you go.</p><span class="save" id="save">Loading saved stamps…</span></div>
    <div id="sample"></div>
  </section>

  <section>
    <h2>The whole ledger</h2>
    <p class="lead">Filter to what you want to see. Each row shows the quote in yellow with the page's own words either side, as they were on ${nice}.</p>
    <div class="filters">
      <label>Vendor<select id="fv"><option value="">All vendors</option></select></label>
      <label>Result<select id="fr"><option value="">All results</option><option value="problem">Not found, not exact or unreadable</option><option value="visible">Visible</option><option value="collapsed">In a closed section</option><option value="plain">Found without a browser</option><option value="near">Not exact</option><option value="missing">Missing</option><option value="unreadable">Unreadable</option></select></label>
      <label>Flag<select id="ff"><option value="">Any or none</option><option value="any">Any flag</option></select></label>
      <label>Search<input type="search" id="fq" placeholder="words in the quote or address"></label>
    </div>
    <p class="small" id="shown"></p>
    <div id="list"></div>
    <button class="btn" id="more" type="button" hidden>Show more</button>
  </section>
</main>
<script>
{
const D = ${data};
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const enc = s => encodeURIComponent(s).replace(/-/g,"%2D");
const frag = q => { const w=q.replace(/[.]$/,"").split(/\\s+/); return w.length<=8 ? enc(w.join(" ")) : enc(w.slice(0,4).join(" "))+","+enc(w.slice(-3).join(" ")); };
const RES = {visible:["Visible","ok"],collapsed:["In a closed section","ok"],plain:["Found without a browser","ok"],near:["Not exact","bad"],missing:["Missing","bad"],unreadable:["Unreadable","bad"]};
const FLAG = {locale_address:"Translated copy of the page",side_door_host:"Mirror or third-party host",joined_cells:"Joins table cells or list items",landed_elsewhere:"Browser was sent to another address",in_closed_section:"Reader must open a section",help_center_has_no_record:"Help center does not know this article",over_25_words:"Over 25 words",has_ellipsis:"Has an ellipsis",bad_address:"Address is not valid"};
const dates = d => Object.entries(d).map(([k,v])=>({help_center_created:"Article created",help_center_edited:"Article last edited",updated_at:"Page updated","ms.date":"Page dated","article:modified_time":"Page modified","og:updated_time":"Page updated",http_last_modified:"Server last-modified","dcterms.modified":"Page modified"}[k]||k)+": "+String(v).slice(0,16).replace("T"," ")).join(" · ");
function rowHtml(r, stamps){
  const [label,cls] = RES[r.r];
  return \`<div class="card\${stamps&&state.s[r.i]?" done":""}" data-i="\${r.i}">
    <div class="meta"><b>\${esc(D.names[r.v]||r.v)}</b><span class="pill \${cls}">\${label}</span>\${r.f.map(f=>\`<span class="pill">\${esc(FLAG[f]||f)}</span>\`).join("")}</div>
    <div class="ex">\${r.b||r.a?\`<span class="ctx">…\${esc(r.b)}</span><mark>\${esc(r.q)}</mark><span class="ctx">\${esc(r.a)}…</span>\`:\`<mark>\${esc(r.q)}</mark>\`}</div>
    \${r.n?\`<p class="small">Why: \${esc(r.n)}</p>\`:""}
    <p class="small">\${esc(r.u)}\${r.l?"<br>Landed on: "+esc(r.l):""}\${Object.keys(r.d).length?"<br>"+esc(dates(r.d)):""}<br>Opened \${esc(String(r.t).slice(0,16).replace("T"," "))} UTC\${r.w?" with "+esc(r.w):""} · found by \${esc(r.fb)}</p>
    <div class="links"><a href="\${esc(r.u)}#:~:text=\${frag(r.q)}" target="_blank" rel="noopener">Open at the quote ↗</a><button class="btn" type="button" data-copy="\${r.i}">Copy quote</button></div>
    \${stamps?\`<div class="stamps">\${[["here","yes","Found, word for word, at this address"],["else","no","The words are there, but at a different address"],["no","no","Not found or different wording"],["noload","no","Page won't load"]].map(([v,c,t])=>\`<button class="stamp \${c}" type="button" aria-pressed="\${state.s[r.i]===v}" data-stamp="\${r.i}" data-v="\${v}">\${t}</button>\`).join("")}</div>\`:""}
  </div>\`;
}
let state = {s:{}}, ref = null, ready = false, timer = null, limit = 40;
const KEY = "vaw-ledger-" + D.date;
function renderSample(){
  document.getElementById("sample").innerHTML = D.sample.map(i=>rowHtml(D.rows[i], true)).join("");
  const done = D.sample.filter(i=>state.s[i]); const agree = done.filter(i=>state.s[i]==="here").length;
  document.getElementById("score").textContent = done.length ? \`\${agree} of \${done.length} checked held up\` : "0 of "+D.sample.length+" checked";
  document.getElementById("scorenote").textContent = done.length===D.sample.length ? \`All \${D.sample.length} checked. Tell Claude "ledger stamps are in" and it will read them.\` : \`\${D.sample.length-done.length} to go. Your stamps save as you go.\`;
}
function filtered(){
  const v=fv.value, r=fr.value, f=ff.value, q=fq.value.trim().toLowerCase();
  return D.rows.filter(x=>(!v||x.v===v)&&(!r||(r==="problem"?["near","missing","unreadable"].includes(x.r):x.r===r))&&(!f||(f==="any"?x.f.length:x.f.includes(f)))&&(!q||(x.q+" "+x.u).toLowerCase().includes(q)));
}
function renderList(){
  const rows = filtered();
  document.getElementById("shown").textContent = \`\${rows.length} of \${D.rows.length} quotes\`;
  document.getElementById("list").innerHTML = rows.slice(0,limit).map(r=>rowHtml(r,false)).join("") || '<p class="small">Nothing matches these filters.</p>';
  document.getElementById("more").hidden = rows.length<=limit;
}
const fv=document.getElementById("fv"), fr=document.getElementById("fr"), ff=document.getElementById("ff"), fq=document.getElementById("fq");
[...new Set(D.rows.map(r=>r.v))].forEach(v=>fv.insertAdjacentHTML("beforeend",\`<option value="\${esc(v)}">\${esc(D.names[v]||v)}</option>\`));
[...new Set(D.rows.flatMap(r=>r.f))].sort().forEach(f=>ff.insertAdjacentHTML("beforeend",\`<option value="\${esc(f)}">\${esc(FLAG[f]||f)}</option>\`));
for (const el of [fv,fr,ff]) el.addEventListener("change",()=>{limit=40;renderList()});
fq.addEventListener("input",()=>{limit=40;renderList()});
document.getElementById("more").addEventListener("click",()=>{limit+=80;renderList()});
function setSave(t){document.getElementById("save").textContent=t}
function persist(){
  try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}
  if(!ready) return;
  clearTimeout(timer);
  timer=setTimeout(async()=>{
    if(!ref){setSave("Saved in this browser only.");return}
    try{ state.updated=new Date().toString(); await ref.set(state); setSave("Saved. Claude can read these stamps."); }
    catch(e){ setSave("Couldn't save online; kept in this browser."); }
  },500);
}
document.addEventListener("click",async e=>{
  const t=e.target.closest("button"); if(!t) return;
  if(t.dataset.stamp){const i=t.dataset.stamp; if(state.s[i]===t.dataset.v) delete state.s[i]; else state.s[i]=t.dataset.v; renderSample(); persist()}
  if(t.dataset.copy){try{await navigator.clipboard.writeText(D.rows[t.dataset.copy].q);t.textContent="Copied"}catch(err){t.textContent="Select the quote and copy it"}}
});
try{const s=JSON.parse(localStorage.getItem(KEY)||"null"); if(s&&s.s) state=s}catch(e){}
renderSample(); renderList();
(async()=>{
  const fail=setTimeout(()=>{ready=true;setSave("Saving in this browser only.")},10000);
  try{
    const c=window.claude; const db=c&&c.use?await c.use("db"):null;
    if(!db){clearTimeout(fail);ready=true;setSave("Saving in this browser only.");return}
    ref=db.doc("ledger/"+D.date);
    const snap=await ref.get();
    const data=snap&&(typeof snap.data==="function"?snap.data():(snap.data!==undefined?snap.data:snap));
    if(data&&typeof data==="object"&&data.s){state=Object.assign({s:{}},JSON.parse(JSON.stringify(data)));renderSample()} // saved documents come back frozen: load a copy
    clearTimeout(fail);ready=true;setSave("Stamps save automatically. Claude can read them.");
  }catch(e){clearTimeout(fail);ready=true;setSave("Saving in this browser only.")}
})();
}
</script>
</body>
</html>
`);
