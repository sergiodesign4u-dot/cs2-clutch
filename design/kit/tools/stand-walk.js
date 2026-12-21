#!/usr/bin/env node
/* design/kit/tools/stand-walk.js: every page of the stand at 375 and 1440, stage 08 step 9 (D-278, D-279).
 *
 *   node design/kit/tools/stand-walk.js [base]
 *
 * For each page of design/kit/_nav.js: a failed request, a script error, a sideways scroll, and text of the stand under 11px or at a half
 * pixel (code, the live component scenes and the hub's minis left out: a product component keeps its own sizes, the Badge its 10px). Then the coverage of
 * the system: every name declared in design/system/tokens.css must be written on some page of the stand (the icons by their short name on
 * icons.html). Both were clean at the close of stage 08: 79 pages, 694 names. Since D-297 a half pixel means exactly .5: a fluid size on clamp()
 * computes to any fraction and is not one; and the names are read from the text as written (textContent, not innerText), so an uppercase
 * label still counts. Text at 0px is not drawn (a title the art carries, read by a screen reader) and is not counted. */
const path = require('path');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/homebrew/lib/node_modules/playwright'); }
const REPO = path.resolve(__dirname, '../../..'), BASE = process.argv[2] || 'http://127.0.0.1:8765/', fs = require('fs');
global.window = {}; global.document = { getElementById: () => null, addEventListener: () => {}, readyState: 'loading', querySelector: () => null };
require(path.join(REPO, 'design/kit/_nav.js'));
const pages = []; window.KIT_NAV.groups.forEach(g => g.pages.forEach(p => pages.push(p.file)));
const tok = fs.readFileSync(path.join(REPO, 'design/system/tokens.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const names = [...new Set([...tok.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]))];
(async () => { const b = await pw.chromium.launch(); const agg = {}; const bad = []; let text = '';
  const q = []; for (const w of [375, 1440]) for (const pg of pages) q.push([w, pg]);
  await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) { const [w, pg] = q.shift(); const p = await b.newPage({ viewport: { width: w, height: 900 } }); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
    await p.goto(BASE + 'design/kit/' + pg, { waitUntil: 'networkidle' });
    const r = await p.evaluate(() => { const o = {}; const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) { if (!n.textContent.trim()) continue; const e = n.parentElement; if (e.closest('code, pre, kbd, .cp-stage, .kt-scene, [data-dim], .cp-cell, .kc-mini, script, style')) continue; const fs = getComputedStyle(e).fontSize, v = parseFloat(fs); if ((v > 0 && v < 11) || (v % 1 !== 0 && Math.abs(v * 2 - Math.round(v * 2)) < 0.001)) { const k = fs + ' ' + String(e.className || e.tagName).split(' ')[0]; o[k] = (o[k] || 0) + 1; } } return { o, ox: document.documentElement.scrollWidth - document.documentElement.clientWidth, text: (() => { let t = ''; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let m; while ((m = w.nextNode())) if (!m.parentElement.closest('script, style')) t += m.textContent + '\n'; return t; })() }; });
    if (w === 1440) text += r.text; for (const k in r.o) { agg[k] = agg[k] || new Set(); agg[k].add(pg); } if (r.ox > 0 || errs.length) bad.push([pg, w, r.ox, errs]); await p.close(); } }));
  console.log(pages.length + ' pages at 375 and 1440'); console.log('errors or sideways scroll:', bad.length ? JSON.stringify(bad) : 'none');
  for (const [k, v] of Object.entries(agg)) console.log('small or half-pixel text:', k, v.size, [...v].slice(0, 4).join(','));
  const miss = names.filter(n => !text.includes(n) && !(n.startsWith('--icon-') && new RegExp('(^|[^a-z-])' + n.slice(7) + '([^a-z-]|$)', 'm').test(text)));
  console.log('names in tokens.css:', names.length, '; not written on any stand page:', miss.length ? miss.join(' ') : 'none'); await b.close(); })();
