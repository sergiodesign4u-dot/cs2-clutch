#!/usr/bin/env node
/* design/kit/tools/census.js: the census of forms, the walk of stage 08 (steps 1 and 6) over the whole product, stage 12 step 5 (D-324).
 *
 *   node design/kit/tools/census.js <out.json> [base]
 *
 * Every state design/_nav.js registers, at 1440 and at 360, and the grey page each was copied from, at 1440. For each control of the product its
 * computed style, never the rule; a control is a, button, label, summary, input, select, textarea, [role=button], [onclick], or an element that brings
 * a cursor: pointer its parent does not have. Everything is taken first; the fold into the three lists is census-fold.py. Also taken: which classes
 * stand on each page, so a class no page wears and a class no css draws can be named. */
const path = require('path'), fs = require('fs');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/homebrew/lib/node_modules/playwright'); }
const ROOT = path.resolve(__dirname, '../../..'), OUT = process.argv[2] || 'census.json', BASE = process.argv[3] || 'http://127.0.0.1:8765/';
global.window = {}; global.document = { getElementById: () => null, addEventListener: () => {} };
require(path.join(ROOT, 'design/_nav.js'));
const jobs = [], grey = new Set();
window.DESIGN_NAV.screens.forEach(s => s.states.forEach(t => { const at = { screen: s.name, node: t.node, grey: t.grey };
  for (const w of [1440, 360]) jobs.push({ ...at, url: 'design/' + t.file, w }); if (t.grey && !grey.has(t.grey)) { grey.add(t.grey); jobs.push({ ...at, url: 'wireframes/' + t.grey, w: 1440, isGrey: true }); } }));
function read() {
  const KEEP = ['font-size', 'font-weight', 'letter-spacing', 'text-transform', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'border-top-left-radius', 'border-top-width', 'border-top-color',
    'border-bottom-width', 'border-left-width', 'background-color', 'background-image', 'color', 'transform', 'box-shadow', 'text-decoration-line'];
  const set = new Set(document.querySelectorAll('a, button, label, summary, input, select, textarea, [role="button"], [onclick]'));
  for (const e of document.body.querySelectorAll('*')) { if (set.has(e) || e instanceof SVGElement || getComputedStyle(e).cursor !== 'pointer') continue; if (getComputedStyle(e.parentElement).cursor !== 'pointer') set.add(e); }
  const out = [], cls = new Set(), seen = new Set(), skip = e => e.closest('#sidebar, .nav-mobile, .nav-grip, script, style, noscript, template');
  for (const e of document.querySelectorAll('body, body *')) if (!skip(e)) { const v = e.classList.length && e.checkVisibility(); e.classList.forEach(c => { cls.add(c); if (v) seen.add(c); }); }
  document.querySelectorAll('template').forEach(t => t.content.querySelectorAll('*').forEach(e => e.classList.forEach(c => cls.add(c))));
  for (const e of set) { if (skip(e)) continue; const c = getComputedStyle(e), r = e.getBoundingClientRect(), anc = [];
    for (let x = e.parentElement; x && x !== document.body && anc.length < 4; x = x.parentElement) if (x.classList[0]) anc.push(x.classList[0]);
    out.push({ tag: e.tagName.toLowerCase(), type: e.type || '', cls: e.getAttribute('class') || '', anc: anc.join(' < '), text: (e.innerText || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 80), name: e.getAttribute('aria-label') || '',
      off: !!(e.disabled || e.getAttribute('aria-disabled') === 'true'), on: e.getAttribute('aria-pressed') || e.getAttribute('aria-current') || e.getAttribute('aria-selected') || (e.checked ? 'checked' : ''), main: !!e.closest('main, .dialog'),
      vis: r.width > 0 && r.height > 0 && c.visibility === 'visible', w: Math.round(r.width), h: Math.round(r.height), s: KEEP.map(k => c.getPropertyValue(k).slice(0, 140)) }); }
  const d = document.documentElement; return { cw: d.clientWidth, sw: d.scrollWidth, cls: [...cls], seen: [...seen], ctrls: out };
}
(async () => {
  const loads = [], bad = [], N = jobs.length;
  await Promise.all([0, 1, 2, 3, 4, 5, 6].map(async () => { const b = await pw.chromium.launch(); let j;
    while ((j = jobs.shift())) { const p = await b.newPage({ viewport: { width: j.w, height: 900 }, reducedMotion: 'reduce' }); p.on('pageerror', e => bad.push(j.url + ' ' + j.w + ' ' + e.message));
      try { await p.goto(BASE + j.url, { waitUntil: 'load' }); await p.waitForTimeout(450); const r = await p.evaluate(read); if (r.cw !== j.w || r.sw > r.cw) bad.push(j.url + ' at ' + j.w + ': ' + r.cw + ', scroll ' + r.sw); loads.push({ ...j, ...r }); }
      catch (e) { bad.push(j.url + ' ' + j.w + ' not read: ' + e.message.slice(0, 90)); } await p.close(); } await b.close(); }));
  fs.writeFileSync(OUT, JSON.stringify(loads)); const c = loads.filter(l => !l.isGrey);
  console.log(N + ' loads, ' + loads.length + ' read; coloured ' + c.length + ', controls ' + c.reduce((a, l) => a + l.ctrls.length, 0) + ', visible ' + c.reduce((a, l) => a + l.ctrls.filter(x => x.vis).length, 0));
  console.log('errors, width, scroll: ' + (bad.length ? '\n  ' + bad.join('\n  ') : 'none'));
})();
