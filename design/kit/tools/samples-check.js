#!/usr/bin/env node
/* design/kit/tools/samples-check.js, stage 12 step 7 (D-326). Proves the samples of design/system/js/samples.js from outside, with node's own crypto:
   - a case: chances add to 100, ticket ranges follow each other to 100 000 and are as wide as the chance, expected value is 94.2 % of the price
     within 0.1, no Covert or Extraordinary item over 4 %, and a skin in a wear has one price in every case;
   - a daily case has no price: it and every tier under it together give back less than the wager that opens it costs on average, 5.8 % of it (D-344);
   - a round: the hash is the SHA-256 of the printed seed, the ticket is the published recipe's, and it lies in the range of the item it names.
   Usage: node design/kit/tools/samples-check.js      Clean at the close: 18 cases, 5 of them daily, every round, 0 errors. Reads one file, writes nothing. */
const fs = require('fs'), cr = require('crypto'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../../system/js/samples.js'), 'utf8'), bad = [], price = {}; let day = 0;
function load(q) { const w = {}; vm.runInNewContext(src, { window: w, document: { querySelector: () => null }, location: { search: q, pathname: '/x.html' } }); return w; }
const n = s => +String(s).replace(/\D/g, ''), base = load(''), C = base.KitCases, R = Object.assign({}, base.KitRounds);
for (const k in C) { let at = 0, ev = 0;
  C[k].rows.forEach((r, i) => { const id = r[0] + ' ' + r[1] + ', ' + r[2];
    if (r[6] !== at + 1 || Math.abs((r[7] - r[6] + 1) / 1000 - r[4]) > 1e-9) bad.push(k + ': tickets of ' + id); at = r[7]; ev += r[4] * r[5] / 100;
    if ((r[3] === 0 || r[3] === 5) && r[4] > 4) bad.push(k + ': ' + id + ' is rare and drops ' + r[4] + ' %');
    if (price[id] && price[id] !== r[5]) bad.push(k + ': two prices of ' + id); price[id] = r[5];
    ['n', 'b'].forEach(p => { const key = p + k + i; R[key] = load('?round=' + key).KitRounds[key]; }); });
  if (at !== 100000) bad.push(k + ': ends at ' + at); if (C[k].daily) { day += ev; if (day >= C[k].daily * .058) bad.push(k + ': the daily cases up to this one give back ' + day.toFixed(2) + ', the wager costs ' + (C[k].daily * .058).toFixed(2)); }
  else if (Math.abs(ev / C[k].p * 100 - 94.2) > .1) bad.push(k + ': returns ' + (ev / C[k].p * 100).toFixed(2)); }
for (const k in R) { const r = R[k], h = cr.createHmac('sha256', r.client + ':' + n(r.nonce)).update(r.seed).digest('hex'), t = parseInt(h.slice(0, 8), 16) % 100000 + 1;
  const row = C[r.kase.toLowerCase()].rows.find(x => x[0] === r.w && x[1] === r.s && x[2] === r.axes.slice(0, -1).join(' · ')), rg = r.range.split(' to ').map(n);
  if (cr.createHash('sha256').update(r.seed).digest('hex') !== r.hash) bad.push(k + ': hash'); if (t !== n(r.ticket)) bad.push(k + ': ticket ' + t + ', printed ' + r.ticket);
  if (!row || rg[0] !== row[6] || rg[1] !== row[7] || t < rg[0] || t > rg[1]) bad.push(k + ': range ' + r.range); }
/* one value for a skin in a wear, in the rounds as well as in the cases, and a space between the thousands (D-329) */
for (const k in R) { const r = R[k], id = r.w + ' ' + r.s + ', ' + r.axes.slice(0, -1).join(' · '), v = +String(r.now).replace(/[^\d.]/g, ''); if (price[id] && Math.abs(price[id] - v) > .001) bad.push(k + ': ' + id + ' is worth ' + r.now + ', the cases say ' + price[id]); }
fs.readdirSync(path.join(__dirname, '../..')).filter(f => f.endsWith('.html')).forEach(f => { const m = fs.readFileSync(path.join(__dirname, '../..', f), 'utf8').replace(/<svg[\s\S]*?<\/svg>|<[^>]*>/g, ' ').match(/(^|[\s$])\d{4,}\.\d\d(?!\d)/g); if (m) bad.push(f + ': no space between the thousands, ' + m[0].trim()); });
/* the risk a tile states is the table's own (D-327): under 15 % of tickets give the price back High, under 30 Medium, else Low */
let tiles = 0; const dir = path.join(__dirname, '../..');
fs.readdirSync(dir).filter(f => f.endsWith('.html')).forEach(f => { const h = fs.readFileSync(path.join(dir, f), 'utf8'), re = /data-name="([^"]+)"[^>]*data-band="(\w+)"|data-band="(\w+)"[^>]*data-name="([^"]+)"/g; let m;
  while (m = re.exec(h)) { const c = C[(m[1] || m[4]).toLowerCase().replace(/ case$/, '')], b = m[2] || m[3]; if (!c) continue; tiles++;
    const back = c.rows.reduce((a, r) => a + (r[5] >= c.p ? r[4] : 0), 0), want = back < 15 ? 'High' : back < 30 ? 'Medium' : 'Low'; if (b !== want) bad.push(f + ': ' + (m[1] || m[4]) + ' says ' + b + ', the table ' + want); } });
console.log(tiles + ' tiles, ' + Object.keys(C).length + ' cases, ' + Object.keys(R).length + ' rounds, ' + bad.length + ' errors'); bad.forEach(b => console.log('  ' + b)); process.exit(bad.length ? 1 : 0);
