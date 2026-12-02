#!/usr/bin/env node
/* design/kit/tools/proof-pairs.js: the "before and after" pairs of design/kit/pixel-proof.html, stage 08 step 9 (D-279).
 *
 *   node design/kit/tools/proof-pairs.js <before-base> <after-base> [out]
 *   e.g.  git archive <commit> design _nav.js _nav.css wireframes | tar -x -C /tmp/before  and serve /tmp/before on port 8766, then
 *         node design/kit/tools/proof-pairs.js http://127.0.0.1:8766/ http://127.0.0.1:8765/
 *
 * Each screen's first state in design/_nav.js, full page at 1440 and a 375 window, dark, reduced motion, the clock and Math.random fixed,
 * animations paused, the side panels hidden. Then per pair: the bands of rows where a pixel moved by more than 8 levels in a channel
 * (bands.json, with their x extent, to set each against the row that explains it), the count of faint pixels (3 to 8 levels: the tile
 * edge's kind of change), and a scaled side-by-side JPEG with each band marked in the gutter, pp-<screen>-<width>.jpg.
 * Out: .playwright-mcp/tools-out/proof/ by default; the page cites the JPEGs from design/kit/screens/proof/. Needs Playwright. */
const path = require('path'), fs = require('fs');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/homebrew/lib/node_modules/playwright'); }
const REPO = path.resolve(__dirname, '../../..'), [BEFORE, AFTER] = process.argv.slice(2), OUT = process.argv[4] || path.join(REPO, '.playwright-mcp/tools-out/proof');
if (!BEFORE || !AFTER) { console.error('usage: proof-pairs.js <before-base> <after-base> [out]'); process.exit(2); }
fs.mkdirSync(path.join(OUT, 'shots'), { recursive: true });
global.window = {}; global.document = { getElementById: () => null, addEventListener: () => {} }; require(path.join(REPO, 'design/_nav.js'));
const SCR = window.DESIGN_NAV.screens.map(s => s.states[0].file);
/* The widths, PP_WIDTHS=1440,360 for instance. 375 was the default at stage 08; headless Chromium draws overlay scrollbars, so a 375 window
   is a 375 page, not 360: stage 09 step 1 measures 360 with a 360 window and prints clientWidth and scrollWidth beside each shot (D-281). */
const WIDTHS = (process.env.PP_WIDTHS || '1440,375').split(',').map(Number);
const key = (f, w) => f.replace(/\.html$/, '').replace(/\W/g, '_') + '-' + w;
(async () => { const b = await pw.chromium.launch();
  for (const f of SCR) for (const w of WIDTHS) for (const [tag, base] of [['before', BEFORE], ['after', AFTER]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
    await ctx.addInitScript(() => { try { localStorage.clear(); } catch (e) {} let x = 42; Math.random = () => { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; }; });
    const p = await ctx.newPage(); await p.clock.install({ time: new Date('2026-12-01T12:00:00Z') }).catch(() => {});
    await p.goto(base + 'design/' + f, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
    await p.addStyleTag({ content: '*, *::before, *::after { animation-play-state: paused !important; caret-color: transparent !important; } #sidebar, .nav-toggle { visibility: hidden !important; }' });
    const cw = await p.evaluate(() => [document.documentElement.clientWidth, document.documentElement.scrollWidth]); if (w < 900) console.log(key(f, w), tag, 'clientWidth', cw[0], 'scrollWidth', cw[1]);
    await p.screenshot({ path: path.join(OUT, 'shots', key(f, w) + '-' + tag + '.png'), fullPage: true }); await ctx.close(); }
  const p = await b.newPage({ viewport: { width: 1200, height: 800 } }); const all = {};
  for (const f of SCR) for (const w of WIDTHS) { const k = key(f, w); const u = t => 'data:image/png;base64,' + fs.readFileSync(path.join(OUT, 'shots', k + '-' + t + '.png')).toString('base64');
    const r = await p.evaluate(async ([a, c]) => { const L = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = s; }); const A = await L(a), B = await L(c);
      const W = Math.min(A.width, B.width), H = Math.min(A.height, B.height); const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d', { willReadFrequently: true });
      x.drawImage(A, 0, 0); const da = x.getImageData(0, 0, W, H).data; x.clearRect(0, 0, W, H); x.drawImage(B, 0, 0); const db = x.getImageData(0, 0, W, H).data;
      const bands = []; let faint = 0; for (let y = 0; y < H; y++) { let n = 0, x0 = W, x1 = -1; for (let xx = 0; xx < W; xx++) { const i = (y * W + xx) * 4; const d = Math.max(Math.abs(da[i] - db[i]), Math.abs(da[i + 1] - db[i + 1]), Math.abs(da[i + 2] - db[i + 2])); if (d > 8) { n++; if (xx < x0) x0 = xx; x1 = xx; } else if (d > 2) faint++; }
        if (n) { const l = bands[bands.length - 1]; if (l && y - l.y1 <= 24) { l.y1 = y; l.n += n; l.x0 = Math.min(l.x0, x0); l.x1 = Math.max(l.x1, x1); } else bands.push({ y0: y, y1: y, n, x0, x1 }); } }
      return { size: [A.width, A.height, B.width, B.height], bands, faint }; }, [u('before'), u('after')]);
    all[k] = r; const s = w === 1440 ? 0.3 : 0.6, G = 14, Wd = Math.round(r.size[0] * s), Hd = Math.round(Math.max(r.size[1], r.size[3]) * s);
    const marks = r.bands.map(bd => `<div style="position:absolute;left:${Wd + 3}px;top:${Math.round(bd.y0 * s)}px;width:${G - 6}px;height:${Math.max(3, Math.round((bd.y1 - bd.y0 + 1) * s))}px;background:#ff3b6b"></div>`).join('');
    await p.setContent(`<body style="margin:0;background:#2a2a35"><div id="w" style="position:relative;display:flex;gap:${G}px;width:${2 * Wd + G}px;height:${Hd}px"><img src="${u('before')}" style="display:block;width:${Wd}px"><img src="${u('after')}" style="display:block;width:${Wd}px">${marks}</div></body>`);
    await p.waitForTimeout(300); await (await p.$('#w')).screenshot({ path: path.join(OUT, 'pp-' + k + '.jpg'), type: 'jpeg', quality: 72 });
    console.log(k.padEnd(28), 'bands', r.bands.length, 'faint', r.faint, r.bands.slice(0, 6).map(bd => bd.y0 + '-' + bd.y1 + '@' + bd.x0 + '-' + bd.x1).join(' ')); }
  fs.writeFileSync(path.join(OUT, 'bands.json'), JSON.stringify(all)); await b.close(); })();
