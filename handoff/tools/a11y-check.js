#!/usr/bin/env node
/* handoff/tools/a11y-check.js: the runs behind handoff/docs/a11y.md, stage 13 step 4. It changes nothing.
 *
 *   node handoff/tools/a11y-check.js <contrast | light | focus | keys | size | names> [base] [--only=part of a file name, several by commas] [--hands=4] [--at=part of a view's name, size only]
 *
 * contrast  every text of every state in design/_nav.js at 360 and 1440, against the pixels under it with the text hidden (CLAUDE.md: the worst pixel).
 *           4.5:1, or 3:1 from 24px or from 18.66px bold. A disabled control is left out, as WCAG 1.4.3 leaves it out.
 * light     the same on the component pages of the stand in the light theme, the specimens alone. The product ships dark (D-276): a stress test.
 * focus     Tab through every state at 360 and 1440: does every stop show, is it covered, does it draw a ring; the ring of each kind of control is
 *           read in pixels, with the focus and without, 3:1. Then the kinds of the stand in the light theme.
 * keys      each layer and menu opened from the keyboard: the focus goes in, Tab stays in, Escape closes, the focus comes back.
 * size      the browser's text at 200 % and at 150 % (its own setting, not a style), the page at 200 % zoom, and 320px (WCAG 1.4.4, 1.4.10):
 *           a page that scrolls sideways, a text that is cut, a text or a button that stands over another text, a word broken in the middle (D-352).
 * names     the accessibility tree of the browser: a control or a picture with no name, a page with no title, language, main or h1, an id used twice, a target
 *           under 24px (WCAG 2.5.8).
 * A run takes two to four minutes with four hands; alone on the machine give it --hands=8.
 * size needs Google Chrome beside Playwright: the browser Playwright brings does not read the text setting. Run two at a time, no more: each opens four
 * browsers, and a starved server reads as a broken page.
 * The table of each run goes to .playwright-mcp/tools-out/a11y-<run>.json (ignored by git). Exit code 1 when a run has something to look at. */
const path = require('path'), fs = require('fs'), os = require('os');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/homebrew/lib/node_modules/playwright'); }
const ROOT = path.resolve(__dirname, '../..'), args = process.argv.slice(2), RUN = args[0], BASE = args.find(a => /^http/.test(a)) || 'http://127.0.0.1:8765/';
const HANDS = +(args.find(a => /^--hands=/.test(a)) || '--hands=4').slice(8);
const AT = (args.find(a => /^--at=/.test(a)) || '').slice(5); /* size alone: which of its views, a pattern, '150|200 % at 360' */
const ONLY = (args.find(a => /^--only=/.test(a)) || '').slice(7), OUT = path.join(ROOT, '.playwright-mcp/tools-out');
global.window = {}; global.document = { getElementById: () => null, addEventListener: () => {} };
require(path.join(ROOT, 'design/_nav.js'));
const STATES = []; window.DESIGN_NAV.screens.forEach(s => s.states.forEach(t => STATES.push('design/' + t.file)));
const KIT = fs.readdirSync(path.join(ROOT, 'design/kit')).filter(f => f.endsWith('.html') && fs.readFileSync(path.join(ROOT, 'design/kit', f), 'utf8').includes('kt-scene')).map(f => 'design/kit/' + f);
const pick = l => l.filter(u => !ONLY || ONLY.split(',').some(o => u.includes(o)));
const save = (n, d) => { fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, 'a11y-' + n + '.json'), JSON.stringify(d, null, 1)); };

