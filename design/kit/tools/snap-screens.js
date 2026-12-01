#!/usr/bin/env node
/* design/kit/tools/snap-screens.js: the computed-style proof of the screens, stage 08 steps 8 and 9 (D-274, D-278, D-279).
 *
 *   node design/kit/tools/snap-screens.js <tag> [base]      e.g.  node design/kit/tools/snap-screens.js before http://127.0.0.1:8765/
 *   python3 design/kit/tools/snap-diff.py <a.json> <b.json>  the differences, grouped by class, property, value and page
 *
 * Every state of every coloured screen (design/_nav.js) and the hub design/overview.html, at 1440 and 360, dark, reduced motion:
 * a full-page shot <out>/<tag>/<file>-<w>.png and the computed style of every element (<out>/<tag>.json), custom properties left out.
 * Out: .playwright-mcp/tools-out/ (ignored by git). 104 loads, about two minutes.
 *
 * How to use it: take two records before a change (their difference is the noise: the hub's lazy pictures, the case stage's baked
 * card at 360 whose drop follows the Rare marks' random phase), make the change, take one after, and compare after with both.
 * Every row left must be named: a decision, a row of tokens-audit.md, or a defect. Animations are paused before the read. Needs Playwright. */
const path = require('path'), fs = require('fs');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/homebrew/lib/node_modules/playwright'); }
const REPO = path.resolve(__dirname, '../../..'), TAG = process.argv[2], BASE = process.argv[3] || 'http://127.0.0.1:8765/';
if (!TAG) { console.error('usage: snap-screens.js <tag> [base]'); process.exit(2); }
const OUT = path.join(REPO, '.playwright-mcp/tools-out'); fs.mkdirSync(path.join(OUT, TAG), { recursive: true });
global.window = {}; global.document = { getElementById: () => null, addEventListener: () => {} };
require(path.join(REPO, 'design/_nav.js'));
const STATES = []; window.DESIGN_NAV.screens.forEach(s => s.states.forEach(t => STATES.push(t.file))); STATES.push('overview.html');
const P = ['display','position','color','background-color','background-image','box-shadow','border-top-width','border-top-color','border-bottom-color','border-left-color','border-top-style','border-top-left-radius','opacity','font-size','font-weight','font-family','letter-spacing','line-height','text-transform','text-align','text-decoration-line','padding-top','padding-right','padding-bottom','padding-left','margin-top','margin-right','margin-bottom','margin-left','row-gap','column-gap','grid-template-columns','flex-direction','flex-wrap','justify-content','align-items','width','height','max-width','overflow-x','z-index','transform','filter','mask-image','visibility','white-space','object-fit','outline-style','top','left','clip-path','backdrop-filter','cursor','fill','stroke'];
(async () => {
  const b = await pw.chromium.launch(); const out = {};
  const jobs = []; for (const w of [1440, 360]) for (const f of STATES) jobs.push({ w, f });
  async function one({ w, f }) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
    await ctx.addInitScript(() => { try { localStorage.clear(); } catch (e) {} });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 100)));
    p.on('response', r => { if (r.status() >= 400 && !/favicon/.test(r.url())) errs.push(r.status() + ' ' + r.url().replace(BASE, '')); });
    await p.goto(BASE + 'design/' + f, { waitUntil: 'networkidle' }); await p.waitForTimeout(700);
    await p.addStyleTag({ content: '*, *::before, *::after { animation-play-state: paused !important; caret-color: transparent !important; }' });
    const els = await p.evaluate(P => { const skip = e => e.closest('script, style, noscript');
      return [...document.body.querySelectorAll('*')].filter(e => !skip(e)).map(e => { const c = getComputedStyle(e); const r = e.getBoundingClientRect();
        const anc = []; for (let x = e; x && x !== document.body && anc.length < 4; x = x.parentElement) if (x.classList[0]) anc.push(x.classList[0]);
        return [e.tagName.toLowerCase(), [...e.classList].join('.'), anc.join('<'), r.width > 0 && r.height > 0 && c.visibility !== 'hidden', P.map(k => c.getPropertyValue(k))]; }); }, P);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await p.screenshot({ path: path.join(OUT, TAG, f.replace(/[?=&]/g, '_') + '-' + w + '.png'), fullPage: true });
    out[f + '|' + w] = { els, errs, sw }; await ctx.close(); process.stdout.write('.');
  }
  const q = jobs.slice(); await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) await one(q.shift()); }));
  await b.close(); fs.writeFileSync(path.join(OUT, TAG + '.json'), JSON.stringify(out));
  const bad = Object.entries(out).filter(([k, v]) => v.errs.length || v.sw > 0).map(([k, v]) => k + ' ' + v.errs.join('; ') + (v.sw > 0 ? ' sideways ' + v.sw : ''));
  console.log('\n' + Object.keys(out).length + ' loads -> ' + path.join(OUT, TAG + '.json') + (bad.length ? '\n' + bad.join('\n') : '; no error, no sideways scroll'));
})();
