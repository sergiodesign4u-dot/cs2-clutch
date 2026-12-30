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
  var asked = /[?&]round=([^&]*)/.exec(location.search), miss = !!asked && !ROUNDS[asked[1]], key = asked && !miss ? asked[1] : 'ak', R = ROUNDS[key], st = form.getAttribute('data-fair');

  /* a round nobody here knows fills nothing and shows nobody's figures (D-366): the fields are empty and the line says why */
  if (miss) {
    ['v-hash', 'v-seed', 'v-client', 'v-nonce'].forEach(function (id) { var x = d.getElementById(id); if (x) x.value = ''; });
    var o0 = form.querySelector('.verify__out'); if (o0) o0.hidden = true;
    say('We found no round at this address. Paste the four values from its page and check them here.');
  }

  /* the round the page stands on: its figures, and with ?round= its fields */
  d.querySelectorAll('[data-round]').forEach(function (e) {
    var k = e.getAttribute('data-round');
    e.textContent = k === 'range' ? R.range + ', ' + R.w + ' ' + R.s : R[k];
  });
  if (asked && !miss) {
    [['v-hash', R.hash], ['v-seed', st === 'unavailable' ? '' : R.seed], ['v-client', R.client], ['v-nonce', R.nonce]].forEach(function (f) { var x = d.getElementById(f[0]); if (x) x.value = f[1]; });
    d.querySelectorAll('a[href*="support-submitted.html?r="]').forEach(function (a) { a.setAttribute('href', a.getAttribute('href').replace(/\?r=[a-z0-9]+/, '?r=' + key)); });
  }

  /* a matched answer leads on to the round's own page (D-366) */
  var on = form.querySelector('[data-fair-result]'); if (on) on.setAttribute('href', KitLink('result.html' + (key === 'ak' ? '' : '?round=' + key)));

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
  /* the round recounted before the reader (moment 45): the act is busy, three steps are ticked off in the order the page explains them, then the answer.
     The figures are samples (D-124): nothing is hashed here, the steps show what the product's verifier does and how long a reader needs to follow it */
  var busy = false, STEPS = ['Server seed checked against its published hash', 'Client seed and nonce added', 'Ticket worked out'];
  function recount(ticket, done) {
    var go = form.querySelector('[data-fair-go]'), was = go.innerHTML, out = form.querySelector('.verify__out'), old = out && out.innerHTML, i = 0;
    if (!out) { out = d.createElement('div'); out.className = 'verify__out'; out.setAttribute('role', 'status'); form.appendChild(out); }
    out.hidden = false;
    busy = true; go.style.minWidth = go.offsetWidth + 'px'; go.setAttribute('aria-busy', 'true'); go.innerHTML = '<span>Recomputing<span class="button__dots" aria-hidden="true"><i></i><i></i><i></i></span></span>';
    out.innerHTML = '<ol class="steps">' + STEPS.map(function (t) { return '<li class="steps__i"><span class="steps__n">' + t + '</span></li>'; }).join('') + '</ol>'; if (window.KitAppear) KitAppear(out);
    var li = out.querySelectorAll('.steps__i'); li[0].className += ' is-now is-running';
    function stay() { busy = false; go.style.minWidth = ''; go.removeAttribute('aria-busy'); go.innerHTML = was; if (old == null) out.remove(); else out.innerHTML = old; }
    addEventListener('pageshow', function (e) { if (e.persisted) stay(); });
    (function next() { setTimeout(function () { li[i].className = 'steps__i is-done'; i += 1;
      if (i < li.length) { li[i].className += ' is-now is-running'; next(); return; }
      li[i - 1].insertAdjacentHTML('beforeend', '<span class="steps__t">' + ticket + '</span>'); setTimeout(function () { done(stay); }, 500); }, 450); })();
  }
  /* a verdict stands for the figures it was worked out from: once others are refused it goes, so two answers never stand together (D-361) */
  function drop() { var o = form.querySelector('.verify__out'); if (o) o.hidden = true; }
  function hexMsg(x, what) { return !x ? 'Paste the ' + what + '.' : !/^[0-9a-f]*$/i.test(x) ? 'A ' + what + ' is 0 to 9 and a to f only.' : x.length !== 64 ? 'This is ' + x.length + ' characters. A ' + what + ' is 64.' : ''; }

  var NOSEED = 'Nothing to recompute yet: the server seed for this round is revealed when it rotates.';
  function drop0() { ['v-hash', 'v-seed', 'v-client', 'v-nonce'].forEach(function (id) { mark(id, ''); }); }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); if (busy) return;
    say('');
    /* what is wrong is said against what was typed, in place, all at once (round 15 of the grey) */
    if (st === 'unavailable' && !v('v-seed')) { drop0(); say(NOSEED); return; } /* the page itself says the seed is not out, so its empty field is not a mistake (D-366) */
    var errs = {
      'v-hash': hexMsg(v('v-hash'), 'server seed hash'),
      'v-seed': hexMsg(v('v-seed'), 'server seed'),
      'v-client': v('v-client') ? '' : 'Paste the client seed.',
      'v-nonce': !v('v-nonce') ? 'Enter the nonce.' : /^\d+$/.test(v('v-nonce').replace(/,/g, '')) ? '' : 'A nonce is a whole number.'
    }, bad = false;
    Object.keys(errs).forEach(function (id) { mark(id, errs[id]); if (errs[id]) bad = true; });
    if (bad) { drop(); var first = form.querySelector('[aria-invalid="true"]'); if (first) first.focus(); return; }
    /* a page in a state answers as its state */
    if (st === 'unavailable') { say(NOSEED); return; }
    if (st === 'failed') { recount('30&#160;211', function (stay) { stay(); say('Recomputed again: 30 211. It still does not match 79 124, and the report above stands.'); }); return; }
    /* what was typed is compared with the round whose published hash it is (round 16 of the grey, D-152 answer 4) */
    var hk = Object.keys(ROUNDS).filter(function (k) { return ROUNDS[k].hash === v('v-hash').toLowerCase(); })[0];
    if (!hk) { drop(); say('No published round has this server seed hash. Check it was copied whole, from the round you mean.'); return; }
    var RR = ROUNDS[hk], diff = [];
    [['v-seed', RR.seed, 'server seed'], ['v-client', RR.client, 'client seed'], ['v-nonce', RR.nonce.replace(/\s+/g, ''), 'nonce']].forEach(function (c) {
      var got = c[0] === 'v-nonce' ? v(c[0]).replace(/,/g, '') : v(c[0]).toLowerCase();
      if (got === c[1].toLowerCase()) return;
      diff.push(c[2]); mark(c[0], 'Not the ' + c[2] + ' published for this round.');
    });
    if (diff.length) { drop();
      say('Does not match this round, ' + RR.w + ' ' + RR.s + ', ' + RR.at + ': the ' + diff.join(' and the ') + (diff.length > 1 ? ' differ' : ' differs') + ' from its record. Nothing was recomputed from a mix of two rounds.');
      return;
    }
    recount(RR.ticket, function (stay) {
      if (/fair-matched\.html$/.test(location.pathname) && hk === key) { stay(); if (window.KitAppear) KitAppear(form.querySelector('.verify__out')); return; } /* the answer is this page already: the same address does not load again (D-361) */
      location.href = KitLink('fair-matched.html' + (hk === 'ak' ? '' : '?round=' + hk) + '#check'); });
  });
})();
