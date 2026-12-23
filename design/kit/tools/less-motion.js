#!/usr/bin/env node
/* design/kit/tools/less-motion.js: does all motion stop when the reader asks for less, stage 11 step 6 (D-308, D-309).
 *
 *   node design/kit/tools/less-motion.js [base]          e.g.  node design/kit/tools/less-motion.js http://127.0.0.1:8765/
 *   node design/kit/tools/less-motion.js [base] --use    the screens in use, Chromium and WebKit
 *
 * It stands in place of a safety net on *: the net would hide a component that does not read the tokens, this names it. Run it on every batch
 * of stage 12.
 *
 * At rest: every state of every coloured screen (design/_nav.js) and every page of the stand, at 360 and 1440, each opened twice, with and
 * without prefers-reduced-motion. Reads the transition and animation times of every element and its two pseudo-elements. Prints:
 *   OVER       an element over 1ms with less motion: a defect. Clean at the close of stage 11: none.
 *   OFF SCALE  a time that is none of --dur-fast, --dur-base, --dur-slow with motion on: each must be a named exception of motion.md.
 *   WIDTH      a page whose measured width is not the set one, or that scrolls sideways.
 * In use: opens, counts, sells, pays, filters; prints any animation over 1ms with less motion, a state that did not appear, and, with motion on
 * at 360, a frame in which the page scrolled sideways. A new screen with acts of its own gets a line in ACTS.
 * The table goes to .playwright-mcp/tools-out/less-motion.json (ignored by git). About two minutes at rest, one in use. Exit code 1 if anything is OVER or unseen. */
const path = require('path'), fs = require('fs');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/homebrew/lib/node_modules/playwright'); }
const ROOT = path.resolve(__dirname, '../../..'), args = process.argv.slice(2), USE = args.includes('--use'), BASE = args.find(a => /^http/.test(a)) || 'http://127.0.0.1:8765/';
const OUT = path.join(ROOT, '.playwright-mcp/tools-out');
global.window = {}; global.document = { getElementById: () => null, addEventListener: () => {} };
require(path.join(ROOT, 'design/_nav.js'));
const PAGES = [], SCALE = [200, 300, 400]; /* --dur-fast, --dur-base, --dur-slow */
window.DESIGN_NAV.screens.forEach(s => s.states.forEach(t => PAGES.push('design/' + t.file)));
fs.readdirSync(path.join(ROOT, 'design/kit')).filter(f => f.endsWith('.html')).forEach(f => PAGES.push('design/kit/' + f));

