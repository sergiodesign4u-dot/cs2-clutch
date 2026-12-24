#!/usr/bin/env node
/* design/kit/tools/shoot-share.js, D-345: makes the picture a shared round carries, 1200 by 630, from the Share card on its own page.
 *   node design/kit/tools/shoot-share.js <base>      e.g.  node design/kit/tools/shoot-share.js http://127.0.0.1:8765/
 * It writes design/visuals/share/ak-47-redline-ironbound.jpg, the round result.html opens with. Needs Playwright. */
const path = require('path'), fs = require('fs');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/homebrew/lib/node_modules/playwright'); }
const BASE = process.argv[2]; if (!BASE) { console.error('usage: shoot-share.js <base>'); process.exit(2); }
const OUT = path.join(__dirname, '..', '..', 'visuals', 'share', 'ak-47-redline-ironbound.jpg');
(async () => {
  const b = await pw.chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.addInitScript(() => { try { localStorage.setItem('kit-theme', 'dark'); } catch (e) {} });
  await p.goto(BASE + 'design/kit/share-card.html', { waitUntil: 'load' });
  await p.evaluate(async () => { document.body.replaceChildren(document.querySelector('#share-ak .share-frame')); document.body.style.cssText = 'margin:0;padding:0;display:block;width:1200px'; await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode())); });
  const r = await p.$eval('.share-card', e => { const x = e.getBoundingClientRect(); return [x.x, x.y, x.width, x.height]; });
  if (r.join() !== '0,0,1200,630') { console.error('not 1200 by 630 at the corner:', r); process.exit(1); }
  fs.mkdirSync(path.dirname(OUT), { recursive: true }); await p.screenshot({ path: OUT, type: 'jpeg', quality: 88 }); await b.close();
  console.log(path.relative(process.cwd(), OUT), Math.round(fs.statSync(OUT).size / 1024) + ' KB');
})();