/* the web fonts are asked for once a run and handed to every page from memory: each page opens clean, and no page waits for the network */
const FONTS = new Map();
async function fonts(c) {
  await c.route(/fonts\.(googleapis|gstatic)\.com/, async r => {
    const u = r.request().url(); if (!FONTS.has(u)) FONTS.set(u, (async () => { const x = await r.fetch(); return { status: x.status(), headers: x.headers(), body: await x.body() }; })());
    try { await r.fulfill(await FONTS.get(u)); } catch (e) { FONTS.delete(u); await r.continue().catch(() => {}); }
  });
}
/* one browser a hand, the jobs shared */
async function each(jobs, hands, fn) {
  const errs = [];
  await Promise.all(Array.from({ length: hands }, async () => {
    const b = await pw.chromium.launch(); let j;
    while ((j = jobs.shift())) {
      for (let go = 0; go < 2; go++) {
        const c = await b.newContext({ viewport: { width: j.w, height: j.h || 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
        if (j.light) await c.addInitScript(() => { try { localStorage.setItem('kit-theme', 'light'); } catch (e) {} });
        await fonts(c); const p = await c.newPage(); p.setDefaultTimeout(20000);
        try { await p.goto(BASE + j.u, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); await fn(p, j); await c.close(); break; }
        catch (e) { await c.close(); if (go) errs.push(j.u + ' at ' + j.w + ': ' + e.message.slice(0, 120).replace(/\n/g, ' ')); }
      }
    }
    await b.close();
  }));
  if (errs.length) console.log('NOT READ: ' + errs.length + '\n  ' + errs.join('\n  '));
  return errs.length;
}

/* ---------- contrast ---------- */
function runsOf(scope) { /* in the page */
  const out = [], tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  const rgb = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v[3] == null ? 1 : v[3]]; };
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const any = c => rgb(c) || (() => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; })();
  const name = e => { const a = []; for (let x = e; x && x !== document.body && a.length < 3; x = x.parentElement) a.unshift(x.tagName.toLowerCase() + (x.classList[0] ? '.' + x.classList[0] : '')); return a.join(' > '); };
  while ((n = tw.nextNode())) {
    const t = n.textContent.trim(), e = n.parentElement; if (!t || !e || (scope && !e.closest(scope))) continue;
    if (e.closest('#sidebar, .nav-mobile, .nav-grip, script, style, noscript, [hidden], :disabled, [inert]')) continue;
    const cs = getComputedStyle(e); if (cs.visibility !== 'visible') continue;
    let tiny = false, op = 1; for (let x = e, k = 0; x; x = x.parentElement, k++) { const xs = getComputedStyle(x); op *= +xs.opacity; if (k < 4) { const b = x.getBoundingClientRect(); if ((b.width <= 2 || b.height <= 2) && (xs.overflow !== 'visible' || xs.clip !== 'auto' || xs.clipPath !== 'none')) tiny = true; } }
    if (tiny || op < .05 || !e.checkVisibility()) continue; const shut = e.closest('details:not([open])'); if (shut && !e.closest('summary')) continue;
    const col = any(cs.webkitTextFillColor || cs.color), r = document.createRange(); if (!col[3]) continue; /* a name still loading is drawn as a bar, with no ink */ r.selectNodeContents(n);
    for (const q of r.getClientRects()) {
      if (q.width < 4 || q.height < 6 || q.left < -1 || q.right > innerWidth + 1) continue;
      if ([[.5, .5], [.05, .1], [.95, .1], [.05, .9], [.95, .9]].some(k => { const hit = document.elementFromPoint(q.left + q.width * k[0], q.top + q.height * k[1]); return !hit || !(e.contains(hit) || hit.contains(e)); })) continue; /* a bar or a layer lies on it */
      out.push({ t: t.slice(0, 44), at: name(e), x: q.left, y: q.top, w: q.width, h: q.height, col, a: col[3] * op, fs: parseFloat(cs.fontSize), fw: +cs.fontWeight || 400, clip: cs.webkitBackgroundClip === 'text', off: !!e.closest('[aria-disabled="true"]') });
    }
  }
  return out;
}
async function under(p, shot, runs) { /* a blank page's canvas counts the pixels: the page itself is not asked to */
  return p.evaluate(async ({ png, runs }) => {
    const im = new Image(); im.src = 'data:image/png;base64,' + png; await im.decode();
    const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(im, 0, 0);
    const f = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }, L = c => .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]);
    const ratio = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
    return runs.map(r => {
      const x0 = Math.max(0, Math.round(r.x + 1)), y0 = Math.max(0, Math.round(r.y + 1)), x1 = Math.min(cv.width, Math.round(r.x + r.w - 1)), y1 = Math.min(cv.height, Math.round(r.y + r.h - 1)); if (x1 <= x0 || y1 <= y0) return null;
      const d = cx.getImageData(x0, y0, x1 - x0, y1 - y0).data, rs = []; let worst = 99, bgw = null;
      for (let i = 0; i < d.length; i += 4) { const bg = [d[i], d[i + 1], d[i + 2]], q = ratio([0, 1, 2].map(k => r.a * r.col[k] + (1 - r.a) * bg[k]), bg); rs.push(q); if (q < worst) { worst = q; bgw = bg; } }
      rs.sort((a, b) => a - b);
      return { t: r.t, at: r.at, fs: r.fs, fw: r.fw, need: r.fs >= 24 || (r.fs >= 18.66 && r.fw >= 700) ? 3 : 4.5, min: +worst.toFixed(2), mid: +rs[rs.length >> 1].toFixed(2), ink: r.col.slice(0, 3).map(Math.round).join(','), a: +r.a.toFixed(2), bg: bgw.join(','), clip: r.clip, off: r.off };
    }).filter(Boolean);
  }, { png: shot.toString('base64'), runs });
}
const HIDE = '*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important}';
async function contrast(light) {
  const jobs = [], all = []; let texts = 0;
  if (light) pick(KIT).forEach(u => jobs.push({ u, w: 1440, light: true })); else for (const w of [1440, 360]) pick(STATES).forEach(u => jobs.push({ u, w }));
  const loads = jobs.length;
  const lost = await each(jobs, HANDS, async (p, j) => {
    if (!light) { await p.evaluate(() => document.querySelectorAll('details.disclosure').forEach(x => { x.removeAttribute('name'); x.open = true; })); await p.waitForTimeout(150); } /* an answer is a state: read open */
    const H = await p.evaluate(() => Math.min(15000, document.documentElement.scrollHeight)); await p.setViewportSize({ width: j.w, height: Math.max(900, H) }); await p.waitForTimeout(350);
    const runs = await p.evaluate(runsOf, light ? '.kt-scene' : null); await p.addStyleTag({ content: HIDE }); await p.waitForTimeout(200);
    const shot = await p.screenshot({ type: 'png' }), res = await under(p, shot, runs); texts += res.length;
    res.filter(r => r.min < r.need).forEach(r => all.push(Object.assign({ page: j.u, w: j.w }, r)));
  });
  save(light ? 'light' : 'contrast', all);
  const by = {}; all.forEach(r => { const k = r.at + ' | ' + r.ink + ' | ' + r.need, g = by[k] = by[k] || { n: 0, min: 99, pages: new Set(), r }; g.n++; g.pages.add(r.page); if (r.min < g.min) { g.min = r.min; g.r = r; } });
  const ks = Object.keys(by).sort((a, b) => by[a].min - by[b].min);
  console.log(loads + ' loads, ' + texts + ' lines of text. Under the threshold: ' + ks.length + ' kinds');
  ks.forEach(k => { const g = by[k], r = g.r; console.log('  ' + g.min + ' (mid ' + r.mid + ', needs ' + r.need + ') ' + k.split(' | ')[0] + ' "' + r.t + '" ' + r.fs + 'px/' + r.fw + ' ink ' + r.ink + '@' + r.a + ' on ' + r.bg + (r.clip ? ' CLIPPED TO TEXT' : '') + (r.off ? ' aria-disabled' : '') + ', ' + g.n + ' on ' + g.pages.size + ' pages, ' + r.page.split('/').pop() + ' at ' + r.w); });
  return !ks.length && !lost;
}

