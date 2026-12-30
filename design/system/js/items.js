/* design/system/js/items.js, stage 07 step 5, D-239: My items played, what wireframes/_nav.js does for node 5.1 (mountInvBar, mountInvSort,
   mountCashout, coLayer), on the kit's classes. A page carries no behaviour of its own; this is the kit's fifth script.
   - The Selection bar counts and sums what is ticked, or everything held when nothing is (D-128), and says how many values cannot be read.
     Select all ticks every item still held; Deselect all shows while something is ticked.
   - The sort keys reorder the grid: pressing the pressed key flips its order and its words, pressing the other moves the sort (D-89).
   - A card's Sell for coins asks to be pressed again, then sells: the card becomes its receipt, the balance gains its value and the value
     held loses it (one declaration, every figure marked data-money). A value that cannot be read is never sold for zero.
   - The bar's acts answer "Tick an item first." with nothing ticked (D-58). Sell asks again, then sells what is ticked; Send to Steam
     carries the selection in its address; Cash out opens its layer, played below.
   - Cash out: the network as Tabs, the saved address as a Select menu or the line that says there is none, the address, and the sum read
     from what is ticked, never typed. Request names the one ground that stops it, or requests: the ticked items leave the grid and the
     value held. Samples of the fee and the rate as the grey's (D-124). */
