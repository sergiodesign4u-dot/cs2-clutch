/* design/system/js/support.js, stage 12, before batch 4 (D-319): Support played, what wireframes/_nav.js mountSupportSubject does for node 0.10, on the
   system's classes.
   - The subject "Appeal a decision we took" opens the appeal on its own page: it never rewrites the form under a person.
   - Send refuses in place: an empty message, or no address to answer. The reason stands under its field, the field keeps the ring (D-58).
   - A reply stays on its ticket: the turn passes to us and the line says when it was added.
   - The ticket page says what was sent: an appeal, a question (?q=1) or a round that did not verify (?r=, read from fair.js's own record).
   Words: microcopy.md 0.10, R75 to R80. */
(function () {
  var d = document, root = d.querySelector('[data-support]');
  if (!root) return;
  root.addEventListener('pick', function (e) { var o = e.target.querySelector('.popover__opt[aria-selected="true"]'), go = o && o.getAttribute('data-go'); if (go) location.href = KitLink(go); });

  if (!/[?&]account\b/.test(location.search) && !d.body.hasAttribute('data-account')) root.querySelectorAll('[data-mine]').forEach(function (f) { f.value = ''; }); /* a guest has no address on record */

  function say(f, text) {
    var id = f.id + '-e', p = d.getElementById(id);
    if (!text) { if (p) p.remove(); f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); return; }
    if (!p) { p = d.createElement('p'); p.id = id; p.className = 'note note--refuse'; f.closest('.field').appendChild(p); }
    p.textContent = text; f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', id); if (window.KitAppear) KitAppear(p);
  }
  root.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid')) say(e.target, ''); });
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-send]'); if (!b) return;
    var form = b.closest('[data-form]'), msg = form.querySelector('textarea'), mail = form.querySelector('input[type="email"]'), bad = null;
    if (mail) { var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim()); say(mail, ok ? '' : 'Nothing was sent: the answer needs an email address it can reach.'); if (!ok) bad = mail; }
    var full = !!msg.value.trim(); say(msg, full ? '' : 'Nothing was sent: this field is empty.'); if (!full) bad = bad && mail.compareDocumentPosition(msg) & 4 ? bad : msg;
    if (bad) { e.preventDefault(); bad.focus(); return; }
    if (b.getAttribute('data-send') !== 'reply') return;
    e.preventDefault();
    var t = root.querySelector('.ticket'), s = t.querySelector('[data-state]'), done = form.querySelector('[data-sent]');
    t.classList.remove('ticket--you'); s.textContent = 'Waiting on us';
    done.textContent = 'Your reply was added at 09:31, 21 Aug 2026. The deadline still counts from when the ticket was sent.'; if (window.KitAppear) KitAppear(done, 'soft');
    msg.value = ''; b.remove(); done.focus();
  });

  var what = root.querySelector('[data-what]'), q = /[?&]q=1/.test(location.search), r = (/[?&]r=([a-z0-9]+)/.exec(location.search) || [])[1], R = window.KitRounds && KitRounds[r];
  if (!what || !(q || R)) return;
  var id = root.querySelector('.ticket .copy-value__v'), at = root.querySelector('[data-at]'), fz = root.querySelector('[data-frozen]'), acts = root.querySelector('[data-what-acts]');
  if (fz) fz.remove();
  if (R) {
    id.textContent = 'rp-2026-08-21-0041'; at.textContent = 'Round reported, 21 Aug 2026, 09:31';
    what.innerHTML = 'Our recomputation of this round did not match what we published, and the round is attached: <strong>' + R.w + ' ' + R.s + '</strong>, ' + R.at + ', nonce ' + R.nonce + '. We answer with what we found and what we do about it.';
    acts.innerHTML = '<a class="button button--ghost button--m" href="fair-prefilled.html?round=' + r + (KitLink('index.html') === 'index.html' ? '' : '&account') + '">The round</a>';
  } else { id.textContent = 'sp-2026-08-21-0032'; at.textContent = 'Question sent, 21 Aug 2026, 09:31'; what.textContent = 'We answer at the address you gave.'; acts.remove(); }
})();
