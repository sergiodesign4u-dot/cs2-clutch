#!/usr/bin/env node
/* handoff/tools/build-map.js: writes handoff/docs/map.md, what every screen is made of and what moves when a token changes. Stage 13, step 3.
 *
 *   node handoff/tools/build-map.js [base] [--keep file.json]      base: http://127.0.0.1:8765/ ; --keep: reuse what the browser saw last time
 *
 * Nothing in the map is written by hand. Four sources:
 *   - every state of design/_nav.js, opened in a browser after its scripts ran: the zones (children of <main>, the shell's carriers, the layers)
 *     and the classes in them;
 *   - design/kit/inventory.md, "The table": which class is which component;
 *   - every var() of design/system/: which tokens a file reads; tokens.css: which token stands on which;
 *   - voice/docs/microcopy.md: a key belongs to a zone when its string is met there.
 * The second half of the file is the first half turned round, never a second pass over the code. Exit code 1 when the roll call does not close. */
const fs = require('fs'), path = require('path'), ROOT = path.resolve(__dirname, '../..'), rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const args = process.argv.slice(2), ki = args.indexOf('--keep'), KEEP = ki > -1 ? args.splice(ki, 2)[1] : null, BASE = args[0] || 'http://127.0.0.1:8765/';
const uniq = a => [...new Set(a)], noC = s => s.replace(/\/\*[\s\S]*?\*\//g, ''), tick = a => a.map(x => '`' + x + '`').join(', ');

/* the registry */
const W = { addEventListener() {} };
new Function('window', 'document', 'location', rd('design/_nav.js'))(W, { getElementById: () => null, addEventListener() {}, querySelector: () => null }, { pathname: '', search: '' });
const SCREENS = W.DESIGN_NAV.screens, N = SCREENS.length, STATES = SCREENS.reduce((n, s) => n + s.states.length, 0);

/* the components: name, root class, level, from the inventory's own table; the file is found by the class, then checked */
const inv = rd('design/kit/inventory.md'), at = inv.indexOf('### The table', inv.indexOf('Coloured') - 400) , comps = [];
inv.slice(at, inv.indexOf('### The rename map')).split('\n').forEach(l => { const m = /^\| ([^|]+) \| `\.([\w-]+)` \| (\d)/.exec(l); if (m) comps.push({ name: m[1].trim(), cls: m[2], level: +m[3] }); });
const cssFiles = fs.readdirSync(path.join(ROOT, 'design/system/components')).map(f => 'components/' + f), registry = rd('design/kit/_nav.js');
for (const m of registry.matchAll(/label: '((?:[^'\\]|\\.)+)'[^\n]*?css: '(components\/[\w-]+\.css)'/g)) {
  const n = m[1].replace(/\\'/g, "'"), c = comps.find(x => x.name.toLowerCase() === n.toLowerCase()) || comps.find(x => !x.css && new RegExp('(^|[\\s,}])\\.' + x.cls + '[\\s,{:.]', 'm').test(noC(rd('design/system/' + m[2]))) && m[2].includes(x.cls));
  if (c) c.css = m[2]; else comps.push({ name: n, css: m[2], level: 0 });
}
comps.forEach(c => { if (!c.cls) { const m = /(^|\})\s*\.([\w-]+)/.exec(noC(rd('design/system/' + c.css))); c.cls = m[2].split('__')[0].split('--')[0]; } });
const byCls = new Map(comps.map(c => [c.cls, c]));

