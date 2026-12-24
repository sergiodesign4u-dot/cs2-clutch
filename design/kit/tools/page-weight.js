// page-weight.js [base]: what a page costs, D-346. The bytes the network carried for eight product pages, on a phone (360, three device pixels) and on a
// desktop (1440), split by kind, with the story apart, because it is asked for after the page has loaded. A local server sends no gzip, so its
// style and script figures are three to four times the published ones: compare like with like. Run it after a picture, a font or a script is added.
const { chromium } = require('/opt/homebrew/lib/node_modules/playwright');
const BASE = (process.argv[2] || 'http://127.0.0.1:8765/').replace(/\/?$/, '/');
const PAGES = ['index.html', 'case.html', 'case.html?case=warsteel&account', 'catalogue.html', 'account.html', 'result.html', 'deposit.html', 'history-items.html'];
(async () => {
  const b = await chromium.launch();
  for (const [name, width, height, dpr] of [['phone', 360, 800, 3], ['desktop', 1440, 900, 1]]) for (const page of PAGES) {
    const c = await b.newContext({ viewport: { width, height }, deviceScaleFactor: dpr, isMobile: name === 'phone', hasTouch: name === 'phone', reducedMotion: 'no-preference' });
    const p = await c.newPage(), s = await c.newCDPSession(p), asked = {}, kind = {}; let n = 0;
    await s.send('Network.enable');
    s.on('Network.responseReceived', e => { asked[e.requestId] = e.type; });
    s.on('Network.loadingFinished', e => { if (asked[e.requestId]) { n++; kind[asked[e.requestId]] = (kind[asked[e.requestId]] || 0) + e.encodedDataLength; } });
    await p.goto(BASE + 'design/' + page, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(3000);
    const kb = x => Math.round((x || 0) / 1024), all = Object.values(kind).reduce((a, x) => a + x, 0);
    console.log(name.padEnd(8), page.padEnd(34), 'page', String(kb(all - (kind.Media || 0))).padStart(5), 'KB, story', String(kb(kind.Media)).padStart(5), 'KB,', n, 'requests |',
      Object.entries(kind).filter(([k]) => k !== 'Media').sort((x, y) => y[1] - x[1]).map(([k, v]) => k + ' ' + kb(v)).join(', '));
    await c.close();
  }
  await b.close();
})();
