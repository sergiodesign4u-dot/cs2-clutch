#!/usr/bin/env node
/* design/kit/tools/press-areas.js: how far a press still lands on each small control, at 360 with touch, stage 08 step 9 (D-278, C12, C13).
 *
 *   node design/kit/tools/press-areas.js [base]
 *
 * From the centre of each control, elementFromPoint is walked out left, right, up and down until it lands on something else (at most 40px
 * each way, so a width of 81 means "at least 81"). The rule it checks (D-144, D-278): a text link and a shell control press 44 high, a small
 * control inside content at least 32; a press area is a centred ::before drawn by nothing. Two stacked controls closer than that part their
 * presses at the middle of their gap, so the header figures read 37 and 27 by design. A copy of a control inside the closed rail is skipped, and so is
 * a control behind an open modal layer (Sign in, Deposit): it is measured on the screen the layer covers. */
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/homebrew/lib/node_modules/playwright'); }
const BASE = process.argv[2] || 'http://127.0.0.1:8765/';
/* The pages: each coloured screen's first state, read from design/_nav.js like proof-pairs.js, so a screen added to the registry is measured
   without touching this file. Until stage 10 the list was four pages kept here, and Send to Steam (5.3), built at stage 09, was in none (D-286, D-287). */
const path = require('path'); global.window = {}; global.document = { getElementById: () => null, addEventListener: () => {} };
require(path.resolve(__dirname, '../../../design/_nav.js')); const PAGES = window.DESIGN_NAV.screens.map(s => s.states[0].file);
const SEL = ['button.ticker__pause', '.item-card__top input[type=checkbox]', 'a.link.link--arrow', 'a.link.drop-card__mkt', 'a.money-strip__go', 'a.header__fig', 'button.header__menu', '.header a.button--icon', '.popover--lang .popover__trigger', 'a.footer__link', '.header a.button--primary', 'button.fav.fav--square'];
(async () => { const b = await pw.chromium.launch(); const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' }); const p = await ctx.newPage();
  for (const pg of PAGES) { await p.goto(BASE + 'design/' + pg, { waitUntil: 'networkidle' });
    for (const s of SEL) { const r = await p.evaluate(async s => { const modal = [...document.querySelectorAll('[aria-modal="true"]')].find(m => m.getBoundingClientRect().width > 0); const all = [...document.querySelectorAll(s)].filter(e => e.getBoundingClientRect().width > 0 && !e.closest('#sidebar') && (!modal || modal.contains(e))); if (!all.length) return null; const e = all.find(x => !x.closest('.rail')) || all[0]; e.scrollIntoView({ block: 'center' }); await new Promise(r => setTimeout(r, 50));
        const b = e.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2; const hits = (x, y) => { const h = document.elementFromPoint(x, y); return h && (h === e || e.contains(h) || (e.labels && [...e.labels].some(l => l.contains(h)))); };
        const reach = (dx, dy) => { let d = 0; while (d < 40 && hits(cx + dx * (d + 1), cy + dy * (d + 1))) d++; return d; };
        return { n: all.length, box: Math.round(b.width) + 'x' + Math.round(b.height), press: (reach(-1, 0) + reach(1, 0) + 1) + 'x' + (reach(0, -1) + reach(0, 1) + 1) }; }, s); if (r) console.log(pg.padEnd(16), s.padEnd(40), JSON.stringify(r)); } }
  await b.close(); })();
