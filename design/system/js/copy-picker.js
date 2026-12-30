/* design/system/js/copy-picker.js, stage 12, D-322: Send to Steam on its own blocks: the Copy picker, the Settlement and its bar. It took the
   place of withdraw.js when the screens of node 5.3 moved onto these blocks (D-323).
   - Each item starts shut on its cheapest copy. Change opens the shelf, Done shuts it. Choosing a copy moves the item's three figures and the
     Settlement at once. The two float ranges and the stickers choice narrow the shelf; a chosen copy that is filtered out gives way to the cheapest
     still shown, never to nothing.
   - Remove takes the item out. An item with no copy on sale says why and offers the sale instead (D-38).
   - Send goes to the clock; with nothing left to send it refuses and says so (D-58), and with no trade URL too (D-342): it leads to the field in
     Settings and keeps what was chosen, which copies, what was removed and what was sold, for the way back.
   A root is [data-wd-root], its items in data-wd-keys, or ?item= and ?items= on the screen. Prices and floats are samples (D-124). */
(function () {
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
    glockfn: { w: 'Glock-18', s: 'Water Elemental', wear: 'Field-Tested', ours: 4.20, total: 0, tier: 4, img: 'glock-18-water-elemental', offers: [] },
    awp: { w: 'AWP', s: 'Asiimov', wear: 'Field-Tested', ours: 66.05, total: 230, tier: 2, img: 'awp-asiimov', offers: [
      [61.20, 0.2214378, 0], [62.75, 0.3011462, 4], [64.10, 0.1893350, 0], [66.90, 0.2650014, 0], [69.40, 0.3377921, 5]] }
  };

  /* what this visit opened can be sent too (D-345) */
  var S = window.KitSession; S.get().opens.forEach(function (o) { SHELF[o.k] = { w: o.w, s: o.s, wear: o.wear, ours: o.v, total: o.of.length, tier: o.tier, img: o.art.replace(/^.*\/|\.png$/g, ''), offers: o.of }; });
  var fmt = KitMoney;
  function signed(n) { return (n >= 0 ? '+' : '\u2212') + fmt(Math.abs(n)); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function add(p) { for (var i = 1; i < arguments.length; i++) p.appendChild(arguments[i]); return p; }
  function skin(img) { var m = el('span', 'media media--skin'), i = el('img'); i.src = base + 'concept/assets/skins/' + img + '.webp'; i.alt = ''; return add(m, i); }
  function coin() { var c = el('span', 'icon icon--coin'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'coins'); return c; }
  function button(cls, text) { var b = el('button', 'button ' + cls, text); b.type = 'button'; return b; }
  var base = document.documentElement.getAttribute('data-design-base') || '', seq = 0;

  var WENT = { sold: 'was sold', sending: 'is already on its way to Steam', cashed: 'was cashed out' };
  function noTrade() { try { return sessionStorage.getItem('cs2-trade') === 'none'; } catch (e) { return false; } } /* settings.js says so */
  var NO_TRADE = 'Nothing was sent: your account has no Steam trade URL yet. <a class="link" href="settings-no-trade.html#cfg-url">Add it in Settings</a>';
  var OVER = +(/[?&]balance=([\d.]+)/.exec(location.search) || [])[1] || 0; /* a balance named in the address is a state to look at: nothing it does is kept */
  var HERE = location.pathname.split('/').pop() + location.search;

  function mount(root) {
    var uid = 'wd' + (++seq), host = root.querySelector('[data-wd-items]'), q = root.hasAttribute('data-wd-fixed') ? '' : location.search;
    var one = (/[?&]item=([a-z0-9]+)/.exec(q) || [])[1], many = (/[?&]items=([a-z0-9,]+)/.exec(q) || [])[1];
    var asked = (many ? many.split(',') : one ? [one] : root.getAttribute('data-wd-keys').split(',')).filter(function (k) { return SHELF[k]; }), gone = root.hasAttribute('data-wd-fixed') ? {} : S.get().gone;
    var rows = asked.filter(function (k) { return !gone[k]; }).map(function (k, i) {
      var s = SHELF[k], o = s.offers.map(function (x) { return { p: x[0], f: x[1], stk: x[2] }; });
      var lo = o.length ? Math.min.apply(null, o.map(function (x) { return x.p; })) : s.ours;
      return { key: k, id: uid + '-' + i, s: s, name: s.w + ' ' + s.s, offers: o, steam: Math.round(lo * 112) / 100, pick: o.length ? 0 : -1 }; });
    var start = OVER || (root.hasAttribute('data-wd-balance') ? +root.getAttribute('data-wd-balance') : S.balance()), lack = null; /* ?balance= shows the refusal when the coins do not cover the copy (D-329) */
    var sold = 0, kept = null;
    if (!root.hasAttribute('data-wd-fixed')) try { kept = JSON.parse(sessionStorage.getItem('wd-kept') || 'null'); if (kept && kept.at === HERE) { sessionStorage.removeItem('wd-kept'); sold = OVER ? kept.sold : 0; rows.forEach(function (r) { var k = kept.rows.filter(function (x) { return x.k === r.key; })[0]; if (!k) return; r.removed = k.gone; if (r.offers[k.pick]) r.pick = k.pick; }); } } catch (e) {}
    var all = function (a) { return [].slice.call(root.querySelectorAll('[data-settle-' + a + ']')); };

    function badge(b, p, steam) { var pct = Math.round((p / steam - 1) * 100); b.className = 'badge' + (pct < 0 ? ' badge--good' : ' badge--status'); b.textContent = (pct > 0 ? '+' : '') + pct + '% vs Steam'; return b; }
    function stickers(n) { return n ? n + ' stickers' : 'no stickers'; }

    function card(r, o, i) {
      var c = el('label', 'copy-card'), inp = el('input'), rd = el('span', 'radio'), w = el('span', 'wear'), p = el('span', 'copy-card__p');
      inp.type = 'radio'; inp.name = 'copy-' + r.id; inp.value = i; inp.checked = i === r.pick;
      inp.setAttribute('aria-label', 'Copy at ' + fmt(o.p) + ' coins, float ' + o.f.toFixed(7) + ', ' + stickers(o.stk));
      w.setAttribute('aria-hidden', 'true'); w.style.setProperty('--wear', (o.f * 100).toFixed(1) + '%');
      add(p, coin(), document.createTextNode(fmt(o.p)));
      return add(c, add(el('span', 'copy-card__top'), badge(el('span'), o.p, r.steam), add(rd, inp)), add(el('span', 'copy-card__art'), skin(r.s.img)),
        el('span', null, stickers(o.stk)), add(el('span', 'copy-card__f'), el('span', null, 'Float'), el('b', null, o.f.toFixed(7))), w, p);
    }

    function build(r) {
      var box = el('article', 'picker'), s = r.s; box.style.setProperty('--item-tier', 'var(--bg-rarity-' + s.tier + ')'); box.setAttribute('aria-label', r.name); r.box = box;
      var item = el('div', 'withdraw-item withdraw-item--flat'), b = el('div', 'withdraw-item__b'), rm = button('button--ghost button--s button--s-tap', 'Remove');
      item.style.setProperty('--item-tier', 'var(--bg-rarity-' + s.tier + ')'); rm.setAttribute('aria-label', 'Remove ' + r.name); r.rm = rm;
      add(b, el('span', 'withdraw-item__w', s.w), el('span', 'withdraw-item__s', s.s), el('span', 'withdraw-item__wear', s.wear), rm);
      add(item, add(el('span', 'withdraw-item__art'), skin(s.img)), b);
      var dl = el('dl', 'picker__sum'); r.dd = [];
      ['Your skin price', 'Market skin price', 'Your balance impact'].forEach(function (t) { var dd = el('dd'); r.dd.push(dd); add(dl, add(el('div'), el('dt', null, t), dd)); });
      add(box, add(el('div', 'picker__head'), item, dl));
      rm.addEventListener('click', function () { r.removed = true; box.hidden = true; box.remove(); paint(); var n = rows.filter(function (x) { return !x.removed; })[0]; (n ? n.rm : root.querySelector('[data-settle-back]')).focus(); });
      if (!r.offers.length) { add(box, none(r)); return box; }

      var bar = el('div', 'picker__copy'), ch = el('div', 'picker__chosen'), line = el('span', 'picker__line'), wear = el('span', 'wear'), go = button('button--ghost button--m', 'Change');
      wear.setAttribute('aria-hidden', 'true'); r.fl = el('b'); r.bd = el('span'); r.st = el('span'); r.wear = wear;
      add(line, r.fl, r.st, r.bd); add(ch, line, wear); add(bar, ch, go); add(box, bar);
      var shelf = el('div', 'picker__shelf'); shelf.hidden = true; shelf.id = 'shelf-' + r.id;
      go.setAttribute('aria-expanded', 'false'); go.setAttribute('aria-controls', shelf.id); go.setAttribute('aria-label', 'Change the copy of ' + r.name);
      go.addEventListener('click', function () { var o = shelf.hidden; shelf.hidden = !o; go.setAttribute('aria-expanded', String(o)); go.textContent = o ? 'Done' : 'Change';
        go.setAttribute('aria-label', o ? 'Done choosing the copy of ' + r.name : 'Change the copy of ' + r.name); if (o && window.KitAppear) KitAppear(shelf); });
      add(shelf, add(el('p', 'picker__top'), el('b', null, 'Copies on sale'), el('span', null, s.total + ' on sale, cheapest first'), el('span', null, 'The Steam listing ' + fmt(r.steam) + ' coins')));
      var f = el('div', 'picker__filters'), rg = ['Float from', 'Float to'].map(function (t, i) {
        var l = el('label', 'field field--range'), x = el('input', 'range range--tap'), n = el('span', 'field__n'); x.type = 'range'; x.min = 0; x.max = 1; x.step = .01; x.value = i;
        add(f, add(l, el('span', 'field__l', t), n, x)); x.addEventListener('input', narrow); return { x: x, n: n }; });
      var seg = el('div', 'seg'), mode = 'Any'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Stickers');
      ['Any', 'With stickers', 'Without'].forEach(function (m) { var o = el('button', 'seg__opt', m); o.type = 'button'; o.setAttribute('aria-pressed', String(m === mode));
        o.addEventListener('click', function () { mode = m; [].forEach.call(seg.children, function (x) { x.setAttribute('aria-pressed', String(x === o)); }); narrow(); }); add(seg, o); });
      add(f, seg); add(shelf, f);
      var run = el('div', 'picker__run'), say = el('p', 'note note--soft'); run.setAttribute('role', 'radiogroup'); run.setAttribute('aria-label', 'Copies of ' + r.name + ' on sale, cheapest first'); say.setAttribute('role', 'status'); say.hidden = true;
      r.offers.forEach(function (o, i) { add(run, card(r, o, i)); });
      run.addEventListener('change', function (e) { r.pick = +e.target.value; paint(); });
      add(shelf, run, say); add(box, shelf);
      function narrow() {
        var a = +rg[0].x.value, z = +rg[1].x.value, lo = Math.min(a, z), hi = Math.max(a, z), vis = [];
        rg.forEach(function (g) { g.x.style.setProperty('--fill', g.x.value * 100 + '%'); g.n.textContent = (+g.x.value).toFixed(2); });
        r.offers.forEach(function (o, i) { var ok = o.f >= lo && o.f <= hi && (mode === 'Any' || (mode === 'Without') === !o.stk); run.children[i].hidden = !ok; if (ok) vis.push(i); });
        if (vis.length && vis.indexOf(r.pick) < 0) { r.pick = vis[0]; run.children[r.pick].querySelector('input').checked = true; }
        say.hidden = vis.length === r.offers.length; say.textContent = vis.length ? 'Showing ' + vis.length + ' of ' + r.offers.length + '.' : 'No copy matches. The one you chose stays chosen.';
        paint();
      }
      r.narrow = narrow;
      return box;
    }

    function none(r) {
      var w = el('div', 'picker__none'), e = el('div', 'empty'), b = el('div', 'empty__body'), acts = el('div', 'empty__acts'), sell = button('button--ghost button--m', 'Sell for ' + fmt(r.s.ours) + ' coins'), keep = el('a', 'button button--ghost button--m', 'Keep it and go back');
      keep.href = 'account.html'; add(acts, sell, keep);
      var h = el('p', 'empty__h', 'There is no copy of this to buy'), p1 = el('p', 'empty__p', 'Sending a skin out means buying a real copy of it, and right now there is none on sale at any price. It cannot go to Steam today.'),
        p2 = el('p', 'empty__p', 'What still works is selling it to us for its value, your skin price rather than a market price, so no copy has to exist for it to happen.');
      sell.addEventListener('click', function () { r.removed = true; sold += r.s.ours; if (!OVER && !root.hasAttribute('data-wd-fixed') && S.leave(r.key, r.s.ours, 'sold')) money(S.balance(), S.held()); h.textContent = 'Sold for ' + fmt(r.s.ours) + ' coins. It has left this basket.'; h.tabIndex = -1; [p1, p2, acts, r.rm].forEach(function (x) { x.remove(); }); h.focus(); paint(); });
      return add(w, add(e, add(b, h, p1, p2, acts)));
    }

    function paint() {
      var total = 0, going = 0;
      rows.forEach(function (r) {
        var o = r.offers[r.pick], dd = r.dd, gold = function (n, t) { n.textContent = ''; add(n, coin(), document.createTextNode(t)); }; gold(dd[0], fmt(r.s.ours));
        if (!o) { dd[1].textContent = 'None on sale'; dd[2].textContent = r.removed ? 'Sold' : 'Not going out'; [1, 2].forEach(function (i) { dd[i].className = 'is-word'; }); return; }
        var d = r.s.ours - o.p; gold(dd[1], fmt(o.p)); gold(dd[2], signed(d)); dd[2].className = d >= 0 ? 'is-up' : '';
        r.fl.textContent = 'Float ' + o.f.toFixed(7); r.st.textContent = stickers(o.stk); badge(r.bd, o.p, r.steam); r.wear.style.setProperty('--wear', (o.f * 100).toFixed(1) + '%');
        if (!r.removed) { total += d; going++; }
      });
      total = Math.round(total * 100) / 100;
      var bal = start + sold, put = function (a, t) { all(a).forEach(function (n) { n.textContent = t; }); };
      put('way', !going ? 'Nothing settles' : total >= 0 ? 'Goes onto your balance' : 'Taken from your balance');
      put('sum', fmt(Math.abs(total))); put('now', fmt(bal) + ' coins'); put('after', fmt(bal + total) + ' coins');
      put('go', going ? 'Send ' + going + (going === 1 ? ' item' : ' items') + ' to Steam' : 'Nothing to send'); put('go-short', going ? 'Send ' + going + (going === 1 ? ' item' : ' items') : 'Nothing to send');
      if (going) all('refuse').forEach(function (n) { n.hidden = true; });
      lack = going && bal + total < 0 ? { need: -total, have: bal } : null; if (lack) put('after', 'Not enough coins');
      return going;
    }

    asked.forEach(function (k) { if (!gone[k]) return; var e = el('div', 'empty'), b = el('div', 'empty__body'), acts = el('div', 'empty__acts'), a = el('a', 'button button--ghost button--m', 'Back to My items'); a.href = 'account.html';
      add(host, add(e, add(b, el('p', 'empty__h', SHELF[k].w + ' ' + SHELF[k].s + ' ' + WENT[gone[k]]), el('p', 'empty__p', 'It is no longer in My items, so it cannot be sent from here.'), add(acts, a)))); });
    rows.forEach(function (r) { add(host, build(r)); if (r.removed) r.box.remove(); });
    rows.forEach(function (r) { if (r.narrow) r.narrow(); });
    paint();
    all('go').concat(all('go-short')).forEach(function (b) { b.addEventListener('click', function () {
      if (!paint()) { all('refuse').forEach(function (n) { n.hidden = false; n.textContent = 'Nothing is going out: every item was removed or has no copy on sale. Change what is selected.'; if (window.KitAppear) KitAppear(n); }); return; }
      if (!root.hasAttribute('data-wd-fixed') && noTrade()) {
        try { sessionStorage.setItem('wd-kept', JSON.stringify({ at: HERE, sold: sold, rows: rows.map(function (r) { return { k: r.key, pick: r.pick, gone: !!r.removed }; }) })); } catch (e) {}
        all('refuse').forEach(function (n) { n.hidden = false; n.innerHTML = NO_TRADE + '. What you chose here is kept.'; if (window.KitAppear) KitAppear(n); }); return; }
      if (lack) { all('refuse').forEach(function (n) { n.hidden = false; n.innerHTML = 'Nothing was sent: this takes ' + fmt(lack.need) + ' coins and you have ' + fmt(lack.have) + '. Pick a cheaper copy, or <a class="link" href="account.html">sell the item</a> instead.'; if (window.KitAppear) KitAppear(n); }); return; }
      if (root.hasAttribute('data-wd-fixed')) return; /* on the stand the act goes nowhere */
      strike(rows.filter(function (r) { return !r.removed && r.pick >= 0; }).map(function (r) { var o = r.offers[r.pick]; return { k: r.key, p: o.p, f: o.f }; }));
    }); });
  }
  /* what the press settled travels to the clock in this tab's own store, the grey's mountClockStruck (D-155): which copies, at what price, and on a
     second send what the first one had already added. With no store the clock shows its own sample. */
  var sent = false; /* one press is one withdrawal (D-361): a second one while the page leaves does nothing, and a page come back to from the cache is read anew */
  window.addEventListener('pageshow', function (e) { if (e.persisted && sent) location.reload(); });
  function strike(items, prior, hist) {
    if (sent) return; sent = true;
    var d = -(prior || 0), ours = 0, i; items.forEach(function (x) { d += SHELF[x.k].ours - x.p; ours += SHELF[x.k].ours; });
    i = S.change(function (s) { s.wd.push({ items: items, prior: prior || 0, hist: hist || '', over: OVER, ref: 'wd-8840c' + (s.wd.length + 1) });
      if (!OVER) { s.bal += d; s.held -= ours; items.forEach(function (x) { s.gone[x.k] = 'sending'; }); } return s.wd.length - 1; });
    location.href = (hist ? 'withdraw-clock.html' : 'withdraw-checks.html') + (i ? '?wd=' + i : ''); } /* our checks come first, and until they end it can be canceled (D-333, D-343); an offer sent again has passed them */
  var again = document.querySelector('[data-wd-again]');
  if (again) again.addEventListener('click', function (e) { e.preventDefault();
    if (sent) return;
    var k = again.getAttribute('data-wd-again'), went = S.get().gone[k], no = went ? SHELF[k].w + ' ' + SHELF[k].s + ' ' + WENT[went] + '. It is no longer in My items, so it cannot be sent from here.' : noTrade() ? NO_TRADE + ', then send it again.' : ''; /* what has left My items is not sent twice (D-361) */
    if (no) { var n = document.querySelector('[data-again-refuse]'); if (!n) { n = el('p', 'note note--refuse'); n.setAttribute('role', 'status'); n.setAttribute('data-again-refuse', ''); again.parentNode.after(n); } n.innerHTML = no; if (window.KitAppear) KitAppear(n); return; }
    var h = document.querySelector('[data-wd-record]'), o = SHELF[k].offers[0]; strike([{ k: k, p: o[0], f: o[1] }], +again.getAttribute('data-wd-prior'), h ? h.innerHTML : ''); });

  function good(st) { return st && st.items && st.items.length && st.items.every(function (i) { return SHELF[i.k]; }) ? st : null; }
  var AT = (/[?&]wd=(\d+)/.exec(location.search) || [])[1]; function which() { return AT === undefined ? S.get().wd.length - 1 : +AT; }
  function record() { return good(S.get().wd[which()]); }
  /* canceled before the copy was bought: the record says so in place, what was settled goes back and the figures in the header with it (D-343) */
  function cancel(host, press) {
    var kept = record(), st = kept || { items: [{ k: 'wak', p: 18.90, f: 0.2544283 }] }, q = function (s) { return document.querySelector(s); }, d = 0;
    st.items.forEach(function (i) { d += SHELF[i.k].ours - i.p; });
    if (press && kept) S.change(function (s) { var w = s.wd[which()]; if (w.off) return; w.off = true; if (w.over) return; s.bal -= d; w.items.forEach(function (i) { s.held += SHELF[i.k].ours; delete s.gone[i.k]; }); w.was = 74.20 + s.bal; });
    st = record() || st; var bal = st.over || S.balance(), was0 = st.over || st.was || bal;
    q('#h1').lastChild.textContent = 'Withdrawal canceled'; document.title = 'Withdrawal canceled';
    var li = host.querySelectorAll('.steps__i'); [].slice.call(li, 2).forEach(function (n) { n.remove(); });
    li[1].className = 'steps__i is-done'; li[1].querySelector('.steps__n').textContent = 'Canceled by you'; li[1].querySelector('.steps__t').textContent = '21 Aug 2026, 09:31'; li[1].querySelector('.steps__who').textContent = 'closed';
    var one = st.items.length === 1, go = el('a', 'button button--ghost button--m', 'Send to Steam again'), was = host.querySelector('[data-wd-cancel]');
    go.href = one ? 'withdraw.html?item=' + st.items[0].k : 'withdraw-many.html?items=' + st.items.map(function (i) { return i.k; }).join(','); was.replaceWith(go);
    var say = host.querySelector('[data-wd-say]'); say.textContent = 'Canceled. No copy was bought, and ' + (one ? 'the item is' : 'the items are') + ' back in My items. Sending again settles at the price of that moment.'; host.querySelector('.figs').remove();
    q('#h2-settle').textContent = 'What went back'; q('[data-struck-way]').textContent = d >= 0 ? 'Taken back from your balance' : 'Returned to your balance'; q('[data-struck-sum]').textContent = fmt(Math.abs(d));
    var set = q('.settle'); set.querySelector('.settle__lines').remove(); [].forEach.call(set.querySelectorAll('.note'), function (n) { n.remove(); }); add(set, el('p', 'note note--hi', 'Your balance is what it was before you asked, ' + fmt(was0) + ' coins.'));
    [].forEach.call(host.querySelectorAll('.withdraw-item .kv'), function (n) { n.remove(); });
    money(bal, S.held());
    if (press) { go.focus({ preventScroll: true }); if (window.KitAppear) { KitAppear(say); KitAppear(set.querySelector('.note')); } }
  }
  function money(bal, held) { [['balance', bal], ['held', held]].forEach(function (m) { var n = document.querySelector('[data-money="' + m[0] + '"]'); if (!n) return; var v = fmt(m[1]), a = n.closest('[aria-label]'); n.lastChild.textContent = v; if (a) a.setAttribute('aria-label', a.getAttribute('aria-label').replace(/[\d.\u00a0]+(?= coins)/, v)); }); }
  /* the ledger of withdrawals holds what this visit sent, while our checks run or after it was canceled */
  function ledger() {
    var body = document.querySelector('[aria-labelledby="h2-withdrawals"] tbody'), all = S.get().wd; if (!body || !all.length || !body.rows.length) return;
    /* an offer sent again is the same withdrawal going on: its new row takes the place and the reference of the expired one (D-361) */
    var past = body.querySelector('a[href^="withdraw-offer-expired"]'), pastRow = past && past.closest('tr'), pastRef = pastRow && all.some(function (st) { return st.hist && good(st); }) ? pastRow.cells[5].textContent : '';
    var first = body.rows[0]; all.map(function (st, n) { return [st, n]; }).reverse().forEach(function (z) { var st = z[0]; if (!good(st)) return; st.items.forEach(function (i) {
      var s = SHELF[i.k], r = first.cloneNode(true), c = r.cells; c[0].textContent = '21\u00a0Aug\u00a02026, 09:31'; r.querySelector('.data-table__pic').style.setProperty('--item-tier', 'var(--bg-rarity-' + s.tier + ')'); r.querySelector('img').src = base + 'concept/assets/skins/' + s.img + '.webp';
      var n = r.querySelector('.data-table__what > span:last-child'); n.firstChild.textContent = s.w + ' ' + s.s; n.querySelector('small').textContent = s.wear; c[2].lastChild.textContent = fmt(s.ours);
      var t = r.querySelector('.data-table__state'), a = el('a', 'link', 'Open the record'); a.href = (st.hist ? 'withdraw-clock.html' : 'withdraw-checks.html') + '?wd=' + z[1]; t.textContent = st.off ? 'Canceled by you' : st.hist ? 'Offer sent' : 'Our checks'; if (!st.off && !st.hist) add(t, el('span', 'data-table__why', 'You can cancel until the copy is bought.')); add(t, a);
      c[4].textContent = st.off ? 'Nobody' : st.hist ? 'You' : 'Us'; c[5].textContent = st.hist && pastRef ? pastRef : st.ref; body.insertBefore(r, first); }); });
    if (pastRef) pastRow.remove();
    var sub = document.querySelector('[aria-labelledby="h2-withdrawals"] .sec-head__sub'); if (sub) sub.textContent = body.rows.length + ' withdrawals';
  }

  function clock(host) {
    var st = record(), checks = host.getAttribute('data-wd-clock') === 'checks', off = host.querySelector('[data-wd-cancel]');
    if (off) off.addEventListener('click', function () { cancel(host, true); });
    if (st && (checks ? st.hist : st.off)) st = null; /* an offer sent again is past our checks, and a canceled one never reached the offer */
    if (!st) return;
    var tpl = host.querySelector('.withdraw-item'), ours = 0, cost = 0, put = function (a, t) { document.querySelector('[data-struck-' + a + ']').textContent = t; };
    st.items.forEach(function (i) {
      var s = SHELF[i.k], c = tpl.cloneNode(true), q = function (x) { return c.querySelector(x); }; ours += s.ours; cost += i.p;
      c.style.setProperty('--item-tier', 'var(--bg-rarity-' + s.tier + ')'); q('img').src = base + 'concept/assets/skins/' + s.img + '.webp';
      q('.withdraw-item__w').textContent = s.w; q('.withdraw-item__s').textContent = s.s; q('.withdraw-item__wear').textContent = s.wear;
      q('.fig__v').lastChild.textContent = fmt(s.ours); q('[data-struck-float]').textContent = i.f.toFixed(7); host.insertBefore(c, tpl); });
    tpl.remove();
    var d = Math.round((ours - cost - st.prior) * 100) / 100;
    put('ours', fmt(ours)); put('cost', fmt(cost)); put('sum', fmt(Math.abs(d))); put('way', d >= 0 ? 'Added to your balance' : 'Taken from your balance');
    if (st.prior) { var p = document.querySelector('[data-struck-prior]'); p.hidden = false; p.querySelector('.kv__v').textContent = fmt(st.prior) + ' coins'; }
    if (st.hist) { var h = document.querySelector('[data-struck-hist]'); h.hidden = false; h.querySelector('ol').innerHTML = st.hist + '<li class="steps__i is-done"><span class="steps__n">Trade offer sent again</span><span class="steps__t">21 Aug 2026, 09:31</span><span class="steps__who">waiting on you</span></li>'; }
    money(st.over ? st.over + d : S.balance(), st.over ? 140.95 - ours : S.held()); if (checks && st.off) cancel(host);
  }
  [].forEach.call(document.querySelectorAll('[data-wd-root]'), mount);
  [].forEach.call(document.querySelectorAll('[data-wd-clock]'), clock);
  if (window.KitGrade) KitGrade(); /* the items drawn here say their grade too (D-366) */
  ledger();
})();
