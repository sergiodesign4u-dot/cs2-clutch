/* design/system/js/session.js, D-345: what this visit opened, sold, sent and paid stands in the account's own lists. kit.js keeps the visit (KitSession) and
   writes the header's figures; this file runs after it and before the page's own script, so filters, sorting and sums read the finished list.
   - My items: an opened item joins the grid, one that was sold, sent or cashed out leaves it.
   - History: rounds of the visit come first on Rounds and Items (D-155), a round's state follows its item, deposits and cash outs get their row.
   - The ledger of withdrawals is copy-picker.js's own. Every row is a copy of one the page already holds, so no markup is written twice. */
(function () {
  var d = document, S = window.KitSession; if (!S) return;
  var V = S.get(), NB = '\u00a0', DAY = '21' + NB + 'Aug' + NB + '2026', M = window.KitMoney;
  var DONE = { sold: 'Sold, ' + DAY, sending: 'Sending to Steam, ' + DAY, cashed: 'Cash out requested, ' + DAY };
  function text(n, s, t) { var x = n.querySelector(s); if (x) x.textContent = t; return x; }
  function figure(n, v) { n.querySelector('.fig__v').lastChild.nodeValue = M(v); }
  function tier(n, o) { n.style.setProperty('--item-tier', 'var(--bg-rarity-' + o.tier + ')'); }
  function counted(id, n, one) { var h = d.getElementById(id), s = h && h.closest('.sec-head').querySelector('.sec-head__sub'); if (s) s.textContent = n + ' ' + one + (n === 1 ? '' : 's'); }
  function kase(o) { return o.kase + (o.day ? ' daily case' : ' Case'); }

  /* My items */
  var grid = d.querySelector('[data-items]'), first = grid && grid.querySelector('li[data-key]');
  if (first) {
    var top = grid.firstChild, share = grid.querySelector('.item-card__share'), tpl = share ? share.closest('li') : first; /* a card with its tick and acts: one in a paused withdrawal has none (D-348) */
    V.opens.slice().reverse().forEach(function (o, i) {
      if (V.gone[o.k] === 'sending') { grid.insertBefore(going(o.w, o.s, o.wear, o.art, o.tier, o.v), top); return; }
      if (V.gone[o.k]) return;
      var li = tpl.cloneNode(true), c = li.querySelector('.item-card'), n = o.w + ' ' + o.s, box = c.querySelector('input'), kv = c.querySelectorAll('.item-card__facts .kv__v'), out = o.v - o.of[0][0];
      li.setAttribute('data-key', o.k); li.setAttribute('data-v', o.v.toFixed(2)); li.setAttribute('data-won', '2026-08-21T09:31:' + ('000' + (V.opens.length - i)).slice(-4)); tier(c, o);
      box.checked = false; box.setAttribute('data-v', o.v.toFixed(2)); box.setAttribute('aria-label', 'Select ' + n);
      c.querySelector('.item-card__share').href = 'result-owner.html?round=' + o.k; c.querySelector('.item-card__art img').src = o.art;
      text(c, '.item-card__w', o.w); text(c, '.item-card__s', o.s); text(c, '.item-card__wear', o.wear); figure(c, o.v);
      c.querySelector('.item-card__acts a[href^="withdraw"]').href = 'withdraw.html?item=' + o.k;
      kv[0].textContent = M(o.of[0][0]) + NB + 'coins'; kv[1].textContent = o.of.length; kv[2].textContent = (out < 0 ? '\u2212' : '+') + M(Math.abs(out)) + NB + 'coins';
      grid.insertBefore(li, top);
    });
    Object.keys(V.gone).forEach(function (k) { var li = grid.querySelector('li[data-key="' + k + '"]'); if (!li) return;
      if (V.gone[k] !== 'sending') { li.remove(); return; }
      var c = li.querySelector('.item-card'), x = function (q) { return c.querySelector(q).textContent; }, t = /rarity-(\d)/.exec(c.style.getPropertyValue('--item-tier'));
      li.replaceWith(going(x('.item-card__w'), x('.item-card__s'), x('.item-card__wear'), c.querySelector('.item-card__art img').getAttribute('src'), t ? t[1] : 5, +li.getAttribute('data-v'))); });
  }
  /* sent to Steam, it stays in My items as on its way until it is delivered (D-150, D-364): no tick, no act but its clock, outside the count and the value */
  function going(w, s, wear, art, tierN, v) {
    var li = d.createElement('li'); li.innerHTML = '<article class="item-card is-sending"><span class="item-card__band">On its way to Steam, since ' + DAY + '</span><span class="item-card__art"><span class="media media--skin"><img alt="" loading="lazy"></span></span><p class="item-card__w"></p><p class="item-card__s"></p><p class="item-card__wear"></p><span class="fig fig--money fig--title"><span class="fig__v"><span class="icon icon--coin" role="img" aria-label="coins"></span>0</span></span><p class="item-card__k">Value now</p><div class="item-card__acts"><a class="button button--ghost button--s" href="history-withdrawals.html">Its clock</a></div></article>';
    var c = li.firstChild; tier(c, { tier: tierN }); c.querySelector('img').src = art; text(c, '.item-card__w', w); text(c, '.item-card__s', s); text(c, '.item-card__wear', wear); figure(c, v); return li;
  }

  /* History, Rounds */
  var rounds = d.querySelector('[data-rounds] .rounds');
  if (rounds) {
    [].forEach.call(rounds.children, function (r) { var a = r.querySelector('a[href*="round="]'), k = a && (/round=(\w+)/.exec(a.getAttribute('href')) || [])[1]; if (k && V.gone[k]) state(r, V.gone[k]); });
    var row0 = rounds.querySelector('[data-state="held"]') || rounds.firstElementChild, at = rounds.firstChild, list = d.querySelector('[data-f="case"] .popover__list');
    row0 = row0.cloneNode(true); var s0 = row0.querySelector('.round__st'); if (s0) s0.remove();
    V.opens.slice().reverse().forEach(function (o) {
      var r = row0.cloneNode(true), sub = r.querySelectorAll('.round__sub'), f = r.querySelectorAll('.fig__v'), a = r.querySelectorAll('.round__proof a'), link = r.querySelector('.round__kase');
      r.setAttribute('data-kase', kase(o)); r.setAttribute('data-state', 'held'); r.setAttribute('data-at', '2026-08-21T09:31'); tier(r, o);
      r.querySelector('.round__case img').src = 'visuals/' + (o.day ? 'daily/' + o.ck + '.webp' : 'cases/' + o.ck + '-c.webp');
      link.textContent = kase(o); link.href = 'case.html?' + (o.ck === 'ironbound' ? '' : 'case=' + o.ck + '&') + 'account';
      sub[0].textContent = o.day ? 'Nothing spent' : 'Price ' + M(o.price) + NB + 'coins'; sub[1].textContent = DAY + ',' + NB + '09:31';
      r.querySelector('.round__art img').src = o.art; text(r, '.round__w', o.w); text(r, '.round__s', o.s); text(r, '.round__wear', o.wear);
      f[0].lastChild.nodeValue = M(o.v); f[1].textContent = o.ch.toFixed(2) + '%'; if (a.length > 1) { text(r, '.round__id', o.hash.slice(0, 8)); a[0].href = 'fair-prefilled.html?round=' + o.k + '&account'; } a[a.length - 1].href = 'result.html?round=' + o.k; /* one act where the proofs cannot be read (D-364) */
      if (V.gone[o.k]) state(r, V.gone[o.k]); rounds.insertBefore(r, at);
      if (list && ![].some.call(list.querySelectorAll('.popover__opt'), function (x) { return x.textContent.trim() === kase(o); })) {
        var li = list.lastElementChild.cloneNode(true), b = li.querySelector('.popover__opt'); b.textContent = kase(o); b.setAttribute('aria-selected', 'false'); list.appendChild(li); }
    });
  }
  function state(r, how) {
    r.setAttribute('data-state', how); var old = r.querySelector('.round__st'); if (old) old.remove();
    var n = d.createElement(how === 'sending' ? 'a' : 'span'); n.className = (how === 'sending' ? 'link link--quiet ' : '') + 'round__st'; if (how === 'sending') n.href = 'history-withdrawals.html'; n.textContent = DONE[how];
    r.querySelector('.round__item .round__t').appendChild(n);
  }

  /* History, Items */
  var won = d.querySelector('[aria-labelledby="h2-items"] .item-grid__list'), held0 = won && !grid && won.querySelector('.item-card:not(.is-sold):not(.is-sending)');
  if (held0) {
    held0 = held0.closest('li').cloneNode(true); var head = won.firstChild;
    var band = function (li, how) { var c = li.querySelector('.item-card'), b = c.querySelector('.item-card__band') || d.createElement('span'); b.className = 'item-card__band'; b.textContent = DONE[how]; c.classList.add(how === 'sending' ? 'is-sending' : 'is-sold'); c.insertBefore(b, c.firstChild); };
    [].forEach.call(won.children, function (li) { var a = li.querySelector('a[href*="round="]'), k = a && (/round=(\w+)/.exec(a.getAttribute('href')) || [])[1]; if (k && V.gone[k]) band(li, V.gone[k]); });
    V.opens.slice().reverse().forEach(function (o) {
      var li = held0.cloneNode(true), c = li.querySelector('.item-card'), kv = c.querySelectorAll('.kv__v'); tier(c, o);
      c.querySelector('.item-card__art img').src = o.art; text(c, '.item-card__w', o.w); text(c, '.item-card__s', o.s); text(c, '.item-card__wear', o.wear); figure(c, o.v);
      kv[0].textContent = o.kase; kv[1].textContent = DAY; c.querySelector('a[href*="round="]').href = 'result.html?round=' + o.k; if (V.gone[o.k]) band(li, V.gone[o.k]); won.insertBefore(li, head);
    });
    counted('h2-items', won.children.length, 'item');
  }

  /* History, Deposits and Cash out: the newest first, over what the page prints */
  function ledger(id, rows, one, fill) {
    var body = d.querySelector('[aria-labelledby="' + id + '"] tbody'); if (!body || !body.rows.length || !rows.length) return;
    var top = body.rows[0]; rows.slice().reverse().forEach(function (x) { var r = top.cloneNode(true); r.cells[0].textContent = DAY + ', ' + x.at; fill(r, r.cells, x); body.insertBefore(r, top); });
    counted(id, body.rows.length, one);
  }
  ledger('h2-deposits', V.dep, 'payment', function (r, c, x) {
    if (x.no) { /* the player's own deposit limit refused it (D-364) */
      if (x.none) c[1].textContent = x.none; else c[1].lastChild.nodeValue = M(x.a);
      var p0 = r.querySelector('.data-table__pic'), s0 = r.querySelector('.data-table__state'), y0 = d.createElement('span'); if (x.skin) p0.classList.remove('data-table__pic--mark'); p0.querySelector('img').src = x.pic; r.querySelector('.data-table__what > span:last-child').textContent = x.m;
      s0.textContent = 'Refused by your deposit limit'; y0.className = 'data-table__why'; y0.textContent = x.no; s0.appendChild(y0); c[4].textContent = x.ref; c[5].textContent = 'Not issued'; return; }
    if (x.why) { /* it waits on the network, the reseller or Steam (D-361) */
      if (x.none) c[1].textContent = x.none; else c[1].lastChild.nodeValue = M(x.a);
      var pic = r.querySelector('.data-table__pic'), st = r.querySelector('.data-table__state'), nm = r.querySelector('.data-table__what > span:last-child'), y = d.createElement('span'); if (x.skin) pic.classList.remove('data-table__pic--mark'); pic.querySelector('img').src = x.pic; nm.textContent = x.m;
      if (x.sub) { var sm = d.createElement('small'); sm.textContent = x.sub; nm.appendChild(sm); }
      st.textContent = 'Crediting'; y.className = 'data-table__why'; y.textContent = x.why + ' Nothing is lost.'; st.appendChild(y); c[4].textContent = x.ref; c[5].textContent = 'Not available'; return; }
    c[1].lastChild.nodeValue = M(x.a); r.querySelector('.data-table__pic img').src = 'system/marks/' + x.m.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.svg'; r.querySelector('.data-table__what > span:last-child').textContent = x.m;
    r.querySelector('.data-table__state').textContent = 'Complete'; c[4].textContent = x.ref; c[5].textContent = x.pay;
  });
  ledger('h2-cashout', V.co, 'cash out', function (r, c, x) {
    r.querySelector('.data-table__pic').style.setProperty('--item-tier', x.tier); r.querySelector('.data-table__pic img').src = x.art; var n = r.querySelector('.data-table__what > span:last-child'); n.firstChild.nodeValue = x.n; n.querySelector('small').textContent = x.wear;
    c[2].textContent = x.net; c[3].textContent = x.to; c[4].lastChild.nodeValue = M(x.v);
    var s = r.querySelector('.data-table__state'); s.firstChild.nodeValue = 'Requested'; s.querySelector('.data-table__why').textContent = 'With us since 21 Aug 2026, ' + x.at + '. Nothing has been sent and nothing has been decided.';
  });
  if (window.KitGrade) KitGrade(); /* the cards added here say their grade too (D-366) */
})();