/* ---------- focus ---------- */
function stop() { /* in the page: what has the keyboard now */
  let e = document.activeElement; if (!e || e === document.body || e === document.documentElement) return null;
  const c = getComputedStyle(e), r = e.getBoundingClientRect(), cl = [...e.classList].filter(x => !/^(is|has|js)-/.test(x)).join('.');
  if (e.closest('#sidebar, .nav-mobile, .nav-grip')) return { panel: true };
  let host = e.tagName === 'INPUT' && e.closest('label, .file'); const bf = getComputedStyle(e, '::before'); /* a link that covers its card draws the ring on ::before, round the card (.daily__go) */
  if (!host && bf.content !== 'none' && bf.position === 'absolute' && bf.outlineStyle !== 'none' && parseFloat(bf.outlineWidth) > 0) for (host = e; host.parentElement && getComputedStyle(host).position === 'static';) host = host.parentElement;
  const hb = host && host.getBoundingClientRect(); /* a tick or a file field may draw its ring on the plate that holds it */
  if (!e.__n) { window.__c = (window.__c || 0) + 1; e.__n = window.__c; }
  let seen = r.width > 0 && r.height > 0 && c.visibility === 'visible', op = 1; for (let x = host || e; x; x = x.parentElement) op *= +getComputedStyle(x).opacity;
  const pts = [[.5, .5], [.15, .5], [.85, .5], [.5, .2], [.5, .8]].map(q => [r.left + r.width * q[0], r.top + r.height * q[1]]);
  const free = pts.filter(q => { const h = document.elementFromPoint(q[0], q[1]); return h && (h === e || e.contains(h) || h.contains(e) || (e.labels && [...e.labels].some(l => l.contains(h)))); }).length;
  return { id: e.__n, kind: e.tagName.toLowerCase() + (e.type && e.tagName === 'INPUT' ? '[' + e.type + ']' : '') + (cl ? '.' + cl : '') + (cl ? '' : ' in .' + ((e.parentElement.closest('[class]') || {}).classList || ['?'])[0]), text: (e.getAttribute('aria-label') || e.textContent || e.name || '').trim().replace(/\s+/g, ' ').slice(0, 40),
    seen: seen && op > .05, free, out: c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) > 0, box: hb ? [hb.left, hb.top, hb.width, hb.height] : [r.left, r.top, r.width, r.height], place: e.tabIndex < 0, ring: c.outlineColor, inw: r.bottom > 0 && r.top < innerHeight };
}
async function ring(p, s) { /* the picture with the focus and without it: what the focus draws, and how it reads on what stood there */
  const v = p.viewportSize(), m = 14, x = Math.max(0, s.box[0] - m), y = Math.max(0, s.box[1] - m), clip = { x, y, width: Math.min(v.width - x, s.box[2] + 2 * m), height: Math.min(v.height - y, s.box[3] + 2 * m) };
  if (clip.width < 4 || clip.height < 4) return null;
  await p.addStyleTag({ content: '*{caret-color:transparent!important}' }); await p.waitForTimeout(60);
  const on = await p.screenshot({ clip }); await p.evaluate(() => { window.__f = document.activeElement; window.__f.blur(); }); await p.waitForTimeout(60);
  const off = await p.screenshot({ clip }); await p.evaluate(() => window.__f.focus({ preventScroll: true }));
  return p.evaluate(async ({ a, b }) => {
    const px = async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); return x.getImageData(0, 0, c.width, c.height).data; };
    const A = await px(a), B = await px(b), f = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }, L = (d, i) => .2126 * f(d[i]) + .7152 * f(d[i + 1]) + .0722 * f(d[i + 2]), rs = [];
    for (let i = 0; i < A.length; i += 4) if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 24) { const x = L(A, i), y = L(B, i); rs.push((Math.max(x, y) + .05) / (Math.min(x, y) + .05)); }
    rs.sort((x, y) => x - y); return { changed: rs.length, strong: rs.filter(r => r >= 3).length, mid: rs.length ? +rs[rs.length >> 1].toFixed(2) : 0 };
  }, { a: on.toString('base64'), b: off.toString('base64') });
}
async function focus() {
  const kinds = {}, bad = [], jobs = []; let stops = 0, long = 0;
  for (const w of [1440, 360]) pick(STATES).forEach(u => jobs.push({ u, w })); if (!ONLY || ONLY.includes('kit')) pick(KIT).forEach(u => jobs.push({ u, w: 1440, light: true }));
  const loads = jobs.length;
  const lost = await each(jobs, HANDS, async (p, j) => {
    const been = new Set(); let empty = 0;
    for (let i = 0; i < 700; i++) {
      await p.keyboard.press('Tab'); let s = await p.evaluate(stop);
      if (!s) { if (++empty > 1) break; continue; } if (s.panel) continue; if (been.has(s.id)) break; been.add(s.id);
      if (j.light && !(await p.evaluate(() => !!document.activeElement.closest('.kt-scene')))) continue;
      stops++; if (i === 699) long++;
      for (let k = 0; k < 6 && (!s.seen || !s.free || !s.inw); k++) { await p.waitForTimeout(150); s = (await p.evaluate(stop)) || s; } /* a face that opens for the keyboard may open late on a busy machine */
      if (!s.seen) bad.push({ what: 'UNSEEN', page: j.u, w: j.w, kind: s.kind, text: s.text }); else if (!s.free) bad.push({ what: 'COVERED', page: j.u, w: j.w, kind: s.kind, text: s.text });
      const k = (j.light ? 'light ' : 'dark ') + s.kind; if (kinds[k] || !s.seen || !s.free || s.place) continue; /* a place the focus is put on, not a control: it needs no ring */ kinds[k] = { page: j.u, w: j.w, text: s.text, out: s.out, ring: s.ring }; Object.assign(kinds[k], await ring(p, s));
    }
  });
  save('focus', { kinds, bad });
  const light = Object.keys(kinds).filter(k => /^light/.test(k)).length;
  const weak = Object.keys(kinds).filter(k => !(kinds[k].strong >= 40)).sort(), by = {};
  bad.forEach(b => { const k = b.what + ' ' + b.kind; (by[k] = by[k] || { n: 0, pages: new Set(), b }).n++; by[k].pages.add(b.page + '@' + b.w); });
  console.log(loads + ' pages walked, ' + stops + ' stops, ' + Object.keys(kinds).length + ' kinds of control, ' + light + ' of them on the stand in the light theme' + (long ? ', NOT WALKED TO THE END: ' + long : ''));
  console.log('UNSEEN or COVERED stops: ' + bad.length); Object.keys(by).sort((a, b) => by[b].n - by[a].n).forEach(k => console.log('  ' + by[k].n + ' x ' + k + ' "' + by[k].b.text + '" on ' + by[k].pages.size + ' pages, ' + [...by[k].pages][0]));
  console.log('NO RING at 3:1 (fewer than 40 pixels): ' + weak.length); weak.forEach(k => { const x = kinds[k]; console.log('  ' + k + ' "' + x.text + '" changed ' + x.changed + ', at 3:1 ' + x.strong + ', mid ' + x.mid + ', outline ' + x.out + ' ' + x.ring + ', ' + x.page + ' at ' + x.w); });
  return !bad.some(b => !/kit\//.test(b.page)) && !weak.some(k => /^dark/.test(k)) && !lost; /* the light theme is a stress test: printed, not a failure */
}

/* ---------- keys ---------- */
const LAYERS = [ /* [name, page, the control that opens, what opens, where: wide, narrow or both, does Tab stay in] */
  ['Sign in', 'index.html', '[data-layer="signin-layer"]', '#signin-layer .dialog', 'both', true],
  ['Add funds', 'account.html', '[data-layer="deposit-layer"]', '#deposit-layer .dialog', 'both', true],
  ['Cash out', 'account.html', '[data-layer="cashout-layer"]', '#cashout-layer .dialog', 'both', true, p => p.locator('.item-card input[type=checkbox]').first().click({ force: true })],
  ['Filters', 'catalogue.html', '[data-filter-open]', '#filter-layer .dialog', 'both', true],
  ['Self exclusion', 'responsible.html?account', '[data-rp-act="exclude"]', '#exclude-layer .dialog', 'both', true],
  ['The country check', 'case.html', '[data-layer="gate-layer"]', '#gate-layer .dialog', 'both', 3] /* it goes on to Sign in by itself: three presses, no more */,
  ['The side menu', 'index.html', '.header__menu', '.rail.is-open', 'narrow', true],
  ['Account menu', 'account.html', '.account-menu__trigger', '.account-menu__trigger[aria-expanded="true"]', 'both', false],
  ['Language', 'index.html', '.header .popover__trigger, .rail .popover__trigger', '.popover__trigger[aria-expanded="true"]', 'wide', false],
  ['Cookie settings', 'signin.html', '.footer__link--button', '.consent--choose', 'both', false, null, '[data-ck="save"]'] /* not a dialog: the page stays live, and an answer closes it */
];
async function keys() {
  let bad = 0; const rows = [];
  await Promise.all([['chromium', 1440], ['chromium', 360], ['webkit', 1440], ['webkit', 360]].map(async ([eng, w]) => { const b = await pw[eng].launch();
    for (const [name, page, opener, box, where, trap, before, shutter] of LAYERS) {
      if ((where === 'narrow' && w > 900) || (where === 'wide' && w < 900)) continue;
      const c = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' }); await fonts(c); const p = await c.newPage(); p.setDefaultTimeout(8000); const say = [];
      try {
        await p.goto(BASE + 'design/' + page); await p.waitForTimeout(300); if (before) await before(p);
        const ok = await p.evaluate(s => { document.querySelectorAll('.footer details').forEach(x => { x.open = true; }); const e = [...document.querySelectorAll(s)].find(x => x.checkVisibility({ visibilityProperty: true }) && x.getBoundingClientRect().width > 0); if (!e) return false; window.__o = e; e.focus(); return document.activeElement === e; }, opener);
        if (!ok) throw new Error('no opener that takes the focus');
        await p.keyboard.press('Enter'); await p.waitForTimeout(450); if (name === 'Sign in') await p.locator(box).waitFor({ state: 'visible' }); /* the country check stands before it, D-342 */
        const st = () => p.evaluate(s => { const x = [...document.querySelectorAll(s)].find(v => v.checkVisibility({ visibilityProperty: true })), a = document.activeElement; return { open: !!x, inside: !!x && (x.contains(a) || (x.parentElement && /trigger/.test(x.className) && x.parentElement.contains(a))), back: a === window.__o, a: a.tagName + '.' + a.className }; }, box);
        let s = await st(); if (!s.open) say.push('did not open'); else {
          if (trap && !s.inside) say.push('the focus stayed outside');
          if (trap) { let out = 0; for (let i = 0; i < (trap === true ? 45 : trap); i++) { await p.keyboard.press('Tab'); const z = await st(); if (!z.open) break; if (!z.inside) out++; } /* the country check goes on by itself */
            for (let i = 0; trap === true && i < 5; i++) { await p.keyboard.press('Shift+Tab'); const z = await st(); if (z.open && !z.inside) out++; } if (out) say.push('Tab left it ' + out + ' times'); }
          if (shutter) { await p.locator(shutter).focus(); await p.keyboard.press('Enter'); } else await p.keyboard.press('Escape'); await p.waitForTimeout(400); s = await st(); if (s.open) say.push('it did not close'); if (!s.back) say.push('the focus did not come back: ' + s.a);
          const role = await p.evaluate(s => { const x = document.querySelector(s); const g = x && x.closest('[role="dialog"], [role="alertdialog"]') || (x && x.querySelector('[role="dialog"]')); return g ? (g.getAttribute('aria-modal') || 'no aria-modal') + '/' + !!(g.getAttribute('aria-label') || document.getElementById(g.getAttribute('aria-labelledby') || '-')) : 'no dialog role'; }, box); if (/\.dialog$/.test(box) && role !== 'true/true') say.push('role: ' + role);
        }
      } catch (e) { say.push('FAILED ' + e.message.slice(0, 90).replace(/\n/g, ' ')); }
      if (say.length) bad++; rows.push({ eng, w, name, say }); console.log((say.length ? 'LOOK ' : 'pass ') + eng + ' ' + w + ' ' + name + (say.length ? ': ' + say.join('; ') : '')); await c.close();
    } await b.close(); }));
  /* the way past the shell, and three refusals: the focus goes to what is wrong, which is marked and tied to its reason */
  const b = await pw.chromium.launch();
  for (const w of [1440, 360]) for (const [name, page, act] of [['Skip to the content', 'index.html', null], ['Sign in refused', 'signin.html', '[data-go]:visible'], ['An empty check refused', 'fair.html', 'main form [type=submit]'], ['An empty message refused', 'support.html?account', '[data-send]']]) {
    const c = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' }); await fonts(c); const p = await c.newPage(), say = []; p.setDefaultTimeout(8000);
    try {
      await p.goto(BASE + 'design/' + page); await p.waitForTimeout(400);
      if (!act) { await p.evaluate(() => document.querySelectorAll('#sidebar, .nav-grip, .nav-mobile').forEach(x => x.remove())); await p.keyboard.press('Tab'); const a = await p.evaluate(() => document.activeElement.className); if (!/skip/.test(a)) say.push('the first stop is ' + a); await p.keyboard.press('Enter'); await p.keyboard.press('Tab'); if (!(await p.evaluate(() => !!document.activeElement.closest('main')))) say.push('the next stop is not in the content'); }
      else { await p.locator(act).first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300); const r = await p.evaluate(() => { const a = document.activeElement, i = (a.getAttribute('aria-describedby') || '').split(/\s+/).map(x => document.getElementById(x)).filter(x => x && x.checkVisibility() && x.textContent.trim()); return { bad: a.getAttribute('aria-invalid'), why: i.length, at: a.tagName + '.' + a.className }; }); if (r.bad !== 'true') say.push('the focus is not on a field marked wrong: ' + r.at); if (!r.why) say.push('the field is not tied to a reason'); }
    } catch (e) { say.push('FAILED ' + e.message.slice(0, 90)); }
    if (say.length) bad++; rows.push({ eng: 'chromium', w, name, say }); console.log((say.length ? 'LOOK ' : 'pass ') + 'chromium ' + w + ' ' + name + (say.length ? ': ' + say.join('; ') : '')); await c.close();
  }
  await b.close();
  save('keys', rows); console.log(rows.length + ' acts, ' + bad + ' to look at'); return !bad;
}

