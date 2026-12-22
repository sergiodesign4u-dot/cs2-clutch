/* design/system/js/withdraw.js, stage 09 step 5, D-285: Send to Steam played, what wireframes/_nav.js does for node 5.3 (WF_SHELF, wdRow,
   mountWithdrawMany) on the system's classes. A page carries no behaviour of its own; this is the system's ninth script, written where pay.js
   and items.js stand, the first written after the rule of contribution (D-284).
   - The basket is a market, not a sample (D-112): each item's copies on sale, cheapest first, the cheapest chosen. Choosing another copy
     moves its row of the settlement and the total under it; the two float ranges and the stickers choice narrow the shelf, and when the
     chosen copy is filtered out the choice moves to the cheapest still shown, never to nothing.
   - Remove drops the row and repaints the sums; an item with no copy on sale says why and offers the sale instead (D-38), which takes it
     out of the basket in place. Send goes to the clock; with nothing left it refuses and says so.
   - ?item= is one item, ?items= several, as the grey; with neither, the page's data-wd-keys. Prices and floats are samples (D-124).
   Built only from the system's parts: Withdraw item, Button, Data table (the ledger), Radio, Badge, Range, Segmented control, Empty state,
   Key-value line, Note line. What the shelf lacks, a copy card and a wear bar, is in design/kit/docs/backlog.md (stage 09 step 5). */
