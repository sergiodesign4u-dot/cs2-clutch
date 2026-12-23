#!/usr/bin/env node
/* design/kit/tools/registry-walk.js: every record of design/_nav.js opened, and every place a coloured page leads to, stage 12 step 6 (D-325).
 *
 *   node design/kit/tools/registry-walk.js [base]
 *
 * Counts, none of them typed: the records of the registry and how many opened, the pages of design/ no record names, the addresses the
 * coloured pages lead to (as the browser holds them, after the scripts, signed in and out) and how many of them open, links into
 * wireframes/, and pages with other than one design panel. Exit code 1 when any of it is wrong. */
const path = require('path'), fs = require('fs'), ROOT = path.resolve(__dirname, '../../..'), BASE = process.argv[2] || 'http://127.0.0.1:8765/';
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/homebrew/lib/node_modules/playwright'); }
const G = { window: { addEventListener() {} }, document: { getElementById: () => null, addEventListener() {}, querySelector: () => null }, location: { pathname: '', search: '' } };
new Function('window', 'document', 'location', fs.readFileSync(path.join(ROOT, 'design/_nav.js'), 'utf8'))(G.window, G.document, G.location);
const D = G.window.DESIGN_NAV, recs = D.screens.flatMap(s => s.states.map(t => t.file)), files = fs.readdirSync(path.join(ROOT, 'design')).filter(f => /\.html$/.test(f) && f !== 'overview.html');
const named = new Set(recs.map(f => f.split(/[?#]/)[0])), orphan = files.filter(f => !named.has(f));
(async () => {
  const b = await pw.chromium.launch();
  /* the typefaces come from Google and a slow answer stopped the walk; it reads addresses, not letters, so it does not ask for them (D-337) */
  const page = async () => { const p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort()); return p; };
  const links = new Map(), bad = [], q = [...new Set(recs.concat(orphan))], done = new Set(); let opened = 0;
  const visit = async (p, f, collect) => {
    const errs = [], on = e => errs.push(e.message), rs = r => { if (r.status() >= 400 && r.url().startsWith(BASE)) errs.push(r.status() + ' ' + r.url()); }; p.on('pageerror', on); p.on('response', rs);
    const res = await p.goto(BASE + 'design/' + f, { waitUntil: 'load' }); await p.waitForTimeout(120);
    const r = await p.evaluate(() => ({ panels: document.querySelectorAll('#sidebar .nav-siblings').length, hrefs: [...document.querySelectorAll('.page a[href], body > :not(#sidebar) a[href]')].filter(a => !a.closest('#sidebar, .nav-mobile')).map(a => a.href) }));
    p.off('pageerror', on); p.off('response', rs);
    if (r.panels !== 1) errs.push(r.panels + ' panels'); if (errs.length) bad.push(f + ': ' + errs.slice(0, 3).join('; '));
    if (collect) r.hrefs.forEach(h => { if (h.startsWith(BASE)) { const k = h.slice(BASE.length).split('#')[0]; if (!links.has(k)) links.set(k, f); } });
    return res.ok() && !errs.length;
  };
  await Promise.all([0, 1, 2, 3, 4, 5].map(async () => { const p = await page(); let f; while ((f = q.shift())) { if (await visit(p, f, true)) { opened++; done.add('design/' + f); } } await p.close(); }));
  const rest = [...links.keys()].filter(k => !done.has(k)), grey = rest.filter(k => /^wireframes\//.test(k)); let ok = 0; const r2 = rest.filter(k => /^design\/[\w-]+\.html/.test(k)), other = rest.filter(k => !r2.includes(k) && !grey.includes(k)); const n2 = r2.length;
  await Promise.all([0, 1, 2, 3, 4, 5].map(async () => { const p = await page(); let k; while ((k = r2.shift())) { if (await visit(p, k.slice(7), false)) ok++; else bad.push('  from ' + links.get(k)); } await p.close(); }));
  /* a case's tile leads to that case: the tile's name against the H1 of the page it opens (D-326; 43 tiles led to Ironbound unseen, since an address that opens is not yet the right one) */
  const tp = await page(), tiles = new Map(); let wrong = 0;
  for (const f of files.filter(f => /case-tile__link/.test(fs.readFileSync(path.join(ROOT, 'design', f), 'utf8')))) for (const m of fs.readFileSync(path.join(ROOT, 'design', f), 'utf8').matchAll(/case-tile__link" href="([^"]+)" aria-label="([^",]+)/g)) tiles.set(m[1].replace(/&amp;/g, '&') + '|' + m[2], f);
  const asked = new Map();
  for (const [k, f] of tiles) { const [h, n] = k.split('|'); if (!asked.has(h)) { await tp.goto(BASE + 'design/' + h, { waitUntil: 'domcontentloaded' }); asked.set(h, (await tp.locator('h1').first().textContent()).trim().toLowerCase()); } if (asked.get(h) !== n.toLowerCase()) { wrong++; bad.push(f + ': the tile ' + n + ' opens ' + asked.get(h)); } }
  console.log(`case tiles: ${tiles.size} kinds, ${wrong} open another case`);
  await b.close();
  console.log(`screens ${D.screens.length}, records ${recs.length}, opened ${opened} (with the pages no record names)`);
  console.log('pages of design/ no record names: ' + (orphan.join(', ') || 'none'));
  console.log(`addresses the pages lead to: ${links.size}, of them not in the registry ${n2}, opened ${ok}`);
  console.log('links into wireframes/: ' + (grey.map(k => k + ' from ' + links.get(k)).join(', ') || 'none') + '\nother places: ' + (other.join(', ') || 'none'));
  console.log('left out on purpose: ' + D.later.length + '\n' + (bad.length ? bad.join('\n') : 'errors: none'));
  process.exit(bad.length || grey.length ? 1 : 0);
})();