/* ---------- size ---------- */
function cut() { /* in the page */
  const d = document.documentElement, out = [], tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), seen = new Set(); let n;
  while ((n = tw.nextNode())) {
    const e = n.parentElement; if (!n.textContent.trim() || !e || seen.has(e) || e.closest('#sidebar, .nav-mobile, .nav-grip, script, style, noscript, [hidden]')) continue; seen.add(e);
    if (!e.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue; const r = document.createRange(); r.selectNodeContents(n); const q = r.getBoundingClientRect(); if (q.width < 3) continue;
    for (let x = e, k = 0; x && x !== document.body && k < 7; x = x.parentElement, k++) {
      const s = getComputedStyle(x), b = x.getBoundingClientRect(); if (b.width <= 2 || b.height <= 2 || s.clipPath !== 'none') break; if (s.position === 'fixed' || x.matches('.ticker__clip, .case-stage__band, .case-stage__col, .account-head__word')) break; /* the live drops and the reel run past their window, the word behind the skin past its card: by design */
      const hx = /hidden|clip/.test(s.overflowX), hy = /hidden|clip/.test(s.overflowY); if (/auto|scroll/.test(s.overflowX) || /auto|scroll/.test(s.overflowY)) break;
      const dx = hx ? Math.max(q.right - b.right, b.left - q.left) : 0, dy = hy ? Math.max(q.bottom - b.bottom, b.top - q.top) : 0;
      if (dx > 2 || dy > 4) { out.push({ by: '.' + (x.classList[0] || x.tagName), at: '.' + (e.classList[0] || e.tagName), t: n.textContent.trim().slice(0, 40), dx: Math.round(dx), dy: Math.round(dy), dots: s.textOverflow === 'ellipsis' }); break; }
    }
  }
  /* one text over another, or a button over a text beside it (D-352): each line's own letters, clipped to what its boxes show; what is fixed or sticky stands over the page by design */
  const L = [], over = [], tw2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while ((n = tw2.nextNode())) {
    const e = n.parentElement; if (!n.textContent.trim() || !e || e.closest('#sidebar, .nav-mobile, .nav-grip, script, style, noscript, [hidden], .ticker, .case-stage__band, .case-stage__col, .case-stage__cells, .account-head__word, .case-how__line, .case-how__qs, .recent-drop__who, .case-tile__tip, .item-card__acts, .item-card:has(input:checked)')) continue;
    if (!e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) || parseFloat(getComputedStyle(e).fontSize) < 5) continue; let c = [-1e6, -1e6, 1e6, 1e6], skip = false;
    for (let x = e; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if (/fixed|sticky/.test(s.position) || s.clipPath !== 'none' || s.opacity === '0') { skip = true; break; } if (s.overflowX !== 'visible' || s.overflowY !== 'visible') { const b = x.getBoundingClientRect(); c = [Math.max(c[0], b.left), Math.max(c[1], b.top), Math.min(c[2], b.right), Math.min(c[3], b.bottom)]; } }
    if (skip) continue; const g = document.createRange(); g.selectNodeContents(n);
    for (const q of g.getClientRects()) { const m = q.height * .22, b = [Math.max(q.left, c[0]), Math.max(q.top + m, c[1]), Math.min(q.right, c[2]), Math.min(q.bottom - m, c[3])]; if (b[2] - b[0] > 2 && b[3] - b[1] > 2) L.push({ b, e, t: n.textContent.trim().slice(0, 24) }); }
  }
  /* an ordinary word broken in the middle: its letters stand on two lines (D-352); a hash, an address and a word over 14 letters may break */
  const torn = [], tw3 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while ((n = tw3.nextNode())) {
    const e = n.parentElement; if (!n.textContent.trim() || !e || e.closest('#sidebar, .nav-mobile, .nav-grip, script, style, noscript, code, [hidden], .ticker, [class$="__sr"], .data-table__ref, .data-table--drops th, .data-table__head, .data-table__cap, .data-table__tier') || !e.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
    let hid = false; for (let x = e; x && x !== document.body; x = x.parentElement) if (getComputedStyle(x).clipPath !== 'none') { hid = true; break; } if (hid) continue; /* words kept for a screen reader alone */
    const g = document.createRange(); g.selectNodeContents(n); const q = g.getBoundingClientRect(); if (q.width < 3 || q.height < parseFloat(getComputedStyle(e).fontSize) * 1.7) continue;
    for (const m of n.textContent.matchAll(/[\p{L}\p{N}.,:]{2,14}(?![\p{L}\p{N}@])/gu)) { if (/[@]/.test(n.textContent)) break; g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); const y = new Set([...g.getClientRects()].filter(z => z.width > .5).map(z => Math.round(z.top / 4))); if (y.size > 1 && !(y.size === 2 && Math.abs([...y][0] - [...y][1]) < 2)) { torn.push({ at: '.' + (e.classList[0] || e.tagName), t: m[0] }); break; } }
  }
  document.querySelectorAll('.button').forEach(e => { if (e.closest('#sidebar, .item-card__acts') || !e.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return; for (let x = e; x && x !== document.body; x = x.parentElement) if (/fixed|sticky/.test(getComputedStyle(x).position)) return; const q = e.getBoundingClientRect(); L.push({ b: [q.left, q.top, q.right, q.bottom], e, t: 'the button ' + e.textContent.trim().slice(0, 14), box: true }); });
  document.querySelectorAll('.settle-bar, .selbar').forEach(h => { if (!h.checkVisibility()) return; const act = [...h.querySelectorAll('.button')].filter(x => x.checkVisibility()).map(x => x.getBoundingClientRect()), w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let k; /* inside a bar that floats, its own act over its own words */
    while ((k = w.nextNode())) { if (!k.textContent.trim() || k.parentElement.closest('.button, [hidden]') || !k.parentElement.checkVisibility({ visibilityProperty: true })) continue; const g = document.createRange(); g.selectNodeContents(k); const q = g.getBoundingClientRect(); act.forEach(a => { const x = Math.min(a.right, q.right) - Math.max(a.left, q.left), y = Math.min(a.bottom, q.bottom) - Math.max(a.top, q.top); if (x > 2 && y > 3) over.push({ a: '.' + h.classList[0], b: '.button', t: k.textContent.trim().slice(0, 24), u: 'its act', x: Math.round(x), y: Math.round(y) }); }); } });
  L.sort((p, q) => p.b[1] - q.b[1]);
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length && L[j].b[1] < L[i].b[3]; j++) {
    const p = L[i], q = L[j]; if (p.e === q.e || (p.box && q.box) || (p.box && p.e.contains(q.e)) || (q.box && q.e.contains(p.e))) continue;
    const x = Math.min(p.b[2], q.b[2]) - Math.max(p.b[0], q.b[0]), y = Math.min(p.b[3], q.b[3]) - Math.max(p.b[1], q.b[1]); if (x > 2 && y > 2) over.push({ a: '.' + (p.e.classList[0] || p.e.tagName), b: '.' + (q.e.classList[0] || q.e.tagName), t: p.t, u: q.t, x: Math.round(x), y: Math.round(y) });
  }
  const wide = []; if (d.scrollWidth > d.clientWidth) for (const e of document.querySelectorAll('.page *')) { const b = e.getBoundingClientRect(); if (b.right > d.clientWidth + 1 && b.width > 0 && !e.closest('#sidebar')) { wide.push('.' + (e.classList[0] || e.tagName)); if (wide.length > 3) break; } }
  return { cw: d.clientWidth, sw: d.scrollWidth, out, over, torn, wide, rem: parseFloat(getComputedStyle(d).fontSize) };
}
async function size() {
  const all = []; let loads = 0;
  for (const g of [{ big: 32, at: [['text 200 % at 1440', 1440], ['text 200 % at 360', 360]] }, { big: 24, at: [['text 150 % at 1440', 1440], ['text 150 % at 360', 360]] }, { big: 0, at: [['as set, 1440', 1440], ['zoom 200 % at 1440', 720], ['as set, 360', 360], ['zoom 400 % at 1280', 320]] }]) {
    if (AT) g.at = g.at.filter(x => new RegExp(AT).test(x[0])); if (!g.at.length) continue;
    const jobs = pick(STATES).slice(); /* one load a page, then the window changes, as it does when a person zooms */
    await Promise.all(Array.from({ length: HANDS }, async () => {
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'a11y-')); fs.mkdirSync(path.join(dir, 'Default'), { recursive: true }); if (g.big) fs.writeFileSync(path.join(dir, 'Default/Preferences'), JSON.stringify({ webkit: { webprefs: { default_font_size: g.big } } }));
      const c = await pw.chromium.launchPersistentContext(dir, { channel: 'chrome', headless: true, viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }), p = c.pages()[0] || await c.newPage(); let u; await fonts(c);
      while ((u = jobs.shift())) for (const [n, w] of g.at) {
        try { await p.setViewportSize({ width: w, height: 900 }); if (n === g.at[0][0]) { await p.goto(BASE + u, { waitUntil: 'load' }); loads++; } await p.waitForTimeout(300); const r = await p.evaluate(cut); if (g.big && r.rem !== g.big) throw new Error('the setting did not hold, 1rem is ' + r.rem); all.push(Object.assign({ m: n, u }, r)); }
        catch (e) { all.push({ m: n, u, err: e.message.slice(0, 100) }); } }
      await c.close(); fs.rmSync(dir, { recursive: true, force: true });
    }));
  }
  save('size', all); console.log(loads + ' loads'); let bad = 0;
  for (const m of [...new Set(all.map(x => x.m))]) {
    const rip = {}; all.filter(x => x.m === m).forEach(x => (x.torn || []).forEach(o => { (rip[o.at] = rip[o.at] || { n: 0, t: o.t, u: x.u }).n++; }));
    const lap = {}; all.filter(x => x.m === m).forEach(x => (x.over || []).forEach(o => { const k = o.a + ' and ' + o.b; (lap[k] = lap[k] || { n: 0, p: new Set(), o, u: x.u }).n++; lap[k].p.add(x.u); }));
    const g = all.filter(x => x.m === m), side = g.filter(x => x.sw > x.cw), err = g.filter(x => x.err), by = {};
    g.forEach(x => (x.out || []).forEach(o => { const k = o.at + ' cut by ' + o.by + (o.dots ? ' (dots)' : ''); (by[k] = by[k] || { n: 0, p: new Set(), o, u: x.u }).n++; by[k].p.add(x.u); if (o.dx + o.dy > by[k].o.dx + by[k].o.dy) { by[k].o = o; by[k].u = x.u; } }));
    console.log(m + ': ' + g.length + ' pages, sideways ' + side.length + ', not read ' + err.length + ', kinds of cut text ' + Object.keys(by).length + ', kinds of text over text ' + Object.keys(lap).length + ', kinds of broken words ' + Object.keys(rip).length); if (!/as set/.test(m)) bad += side.length + err.length + Object.keys(by).length + Object.keys(lap).length + Object.keys(rip).length;
    err.slice(0, 3).forEach(x => console.log('    ' + x.u + ' ' + x.err)); side.slice(0, 200).forEach(x => console.log('    SIDEWAYS ' + x.u + ' ' + x.sw + ' of ' + x.cw + ' by ' + x.wide.join(' ')));
    Object.keys(rip).forEach(k => console.log('    BROKEN ' + k + ' "' + rip[k].t + '", ' + rip[k].n + ', ' + rip[k].u));
    Object.keys(lap).forEach(k => console.log('    OVER ' + k + ' "' + lap[k].o.t + '" and "' + lap[k].o.u + '" by ' + lap[k].o.x + 'x' + lap[k].o.y + ', ' + lap[k].n + ' on ' + lap[k].p.size + ' pages, ' + lap[k].u));
    Object.keys(by).forEach(k => console.log('    CUT ' + k + ' "' + by[k].o.t + '" by ' + by[k].o.dx + 'x' + by[k].o.dy + ', ' + by[k].n + ' on ' + by[k].p.size + ' pages, ' + by[k].u));
  }
  return !bad;
}

