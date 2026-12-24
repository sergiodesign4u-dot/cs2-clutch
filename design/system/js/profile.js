/* design/system/js/profile.js, stage 12, before batch 1 (D-313): Profile's messages played, what wireframes/_nav.js mountMsgs does for node 5.10, on
   the system's classes. The rows are in the markup; this moves between them.
   - Two tabs, each its own panel; the count on a tab is what is unread in it, and leaves with the last one.
   - Mark all as read stands only while something is unread, Delete all messages only while there is something to delete: a control with nothing to act
     on is not drawn (D-58). The product's own messages are kept and carry no delete (D-87).
   - With nothing left the tab's own empty state shows. */
(function () {
  var d = document, root = d.querySelector('[data-msgs]');
  if (!root) return;
  var tabs = [].slice.call(root.querySelectorAll('[role="tab"]'));
  function paneOf(t) { return d.getElementById(t.getAttribute('aria-controls')); }
  function draw() {
    tabs.forEach(function (t) {
      var p = paneOf(t), all = p.querySelectorAll('.msgs__i'), un = p.querySelectorAll('.msgs__i.is-unread').length, on = t.getAttribute('aria-selected') === 'true', n = t.querySelector('.tabs__n');
      p.hidden = !on; t.tabIndex = on ? 0 : -1;
      if (n) { n.hidden = !un; n.textContent = un; n.setAttribute('aria-label', un + ' unread'); }
      var r = p.querySelector('[data-read]'), x = p.querySelector('[data-delete]'), e = p.querySelector('.empty'), l = p.querySelector('.msgs__list');
      if (r) r.hidden = !un; if (x) x.hidden = !all.length;
      if (l) l.hidden = !all.length; if (e) e.hidden = !!all.length;
    });
  }
  /* while any limit the player set is in force neither the daily case nor a promotion is shown (node 5.10, D-25 rule 2, D-329) */
  var LM = window.KitLimits, G = LM ? LM.get() : {};
  if (LM && (LM.shut() || G.dep || G.session)) {
    var day = d.querySelector('[aria-labelledby="h2-daily"]'), pro = root.querySelector('#p-promo'); if (day) day.hidden = true;
    if (pro) { pro.querySelectorAll('.msgs__i').forEach(function (i) { i.remove(); }); var pt = pro.querySelector('.empty__p'); if (pt) pt.textContent = 'No promotions are sent while a limit you set is in force.'; }
  }
  /* switched off in Settings, promotions are not listed here either (D-350) */
  if ((function () { try { return sessionStorage.getItem('cs2-promo') === '0'; } catch (e) { return false; } })()) {
    var off = root.querySelector('#p-promo'), op = off && off.querySelector('.empty__p');
    if (off) off.querySelectorAll('.msgs__i').forEach(function (i) { i.remove(); });
    if (op) op.textContent = 'You switched promotions off in Settings.';
  }
  /* what the wager of the visit has opened and is not opened yet (D-344, D-345) */
  var dn = d.querySelector('.daily-now'), ready = [['silver', 5], ['nova', 25], ['guardian', 100], ['legend', 500], ['elite', 2000]].filter(function (t) { return KitDaily.wagered >= t[1] && !KitDaily.opened(t[0]); }).length;
  if (dn) { dn.querySelector('.daily-now__now .fig__v').textContent = ready + ' available'; dn.querySelector('.figs .fig__v').textContent = KitMoney(KitDaily.wagered) + '\u00a0coins'; if (ready !== 1) dn.parentNode.querySelector('.acts .button').textContent = 'See daily cases'; }
  function choose(t, focus) { tabs.forEach(function (o) { o.setAttribute('aria-selected', String(o === t)); }); draw(); if (focus) t.focus(); }
  root.addEventListener('click', function (e) {
    var t = e.target.closest('[role="tab"]'); if (t) { choose(t); return; }
    var b = e.target.closest('[data-read], [data-delete]'); if (!b) return;
    var p = b.closest('[role="tabpanel"]');
    if (b.hasAttribute('data-delete') && !b.hasAttribute('data-sure')) { /* the first press asks, the second deletes; leaving the button takes the question back (D-327) */
      var was = b.textContent, n = p.querySelectorAll('.msgs__i').length; b.setAttribute('data-sure', ''); b.textContent = n === 1 ? 'Delete it for good?' : 'Delete all ' + n + ' for good?';
      b.addEventListener('blur', function () { b.removeAttribute('data-sure'); b.textContent = was; }, { once: true }); return;
    }
    if (b.hasAttribute('data-delete')) { var none = p.querySelector('.empty__p'); if (none) none.textContent = 'You deleted them. New ones will be listed here. You can switch this channel off in Settings.'; }
    p.querySelectorAll('.msgs__i').forEach(function (i) {
      if (b.hasAttribute('data-delete')) { i.remove(); return; }
      i.classList.remove('is-unread'); var u = i.querySelector('.badge'); if (u) u.remove();
    });
    draw(); tabs.filter(function (o) { return paneOf(o) === p; })[0].focus();
  });
  root.addEventListener('keydown', function (e) {
    var i = tabs.indexOf(e.target.closest('[role="tab"]')); if (i < 0) return;
    var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
    e.preventDefault(); choose(tabs[(i + k + tabs.length) % tabs.length], true);
  });
  /* what happened to the person's own money and items is read before what we want to sell (D-350) */
  var sys = root.querySelector('#t-system'); if (sys && paneOf(sys).querySelector('.is-unread')) choose(sys); else draw();
})();
