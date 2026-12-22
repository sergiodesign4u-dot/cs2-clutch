/* design/system/js/history.js, stage 12, before batch 2 (D-315): History's filters played, what wireframes/_nav.js mountRolls does for node 5.9, on the
   system's classes. The rows are in the markup, each with data-kase, data-state and data-at.
   - Case and date are Select menus (kit.js says which option was taken with its "pick" event), Still held is a key that stays pressed.
   - The count beside the title follows what is shown; with nothing left the list gives way to the empty state, whose act puts every filter back.
   - The clock is the prototype's now, 21 Aug 2026, 09:31 (D-135). */
(function () {
  var d = document, root = d.querySelector('[data-rounds]');
  if (!root) return;
  var NOW = Date.parse('2026-08-21T09:31:00Z'), HOURS = [Infinity, 24, 168];
  var rows = [].slice.call(root.querySelectorAll('.round')), list = root.querySelector('.rounds'), none = root.querySelector('[data-none]'), count = root.querySelector('[data-count]');
  var kase = root.querySelector('[data-f="case"]'), date = root.querySelector('[data-f="date"]'), held = root.querySelector('[data-f="held"]');
  var F = { kase: '', hours: Infinity, held: false };
  function apply(quiet) {
    var n = 0;
    rows.forEach(function (r) {
      var ok = (!F.kase || r.getAttribute('data-kase') === F.kase) && (NOW - Date.parse(r.getAttribute('data-at') + 'Z')) / 36e5 <= F.hours && (!F.held || r.getAttribute('data-state') === 'held');
      r.hidden = !ok; if (ok) n++;
    });
    if (count) count.textContent = n + (n === 1 ? ' round' : ' rounds');
    list.hidden = !n; if (none) none.hidden = !!n;
    if (!quiet && window.KitAppear) { if (n) KitAppear(list); else if (none) KitAppear(none, 'calm'); }
  }
  root.addEventListener('pick', function (e) {
    if (kase && kase.contains(e.target)) F.kase = e.detail.index ? e.detail.value : '';
    if (date && date.contains(e.target)) F.hours = HOURS[e.detail.index];
    apply();
  });
  if (held) held.addEventListener('click', function () { F.held = !F.held; held.setAttribute('aria-pressed', String(F.held)); apply(); });
  root.addEventListener('click', function (e) {
    if (!e.target.closest('[data-reset]')) return;
    F = { kase: '', hours: Infinity, held: false };
    if (held) held.setAttribute('aria-pressed', 'false');
    [kase, date].forEach(function (p) { if (!p) return; var o = p.querySelectorAll('.popover__opt'); [].forEach.call(o, function (x, i) { x.setAttribute('aria-selected', String(!i)); }); p.querySelector('.popover__val').textContent = o[0].textContent.trim(); });
    apply(); if (kase) kase.querySelector('.popover__trigger').focus();
  });
  apply(true);
})();