/* ---------- names ---------- */
const ROLES = new Set(['button', 'link', 'textbox', 'searchbox', 'checkbox', 'radio', 'switch', 'slider', 'tab', 'combobox', 'menuitem', 'option', 'image', 'img', 'dialog', 'spinbutton']);
async function names() {
  const jobs = [], all = []; let nodes = 0; for (const w of [1440, 360]) pick(STATES).forEach(u => jobs.push({ u, w })); const loads = jobs.length;
  const lost = await each(jobs, HANDS, async (p, j) => {
    const cdp = await p.context().newCDPSession(p); await cdp.send('DOM.enable'); const t = await cdp.send('Accessibility.getFullAXTree');
    for (const n of t.nodes) { if (n.ignored || !n.role || !ROLES.has(n.role.value)) continue; nodes++; if (n.name && String(n.name.value || '').trim()) continue; let at = ''; try { at = (await cdp.send('DOM.getOuterHTML', { backendNodeId: n.backendDOMNodeId })).outerHTML.slice(0, 110); } catch (e) {} if (/nav-/.test(at)) continue; all.push({ what: 'NO NAME ' + n.role.value, at, u: j.u, w: j.w }); }
    const r = await p.evaluate(() => { const o = [], d = document, vis = e => e.checkVisibility({ visibilityProperty: true }) && !e.closest('#sidebar, .nav-mobile, .nav-grip');
      if (!d.title.trim()) o.push(['NO TITLE', '']); if (!d.documentElement.lang) o.push(['NO LANGUAGE', '']); const m = d.querySelectorAll('main').length; if (m !== 1) o.push(['MAIN x ' + m, '']);
      const h = [...d.querySelectorAll('h1')].filter(e => !e.closest('[hidden], #sidebar')).length; if (h !== 1) o.push(['H1 x ' + h, '']);
      const ids = {}; d.querySelectorAll('[id]').forEach(e => { if (e.id && !e.closest('svg')) ids[e.id] = (ids[e.id] || 0) + 1; }); Object.keys(ids).filter(k => ids[k] > 1).forEach(k => o.push(['ID TWICE', k]));
      d.querySelectorAll('[aria-labelledby], [aria-describedby], [aria-controls]').forEach(e => ['aria-labelledby', 'aria-describedby', 'aria-controls'].forEach(a => (e.getAttribute(a) || '').split(/\s+/).filter(Boolean).forEach(i => { if (!d.getElementById(i)) o.push(['POINTS AT NOTHING ' + a, i]); })));
      d.querySelectorAll('img:not([alt])').forEach(e => { if (!e.closest('#sidebar')) o.push(['IMG WITHOUT ALT', e.className || e.src.slice(-40)]); });
      let last = 0; [...d.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(vis).forEach(e => { const l = +e.tagName[1]; if (last && l > last + 1) o.push(['HEADING SKIPS h' + last + ' to h' + l, e.className || e.textContent.trim().slice(0, 40)]); last = l; });
      const live = d.querySelectorAll('[aria-live], [role="status"], [role="alert"]').length; if (!live) o.push(['NO LIVE REGION', '']);
      const modal = [...d.querySelectorAll('[aria-modal="true"]')].find(vis);
      const T = [...d.querySelectorAll('a[href], button, input, summary, select, textarea, [role="button"]')].filter(e => vis(e) && !e.disabled && !(modal && !modal.contains(e))), boxes = T.map(e => { const l = e.labels && e.labels[0], b = e.getBoundingClientRect(); let w = b.width, h = b.height; if (l) { const q = l.getBoundingClientRect(); w = Math.max(w, q.width); h = Math.max(h, q.height); } ['::before', '::after'].forEach(z => { const q = getComputedStyle(e, z); if (q.content !== 'none' && q.position === 'absolute') { w = Math.max(w, parseFloat(q.width) || 0); h = Math.max(h, parseFloat(q.height) || 0); } }); return [w, h]; });
      T.forEach((e, i) => { const [w, h] = boxes[i]; if (w < 3 || h < 3 || (w >= 24 && h >= 24)) return; const c = e.getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2;
        if (!T.some(o => { if (o === e) return false; const q = o.getBoundingClientRect(), dx = Math.max(q.left - cx, 0, cx - q.right), dy = Math.max(q.top - cy, 0, cy - q.bottom); return Math.hypot(dx, dy) < 12; })) return; /* far enough from its neighbours, the exception of 2.5.8 */ const s = getComputedStyle(e), t = e.parentElement; const inline = s.display === 'inline' && [...t.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (!inline) o.push(['TARGET UNDER 24', (e.className || e.tagName) + ' ' + Math.round(w) + 'x' + Math.round(h)]); });
      return o; });
    r.forEach(x => all.push({ what: x[0], at: String(x[1]), u: j.u, w: j.w }));
  });
  save('names', all); const by = {}; all.forEach(x => { const k = x.what + ' ' + x.at; (by[k] = by[k] || { n: 0, p: new Set(), x }).n++; by[k].p.add(x.u); });
  console.log(loads + ' loads, ' + nodes + ' named roles read. To look at: ' + Object.keys(by).length + ' kinds'); Object.keys(by).sort().forEach(k => console.log('  ' + by[k].n + ' x ' + k.replace(/\s+/g, ' ') + ', ' + by[k].p.size + ' pages, ' + by[k].x.u + ' at ' + by[k].x.w));
  return !all.length && !lost;
}

const RUNS = { contrast: () => contrast(false), light: () => contrast(true), focus, keys, size, names };
if (!RUNS[RUN]) { console.log('Say which run: ' + Object.keys(RUNS).join(', ')); process.exit(2); }
RUNS[RUN]().then(ok => process.exit(ok ? 0 : 1));