/* the tokens: what stands on what. The dark values alone, the product has one theme */
const tk = noC(rd('design/system/tokens.css')), blocks = [...tk.matchAll(/^(:root[^{]*)\{([\s\S]*?)^\}/gm)].map(m => m[2]),
  lightRefs = new Set([...tk.matchAll(/^\[data-theme="light"\][^{]*\{([\s\S]*?)^\}/gm)].flatMap(m => [...m[1].matchAll(/var\((--[\w-]+)/g)].map(x => x[1])));
const parse = b => [...b.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(m => [m[1], uniq([...m[2].matchAll(/var\((--[\w-]+)/g)].map(x => x[1]))]);
const PRIM = parse(blocks[0]), ROLE = parse(blocks[1]), COMP = blocks[2] ? parse(blocks[2]) : [], ALL = new Map([...PRIM, ...ROLE, ...COMP]);
const kind = new Map([...PRIM.map(x => [x[0], 'primitive']), ...ROLE.map(x => [x[0], 'role']), ...COMP.map(x => [x[0], 'component token'])]);
const reads = s => uniq([...s.matchAll(/var\((--[\w-]+)/g)].map(m => m[1])).filter(n => ALL.has(n));

/* the texts */
const FRAME = [], strip = s => s.replace(/`/g, '').replace(/\s*\([^()]*(\([^()]*\)[^()]*)*\)\s*$/, '').trim();
rd('voice/docs/microcopy.md').split('\n').forEach(l => {
  const m = /^\| ((?:G|D\d+-|\d+\.\d+-)\d+) \|/.exec(l); if (!m) return; const c = l.trim().replace(/^\||\|$/g, '').split(' | ').map(x => x.trim());
  const now = c.length > 6 ? c[7] || '' : '', out = []; if (/^head$/.test(c[1]) || /^(removed|retired|withdrawn|replaced by)|retired by/i.test(now)) return;
  if (now && !/^(kept|new\b|\d* ?keys?)/i.test(now)) out.push(strip(now)); out.push(c[2]);
  FRAME.push({ key: m[1], node: /^\d/.test(m[1]) ? m[1].replace(/-\d+$/, '') : '', pages: c[5] || '', texts: uniq(out).filter(t => t && t.length > 1) });
});
const rx = t => t.toLowerCase().split(/\{[a-z]+\}/).map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')).join('.{1,60}?');
FRAME.forEach(f => { f.rx = f.texts.filter(t => t.replace(/\{[a-z]+\}|[\s\d.,·]/g, '').length > 2).map(t => ({ long: t.length > 28, r: rx(t) })).map(x => ({ long: x.long, re: new RegExp(x.long ? x.r : '^' + x.r + '$') })); });

async function look() {
  if (KEEP && fs.existsSync(KEEP)) return JSON.parse(fs.readFileSync(KEEP, 'utf8'));
  let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/homebrew/lib/node_modules/playwright'); }
  const b = await pw.chromium.launch(), q = SCREENS.flatMap(s => s.states.map(t => ({ node: s.node, file: t.file }))), out = [];
  await Promise.all([0, 1, 2].map(async () => { let s; while ((s = q.shift())) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    await p.goto(BASE + 'design/' + s.file, { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(350);
    if (/land=|count=/.test(s.file)) { const o = p.locator('button.commit__go:visible').first(); if (await o.count()) { await o.click(); await p.waitForTimeout(1500); } } /* the outcome stands only after Open */
    s.zones = await p.evaluate(() => {
      const cl = e => [...e.classList].filter(c => !/^(is-|has-)/.test(c)), read = (root, name, where) => {
        const els = [root, ...root.querySelectorAll('*')], cls = new Set(), t = new Set(), vars = new Set();
        els.forEach(e => { cl(e).forEach(c => cls.add(c)); const s = e.getAttribute('style'); if (s) for (const m of s.matchAll(/var\((--[\w-]+)/g)) vars.add(m[1]);
          ['aria-label', 'placeholder', 'title', 'data-on', 'data-off', 'data-hi', 'data-lo'].forEach(a => { const v = e.getAttribute(a); if (v) t.add(v); });
          if (e.tagName !== 'SCRIPT' && e.tagName !== 'STYLE') { const v = e.textContent.replace(/\s+/g, ' ').trim(); if (v && v.length < 160) t.add(v); } });
        return { name, where, cls: [...cls], text: [...t], all: root.textContent.replace(/\s+/g, ' ').trim(), vars: [...vars] };
      };
      const own = e => cl(e)[0] || (e.id && '#' + e.id) || (e.getAttribute('aria-labelledby') && '#' + e.getAttribute('aria-labelledby')) || (e.firstElementChild && cl(e.firstElementChild)[0]) || e.tagName.toLowerCase();
      const out = [], main = document.querySelector('main');
      document.querySelectorAll('.shell > *').forEach(e => { if (e !== main && !e.contains(main)) out.push(read(e, own(e), 'shell')); });
      if (main) [...main.children].forEach(e => { if (!/^(SCRIPT|TEMPLATE)$/.test(e.tagName)) out.push(read(e, own(e), 'main')); });
      document.querySelectorAll('body > .dialog__layer, body > .consent').forEach(e => out.push(read(e, e.id ? '#' + e.id : own(e), 'layer')));
      return out;
    });
    out.push(s); await p.close(); } }));
  await b.close(); if (KEEP) fs.writeFileSync(KEEP, JSON.stringify(out)); return out;
}

look().then(seen => {
  const order = new Map(SCREENS.flatMap(s => s.states).map((t, i) => [t.file, i])); seen.sort((a, b) => order.get(a.file) - order.get(b.file));
  const fam = f => f.split(/[?#]/)[0].replace('.html', ''), met = new Set();
  const screenOf = n => SCREENS.find(s => s.node === n).name;
  /* zones: one row a zone and a screen, over all its states */
  const zones = new Map();
  for (const s of seen) for (const z of s.zones) {
    const k = (z.where === 'main' ? s.node : '*') + '|' + z.where + '|' + z.name; if (!zones.has(k)) zones.set(k, { node: s.node, where: z.where, name: z.name, files: new Set(), nodes: new Set(), comps: new Set(), vars: new Set(), keys: new Map(), cls: new Set() });
    const r = zones.get(k); r.files.add(s.file); r.nodes.add(s.node); z.vars.forEach(v => r.vars.add(v)); z.cls.forEach(c => { r.cls.add(c); if (byCls.has(c)) r.comps.add(c); });
    const low = z.text.map(t => t.toLowerCase()), all = z.all.toLowerCase(), pg = fam(s.file);
    for (const f of FRAME) { if (f.node && f.node !== s.node && !new RegExp('(^|[\\s,;])' + pg + '($|[\\s,;])').test(f.pages) && z.where === 'main') continue;
      if (f.rx.some(x => x.long ? x.re.test(all) || low.some(t => x.re.test(t)) : low.some(t => x.re.test(t)))) { r.keys.set(f.key, f); met.add(f.key); } }
  }
  const Z = [...zones.values()];
  /* one string may hold several keys: the screen's own wins on the page, the global one in the shell and the layers */
  Z.forEach(z => { const rank = f => z.where === 'main' ? (f.node === z.node ? 0 : f.node ? 2 : 1) : (f.node ? 1 : 0), own = new Map(), low = t => t.toLowerCase().replace(/\s+/g, ' ');
    z.keys.forEach(f => f.texts.forEach(t => { const o = own.get(low(t)); if (!o || rank(f) < rank(o)) own.set(low(t), f); }));
    z.keys = new Set([...z.keys.values()].filter(f => f.texts.some(t => own.get(low(t)) === f)).map(f => f.key)); });
  const zname = z => { const c = byCls.get(z.name); return (c ? c.name + ', ' : '') + '`' + (z.name[0] === '#' ? '' : '.') + z.name + '`'; };
  const keyList = ks => { const g = {}; [...ks].forEach(k => { const m = /^(G|.*-)(\d+)$/.exec(k); (g[m[1]] = g[m[1]] || []).push(+m[2]); });
    return Object.keys(g).sort().map(p => { const n = g[p].sort((a, b) => a - b), r = []; n.forEach(x => { const l = r[r.length - 1]; if (l && l[1] === x - 1) l[1] = x; else r.push([x, x]); }); return r.map(([a, b]) => '`' + p + a + '`' + (b > a ? (b === a + 1 ? ', `' : ' to `') + p + b + '`' : '')).join(', '); }).join(', ') || 'none met'; };

  /* a component's screens: on the page itself, or only in a layer that opens over it */
  const on = {}, inL = {}; Z.forEach(z => z.comps.forEach(c => z.nodes.forEach(n => { const t = z.where === 'layer' ? inL : on; (t[c] = t[c] || new Set()).add(n); })));
  const readers = comps.map(c => ({ name: c.name, file: c.css, cls: c.cls, on: on[c.cls] || new Set(), layer: inL[c.cls] || new Set(), tokens: reads(noC(rd('design/system/' + c.css))) }));
  const classOn = new Map(), classL = new Map(); Z.forEach(z => z.cls.forEach(c => z.nodes.forEach(n => { const t = z.where === 'layer' ? classL : classOn; if (!t.has(c)) t.set(c, new Set()); t.get(c).add(n); })));
  const every = new Set(SCREENS.map(s => s.node)), blocks2 = [];
  const fileReader = (f, name, all) => { const css = noC(rd('design/system/' + f)), cl = uniq([...css.matchAll(/\.([a-zA-Z][\w-]+)/g)].map(m => m[1])).filter(c => !/^is-|^has-/.test(c));
    /* a screen's file may dress a component met everywhere: only the classes no component owns say where the block stands */
    const own = cl.filter(c => !comps.some(k => c === k.cls || c.startsWith(k.cls + '__') || c.startsWith(k.cls + '--')) && !/^shell|^sec-/.test(c)), o = new Set(), l = new Set();
    if (all) every.forEach(n => o.add(n)); else own.forEach(c => { (classOn.get(c) || []).forEach(n => o.add(n)); (classL.get(c) || []).forEach(n => l.add(n)); }); blocks2.push({ name, file: f, on: o, layer: l, tokens: reads(css) }); };
  fileReader('base.css', '`base.css`', true); fileReader('layout.css', '`layout.css`', true); fileReader('art.css', '`art.css`', true);
  fs.readdirSync(path.join(ROOT, 'design/system/patterns')).forEach(f => { fileReader('patterns/' + f, 'Page head, a pattern'); const b = blocks2[blocks2.length - 1]; (classOn.get(f.replace('.css', '')) || []).forEach(n => b.on.add(n)); });
  fs.readdirSync(path.join(ROOT, 'design/system/screens')).forEach(f => fileReader('screens/' + f, '`' + f + '`'));
  const inline = {}; Z.forEach(z => z.vars.forEach(v => z.nodes.forEach(n => { if (ALL.has(v)) (inline[v] = inline[v] || new Set()).add(n); })));
  const js = fs.readdirSync(path.join(ROOT, 'design/system/js')).map(f => [f, rd('design/system/js/' + f)]);
  const R = readers.concat(blocks2);

  /* turned round: a token, who reads it directly, who stands on it, the screens */
  const up = new Map([...ALL.keys()].map(k => [k, []])); ALL.forEach((d, k) => d.forEach(x => up.has(x) && up.get(x).push(k)));
  const climb = k => { const s = new Set([k]), q = [k]; while (q.length) up.get(q.shift()).forEach(x => { if (!s.has(x)) { s.add(x); q.push(x); } }); return s; };
  const names = s => { const a = SCREENS.filter(x => s.has(x.node)).map(x => x.name); return a.length === N ? 'every screen' : a.length > N - 5 ? 'all but ' + SCREENS.filter(x => !s.has(x.node)).map(x => x.name).join(', ') : a.join(', '); };
  const whereIs = (o, l) => { const only = new Set([...l].filter(n => !o.has(n))); return [o.size ? names(o) : '', only.size ? 'in a layer: ' + names(only) : ''].filter(Boolean).join('; ') || 'nowhere'; };
  const rev = new Map(), dead = [], light = [], out = k => dead.includes(k) || light.includes(k);
  ALL.forEach((d, k) => { const s = climb(k), dir = R.filter(r => r.tokens.includes(k)), any = R.filter(r => r.tokens.some(t => s.has(t))), o = new Set(), l = new Set();
    any.forEach(r => { r.on.forEach(n => o.add(n)); r.layer.forEach(n => l.add(n)); }); let inl = false; s.forEach(t => (inline[t] || []).forEach(n => { o.add(n); inl = true; }));
    const scr = js.filter(([, t]) => [...s].some(x => t.includes("'" + x + "'") || t.includes('var(' + x + ')'))).map(x => x[0]);
    const v = { up: up.get(k), dir, any, o, l, inl, scr }; rev.set(k, v); if (!any.length && !inl && !scr.length) (lightRefs.has(k) || [...s].some(x => lightRefs.has(x)) ? light : dead).push(k); });

  const L = [], T = (h, rows) => { L.push('| ' + h.join(' | ') + ' |', '|' + h.map(() => '---').join('|') + '|', ...rows.map(r => '| ' + r.join(' | ') + ' |'), ''); };
  const mainZ = Z.filter(z => z.where === 'main'), noScreen = SCREENS.filter(s => !mainZ.some(z => z.node === s.node)), idleC = readers.filter(r => !r.on.size && !r.layer.size), cov = rd('design/overview.html');
  const skipped = FRAME.filter((f, i) => !met.has(f.key) && FRAME.findIndex(x => x.key === f.key) === i), KEYS = uniq(FRAME.map(f => f.key)).length;
  L.push('# The map', '', 'Stage 13, step 3. **Written by `handoff/tools/build-map.js`, never by hand:** run it after a change to a screen, a component or a token. Its visible place is `handoff/handoff.html`, which reads this file.', '',
    '## How to read the map', '',
    '- **Two questions, two halves.** What is this screen made of: find the screen. What moves if I change this token: the two tables of tokens at the end, which are the first half turned round.',
    '- **A row is a zone:** a child of `main`, a part of the shell, or a layer. It names the components in it, whole and nested, and the keys of its texts. Its tokens are those of its components, so they stand once, in "What a component reads".',
    '- **A zone is named by its class or its `id`,** the word to search for in the page. A zone with no component before its class is the screen\'s own block, in `design/system/screens/`.',
    '- **The texts are keys** of `voice/docs/microcopy.md`: take the column "Now", or "String" where it says "kept". `G` is global. A key is here because its string was met in the zone when the page opened; a line that comes after a press is in that file under "Written only on a press" and in `handoff/docs/behaviour.md`.',
    '- **A new text has no key yet.** Write it by `voice/docs/voice.md`, give it a row in `microcopy.md`, then put it on the page.',
    '- **"None met"** means that the zone holds no text of its own key: its words are data (the name of a skin), an H1, which stands in block C of the node, or, on Cookie consent and Geo gate, the texts of the page they copy, Home and Case screen.', '- **"In a layer"** means the component is in the page but shut: Sign in and Add funds wait behind almost every screen.',
    '- **The reach of a token is the widest it can be.** A component may read a token for one variant or one state only, so look at the page of the component before saying that a screen changes.',
    '- **No value is here.** Values: `design/system/tokens.css`. The light theme lives on the stand alone and is not counted.', '',
    '## The count', '');
  T(['What', 'There are', 'In the map', 'Left out on purpose'], [
    ['Screens of `design/_nav.js`', N, N - noScreen.length, noScreen.length], ['Their states', STATES, seen.length, 0],
    ['Components of `design/kit/inventory.md`', comps.length, comps.length - idleC.length, idleC.length ? idleC.map(c => c.name).join(', ') + ': on no screen' : 0],
    ['Tokens, primitives', PRIM.length, PRIM.filter(x => !out(x[0])).length, [...dead, ...light].filter(k => kind.get(k) === 'primitive').length], ['Tokens, roles', ROLE.length, ROLE.filter(x => !out(x[0])).length, [...dead, ...light].filter(k => kind.get(k) === 'role').length],
    ['Tokens of one component', COMP.length, COMP.filter(x => !out(x[0])).length, [...dead, ...light].filter(k => kind.get(k) === 'component token').length], ['Scripts in `design/system/js/`', js.length, js.length, 0]]);
  L.push('**Tokens of the light theme alone,** ' + light.length + ': they stand under its values in `tokens.css`, and the product has no light theme, so no screen moves. **Tokens nobody reads:** ' + (dead.length ? tick(dead) + (dead.every(k => /^--bp-/.test(k)) ? '. They are the two widths the layout switches at; css cannot read a variable there, so each rule writes the value beside the name, `design/system/CLAUDE.md`, rule 8.' : '.') : 'none.') + ' **Components on no screen:** ' + (idleC.length ? idleC.map(c => c.name).join(', ') + '.' : 'none.') + ' **Screens missing from the coverage map:** ' + (SCREENS.filter(s => !cov.includes('_nav.js') && !cov.includes(s.name)).map(s => s.name).join(', ') || 'none, `design/overview.html` reads the same registry') + '.', '');

  L.push('## On every screen', '', 'The shell and the layers that wait shut. They are written once here and not repeated under each screen.', '');
  T(['Zone', 'Where', 'Components', 'Texts'], Z.filter(z => z.where !== 'main').sort((a, b) => b.nodes.size - a.nodes.size).map(z => [zname(z), names(z.nodes), [...z.comps].map(c => byCls.get(c).name).join(', ') || 'its own', keyList(z.keys)]));
  L.push('## Screen by screen', '');
  for (const s of SCREENS) { const rb = (/<meta name="robots" content="([^"]+)"/.exec(rd('design/' + s.states[0].file.split(/[?#]/)[0])) || [])[1] || '';
    L.push('### ' + s.node + ' ' + s.name + ', ' + s.states.length + (s.states.length === 1 ? ' state' : ' states'), '', 'Page `' + s.page + '`. In search: ' + (/^index/.test(rb) ? 'yes, so its node has a full SEO block' : 'no, `' + rb + '`, so its node owes no SEO text') + '.' + (rd('ia/docs/pages/seo.md').includes('| `' + s.node + '`') ? ' Address: `ia/docs/pages/seo.md`, row `' + s.node + '`.' : ' It has no address of its own.'), '');
    T(['Zone', 'On which states', 'Components', 'Texts'], mainZ.filter(z => z.node === s.node).map(z => [zname(z), z.files.size === s.states.length ? 'all' : z.files.size > 3 ? z.files.size + ' of ' + s.states.length : tick([...z.files]), [...z.comps].map(c => byCls.get(c).name).join(', ') || 'its own', keyList(z.keys)])); }
  const T7 = [...rd('design/system/js/samples.js').matchAll(/\['([A-Z][\w -]+)', ([1-7])\]/g)].map(m => [+m[2], m[1]]);
  L.push('## Which rung is which rarity', '', 'The class ends in the rung: `--r1` the rarest, `--r7` the commonest. The names are read from `design/system/js/samples.js`, the colours are the roles `--bg-rarity-*`.', '');
  T(['Rung', 'Name'], [1, 2, 3, 4, 5, 6, 7].map(n => ['`--r' + n + '`', (T7.find(x => x[0] === n) || [, 'no name in the product: no sample skin stands on it'])[1]]));
  L.push('## Texts that wait for an act', '', skipped.length + ' of the ' + KEYS + ' texts in use were not met when the pages opened: they come after a press or in a state that no address opens. When each comes is in `handoff/docs/behaviour.md`; a text removed from the product is not counted.', '', keyList(new Set(skipped.map(f => f.key))) + '.', '');
  L.push('## What a component reads', '', 'Colour comes through a role; geometry, type and motion are read as primitives. The last rows are not components: the page itself and the screens\' own blocks.', '');
  T(['Component', 'File in design/system', 'Stands on', 'Roles and its own tokens', 'Primitives'], R.map(r => [r.name, '`' + r.file + '`', whereIs(r.on, r.layer), tick(r.tokens.filter(t => kind.get(t) !== 'primitive')) || 'none', tick(r.tokens.filter(t => kind.get(t) === 'primitive')) || 'none']));
  const row = k => { const v = rev.get(k), rs = v.dir.map(r => r.name); return ['`' + k + '`', v.up.length ? tick(v.up) : '-', (rs.length > 12 ? rs.length + ' files: ' + rs.slice(0, 12).join(', ') + ' and others' : rs.join(', ')) + (v.inl && !rs.length ? 'a page\'s own `style`' : '') + (v.scr.length && !rs.length && !v.inl ? tick(v.scr) : '') || (light.includes(k) ? 'the light theme' : v.up.length ? 'through the tokens beside it' : 'nobody'), light.includes(k) ? 'nothing in the product' : whereIs(v.o, v.l)]; };
  L.push('## If a role changes', '', 'Roles and the tokens of one component: the level where a colour is changed for a job. "Carries" names the tokens that stand on this one.', '');
  T(['Token', 'Carries', 'Read by', 'What may move'], [...ROLE, ...COMP].map(x => row(x[0])));
  L.push('## If a primitive changes', '', 'The raw values. A colour reaches the screens through the roles it carries; the rest is read directly.', '');
  T(['Token', 'Carries', 'Read by', 'What may move'], PRIM.map(x => row(x[0])));
  fs.writeFileSync(path.join(ROOT, 'handoff/docs/map.md'), L.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n');

  const mis = R.filter(r => !r.on.size && !r.layer.size).map(r => r.name);
  console.log(`screens ${N}, in the map ${N - noScreen.length}; states ${STATES}, opened ${seen.length}; zones ${Z.length}`);
  console.log(`components ${comps.length}, on no screen: ${mis.join(', ') || 'none'}`);
  console.log(`tokens ${PRIM.length} + ${ROLE.length} + ${COMP.length}; light theme alone ${light.length}; read by nobody: ${dead.join(' ') || 'none'}`);
  console.log(`texts with a key ${KEYS}, met on a page ${met.size}; not met ${skipped.length}`);
  if (process.env.SHOW) console.log(skipped.map(f => f.key + ' ' + (f.texts[0] || '').slice(0, 60)).join('\n'));
  process.exit(noScreen.length || seen.length !== STATES ? 1 : 0);
}).catch(e => { console.error(e); process.exit(1); });