/* runs in the page */
function read() {
  const ms = x => Math.max(...x.split(',').map(v => { v = v.trim(); return v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000; })), out = {};
  for (const e of document.querySelectorAll('body *')) {
    if (e.closest('script, style, #sidebar, .nav-grip')) continue; /* the roadmap panel is not the product */
    for (const q of [null, '::before', '::after']) {
      const c = getComputedStyle(e, q); if (q && c.content === 'none') continue;
      const t = ms(c.transitionDuration), a = c.animationName === 'none' ? 0 : ms(c.animationDuration); if (!t && !a) continue;
      const cl = (e.getAttribute('class') || '').split(' ')[0]; if (/^(kp|kt|mt|cp|dz|nav)(-|$)/.test(cl) || e.closest('[class^="mt-"]')) continue; /* the stand's own dress */
      const p = e.parentElement, k = (cl ? '.' + cl : '.' + String(p.getAttribute('class') || p.tagName).split(' ')[0] + ' > ' + e.tagName.toLowerCase()) + (q || '');
      const w = out[k] = out[k] || { all: [], anim: '', a: 0, loop: false };
      c.transitionDuration.split(',').forEach(v => { v = ms(v); if (v && w.all.indexOf(v) < 0) w.all.push(v); });
      if (a >= w.a && a) { w.a = a; w.anim = c.animationName; w.loop = /infinite/.test(c.animationIterationCount); }
    }
  }
  const d = document.documentElement; return { out, cw: d.clientWidth, sw: d.scrollWidth };
}
async function rest() {
  const jobs = [], all = {}, width = [];
  for (const w of [360, 1440]) for (const u of PAGES) for (const m of ['no-preference', 'reduce']) jobs.push({ w, u, m });
  const total = jobs.length;
  async function hand() {
    const b = await pw.chromium.launch(), ctx = {}; let j;
    while ((j = jobs.shift())) {
      const key = j.w + j.m; ctx[key] = ctx[key] || await b.newContext({ viewport: { width: j.w, height: 900 }, reducedMotion: j.m });
      const p = await ctx[key].newPage();
      try {
        await p.goto(BASE + j.u, { waitUntil: 'load' }); await p.waitForTimeout(350);
        const r = await p.evaluate(read); if (r.cw !== j.w || r.sw > r.cw) width.push(j.u + ' at ' + j.w + ': ' + r.cw + ', scroll ' + r.sw);
        for (const k in r.out) { const x = all[k] = all[k] || {}, s = x[j.m] = x[j.m] || { all: [], a: 0, anim: '', loop: false, at: j.u }, v = r.out[k];
          v.all.forEach(t => { if (s.all.indexOf(t) < 0) s.all.push(t); }); if (v.a >= s.a && v.a) { s.a = v.a; s.anim = v.anim; s.loop = v.loop; } }
      } catch (e) { width.push(j.u + ' at ' + j.w + ': not read, ' + e.message.slice(0, 80)); }
      await p.close();
    }
    await b.close();
  }
  await Promise.all([hand(), hand(), hand(), hand()]); /* a browser each */
  fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, 'less-motion.json'), JSON.stringify(all, null, 1));
  const over = [], off = [];
  for (const k of Object.keys(all).sort()) {
    const y = all[k].reduce, x = all[k]['no-preference'];
    if (y && (Math.max(0, ...y.all) > 1 || y.a > 1)) over.push(k + ' ' + y.all.join('/') + ' ' + y.anim + ' ' + y.a + ' (' + y.at + ')');
    if (x) { const o = x.all.filter(t => SCALE.indexOf(t) < 0), own = x.a && (x.loop || SCALE.indexOf(x.a) < 0); if (o.length || own) off.push(k + ' ' + o.join('/') + (own ? ' ' + x.anim + ' ' + x.a + (x.loop ? ', a loop' : '') : '')); }
  }
  console.log(total + ' loads of ' + PAGES.length + ' pages, ' + Object.keys(all).length + ' kinds of element that move');
  console.log('OVER 1ms with less motion: ' + (over.length ? '\n  ' + over.join('\n  ') : 'none'));
  console.log('WIDTH: ' + (width.length ? '\n  ' + width.join('\n  ') : 'every page as wide as set, none scrolls sideways'));
  console.log('OFF SCALE, each a named exception or a defect: ' + off.length + '\n  ' + off.join('\n  '));
  return !over.length;
}

