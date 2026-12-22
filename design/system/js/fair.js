/* design/system/js/fair.js, stage 07 step 5, D-245: Provably fair played, what wireframes/_nav.js does for node 1.2 (ROUNDS, roundKey,
   renderVerifierPrefill, mountVerifier) on the kit's classes. A page carries no behaviour of its own; this is the kit's sixth script.
   - A round in the address, ?round=, fills the four fields and nothing is computed: carrying inputs is not asserting a verdict
     (fair-prefilled). Every figure marked data-round reads that round, the AK-47's when the address names none.
   - Recompute it yourself: each field that fails says why under itself, every failure at once, and nothing typed is cleared (1.3).
     A page in a state answers as its state (data-fair on the form): no proof yet (unavailable), recomputed again and still not
     matching (1.4), against the 79 124 the page shows (the grey's line said 417, another round's ticket; fixed at D-245). Otherwise the round is found by its published hash: no round of ours with that hash says so; a field that differs
     from that round's record is named under itself and nothing is recomputed from a mix of two rounds; four that agree land on the
     matched state for that round.
   - No verified mark is ever drawn here (0.14): the words say what agreed.
   The rounds are the samples (D-124) of samples.js since D-325. */
(function () {
  var d = document, form = d.querySelector('form.verify[data-fair]');
  var ROUNDS = window.KitRounds; /* samples.js, loaded first (D-325) */
  if (!form) return;
  var asked = /[?&]round=([a-z0-9]+)/.exec(location.search), key = asked && ROUNDS[asked[1]] ? asked[1] : 'ak', R = ROUNDS[key];

  /* the round the page stands on: its figures, and with ?round= its fields */
  d.querySelectorAll('[data-round]').forEach(function (e) {
    var k = e.getAttribute('data-round');
    e.textContent = k === 'range' ? R.range + ', ' + R.w + ' ' + R.s : R[k];
  });
  if (asked) {
    [['v-hash', R.hash], ['v-seed', R.seed], ['v-client', R.client], ['v-nonce', R.nonce]].forEach(function (f) { var x = d.getElementById(f[0]); if (x) x.value = f[1]; });
    d.querySelectorAll('a[href*="support-submitted.html?r="]').forEach(function (a) { a.setAttribute('href', a.getAttribute('href').replace(/\?r=[a-z0-9]+/, '?r=' + key)); });
  }

  function v(id) { var x = d.getElementById(id); return x ? x.value.replace(/\s+/g, '') : ''; }
  /* a field's refusal under itself, named for its control (aria-describedby), or gone when it is right again */
  function mark(id, msg) {
    var f = d.getElementById(id); if (!f) return;
    var box = f.closest('.field'), p = d.getElementById(id + '-e');
    if (msg) {
      var fresh = !p || p.textContent !== msg;
      if (!p) { p = d.createElement('p'); p.className = 'note note--refuse'; p.id = id + '-e'; box.appendChild(p); }
      p.textContent = msg; if (fresh && window.KitAppear) KitAppear(p); f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', p.id);
    } else {
      if (p) p.remove();
      f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby');
    }
  }
  function say(t) { var s = form.querySelector('[data-fair-say]'); if (!s) return; s.textContent = t; s.hidden = !t; if (t && window.KitAppear) KitAppear(s); }
  function hexMsg(x, what) { return !x ? 'Paste the ' + what + '.' : !/^[0-9a-f]*$/i.test(x) ? 'A ' + what + ' is 0 to 9 and a to f only.' : x.length !== 64 ? 'This is ' + x.length + ' characters. A ' + what + ' is 64.' : ''; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    say('');
    /* what is wrong is said against what was typed, in place, all at once (round 15 of the grey) */
    var errs = {
      'v-hash': hexMsg(v('v-hash'), 'server seed hash'),
      'v-seed': hexMsg(v('v-seed'), 'server seed'),
      'v-client': v('v-client') ? '' : 'Paste the client seed.',
      'v-nonce': !v('v-nonce') ? 'Enter the nonce.' : /^\d+$/.test(v('v-nonce').replace(/,/g, '')) ? '' : 'A nonce is a whole number.'
    }, bad = false;
    Object.keys(errs).forEach(function (id) { mark(id, errs[id]); if (errs[id]) bad = true; });
    if (bad) { var first = form.querySelector('[aria-invalid="true"]'); if (first) first.focus(); return; }
    /* a page in a state answers as its state */
    var st = form.getAttribute('data-fair');
    if (st === 'unavailable') { say('Nothing to recompute yet: the server seed for this round is revealed when it rotates.'); return; }
    if (st === 'failed') { say('Recomputed again: 30 211. It still does not match 79 124, and the report above stands.'); return; }
    /* what was typed is compared with the round whose published hash it is (round 16 of the grey, D-152 answer 4) */
    var hk = Object.keys(ROUNDS).filter(function (k) { return ROUNDS[k].hash === v('v-hash').toLowerCase(); })[0];
    if (!hk) { say('No published round has this server seed hash. Check it was copied whole, from the round you mean.'); return; }
    var RR = ROUNDS[hk], diff = [];
    [['v-seed', RR.seed, 'server seed'], ['v-client', RR.client, 'client seed'], ['v-nonce', RR.nonce.replace(/\s+/g, ''), 'nonce']].forEach(function (c) {
      var got = c[0] === 'v-nonce' ? v(c[0]).replace(/,/g, '') : v(c[0]).toLowerCase();
      if (got === c[1].toLowerCase()) return;
      diff.push(c[2]); mark(c[0], 'Not the ' + c[2] + ' published for this round.');
    });
    if (diff.length) {
      say('Does not match this round, ' + RR.w + ' ' + RR.s + ', ' + RR.at + ': the ' + diff.join(' and the ') + (diff.length > 1 ? ' differ' : ' differs') + ' from its record. Nothing was recomputed from a mix of two rounds.');
      return;
    }
    location.href = KitLink('fair-matched.html' + (hk === 'ak' ? '' : '?round=' + hk) + '#check');
  });
})();
