/* design/kit/tools/reel-check.js: does every run of an open stop on the card it won (D-349).
 * One, two and five cases are opened on the case screen, with motion and with less motion; at each landing the won card must stand under the
 * line and stay there half a second later, and the outcome must follow.
 *   node design/kit/tools/reel-check.js [base] [chromium|webkit] [widths]     e.g.  ... http://127.0.0.1:8765/ webkit 360,1440
 * About half a minute an engine. Exit code 1 if a run stops off its card. Start the server first: python3 handoff/tools/serve.py 8765 */
const pw = require('/opt/homebrew/lib/node_modules/playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8765/', ENGINE = process.argv[3] || 'chromium', WIDTHS = (process.argv[4] || '360,1440').split(',').map(Number);
(async () => {
  const b = await pw[ENGINE].launch(); let bad = 0, seen = 0;
  for (const w of WIDTHS) await Promise.all([[1, 'no-preference'], [2, 'no-preference'], [5, 'no-preference'], [2, 'reduce']].map(async ([n, motion]) => {
    const c = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: motion }), p = await c.newPage(), at = `${ENGINE} ${w}, ${n} open, ${motion}`;
    try {
      await p.goto(BASE + 'design/case.html?account&count=' + n, { waitUntil: 'load' });
      await p.waitForSelector('button.commit__go:visible', { timeout: 15000 });
      await p.evaluate(() => {
        window.__runs = [];
        const off = box => { const band = box.matches('.case-stage__band'), r = box.getBoundingClientRect(), k = box.querySelector('.is-won').getBoundingClientRect();
          return band ? Math.abs(k.left + k.width / 2 - r.left - r.width / 2) / k.width : Math.abs(k.top + k.height / 2 - r.top - r.height / 2) / k.height; };
        new MutationObserver(ms => ms.forEach(m => { const x = m.target; if (x.matches('.case-stage__band, .case-stage__col') && x.getAttribute('data-spin') === 'land' && !x.__seen) { x.__seen = 1;
          requestAnimationFrame(() => { const first = off(x); setTimeout(() => window.__runs.push([first, off(x)]), 500); }); } })).observe(document.querySelector('.case-stage'), { subtree: true, attributes: true, attributeFilter: ['data-spin'] });
      });
      await p.click('button.commit__go:visible');
      await p.waitForSelector('.case-stage[data-phase="won"]', { timeout: 40000 });
      const runs = await p.evaluate(() => window.__runs); seen += runs.length;
      if (runs.length !== n) { bad++; console.log('FAIL', at, 'saw', runs.length, 'runs of', n); }
      runs.forEach((r, i) => { if (Math.max(...r) > .5) { bad++; console.log('FAIL', at, 'run', i + 1, 'stands', Math.max(...r).toFixed(1), 'cards off the line'); } });
    } catch (e) { bad++; console.log('FAIL', at, e.message.split('\n')[0]); }
    await c.close();
  }));
  await b.close(); console.log(`${ENGINE}: ${seen} runs, ${bad} failed`); process.exit(bad ? 1 : 0);
})();