(function () {
  var host = document.querySelector('[data-wd-basket]');
  if (!host) return;

  var SHELF = {
    wak: { w: 'AK-47', s: 'Redline', wear: 'Field-Tested', ours: 21.40, total: 412, tier: 2, img: 'ak-47-redline', offers: [
      [18.90, 0.2544283, 5], [19.61, 0.3438201, 0], [19.99, 0.2676437, 0], [20.26, 0.2213551, 0], [21.08, 0.3516645, 0],
      [21.97, 0.2419475, 5], [22.94, 0.2906549, 0], [23.87, 0.3386378, 0], [24.09, 0.1962262, 0]] },
    uspc: { w: 'USP-S', s: 'Cortex', wear: 'Minimal Wear', ours: 7.35, total: 903, tier: 3, img: 'usp-s-cortex', offers: [
      [6.05, 0.1429911, 0], [6.50, 0.1181423, 5], [6.88, 0.0826826, 3], [8.02, 0.0797353, 2], [9.37, 0.0970005, 0],
      [10.69, 0.1233387, 4], [11.73, 0.0774877, 0], [12.62, 0.0963690, 0]] },
    m4ft: { w: 'M4A1-S', s: 'Hyper Beast', wear: 'Field-Tested', ours: 29.90, total: 155, tier: 3, img: 'm4a1-s-hyper-beast', offers: [
      [34.10, 0.2806129, 0], [35.27, 0.2155586, 0], [36.64, 0.3549544, 3], [38.00, 0.2712751, 5], [38.50, 0.3033878, 0],
      [39.03, 0.2226556, 5], [40.30, 0.3189648, 4]] },
    deagle: { w: 'Desert Eagle', s: 'Blaze', wear: 'Minimal Wear', ours: 12.05, total: 74, tier: 3, img: 'desert-eagle-blaze', offers: [
      [13.60, 0.1034146, 0], [13.97, 0.0902115, 0], [14.40, 0.1149456, 0], [14.75, 0.1109874, 2], [15.77, 0.1012467, 4], [16.88, 0.1222424, 3]] },
    glockfn: { w: 'Glock-18', s: 'Water Elemental', wear: 'Factory New', ours: 4.20, total: 0, tier: 4, img: 'glock-18-water-elemental', offers: [] },
    awp: { w: 'AWP', s: 'Asiimov', wear: 'Field-Tested', ours: 66.05, total: 230, tier: 2, img: 'awp-asiimov', offers: [
      [61.20, 0.2214378, 0], [62.75, 0.3011462, 4], [64.10, 0.1893350, 0], [66.90, 0.2650014, 0], [69.40, 0.3377921, 5]] }
  };

  function fmt(n) { return (Math.round(n * 100) / 100).toFixed(2); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function steam(r) { var lo = r.offers.length ? Math.min.apply(null, r.offers.map(function (o) { return o.p; })) : r.ours; return Math.round(lo * 112) / 100; }

  var q = location.search, one = (/[?&]item=([a-z0-9]+)/.exec(q) || [])[1], many = (/[?&]items=([a-z0-9,]+)/.exec(q) || [])[1];
  var keys = (many ? many.split(',') : one ? [one] : (host.getAttribute('data-wd-keys') || 'wak').split(',')).filter(function (k) { return SHELF[k]; });
  var rows = keys.map(function (k, i) { var s = SHELF[k]; return { key: k, id: 'r' + i, w: s.w, s: s.s, wear: s.wear, ours: s.ours, total: s.total, tier: s.tier, img: s.img,
    offers: s.offers.map(function (o) { return { p: o[0], f: o[1], stk: o[2] }; }), pick: s.offers.length ? 0 : -1 }; });

  var tbody = document.querySelector('[data-wd-rows]'), totalEl = document.querySelector('[data-wd-total]'), sayEl = document.querySelector('[data-wd-say]'),
      btn = document.querySelector('[data-wd-go]'), noCopy = document.querySelector('[data-wd-nocopy]'), refuse = document.querySelector('[data-wd-refuse]');
  var sold = 0; /* what the sales on this page added, so the line under the total counts them */
  function balance() { var b = document.querySelector('[data-money="balance"]'); return (b ? parseFloat(b.textContent) : 74.20) + sold; }

  /* one item: the Withdraw item with both prices, its Remove, then its copies as a ledger with a radio per row, or the Empty state */
  function rowOf(r) {
    var box = el('div'); box.setAttribute('data-wd-row', r.id);
    var card = el('article', 'withdraw-item'); card.style.setProperty('--item-tier', 'var(--bg-rarity-' + r.tier + ')');
    var art = el('span', 'withdraw-item__art'), md = el('span', 'media media--skin'), im = el('img'); im.src = 'concept/assets/skins/' + r.img + '.png'; im.alt = '';
    md.appendChild(im); art.appendChild(md); card.appendChild(art);
    var b = el('div', 'withdraw-item__b');
    b.appendChild(el('span', 'withdraw-item__w', 'Selected skin'));
    b.appendChild(el('span', 'withdraw-item__s', r.w + ' ' + r.s));
    b.appendChild(el('span', 'withdraw-item__wear', r.wear));
    var fg = el('span', 'fig fig--money fig--title'), fv = el('span', 'fig__v'), ic = el('span', 'icon icon--coin'); ic.setAttribute('role', 'img'); ic.setAttribute('aria-label', 'coins');
    fv.appendChild(ic); fv.appendChild(document.createTextNode(fmt(r.ours))); fg.appendChild(fv); fg.appendChild(el('span', 'fig__c', 'Your skin price')); b.appendChild(fg);
    var kv = el('div', 'kv'); kv.appendChild(el('span', 'kv__k', 'The Steam listing')); kv.appendChild(el('span', 'kv__v', fmt(steam(r)) + ' coins')); b.appendChild(kv);
    card.appendChild(b); box.appendChild(card);
    var rm = el('button', 'button button--ghost button--s button--s-tap', 'Remove'); rm.type = 'button'; rm.setAttribute('data-wd-remove', '');
    rm.setAttribute('aria-label', 'Remove ' + r.w + ' ' + r.s); box.appendChild(rm);

    if (!r.offers.length) {
      var e = el('div', 'empty'), ea = el('span', 'empty__art'); ea.setAttribute('aria-hidden', 'true'); ea.appendChild(el('i', 'icon icon--box')); e.appendChild(ea);
      var eb = el('div', 'empty__body');
      eb.appendChild(el('p', 'empty__h', 'There is no copy of this to buy'));
      eb.appendChild(el('p', 'empty__p', 'Sending a skin out means buying a real copy of it, and right now there is none on sale at any price. It cannot go to Steam today.'));
      eb.appendChild(el('p', 'empty__p', 'What still works is selling it to us for its value, your skin price rather than a market price, so no copy has to exist for it to happen.'));
      var acts = el('div', 'empty__acts'), sb = el('button', 'button button--ghost button--m', 'Sell for ' + fmt(r.ours) + ' coins'); sb.type = 'button';
      sb.addEventListener('click', function () {
        r.removed = true; sold += r.ours; Array.prototype.forEach.call(eb.querySelectorAll('.empty__p'), function (x) { x.remove(); });
        var h = eb.querySelector('.empty__h'); h.textContent = 'Sold for ' + fmt(r.ours) + ' coins. It has left this basket.'; h.setAttribute('role', 'status');
        acts.remove(); rm.remove(); paint();
      });
      var kp = el('a', 'button button--ghost button--m', 'Keep it and go back'); kp.href = 'account.html';
      acts.appendChild(sb); acts.appendChild(kp); eb.appendChild(acts); e.appendChild(eb); box.appendChild(e);
      return box;
    }

    box.appendChild(el('p', 'note note--label', 'Copies on sale'));
    box.appendChild(el('p', 'note note--soft', r.total + ' on sale, cheapest first'));
    var lo = el('input', 'range'), hi = el('input', 'range');
    [lo, hi].forEach(function (x, i) { x.type = 'range'; x.min = '0'; x.max = '1'; x.step = '0.01'; x.value = i ? '1' : '0'; });
    var loV = el('span', 'kv__v', '0.00'), hiV = el('span', 'kv__v', '1.00');
    [[lo, loV, 'Float from'], [hi, hiV, 'to']].forEach(function (t) { var l = el('label', 'kv'); l.appendChild(el('span', 'kv__k', t[2])); l.appendChild(t[0]); l.appendChild(t[1]); box.appendChild(l); });
    var seg = el('div', 'seg'); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Stickers');
    ['Any', 'With stickers', 'Without'].forEach(function (m, i) { var o = el('button', 'seg__opt', m); o.type = 'button'; o.setAttribute('aria-pressed', i ? 'false' : 'true'); o.setAttribute('data-stk', m); seg.appendChild(o); });
    box.appendChild(seg);

    var wrap = el('div', 'data-table data-table--ledger'), t = el('table', 'data-table__t');
    t.appendChild(el('caption', 'data-table__cap', 'Copies of ' + r.w + ' ' + r.s + ' on sale, cheapest first'));
    var th = el('thead', 'data-table__head'), hr = el('tr');
    ['Choose', 'Against Steam', 'Float', 'Stickers', 'Market skin price'].forEach(function (h, i) { var c = el('th', i === 4 ? 'data-table__num' : null, h); c.scope = 'col'; hr.appendChild(c); });
    th.appendChild(hr); t.appendChild(th);
    var tb = el('tbody'), st = steam(r);
    r.offers.forEach(function (o, i) {
      var tr = el('tr'), c0 = el('td'); c0.setAttribute('data-l', 'Choose');
      var rd = el('span', 'radio'), inp = el('input'); inp.type = 'radio'; inp.name = 'off-' + r.id; inp.value = String(i); inp.checked = i === r.pick;
      inp.setAttribute('aria-label', 'Copy at ' + fmt(o.p) + ' coins, float ' + o.f.toFixed(7)); rd.appendChild(inp); c0.appendChild(rd); tr.appendChild(c0);
      var pct = Math.round((o.p / st - 1) * 100), c1 = el('td'); c1.setAttribute('data-l', 'Against Steam');
      c1.appendChild(el('span', 'badge' + (pct < 0 ? ' badge--good' : pct > 0 ? ' badge--bad' : ''), (pct > 0 ? '+' : '') + pct + '% vs Steam')); tr.appendChild(c1);
      var c2 = el('td', 'data-table__ref', o.f.toFixed(7)); c2.setAttribute('data-l', 'Float'); tr.appendChild(c2);
      var c3 = el('td', null, o.stk ? o.stk + ' stickers' : 'no stickers'); c3.setAttribute('data-l', 'Stickers'); tr.appendChild(c3);
      var c4 = el('td', 'data-table__num is-money', fmt(o.p)); c4.setAttribute('data-l', 'Market skin price'); tr.appendChild(c4);
      tb.appendChild(tr);
    });
    t.appendChild(tb); wrap.appendChild(t); box.appendChild(wrap);
    var say = el('p', 'note note--soft'); say.setAttribute('role', 'status'); box.appendChild(say);

    var mode = 'Any';
    function shown() {
      var a = parseFloat(lo.value), z = parseFloat(hi.value); if (a > z) { var x = a; a = z; z = x; }
      lo.style.setProperty('--fill', lo.value * 100 + '%'); hi.style.setProperty('--fill', hi.value * 100 + '%');
      loV.textContent = a.toFixed(2); hiV.textContent = z.toFixed(2);
      var vis = [];
      r.offers.forEach(function (o, i) { var ok = o.f >= a && o.f <= z && (mode === 'Any' || (mode === 'With stickers' ? !!o.stk : !o.stk)); tb.rows[i].hidden = !ok; if (ok) vis.push(i); });
      if (vis.indexOf(r.pick) < 0 && vis.length) { r.pick = vis[0]; tb.rows[r.pick].querySelector('input').checked = true; }
      say.textContent = vis.length === r.offers.length ? '' : 'Showing ' + vis.length + ' of ' + r.offers.length + '.';
      paint();
    }
    lo.addEventListener('input', shown); hi.addEventListener('input', shown);
    seg.addEventListener('click', function (ev) { var o = ev.target.closest('.seg__opt'); if (!o) return; mode = o.getAttribute('data-stk'); Array.prototype.forEach.call(seg.querySelectorAll('.seg__opt'), function (x) { x.setAttribute('aria-pressed', x === o ? 'true' : 'false'); }); shown(); });
    tb.addEventListener('change', function (ev) { if (ev.target.name === 'off-' + r.id) { r.pick = parseInt(ev.target.value, 10); paint(); } });
    r.shown = shown;
    return box;
  }

  function paint() {
    tbody.innerHTML = '';
    var total = 0, going = 0;
    rows.forEach(function (r) {
      if (r.removed) return;
      var tr = el('tr'), c1 = el('td'); c1.setAttribute('data-l', 'Skin');
      var sk = el('span', 'data-table__state', r.w + ' ' + r.s); sk.appendChild(el('span', 'data-table__why', r.wear + (r.pick >= 0 ? ', float ' + r.offers[r.pick].f.toFixed(7) : ''))); c1.appendChild(sk);
      tr.appendChild(c1);
      var c2 = el('td', 'data-table__num', fmt(r.ours)); c2.setAttribute('data-l', 'Your skin price'); tr.appendChild(c2);
      var c3 = el('td', 'data-table__num', r.pick < 0 ? 'None on sale' : fmt(r.offers[r.pick].p)); c3.setAttribute('data-l', 'Market skin price'); tr.appendChild(c3);
      var c4 = el('td', 'data-table__num'); c4.setAttribute('data-l', 'Your balance impact');
      if (r.pick < 0) c4.textContent = 'Not going out';
      else { var d = r.ours - r.offers[r.pick].p; total += d; going++; c4.textContent = (d >= 0 ? '+' : '−') + fmt(Math.abs(d)); c4.className += ' is-money'; }
      tr.appendChild(c4); tbody.appendChild(tr);
    });
    var nc = rows.filter(function (r) { return !r.removed && !r.offers.length; });
    if (noCopy) { noCopy.hidden = !nc.length; if (nc.length) noCopy.innerHTML = '<strong>' + nc.map(function (r) { return r.w + ' ' + r.s; }).join(' and ') + ' cannot go to Steam and ' + (nc.length > 1 ? 'they are' : 'it is') + ' not stuck.</strong> There is no copy on sale to buy, so there is nothing to send and nothing to settle against. <strong>Selling it to us pays your skin price and needs no copy to exist.</strong> The row above carries that control.'; }
    var lab = btn.querySelector('.button__label');
    if (!going) { totalEl.textContent = 'Nothing settles'; sayEl.textContent = 'Nothing goes out, so nothing settles against your balance.'; lab.textContent = 'Nothing to send'; return; }
    if (refuse) refuse.hidden = true;
    totalEl.textContent = (total >= 0 ? '+' : '−') + fmt(Math.abs(total)) + ' coins';
    sayEl.innerHTML = 'Based on the market price, <strong>' + fmt(Math.abs(total)) + ' coins ' + (total >= 0 ? 'goes onto your balance' : 'will be taken from your balance') + '</strong>, ' + (total >= 0 ? 'making it ' : 'leaving ') + fmt(balance() + total) + '.';
    lab.textContent = 'Send ' + going + (going === 1 ? ' item' : ' items') + ' to Steam';
  }

  /* each row's blocks stand in the column itself, before the host, so the column's rule in layout.css spaces them as it spaces every block */
  rows.forEach(function (r) { var box = rowOf(r); r.blocks = Array.prototype.slice.call(box.children); r.blocks.forEach(function (b) { b.setAttribute('data-wd-row', r.id); host.parentNode.insertBefore(b, host); }); });
  host.parentNode.addEventListener('click', function (e) {
    var b = e.target.closest('[data-wd-remove]'); if (!b) return;
    var r = rows.filter(function (x) { return x.id === b.getAttribute('data-wd-row'); })[0];
    r.removed = true; r.blocks.forEach(function (x) { x.hidden = true; }); paint();
    var next = document.querySelector('[data-wd-remove]:not([hidden])'); (next || btn).focus();
  });
  btn.addEventListener('click', function () {
    var go = rows.filter(function (r) { return !r.removed && r.pick >= 0; });
    if (!go.length) { if (refuse) { refuse.hidden = false; refuse.textContent = 'Nothing is going out: every item was removed or has no copy on sale. Change what is selected.'; if (window.KitAppear) KitAppear(refuse); } return; }
    location.href = 'withdraw-clock.html?items=' + go.map(function (r) { return r.key; }).join(',');
  });
  rows.forEach(function (r) { if (r.shown) r.shown(); });
  paint();
})();