(function () {
  var d = document, bar = d.querySelector('[data-selbar]'), list = d.querySelector('[data-items]');
  if (!list) return;
  /* the Selection bar sticks over the grid's foot, so its height is the room a focused card keeps above it (stage 07 step 7, D-254, audit N2,
     WCAG 2.4.11): kit.css reads --selbar-room into the page's scroll-padding-bottom */
  function room() { if (bar) d.documentElement.style.setProperty('--selbar-room', bar.offsetHeight + 'px'); }
  if (bar) { room(); addEventListener('resize', room); if (window.ResizeObserver) new ResizeObserver(room).observe(bar); }
  /* a restricted account (D-333, D-348): what would leave the account refuses with its reason, selling for coins stays */
  var PAUSED = list.hasAttribute('data-paused');
  var NETS = [
    { name: 'Ethereum', tick: 'ETH', chain: 'Ethereum', fee: 2.40, rate: 2450, dp: 6, min: 10, re: /^0x[0-9a-fA-F]{40}$/, saved: '0x7a1f4c2e9b0d5583a17c4e2f9b6d0c8a3e51f742' },
    { name: 'Litecoin', tick: 'LTC', chain: 'Litecoin', fee: 0.05, rate: 84.20, dp: 6, min: 2, re: /^(ltc1[0-9a-z]{25,60}|[LM][1-9A-HJ-NP-Za-km-z]{26,33})$/, saved: '' },
    { name: 'Tether', tick: 'USDT', chain: 'Tron (TRC-20)', fee: 1.00, rate: 1, dp: 2, min: 5, re: /^T[1-9A-HJ-NP-Za-km-z]{33}$/, saved: '' }
  ];
  var BLIND = 'Not cashed out: one item has a value that cannot be read right now. Untick it to cash out the rest.';
  var f2 = KitMoney; /* rounded as pay.js rounds, and never -0.00: selling everything held left a float's -0.00 on the head, found at D-242 */
  function sp(s) { return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function an(n) { return /^[AEIOU]/.test(n) ? 'an ' : 'a '; }
  function picks() { return [].slice.call(list.querySelectorAll('.item-card__top input[type="checkbox"]')).filter(function (i) { return !i.disabled; }); }
  /* everything held, an item in a paused withdrawal too, which has no tick */
  function held() { return [].slice.call(list.querySelectorAll('li[data-key] .item-card:not(.is-sold)')); }
  function on() { return picks().filter(function (i) { return i.checked; }); }
  function cardOf(i) { return i.closest('.item-card'); }
  function blind(c) { return c && c.hasAttribute('data-blind'); }
  function val(i) { return parseFloat(i.getAttribute('data-v') || '0'); }
  function keyOf(c) { var li = c.closest('li'); return li ? li.getAttribute('data-key') : ''; }

  /* the money, one declaration: every figure marked data-money reads the same two numbers */
  var M = {};
  d.querySelectorAll('[data-money]').forEach(function (e) { M[e.getAttribute('data-money')] = parseFloat(e.textContent.replace(/[^\d.]/g, '')); });
  function money(dBal, dHeld) {
    M.balance += dBal; M.held += dHeld;
    d.querySelectorAll('[data-money]').forEach(function (e) {
      var v = f2(M[e.getAttribute('data-money')]), t = e.lastChild;
      if (t && t.nodeType === 3) t.textContent = v; else e.appendChild(d.createTextNode(v));
      var a = e.closest('a[aria-label]'); if (a) a.setAttribute('aria-label', a.getAttribute('aria-label').replace(/, [\d.\u00a0]+ coins$/, ', ' + v + ' coins'));
    });
  }

  /* the Selection bar */
  var nOut = bar && bar.querySelector('[data-selbar-n]'), vOut = bar && bar.querySelector('[data-selbar-v]'), say = bar && bar.querySelector('[data-selbar-say]'),
      none = bar && bar.querySelector('[data-sel-none]');
  /* Sell's question stands for the items it named: any other act or a change of what is ticked takes it back (D-350) */
  var asking = 0;
  function drop() { clearTimeout(asking); if (say) say.removeAttribute('data-armed'); }
  function tell(m) { if (!say) return; say.textContent = m; say.hidden = !m; if (m && window.KitAppear) KitAppear(say); }
  function paint() {
    if (!bar) return;
    var ticked = on(), src = ticked.length ? ticked : picks(), sum = src.reduce(function (a, i) { return a + val(i); }, 0),
        b = src.filter(function (i) { return blind(cardOf(i)); }).length;
    nOut.textContent = src.length + (src.length === 1 ? ' item' : ' items') + (b ? ', ' + b + ' not readable' : '');
    vOut.textContent = f2(sum);
    bar.classList.toggle('is-picking', ticked.length > 0); /* lights the sum; no edge since D-240 */
    if (none) none.hidden = !ticked.length;
    d.querySelectorAll('[data-held-n]').forEach(function (e) { e.textContent = held().length; }); /* the inventory head's count, D-240 */
    show();
  }

  /* the most valuable item held on the account head's band (D-241): read from the grid, so it follows a sale; none readable, it hides and
     the operators return. Since D-242 (the stage form, the founder's B1) the band itself takes its grade, its name stands behind it across the
     band, its foil follows its shape, and a pistol is drawn short (kit.css --account-head-short) */
  var sh = d.querySelector('[data-show]'), band = sh && sh.parentNode, shSkin = sh && sh.querySelector('[data-show-skin]'),
      PISTOL = /^(Glock-18|USP-S|P2000|P250|Five-SeveN|Tec-9|CZ75-Auto|Desert Eagle|Dual Berettas|R8 Revolver)$/;
  function show() {
    if (!sh) return;
    function worth(c) { return parseFloat(c.closest('li').getAttribute('data-v') || '0'); }
    var best = held().filter(function (c) { return !blind(c); }).sort(function (a, b) { return worth(b) - worth(a); })[0];
    sh.hidden = !best; band.querySelector('[data-show-word]').hidden = !best; if (!best) return;
    var c = best, img = c.querySelector('.item-card__art img'), w = c.querySelector('.item-card__w').textContent, s = c.querySelector('.item-card__s').textContent,
        src = img.getAttribute('src');
    band.style.setProperty('--item-tier', c.style.getPropertyValue('--item-tier'));
    sh.querySelector('[data-show-img]').setAttribute('src', src);
    if (shSkin) { shSkin.style.setProperty('--skin', 'url("' + img.src + '")'); /* absolute: a url() in a custom property resolves where kit.css reads it */ shSkin.classList.toggle('is-short', PISTOL.test(w)); }
    band.querySelector('[data-show-word]').textContent = s;
    sh.querySelector('[data-show-name]').textContent = w + ' ' + s;
    sh.querySelector('[data-show-v]').textContent = f2(worth(best));
  }
  list.addEventListener('change', function (e) { if (e.target.matches('.item-card__top input')) { drop(); tell(''); paint(); } });
  /* the whole card is the tick's press; what has an act of its own keeps it (D-350, the founder) */
  list.addEventListener('click', function (e) {
    if (e.target.closest('a, button, label, input')) return;
    var c = e.target.closest('.item-card'), i = c && c.querySelector('.item-card__top input'); if (i && !i.disabled) i.click();
  });

  /* a sold card is its receipt: no tick, no acts, its band says what happened */
  function receipt(c, words) {
    var top = c.querySelector('.item-card__top'), acts = c.querySelector('.item-card__acts'), out = c.querySelector('.item-card__out');
    var i = top && top.querySelector('input'); if (i) { i.checked = false; i.disabled = true; }
    if (top) top.remove(); if (acts) acts.remove(); if (out) out.remove(); c.querySelectorAll('.item-card__facts, .item-card__k').forEach(function (x) { x.remove(); });
    var band = d.createElement('span'); band.className = 'item-card__band'; band.textContent = words;
    c.insertBefore(band, c.firstChild); c.classList.add('is-sold'); if (window.KitAppear) KitAppear(band);
  }
  function sell(c) { var v = parseFloat(c.closest('li').getAttribute('data-v') || '0'); KitSession.leave(keyOf(c), v, 'sold'); receipt(c, 'Sold, +' + f2(v) + ' coins'); money(v, -v); return v; }
  function armed(b) {
    if (b.getAttribute('data-armed') === '1') { b.removeAttribute('data-armed'); b.textContent = b.getAttribute('data-was'); return true; }
    var was = b.textContent; b.setAttribute('data-armed', '1'); b.setAttribute('data-was', was);
    b.textContent = 'Press again to ' + was.charAt(0).toLowerCase() + was.slice(1);
    setTimeout(function () { if (b.getAttribute('data-armed') === '1') { b.removeAttribute('data-armed'); b.textContent = was; } }, 5000);
    return false;
  }

  /* the sort keys */
  var keys = [].slice.call(d.querySelectorAll('.item-grid__sort [data-sort]'));
  function sort() {
    var k = keys.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0] || keys[0]; if (!k) return;
    var by = k.getAttribute('data-sort'), desc = k.getAttribute('data-dir') === 'desc';
    [].slice.call(list.children).sort(function (a, b) {
      var x = by === 'value' ? parseFloat(a.getAttribute('data-v') || '0') : (a.getAttribute('data-won') || ''),
          y = by === 'value' ? parseFloat(b.getAttribute('data-v') || '0') : (b.getAttribute('data-won') || '');
      return x < y ? (desc ? 1 : -1) : x > y ? (desc ? -1 : 1) : 0;
    }).forEach(function (li) { list.appendChild(li); });
    keys.forEach(function (b) { b.textContent = b.getAttribute(b.getAttribute('data-dir') === 'desc' ? 'data-hi' : 'data-lo'); });
  }
  keys.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.getAttribute('aria-pressed') === 'true') b.setAttribute('data-dir', b.getAttribute('data-dir') === 'desc' ? 'asc' : 'desc');
      else keys.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      sort(); if (window.KitAppear) KitAppear(list);
    });
  });

  /* the cash out layer */
  var co = d.getElementById('cashout-layer'), st = { net: 0, own: {} };
  function q(s) { return co.querySelector(s); }
  function coList(at) { var o = q('[data-co-saved]').querySelectorAll('.popover__opt'); [].forEach.call(o, function (x, i) { x.setAttribute('aria-selected', String(i === at)); }); q('[data-co-saved] .popover__val').textContent = o[at].textContent.trim(); }
  function coPaint() {
    if (!co) return;
    var n = NETS[st.net], t = on(), v = t.reduce(function (a, i) { return a + val(i); }, 0), rec = Math.max(0, v - n.fee);
    co.querySelectorAll('[data-co-net]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-co-net') === st.net)); });
    q('[data-co-chain]').textContent = n.chain;
    q('[data-co-lab]').textContent = n.name + ' address';
    q('[data-co-saved]').hidden = !n.saved; q('[data-co-none]').hidden = !!n.saved;
    q('[data-co-none]').textContent = 'No saved ' + n.name + ' address on this account yet.';
    /* the address typed for a network is that network's until the page is left; the list above the field says the same as the field (D-361) */
    var own = st.own[st.net]; q('[data-co-in]').value = own === undefined ? n.saved : own; coList(own === undefined ? 0 : 1);
    var set = function (k, s) { q('[data-co="' + k + '"]').textContent = s; };
    set('n', t.length + (t.length === 1 ? ' item' : ' items')); set('v', f2(v) + ' coins'); set('fee', '−' + f2(n.fee) + ' coins'); set('min', f2(n.min) + ' coins');
    set('rec', f2(rec) + ' coins, $' + f2(rec) + ' at 1 coin = $1.00'); set('tick', 'In ' + n.tick);
    set('coin', (rec / n.rate).toFixed(n.dp) + ' ' + n.tick + ', at ' + sp(f2(n.rate)) + ' coins each');
    var s = q('[data-co-say]'); s.hidden = true; s.textContent = ''; s.className = 'note note--refuse';
    q('[data-co-go]').disabled = false;
  }
  if (co) {
    co.addEventListener('click', function (e) {
      var nt = e.target.closest('[data-co-net]'); if (nt) { st.net = +nt.getAttribute('data-co-net'); coPaint(); return; }
      if (e.target.closest('[data-co-close]')) { co.querySelector('.dialog__close').click(); return; }
      if (!e.target.closest('[data-co-go]')) return;
      var n = NETS[st.net], t = on(), v = t.reduce(function (a, i) { return a + val(i); }, 0), addr = q('[data-co-in]').value.trim(), s = q('[data-co-say]'), m;
      if (!t.length) m = 'Nothing is ticked. Cashing out needs at least one item, chosen on the grid behind this.';
      else if (t.some(function (i) { return blind(cardOf(i)); })) m = BLIND;
      else if (!addr) m = an(n.name).charAt(0).toUpperCase() + an(n.name).slice(1) + n.name + ' address is needed. Nothing is sent anywhere without one.';
      else if (!n.re.test(addr)) m = 'That is not ' + an(n.name) + n.name + ' address. Check it and paste it whole: coins sent to a wrong address are lost.';
      else if (v < n.min) m = 'The smallest cash out on ' + n.name + ' is ' + f2(n.min) + ' coins. Tick more, or sell instead.';
      var inp = q('[data-co-in]'), bad = !!m && !!t.length && !(v < n.min && n.re.test(addr)); if (!s.id) s.id = 'co-say'; if (bad) { inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', s.id); } else { inp.removeAttribute('aria-invalid'); inp.removeAttribute('aria-describedby'); }
      if (m) { if (bad) inp.focus(); s.className = 'note note--refuse'; s.textContent = m; s.hidden = false; if (window.KitAppear) KitAppear(s); return; }
      s.className = 'note note--soft'; s.hidden = false; if (window.KitAppear) KitAppear(s, 'soft');
      s.textContent = 'Requested. ' + ((v - n.fee) / n.rate).toFixed(n.dp) + ' ' + n.tick + ' goes to ' + addr.slice(0, 6) + '…' + addr.slice(-4) + '. It is in History under Cash out.';
      t.forEach(function (i) { var c = cardOf(i), x = function (q) { return c.querySelector(q).textContent; }; /* one row an item, as the ledger has it (D-345) */
        if (KitSession.leave(keyOf(c), val(i), 'cashed')) KitSession.change(function (z) { z.co.push({ n: x('.item-card__w') + ' ' + x('.item-card__s'), wear: x('.item-card__wear'), art: c.querySelector('.item-card__art img').getAttribute('src'), tier: c.style.getPropertyValue('--item-tier'), v: val(i), net: n.name, to: addr.slice(0, 6) + '\u2026' + addr.slice(-4), at: '09:31' }); });
        receipt(c, 'Cash out requested'); });
      money(0, -v); paint(); q('[data-co-go]').disabled = true; co.querySelector('.dialog__close').focus();
    });
    q('[data-co-saved]').addEventListener('pick', function (e) {
      var inp = q('[data-co-in]'); if (e.detail.index === 0) { delete st.own[st.net]; inp.value = NETS[st.net].saved; } else { st.own[st.net] = st.own[st.net] || ''; inp.value = st.own[st.net]; inp.focus(); }
    });
    q('[data-co-in]').addEventListener('input', function (e) { if (e.target.value === NETS[st.net].saved) delete st.own[st.net]; else st.own[st.net] = e.target.value; coList(st.own[st.net] === undefined ? 0 : 1); });
  }

  /* the bar's acts and a card's Sell, before kit.js opens a layer: nothing ticked, nothing opens */
  d.addEventListener('click', function (e) {
    var one = e.target.closest('[data-item-sell]');
    if (one) {
      drop(); var c = one.closest('.item-card');
      if (blind(c)) { if (one.hasAttribute('data-no')) return; var was0 = one.textContent; one.setAttribute('data-no', ''); one.textContent = 'Not sold: its value cannot be read right now'; setTimeout(function () { one.removeAttribute('data-no'); one.textContent = was0; }, 5000); return; }
      if (armed(one)) { var got1 = sell(c), nx = picks()[0]; paint(); tell('Sold, +' + f2(got1) + ' coins.'); if (say) say.classList.remove('note--refuse'); (nx || d.querySelector('[data-sel-all]') || list).focus({ preventScroll: true }); }
      return;
    }
    if (!bar) return;
    var out = PAUSED && e.target.closest('[data-sel-act="steam"], [data-sel-act="cash"], .item-card__acts a[href^="withdraw.html"]');
    if (out) { e.preventDefault(); e.stopPropagation(); say.classList.add('note--refuse');
      tell((out.getAttribute('data-sel-act') === 'cash' ? 'Cash out' : 'Send to Steam') + ' is closed while withdrawals are paused. The reason is at the top of this page.'); return; }
    if (e.target.closest('[data-sel-all]')) { picks().forEach(function (i) { i.checked = true; }); drop(); tell(''); paint(); return; }
    if (e.target.closest('[data-sel-none]')) { picks().forEach(function (i) { i.checked = false; }); drop(); tell(''); paint(); return; }
    var sd = e.target.closest('.item-card__acts a[href^="withdraw.html"]'); /* no price to settle at, nothing is sent (D-366) */
    if (sd && blind(sd.closest('.item-card'))) { e.preventDefault(); e.stopPropagation(); drop(); say.classList.add('note--refuse'); tell('Not sent: the value of this item cannot be read right now, and that is on us. It stays in My items.'); return; }
    var a = e.target.closest('[data-sel-act]'); if (!a) return;
    var t = on(), kind = a.getAttribute('data-sel-act'); if (kind !== 'sell') drop(); say.classList.add('note--refuse');
    if (!t.length) { e.preventDefault(); e.stopPropagation(); tell('Tick an item first.'); return; }
    if (kind === 'sell') {
      if (t.some(function (i) { return blind(cardOf(i)); })) { drop(); tell('Not sold: one item has a value that cannot be read right now. Untick it to sell the rest.'); return; }
      if (!say.hasAttribute('data-armed')) { say.setAttribute('data-armed', '1'); tell('Press Sell again to sell ' + t.length + (t.length === 1 ? ' item' : ' items') + ' for ' + f2(t.reduce(function (n, i) { return n + val(i); }, 0)) + ' coins.');
        asking = setTimeout(function () { drop(); tell(''); }, 5000); return; }
      drop();
      var got = 0; t.forEach(function (i) { got += sell(cardOf(i)); });
      paint(); tell('Sold ' + t.length + (t.length === 1 ? ' item' : ' items') + ', +' + f2(got) + ' coins.'); say.classList.remove('note--refuse'); return;
    }
    say.classList.add('note--refuse'); tell('');
    if (kind === 'steam' && t.some(function (i) { return blind(cardOf(i)); })) { e.preventDefault(); e.stopPropagation(); tell('Not sent: one item has a value that cannot be read right now. Untick it to send the rest.'); return; }
    if (kind === 'steam') { var ks = t.map(function (i) { return keyOf(cardOf(i)); }); a.setAttribute('href', (ks.length > 1 ? 'withdraw-many.html?items=' + ks.join(',') : 'withdraw.html?item=' + ks[0])); return; }
    if (kind === 'cash' && t.some(function (i) { return blind(cardOf(i)); })) { e.preventDefault(); e.stopPropagation(); tell(BLIND); return; } /* nothing leaves at a price nobody can read (D-364) */
    if (kind === 'cash') { st.net = 0; coPaint(); }
  }, true);

  sort(); paint();
  /* arrived at with nothing left to tick (all sold, sent or cashed out): the empty state takes the sorting's and the bar's place, above what is still on its way (D-361) */
  if (bar && !PAUSED && !picks().length) {
    var none0 = d.createElement('div'); none0.className = 'empty'; none0.innerHTML = '<span class="empty__art" aria-hidden="true"><span class="icon icon--box"></span></span><div class="empty__body"><p class="empty__h">Nothing left to sell or send.</p><p class="empty__p">Open a case and the item is listed here, with its value and the price of a copy on sale.</p><div class="empty__acts"><a class="button button--primary button--m" href="catalogue-account.html">See the cases</a></div></div>';
    list.parentNode.insertBefore(none0, list); bar.hidden = true;
    var sb = d.querySelector('.item-grid__sort'), hint = d.getElementById('h2-items'); if (sb) sb.hidden = true; hint = hint && hint.closest('.sec-head').querySelector('.sec-head__sub'); if (hint) hint.hidden = true;
  }
  if (co && !co.hidden) coPaint(); /* the pinned page, cashout-dialog.html: the layer open on arrival */
})();
