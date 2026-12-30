/* design/system/js/support.js, stage 12, before batch 4 (D-319): Support played, what wireframes/_nav.js mountSupportSubject does for node 0.10, on the
   system's classes.
   - The subject "Appeal a decision we took" opens the appeal on its own page: it never rewrites the form under a person.
   - The appeal speaks of the decision it was opened from (D-358): the restriction as written, a country closed by mistake (?d=region), and for a guest who
     came by themselves any decision, named by them. It is set once, as the page opens, never under a person's hands.
   - Send refuses in place: a field that must be filled and is not, an empty message, or no address to answer. The reason stands under its field, the field keeps the ring (D-58).
   - A reply stays on its ticket: the turn passes to us and the line says when it was added.
   - The ticket page says what was sent: an appeal and what of (?d=), a question (?q=1) or a round that did not verify (?r=, read from fair.js's own record).
   Words: microcopy.md 0.10, R75 to R80. */
(function () {
  var d = document, root = d.querySelector('[data-support]');
  if (!root) return;
  root.addEventListener('pick', function (e) { var o = e.target.querySelector('.popover__opt[aria-selected="true"]'), go = o && o.getAttribute('data-go'); if (go) location.href = KitLink(go); });

  if (!/[?&]account\b/.test(location.search) && !d.body.hasAttribute('data-account')) root.querySelectorAll('[data-mine]').forEach(function (f) { f.value = ''; }); /* a guest has no address on record */

  /* which decision: the address says it; without a word there, an account's own restriction, and a guest, whom we do not know, names it */
  var form0 = root.querySelector('[data-send][href^="support-submitted"]'), account = /[?&]account\b/.test(location.search) || d.body.hasAttribute('data-account');
  var D = (/[?&]d=(region|other)\b/.exec(location.search) || [])[1] || (form0 && !account && !/[?&]d=/.test(location.search) ? 'other' : '');
  if (form0 && D && d.getElementById('ap-ref')) (function () {
    var ref = d.getElementById('ap-ref'), part = ref.closest('.sup-form__part'), f = part.querySelectorAll('.field'), box = function (i) { return f[i].querySelector('.sup-said'); };
    function ask(i, id, label, must) { var l = d.createElement('label'); l.className = 'field__l'; l.htmlFor = id; l.textContent = label; f[i].querySelector('.field__l').replaceWith(l);
      var n = d.createElement('input'); n.className = 'input'; n.type = 'text'; n.id = id; if (must) n.setAttribute('data-must', ''); box(i).replaceWith(n); }
    ref.value = '';
    if (D === 'region') {
      box(0).textContent = 'Region closed to opening cases, 21 Aug 2026, 09:28';
      box(1).textContent = 'The law where you are does not allow what this site does. Washington State Gambling Commission ordered Valve to stop allowing skin transfers for gambling, October 2016.';
      f[2].querySelector('label').textContent = 'The country and region you are in now'; ref.setAttribute('data-must', '');
      f[3].querySelector('a').textContent = 'version in force on 21 Aug 2026';
    } else {
      root.closest('main').querySelector('.sup-head__p').textContent = 'Name the decision. We find the rest of the record.';
      ask(0, 'ap-what', 'The decision you are appealing', true); ask(1, 'ap-why', 'Our reason, if we gave one');
      f[2].querySelector('label').textContent = 'The round or transaction, if there is one'; f[3].remove();
    }
    form0.setAttribute('href', KitLink('support-submitted.html?d=' + D));
  })();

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
    [].slice.call(form.querySelectorAll('[data-must]')).reverse().forEach(function (m) { var has = !!m.value.trim(); say(m, has ? '' : 'Nothing was sent: this field is empty.'); if (!has) bad = m; });
    if (bad) { e.preventDefault(); bad.focus(); return; }
    if (b.getAttribute('data-send') !== 'reply') return;
    e.preventDefault();
    var t = root.querySelector('.ticket'), s = t.querySelector('[data-state]'), done = form.querySelector('[data-sent]');
    t.classList.remove('ticket--you'); s.textContent = 'Waiting on us';
    done.textContent = 'Your reply was added at 09:31, 21 Aug 2026. The deadline still counts from when the ticket was sent.'; if (window.KitAppear) KitAppear(done, 'soft');
    msg.value = ''; b.remove(); done.focus();
  });

  var what = root.querySelector('[data-what]'), q = /[?&]q=1/.test(location.search), r = (/[?&]r=([a-z0-9]+)/.exec(location.search) || [])[1], R = window.KitRounds && KitRounds[r];
  /* only an account whose withdrawals are paused has My items paused: any other ticket leads to the person's own (D-366) */
  if (q || R || D) d.querySelectorAll('a[href^="account-restricted.html"]').forEach(function (a) { a.setAttribute('href', a.getAttribute('href').replace('account-restricted.html', 'account.html')); });
  if (!what || !(q || R || D)) return;
  var id = root.querySelector('.ticket .copy-value__v'), at = root.querySelector('[data-at]'), fz = root.querySelector('[data-frozen]'), acts = root.querySelector('[data-what-acts]');
  if (fz) fz.remove();
  if (D && !q && !R) {
    id.textContent = D === 'region' ? 'ap-2026-08-21-0033' : 'ap-2026-08-21-0034';
    what.textContent = 'We answer at the address you gave, with what we decided and why.' + (D === 'region' ? ' You can still browse while the appeal is open.' : '');
    if (D === 'region') acts.innerHTML = '<a class="button button--ghost button--m" href="' + KitLink('gate-blocked.html') + '">The decision</a>'; else acts.remove();
  } else if (R) {
    id.textContent = r === 'mp9n' ? 'rp-2026-08-21-0007' : 'rp-2026-08-21-0041' /* the failed proof page names its own reference (D-366) */; at.textContent = 'Round reported, 21 Aug 2026, 09:31';
    what.innerHTML = 'Our recomputation of this round did not match what we published, and the round is attached: <strong>' + R.w + ' ' + R.s + '</strong>, ' + R.at + ', nonce ' + R.nonce + '. We answer with what we found and what we do about it.';
    acts.innerHTML = '<a class="button button--ghost button--m" href="fair-prefilled.html?round=' + r + (KitLink('index.html') === 'index.html' ? '' : '&account') + '">The round</a>';
  } else { id.textContent = 'sp-2026-08-21-0032'; at.textContent = 'Question sent, 21 Aug 2026, 09:31'; what.textContent = 'We answer at the address you gave.'; acts.remove(); }
})();