/* the screens in use: [name, page, what is done, what must be seen] */
const see = (p, s) => p.locator(s).first().evaluate(x => { const r = x.getBoundingClientRect(); return x.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && r.width > 0 && r.height > 0; });
const click = (p, s, n) => p.locator(s).nth(n || 0).click();
const ACTS = [
  ['a question opens', 'index.html', p => click(p, '.disclosure:not([open]) > summary:visible'), '.disclosure[open] .disclosure__body:visible'],
  ['the drawer', 'index.html', p => click(p, '.header__menu:visible'), '.rail', 'narrow'],
  ['Sign in', 'index.html', async p => { await click(p, '[data-layer="signin-layer"]:visible'); await p.locator('#signin-layer .dialog').waitFor({ state: 'visible' }); }, '#signin-layer .dialog'],
  ['three cases open', 'case.html?account', async p => { await click(p, '.commit__count .seg__opt:visible', 2); await p.waitForTimeout(300); await click(p, '.commit .button--primary:visible'); await p.waitForSelector('.case-stage[data-phase="won"]', { timeout: 14000 }); await p.waitForTimeout(700); }, '.case-stage .outcome'],
  ['an item is sold', 'account.html', async p => { await p.locator('.item-card input[type=checkbox]').first().click({ force: true }); await click(p, '[data-sel-act="sell"]'); await p.waitForTimeout(150); await click(p, '[data-sel-act="sell"]'); }, '.item-card__band'],
  ['the account menu', 'account.html', p => click(p, '.account-menu__trigger:visible'), '.account-menu a'],
  ['Cash out', 'account.html', async p => { await p.locator('.item-card input[type=checkbox]').first().click({ force: true }); await click(p, '[data-layer="cashout-layer"]:visible'); }, '#cashout-layer .dialog'],
  ['a payment method', 'account.html', async p => { await click(p, '[data-layer="deposit-layer"]:visible'); await p.waitForTimeout(500); await click(p, '#deposit-layer .methods__t[data-pay-kind="card"]'); }, '#deposit-layer .pay-panel__route:not([hidden])'],
  ['nothing matches', 'catalogue.html?account', async p => { await click(p, '[data-filter-open]:visible'); await p.waitForTimeout(500); await p.fill('#f-name', 'zzzz'); await click(p, '[data-apply]'); }, '[data-empty]'],
  ['a favourite is kept', 'catalogue.html?account', p => click(p, '.fav[aria-pressed="false"]:visible'), '.fav[aria-pressed="true"]'],
  ['a limit is saved', 'responsible.html?account', async p => { const r = p.locator('[data-rp-row="dep"]'); await r.locator('input').first().fill('50'); await r.locator('button:visible').last().click(); }, '.limits__answer'],
  ['Cookie settings', 'signin.html', p => p.locator('.footer__link--button').evaluate(b => { const d = b.closest('details'); if (d) d.open = true; b.click(); }), '.consent--choose input'],
  ['an empty message is refused', 'support.html?account', p => click(p, '[data-send]'), '.note--refuse'],
  ['the contents of a document open', 'legal.html', p => click(p, '.doc-toc:not([open]) > summary'), '.doc-toc[open] .doc-toc__a', 'narrow'],
  ['an empty check is refused', 'fair.html', p => click(p, 'form [type=submit]'), 'form .note--refuse'],
  ['the shelf of copies opens', 'kit/batch-5.html', p => click(p, '.picker__copy .button:visible'), '.picker__shelf:not([hidden]) .copy-card'],
  ['a payment is sent', 'deposit-card.html', async p => { await p.locator('main .field--declare input').check(); await click(p, 'main .dock__act .button'); }, '.dock.is-sending .note']
];
async function use() {
  let bad = 0;
  await Promise.all(['chromium', 'webkit'].map(async eng => {
    const b = await pw[eng].launch();
    for (const [w, m] of [[360, 'reduce'], [1440, 'reduce'], [360, 'no-preference']]) for (const [name, page, act, seen, only] of ACTS) {
      if (only === 'narrow' && w > 900) continue;
      const c = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: m });
      await c.addInitScript(() => {
        window.__over = {}; window.__wide = 0; const nm = t => ((t.getAttribute && t.getAttribute('class')) || t.tagName).split(' ')[0], A = Element.prototype.animate;
        Element.prototype.animate = function (k, o) { const t = typeof o === 'number' ? o : o.duration; if (t > 1) window.__over['script ' + nm(this) + ' ' + t] = 1; return A.apply(this, arguments); };
        ['transitionrun', 'animationstart'].forEach(n => document.addEventListener(n, ev => ev.target.getAnimations({ subtree: true }).forEach(a => { const t = a.effect.getTiming(); if (t.duration > 1 || t.delay > 1) window.__over[nm(a.effect.target) + (a.effect.pseudoElement || '') + ' ' + (a.transitionProperty || a.animationName) + ' ' + t.duration] = 1; }), true));
        (function f() { const d = document.documentElement; if (d) window.__wide = Math.max(window.__wide, d.scrollWidth - d.clientWidth); requestAnimationFrame(f); })();
      });
      const p = await c.newPage(); p.setDefaultTimeout(9000);
      try {
        await p.goto(BASE + 'design/' + page); await p.waitForTimeout(250); await act(p); await p.waitForTimeout(m === 'reduce' ? 200 : 700);
        const ok = await see(p, seen), r = await p.evaluate(() => [Object.keys(window.__over), window.__wide]), over = m === 'reduce' ? r[0] : [];
        if (!ok || over.length || r[1] > 0) { bad++; console.log(eng, w, m, name + ':', ok ? 'seen' : 'NOT SEEN', over.length ? 'OVER ' + over.join(', ') : '', r[1] > 0 ? 'SIDEWAYS by ' + r[1] : ''); }
      } catch (e) { bad++; console.log(eng, w, m, name + ': FAILED', e.message.slice(0, 120).replace(/\n/g, ' ')); }
      await c.close();
    }
    await b.close();
  }));
  console.log(ACTS.length + ' acts, two browsers: ' + (bad ? bad + ' to look at' : 'every state seen, nothing over 1ms with less motion, no frame sideways'));
  return !bad;
}
(USE ? use() : rest()).then(ok => process.exit(ok ? 0 : 1));
