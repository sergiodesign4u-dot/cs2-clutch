/* wireframes/_upgrade.js: node 8.3, Upgrade, and its joints, in grey (D-363, D-366). Loaded after _nav.js by the pages named upgrade*.html alone.
   The spec is ia/docs/pages/upgrade.md. One declaration of the items, the rounds and the arithmetic; a page only names its state in window.UPG.
   Every figure is a sample (D-124). The eight rounds answer the published recipe: HMAC-SHA256 of the seed keyed with client:nonce, the first eight
   hex characters modulo 100 000 plus one. A visit keeps its rounds in WF_SESS under "up"; ?fresh starts again. */
(function () {
  var U = window.UPG || {}, d = document, RET = 942, LO = 1000, HI = 75000, LAP = 900, CLIENT = 'nightjar-21aug';
  function I(w, s, wear, v) { return { w: w, s: s, wear: wear, v: v }; }
  var OWN = { wak: I('AK-47', 'Redline', 'Field-Tested', 21.40), awp: I('AWP', 'Asiimov', 'Field-Tested', 66.05), uspc: I('USP-S', 'Cortex', 'Minimal Wear', 7.35),
    glockfn: I('Glock-18', 'Water Elemental', 'Factory New', 4.20), m4ft: I('M4A1-S', 'Hyper Beast', 'Field-Tested', 29.90), deagle: I('Desert Eagle', 'Blaze', 'Minimal Wear', 12.05),
    glockmw: I('Glock-18', 'Water Elemental', 'Minimal Wear', 12.90) }; /* the last comes from the outcome of a case, upgrade-outcome.html */
  var WANT = { p250: I('P250', 'Asiimov', 'Field-Tested', 6.10), vogue: I('Glock-18', 'Vogue', 'Minimal Wear', 9.40), mp9: I('MP9', 'Starlight Protector', 'Field-Tested', 16.20),
    uspn: I('USP-S', 'Neo-Noir', 'Field-Tested', 24.80), emp: I('M4A4', 'The Emperor', 'Minimal Wear', 33.75), hyper: I('AWP', 'Hyper Beast', 'Field-Tested', 38.40),
    kc: I('USP-S', 'Kill Confirmed', 'Field-Tested', 47.30), noir: I('AWP', 'Neo-Noir', 'Minimal Wear', 52.60), dep: I('Desert Eagle', 'Printstream', 'Field-Tested', 58.20),
    wild: I('AWP', 'Wildfire', 'Minimal Wear', 84.00), vulcan: I('AK-47', 'Vulcan', 'Field-Tested', 118.00), print: I('M4A1-S', 'Printstream', 'Minimal Wear', 148.50),
    flip: I('Flip Knife', 'Autotronic', 'Field-Tested', 246.00), gloves: I('Sport Gloves', 'Vice', 'Field-Tested', 720.00), kara: I('Karambit', 'Doppler', 'Factory New', 980.00) };
  var R = [[41231, 17276, 'd1747e74b331fb9d9f4565b3e01125b70c4e09268b2a6dbd85dec43be8731c75', '11180018f1c702af07a6311aa2b87fd62c3c92481fe0da460d76a2cc94355051'],
    [41232, 75152, '13d39ef6a0053a55f417a0d5ed780f818eccb363a4fccf2f88394497042b0bb5', 'a8bac94523d9be9388e21a2b48f5fe57384b8c7fe1c320140c36f5acd24832b3'],
    [41233, 3556, '29395f7501dabcfc21279b11ac2deb3948fe0a28b1c284c1ff630f41543943a9', '0b832b618a5202543fd7159a572315007d4c1d827574c99d4491915f4e471b56'],
    [41234, 53320, 'bdffc2a63a0be53d98b19941ecf7c8aa77a63e1d0a49c628bebd082c584f3897', '0b6dd92ea3b68c20c48c59d6d325af3dc71c54119aa4f9953adb971a68e445a2'],
    [41235, 88470, 'ac448c913a1797982013418ba44080d46b106d9cf1509e5c3a00956ba9454285', '6b1ca8738019dcfba0110ccc6219f4373082e423cbd3d0ddd1475477f10339ae'],
    [41236, 10985, 'c2ca10de860291ff95aa87d2ca85fa0dc3b81a028406e5fb9538be088c78830a', 'abc0fde3bdaf6149ef82fb8f84f999b28df05ede137aa2a104b0f412aa00f9cf'],
    [41237, 63705, 'a51385b9129c9c9d05c5c9c514839cc8e352e2db284411cd6178ce98671b62a9', 'c773049e03ac9b7ef817b48017eb6e81dad2580c819f7763534409aecf910d0e'],
    [41238, 35319, 'cae0bd0c9ce552b31e09484c2bda0b5da9c588636d25c9363563e7f58d5ec13e', 'e1adb247a34ebd0735aba5a3ac57e6bd6b72a3d06177efd33b6d1e1e2ee2cea4']];

  /* ---- arithmetic: whole tickets out of 100 000, rounded down; money in cents, so no fraction of a cent decides a ticket */
  function win(a, b) { return Math.floor(Math.round(a * 100) * RET * 100 / Math.round(b * 100)); }
  function fits(n) { return n >= LO && n <= HI; }
  function pct(n) { return (Math.floor(n / 10) / 100).toFixed(2) + '%'; }
  function num(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ','); }
  function coins(v) { return num(Math.floor(v)) + '.' + v.toFixed(2).split('.')[1] + ' coins'; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function name(x) { return x.w + ' ' + x.s; }
  function q(k) { var m = new RegExp('[?&]' + k + '=([^&]*)').exec(location.search); return m ? decodeURIComponent(m[1]) : ''; }
  function $(s, r) { return (r || d).querySelector(s); }

  /* ---- the visit */
  function sess() { var s = WF_SESS.get('up') || {}; s.rounds = s.rounds || []; s.gone = s.gone || {}; s.won = s.won || []; return s; }
  function keep(s) { WF_SESS.set('up', s); }
  if (/[?&]fresh/.test(location.search)) { WF_SESS.set('up', null); WF_SESS.set('money', null); history.replaceState(null, '', location.pathname); }
  function samples() { return { s1: rec(0, 'glockmw', 'kc', '21 Aug 2026, 09:12'), s2: rec(1, 'glockmw', 'kc', '20 Aug 2026, 22:40'), s3: rec(2, 'uspc', 'uspn', '21 Aug 2026, 09:20') }; }
  function rec(i, a, b, at, va, vb) { va = va || (OWN[a] || WANT[a]).v; vb = vb || WANT[b].v; var n = win(va, vb); return { i: i, a: a, b: b, va: va, vb: vb, n: n, hit: R[i][1] <= n, at: at }; }
  function round(id) { return samples()[id] || sess().rounds[+String(id).slice(1)]; }
  function held() { /* what can be seen as held: the six of the sample person, what this visit won, less what it put in */
    var s = sess(), g = WF_SESS.get('gone') || {}, out = [];
    Object.keys(OWN).forEach(function (k) { if (s.gone[k] || (k === 'glockmw' && !s.fromCase)) return; if (g[k] && g[k] !== 'sent') return;
      out.push({ id: k, x: OWN[k], why: g[k] === 'sent' || (U.state === 'unread' && k === 'uspc') ? 'On its way to Steam' : U.state === 'unread' && k === 'awp' ? 'Its value cannot be read right now' : '' }); });
    s.won.forEach(function (w) { if (!s.gone[w.id]) out.push({ id: w.id, x: WANT[w.k], why: '' }); });
    if (U.state === 'empty') out = [];
    return out.sort(function (a, b) { return b.x.v - a.x.v; });
  }
  function mineOf(id) { return held().filter(function (h) { return h.id === id && !h.why; })[0]; }

  /* ---- the screen */
  var S = { mine: '', want: '', mult: 0, q: '', lo: '', hi: '', moved: {}, out: {}, busy: false }, guest = U.state === 'guest', root;
  function val(k) { return S.moved[k] || WANT[k].v; }
  function shelf() {
    var m = mineOf(S.mine), t = S.q.trim().toLowerCase();
    return Object.keys(WANT).filter(function (k) { var x = WANT[k], v = val(k);
      if (S.out[k]) return false; if (t && name(x).toLowerCase().indexOf(t) < 0) return false;
      if (S.lo !== '' && v < +S.lo) return false; if (S.hi !== '' && v > +S.hi) return false;
      if (m && !fits(win(m.x.v, v))) return false;
      if (m && S.mult && (v < m.x.v * S.mult * 0.7 || v > m.x.v * S.mult * 1.4)) return false; return true; }).sort(function (a, b) { return val(a) - val(b); });
  }
  function art() { return '<span class="wf-up-art" aria-hidden="true"></span>'; }
  function face(x, v) { return art() + '<span class="wf-up-w">' + x.w + '</span><span class="wf-up-s">' + x.s + '</span><span class="wf-up-wear">' + x.wear + '</span><span class="wf-up-v">' + (v === null ? 'Not available' : coins(v)) + '</span>'; }
  function side(which) {
    var m = guest ? { x: OWN.glockmw } : mineOf(S.mine), w = guest ? 'kc' : S.want, x = which === 'mine' ? (m && m.x) : (w && WANT[w]), v = x && (which === 'mine' ? x.v : val(w));
    var h = which === 'mine' ? 'Your item' : 'The item you want', to = which === 'mine' ? 'up-mine' : 'up-want';
    var empty = which === 'mine' ? 'Choose one of your items' : 'Choose the item you want';
    return '<div class="wf-up-side"><p class="wf-up-k">' + h + '</p>' + (x ? '<div class="wf-up-face">' + face(x, v) + '</div>' : '<div class="wf-up-face is-empty">' + art() + '<span class="wf-up-ask">' + empty + '</span></div>') +
      (guest ? '' : '<button class="wf-btn wf-btn--small" type="button" data-go="' + to + '">' + (x ? 'Change' : 'Choose') + '</button>') + '</div>';
  }
  function chanceNow() { var m = guest ? { x: OWN.glockmw } : mineOf(S.mine), w = guest ? 'kc' : S.want; return m && w && !(U.state === 'dark') ? win(m.x.v, val(w)) : 0; }
  function scale(n, mark) { return '<div class="wf-up-scale" aria-hidden="true"><span class="wf-up-zone" style="width:' + n / 1000 + '%"></span><span class="wf-up-mark" data-mark' + (mark ? ' style="left:' + mark / 1000 + '%"' : ' hidden') + '></span></div>' +
    '<div class="wf-up-ends" aria-hidden="true"><span>1</span><span>100,000</span></div>'; }
  function next() { return R[sess().rounds.length % R.length]; }
  function hashLine() { var h = next()[3]; return '<p class="wf-up-hash"><span>Server seed hash</span> <code title="' + h + '">' + h.slice(0, 8) + '…' + h.slice(-8) + '</code> <button class="wf-btn wf-btn--small" type="button" data-copy="' + h + '">Copy</button></p>' +
    '<p class="wf-note">Proves the round is fixed before the click. Whether the chances hold is below, published against observed.</p>'; }
  function stage() {
    var n = chanceNow(), m = guest ? { x: OWN.glockmw } : mineOf(S.mine), dark = U.state === 'dark';
    var head = '<div class="wf-up-pair">' + side('mine') + '<span class="wf-up-arrow" aria-hidden="true">→</span>' + side('want') + '</div>';
    var ch = '<div class="wf-up-chance"><p class="wf-up-k">Chance</p><p class="wf-up-n">' + (n ? pct(n) : dark ? 'Not available' : 'Choose both items') + '</p>' + (n ? scale(n) : '') +
      '<p class="wf-note">' + (dark ? 'The values were last read on 21 Aug 2026, 08:55. With no value there is no chance to print, so Upgrade is closed.' : (n ? 'Tickets 1 to ' + num(n) + ' of 100,000 win. ' : '') + 'Return 94.2%. Values as of 21 Aug 2026, 09:31') + '</p></div>';
    var cost = m ? '<p class="wf-up-cost">If it misses, your ' + esc(name(m.x)) + ' is gone and nothing comes back.</p>' : '<p class="wf-up-cost">If it misses, the item you put in is gone and nothing comes back.</p>';
    var act = guest ? '<button class="wf-btn wf-btn--primary wf-up-act" type="button" data-auth-open="default">Sign in</button><p class="wf-note">A sample pair. Sign in to put in an item of yours.</p>' :
      dark ? '<a class="wf-btn wf-up-act" href="account.html">My items</a>' :
      '<button class="wf-btn wf-btn--primary wf-up-act" type="button" data-up>Upgrade</button><p class="wf-refuse" data-say role="status" aria-live="polite"></p>';
    return head + ch + cost + act + (dark ? '' : hashLine());
  }
  function mineShelf() {
    if (guest) return '<p class="wf-note">Sign in to see the items you hold.</p>';
    var H = held(); if (!H.length) return '<div class="wf-empty"><p class="wf-empty-h">You hold no items yet.</p><p class="wf-empty-p">Open a case, and what you win can be put in here. The items you could get are below.</p><div class="wf-row"><a class="wf-btn wf-btn--primary" href="catalogue-account.html">See the cases</a></div></div>';
    return '<div class="wf-up-grid">' + H.map(function (h) { var dark = U.state === 'dark' || /value/.test(h.why), why = h.why || (U.state === 'dark' ? 'Its value cannot be read right now' : '');
      return '<button class="wf-up-card' + (why ? ' is-off' : '') + '" type="button" data-mine="' + h.id + '" aria-pressed="' + (S.mine === h.id) + '"' + (why ? ' aria-disabled="true"' : '') + '>' + face(h.x, dark ? null : h.x.v) + (why ? '<span class="wf-up-why">' + why + '</span>' : S.mine === h.id ? '<span class="wf-up-why">Chosen</span>' : '') + '</button>'; }).join('') + '</div>';
  }
  function wantShelf() {
    var m = mineOf(S.mine), K = shelf();
    var tools = '<div class="wf-up-tools"><label class="wf-f-l">Search<input class="wf-up-in" type="search" data-f="q" value="' + esc(S.q) + '"></label><label class="wf-f-l">Price from<input class="wf-up-in" type="number" min="0" inputmode="decimal" data-f="lo" value="' + S.lo + '"></label><label class="wf-f-l">Price to<input class="wf-up-in" type="number" min="0" inputmode="decimal" data-f="hi" value="' + S.hi + '"></label>' +
      '<div class="wf-row" role="group" aria-label="Times the value of your item">' + [2, 5, 10].map(function (x) { return '<button class="wf-btn wf-btn--small" type="button" data-mult="' + x + '" aria-pressed="' + (S.mult === x) + '">x' + x + '</button>'; }).join('') + '</div></div><p class="wf-refuse" data-say2 role="status" aria-live="polite"></p>';
    return tools + '<div data-list>' + list(K, m) + '</div>';
  }
  function list(K, m) {
    if (!K.length) return '<div class="wf-empty"><p class="wf-empty-h">No item fits.</p><p class="wf-empty-p">' + (m ? 'With your ' + esc(name(m.x)) + ' an item from ' + coins(Math.ceil(m.x.v * 125.6) / 100) + ' to ' + coins(m.x.v * 94.2) + ' can be reached. Your search or price leaves none of them.' : 'Your search or price leaves nothing.') + '</p><div class="wf-row"><button class="wf-btn wf-btn--primary" type="button" data-clear>Clear the search and the price</button>' + (m ? '<button class="wf-btn" type="button" data-go="up-mine">Put in another item</button>' : '') + '</div></div>';
    return '<p class="wf-note">' + K.length + (K.length === 1 ? ' item' : ' items') + ' with a copy on sale' + (m ? ', from a 75% chance to a 1% chance' : '. Choose an item of yours to see the chances') + '</p><div class="wf-up-grid">' + K.map(function (k) {
      return '<button class="wf-up-card" type="button" data-want="' + k + '" aria-pressed="' + (S.want === k) + '">' + face(WANT[k], U.state === 'dark' ? null : val(k)) + (m ? '<span class="wf-up-c">' + pct(win(m.x.v, val(k))) + '</span>' : '') + (S.want === k ? '<span class="wf-up-why">Chosen</span>' : '') + '</button>'; }).join('') + '</div>';
  }
  function crumb(l) { return '<nav class="wf-crumb" aria-label="Breadcrumb"><ol><li><a href="index.html">Home</a></li>' + (l ? '<li><a href="upgrade-account.html">Upgrade</a></li><li><span aria-current="page">' + l + '</span></li>' : '<li><span aria-current="page">Upgrade</span></li>') + '</ol></nav>'; }
  function foot() { return '<p class="wf-note wf-up-proto">Prototype, not part of the screen: <a href="upgrade-account.html?fresh">start the walk again</a>. Rounds are samples and come in a fixed order.</p>'; }

  function draw() {
    root.innerHTML = crumb() + '<h1 id="up-h">Upgrade a skin</h1><p class="wf-hero-line">Put in one item you hold and choose a dearer one. A hit gives you that item. A miss takes yours.</p>' +
      (U.state === 'paused' ? '<div class="wf-notice" role="note"><p><b>Withdrawals from your account are paused, and Upgrade is closed with them.</b></p><p>The reason: a payment is being checked. Your items and your balance stay yours.</p><p><a class="wf-btn" href="support-appeal.html">Appeal this decision</a></p></div>' : '') +
      '<div class="wf-up-stage" id="up-stage" tabindex="-1">' + stage() + '</div>' +
      '<div class="wf-up-shelves"><section class="wf-sec" id="up-mine" tabindex="-1" aria-labelledby="up-mine-h"><div class="wf-sec-head"><h2 id="up-mine-h">Your items</h2></div><div data-mine-box>' + mineShelf() + '</div></section>' +
      '<section class="wf-sec" id="up-want" tabindex="-1" aria-labelledby="up-want-h"><div class="wf-sec-head"><h2 id="up-want-h">Items you can get</h2></div><div data-want-box>' + wantShelf() + '</div></section></div>' +
      '<section class="wf-sec" aria-labelledby="up-obs"><div class="wf-sec-head"><h2 id="up-obs">Published against observed</h2></div><p>Too few rounds to compare yet. The share of hits will stand here beside the chances we printed. How a round is checked is on <a href="fair.html">Provably fair</a>.</p></section>' + foot();
  }
  function repaint() { $('#up-stage').innerHTML = stage(); $('[data-mine-box]').innerHTML = mineShelf(); $('[data-want-box]').innerHTML = wantShelf(); }
  function say(t, html) { var p = $('[data-say]'); if (p) p[html ? 'innerHTML' : 'textContent'] = t; }
  function goTo(id) { var e = d.getElementById(id); if (!e) return; e.scrollIntoView({ block: 'start' }); e.focus({ preventScroll: true }); }

  /* the refusals, one at a time, in the node's order */
  function refuse() {
    var b = U.state === 'limit' ? { kind: 'cool', until: '22 Aug 2026, 09:31', route: 'responsible-in-force.html' } : sessBoundary();
    if (b) return ['Not upgraded: your ' + (b.kind === 'cool' ? 'cool down' : 'self exclusion') + ' runs until ' + b.until + '. Your items stay yours. <a href="' + b.route + '">See what is in force</a>'];
    if (U.state === 'paused') return ['Not upgraded: withdrawals from your account are paused. <a href="support-appeal.html">Appeal this decision</a>'];
    if (!mineOf(S.mine)) return ['Choose one of your items first.', 'up-mine'];
    if (!S.want) return ['Choose the item you want first.', 'up-want'];
    if (U.state === 'soldout' && !S.told) { S.told = true; var x = WANT[S.want]; S.out[S.want] = true; S.want = ''; return ['Not upgraded: the last copy of ' + name(x) + ' was sold a moment ago. Your item stays chosen. Choose another item to get.', '', true]; }
    if (U.state === 'moved' && !S.told) { S.told = true; var was = chanceNow(), v = val(S.want); S.moved[S.want] = Math.round(v * 104) / 100; return ['Not upgraded yet: ' + name(WANT[S.want]) + ' is now ' + coins(S.moved[S.want]) + ', it was ' + coins(v) + '. The chance is ' + pct(chanceNow()) + ', it was ' + pct(was) + '. Press Upgrade again to go on.', '', true]; }
  }
  function press() {
    if (S.busy) return;
    var no = refuse(); if (no) { if (no[2]) repaint(); say(no[0], true); if (no[2]) { var a = $('[data-up]'); if (a) a.focus(); } return; }
    S.busy = true; var s = sess(), i = s.rounds.length % R.length, m = mineOf(S.mine), r = rec(i, 'glockmw', S.want, '21 Aug 2026, 09:31', m.x.v, val(S.want)), id = 'u' + s.rounds.length;
    r.a = m.id; r.ax = m.x; r.bx = WANT[S.want]; s.rounds.push(r); s.gone[m.id] = r.hit ? 'up' : 'lost'; if (r.hit) s.won.push({ id: 'w' + id, k: S.want }); keep(s); /* settled at the press */
    var feed = $('.wf-feed-pause'); if (feed && feed.getAttribute('aria-pressed') !== 'true') { feed.click(); S.feed = feed; } /* the live drops stand still until the outcome is left */
    var b = $('[data-up]'); b.setAttribute('aria-disabled', 'true'); b.textContent = 'Upgrading'; say('');
    [].forEach.call(d.querySelectorAll('#up-stage [data-go], .wf-up-card, .wf-up-tools button, .wf-up-tools input'), function (e) { e.disabled = true; });
    var k = $('[data-mark]'), T = R[i][1] / 1000, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) return done(id);
    /* one speed from the first moment to the last, always to the right and in again from the left; it starts at a random place and goes three laps and the rest
       of the way to the ticket. So neither its speed, nor its start, nor its length tells the result before it stops. */
    var from = Math.random() * 100, way = 300 + ((T - from) % 100 + 100) % 100, K = [{ left: from + '%', offset: 0 }], at = 100 - from;
    for (; at < way; at += 100) K.push({ left: '100%', offset: at / way }, { left: '0%', offset: at / way }); K.push({ left: T + '%', offset: 1 });
    k.hidden = false; k.animate(K, { duration: way * LAP / 100, easing: 'linear', fill: 'forwards' }).onfinish = function () { done(id); };
    $('#up-stage').scrollIntoView({ block: 'start' });
  }
  function done(id) { var r = round(id); setTimeout(function () { moneyAdd(0, r.hit ? r.vb - r.va : -r.va); result(id, true); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500); }
  function ax(r) { return r.ax || OWN[r.a] || WANT[r.a]; } function bx(r) { return r.bx || WANT[r.b]; }
  function result(id, focus) {
    var r = round(id), t = R[r.i][1], A = ax(r), B = bx(r), st = $('#up-stage');
    st.innerHTML = '<div class="wf-up-end" role="group" aria-labelledby="up-end">' + (U.state === 'interrupted' ? '<p class="wf-note">The page closed before the end. The round was settled at your press, and this is its result.</p>' : '') +
      '<h2 id="up-end" tabindex="-1">' + (r.hit ? 'It hit. ' + esc(name(B)) + ' is yours' : 'It missed. Your ' + esc(name(A)) + ' is gone') + '</h2>' +
      (r.hit ? '<div class="wf-up-face">' + face(B, r.vb) + '</div>' : '') + '<p>The chance was ' + pct(r.n) + '. The ticket is ' + num(t) + '; tickets 1 to ' + num(r.n) + ' won.</p>' + scale(r.n, t) +
      (r.hit ? '<p class="wf-note">You put in ' + esc(name(A)) + ', ' + coins(r.va) + '. The new item is in My items. Sending to Steam starts there.</p>' : '') +
      '<div class="wf-row"><a class="wf-btn wf-btn--primary" href="upgrade-items.html">My items</a>' + (r.hit ? '<a class="wf-btn" href="upgrade-result.html?r=' + id + '&owner">Share this round</a>' : '<a class="wf-btn" href="catalogue-account.html">See the cases</a>') + '<a class="wf-btn" href="upgrade-proof.html?r=' + id + '">Check this round</a></div>' +
      '<div class="wf-up-again"><button class="wf-btn" type="button" data-again>Upgrade another</button></div></div>';
    [].forEach.call(d.querySelectorAll('.wf-up-shelves'), function (e) { e.hidden = true; });
    if (focus) { $('#up-end').focus({ preventScroll: true }); st.scrollIntoView({ block: 'start' }); }
  }

  /* ---- the joints: what other screens gain, drawn alone and small */
  function fields(r) { var x = R[r.i]; return [['Server seed hash, published before the round', x[3]], ['Server seed, revealed after', x[2]], ['Client seed', CLIENT], ['Nonce', String(x[0])], ['Winning tickets', '1 to ' + num(r.n)]]; }
  var JOINT = {
    outcome: function () {
      var s = sess(); if (!s.fromCase && !s.gone.glockmw) { s.fromCase = true; keep(s); moneyAdd(0, OWN.glockmw.v); }
      var x = OWN.glockmw, left = s.gone.glockmw;
      return crumb('The outcome of a case') + '<h1>Ironbound</h1><p class="wf-note">Joint of 3.6: the outcome of a case gains one act.</p><div class="wf-up-one"><div class="wf-up-face">' + face(x, x.v) + '</div><div class="wf-row">' +
        (left ? '<p>This item was put into an upgrade. <a href="upgrade-items.html">My items</a></p>' : '<a class="wf-btn wf-btn--primary" href="upgrade-items.html">My items</a><a class="wf-btn" href="case-account.html">Open again</a><a class="wf-btn" href="upgrade-account.html?item=glockmw">Upgrade</a>') + '</div></div>';
    },
    items: function () {
      var H = held();
      return crumb('My items') + '<h1>My items</h1><p class="wf-note">Joint of 5.1: the bar gains Upgrade for one ticked item. Its other acts stay as they are and are not drawn here.</p>' + (H.length ? '<div class="wf-up-grid">' + H.map(function (h) {
        return '<label class="wf-up-card"><input type="checkbox" data-tick="' + h.id + '">' + face(h.x, h.x.v) + '</label>'; }).join('') + '</div><div class="wf-up-bar"><p data-n role="status"></p><button class="wf-btn wf-btn--primary" type="button" data-bar-up>Upgrade</button><p class="wf-refuse" data-say role="status" aria-live="polite"></p></div>' : '<div class="wf-empty"><p class="wf-empty-h">No items yet.</p><div class="wf-row"><a class="wf-btn wf-btn--primary" href="catalogue-account.html">See the cases</a></div></div>');
    },
    history: function () {
      var f = q('show') || 'all', items = q('tab') === 'items', mine = sess().rounds.map(function (r, i) { return ['u' + i, r]; }).reverse(), all = mine.concat([['s1', samples().s1], ['s2', samples().s2]]);
      var tabs = '<div class="wf-row"><a class="wf-btn wf-btn--small"' + (items ? '' : ' aria-current="page"') + ' href="upgrade-history.html">Rounds</a><a class="wf-btn wf-btn--small"' + (items ? ' aria-current="page"' : '') + ' href="upgrade-history.html?tab=items">Items</a></div>';
      var body = items ? '<ul class="wf-up-rows">' + all.map(function (p) { var r = p[1]; return '<li><b>' + esc(name(ax(r))) + '</b><span>' + (r.hit ? 'Upgraded to ' + esc(name(bx(r))) : 'Lost in an upgrade') + '</span><span>' + coins(r.va) + ' when put in, ' + r.at + '</span><a href="upgrade-proof.html?r=' + p[0] + '">Check this round</a></li>'; }).join('') + '</ul>' :
        '<div class="wf-row" role="group" aria-label="Way to play">' + [['all', 'All'], ['cases', 'Cases'], ['up', 'Upgrades']].map(function (o) { return '<a class="wf-btn wf-btn--small"' + (f === o[0] ? ' aria-current="true"' : '') + ' href="upgrade-history.html?show=' + o[0] + '">' + o[1] + '</a>'; }).join('') + '</div><ul class="wf-up-rows">' +
        (f === 'cases' ? '' : all.map(function (p) { var r = p[1]; return '<li><b>Upgrade: ' + esc(name(ax(r))) + ', ' + coins(r.va) + '</b><span>' + (r.hit ? 'Hit: ' : 'Missed: ') + esc(name(bx(r))) + ', ' + coins(r.vb) + '</span><span>Chance ' + pct(r.n) + ', ' + r.at + '</span><span class="wf-row"><a href="upgrade-proof.html?r=' + p[0] + '">Check it</a> <a href="upgrade-result.html?r=' + p[0] + '">Public page</a></span></li>'; }).join('')) +
        (f === 'up' ? '' : '<li><b>Ironbound, 12.40 coins</b><span>Glock-18 Water Elemental, 12.90 coins</span><span>21 Aug 2026, 09:05</span><span class="wf-row"><a href="fair-prefilled.html">Check it</a> <a href="result.html">Public page</a></span></li>') + '</ul>';
      return crumb('History') + '<h1>History</h1><p class="wf-note">Joint of 5.9: upgrades stand among the rounds, with a filter for the way to play.</p>' + tabs + body;
    },
    proof: function () {
      var r = round(q('r') || 's1') || samples().s1;
      return crumb('Provably fair') + '<h1>Check an upgrade</h1><p class="wf-note">Joint of 1.2: the verifier gains one field, the winning tickets.</p><form class="wf-form" data-vf novalidate>' + fields(r).map(function (f, i) {
        return '<label class="wf-f-l">' + f[0] + '<input class="wf-up-in" name="f' + i + '" value="' + f[1] + '"></label><p class="wf-refuse" data-e="' + i + '"></p>'; }).join('') + '<button class="wf-btn wf-btn--primary" type="submit">Recompute it yourself</button></form><div data-vout role="status" aria-live="polite" tabindex="-1"></div>';
    },
    result: function () {
      var id = q('r') || 's1', r = round(id) || samples().s1, own = /[?&]owner/.test(location.search), A = ax(r), B = bx(r);
      return crumb(own ? 'Your round' : 'Public result') + '<h1>' + (r.hit ? esc(name(B)) + ', won in an upgrade' : 'An upgrade that missed') + '</h1><p class="wf-note">Joint of 7.1: a stranger sees both items.</p><p>By nightjar_cs, ' + r.at + '</p>' +
        '<div class="wf-up-pair"><div class="wf-up-side"><p class="wf-up-k">Put in</p><div class="wf-up-face">' + face(A, r.va) + '</div></div><span class="wf-up-arrow" aria-hidden="true">→</span><div class="wf-up-side"><p class="wf-up-k">' + (r.hit ? 'Won' : 'Wanted, not won') + '</p><div class="wf-up-face">' + face(B, r.vb) + '</div></div></div>' +
        '<p>The chance was ' + pct(r.n) + ' at a return of 94.2%. The ticket is ' + num(R[r.i][1]) + '; tickets 1 to ' + num(r.n) + ' won. Both values are as they were at the press.</p>' + scale(r.n, R[r.i][1]) +
        '<div class="wf-row">' + (own ? '<button class="wf-btn wf-btn--primary" type="button" data-copy="' + esc(location.href.replace(/&owner/, '')) + '">Copy the link</button>' : '') + '<a class="wf-btn" href="upgrade-proof.html?r=' + id + '">Recompute it yourself</a></div>';
    }
  };
  function paintBar() { var on = [].filter.call(d.querySelectorAll('[data-tick]'), function (i) { return i.checked; }), n = $('[data-n]'); if (n) n.textContent = on.length ? on.length + (on.length === 1 ? ' item ticked' : ' items ticked') : 'Tick one item to upgrade it'; return on; }

  d.addEventListener('DOMContentLoaded', function () {
    root = $('.wf-main'); if (!root) return;
    if (U.joint) { root.innerHTML = JOINT[U.joint]() + foot(); paintBar(); }
    else {
      if (U.state && U.pair) { S.mine = U.pair[0]; S.want = U.pair[1]; if (U.pair[0] === 'glockmw') { var s = sess(); if (!s.fromCase && !s.gone.glockmw) { s.fromCase = true; keep(s); moneyAdd(0, OWN.glockmw.v); } } if (!mineOf(S.mine)) { var h = held().filter(function (x) { return !x.why; }); S.mine = ''; h.forEach(function (x) { if (!S.mine && fits(win(x.x.v, val(S.want)))) S.mine = x.id; }); } }
      if (q('item') && mineOf(q('item'))) S.mine = q('item');
      if (U.q) S.q = U.q;
      draw(); if (U.round) result(U.round, false);
    }
    /* the shell's links to the account's pages open the joints here, so what an upgrade changed is seen there */
    d.addEventListener('click', function (e) { var a = e.target.closest('a[href]'); if (!a) return; var h = a.getAttribute('href'); if (/^account(-[a-z]+)?\.html$/.test(h) && !guest) a.setAttribute('href', 'upgrade-items.html'); else if (/^history\.html$/.test(h)) a.setAttribute('href', 'upgrade-history.html'); }, true);
    root.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.hasAttribute('data-up')) return press();
      if (t.hasAttribute('data-go')) return goTo(t.getAttribute('data-go'));
      if (t.hasAttribute('data-mine')) { if (t.getAttribute('aria-disabled')) return; var k = t.getAttribute('data-mine'); S.mine = k; var m = mineOf(k), lost = S.want && !fits(win(m.x.v, val(S.want))); if (lost) S.want = ''; S.told = S.told && U.state !== 'moved' ? S.told : S.told; repaint(); goTo(S.want ? 'up-stage' : 'up-want'); return; }
      if (t.hasAttribute('data-want')) { if (!mineOf(S.mine)) { $('[data-say2]').textContent = guest ? 'Sign in to choose your pair.' : 'Choose one of your items first: the chance depends on it.'; if (!guest) goTo('up-mine'); return; } S.want = t.getAttribute('data-want'); repaint(); goTo('up-stage'); return; }
      if (t.hasAttribute('data-mult')) { if (!mineOf(S.mine)) { $('[data-say2]').textContent = 'Choose one of your items first: x' + t.getAttribute('data-mult') + ' counts from its value.'; return; } var x = +t.getAttribute('data-mult'); S.mult = S.mult === x ? 0 : x; $('[data-want-box]').innerHTML = wantShelf(); $('[data-mult="' + x + '"]').focus(); return; }
      if (t.hasAttribute('data-clear')) { S.q = S.lo = S.hi = ''; S.mult = 0; $('[data-want-box]').innerHTML = wantShelf(); goTo('up-want'); return; }
      if (t.hasAttribute('data-again')) { if (S.feed) S.feed.click(); if (U.round || U.state === 'interrupted') { location.href = 'upgrade-account.html'; return; } S = { mine: '', want: '', mult: 0, q: '', lo: '', hi: '', moved: {}, out: {}, busy: false, told: true }; draw(); goTo('up-stage'); return; }
      if (t.hasAttribute('data-bar-up')) { var on = paintBar(); if (on.length !== 1) { say(on.length ? 'Upgrade takes one item. Untick the others.' : 'Tick one item first.'); return; } location.href = 'upgrade-account.html?item=' + on[0].getAttribute('data-tick'); }
    });
    root.addEventListener('input', function (e) { var f = e.target.getAttribute('data-f'); if (f) { S[f] = e.target.value; $('[data-list]').innerHTML = list(shelf(), mineOf(S.mine)); } });
    root.addEventListener('change', function (e) { if (e.target.hasAttribute('data-tick')) { paintBar(); say(''); } });
    root.addEventListener('submit', function (e) {
      e.preventDefault(); var r = round(q('r') || 's1') || samples().s1, F = fields(r), bad = null, out = $('[data-vout]'); out.innerHTML = '';
      F.forEach(function (f, i) { var v = e.target.elements['f' + i], ok = v.value.trim() === f[1], hex = i < 2 && !/^[0-9a-f]{64}$/.test(v.value.trim()); $('[data-e="' + i + '"]').textContent = ok ? '' : hex ? 'This needs 64 characters, 0 to 9 and a to f.' : 'This differs from the record of the round.'; if (!ok && !bad) bad = v; });
      if (bad) { bad.focus(); return; }
      out.innerHTML = '<h2>It matches</h2><p>Our ticket is ' + num(R[r.i][1]) + '. Counted here from the seeds: ' + num(R[r.i][1]) + '. Tickets 1 to ' + num(r.n) + ' won, so the upgrade ' + (r.hit ? 'hit' : 'missed') + '.</p><p>The winning tickets are ' + r.va.toFixed(2) + ' x 0.942 / ' + r.vb.toFixed(2) + ' of 100,000, rounded down.</p><p><a class="wf-btn" href="upgrade-result.html?r=' + (q('r') || 's1') + '">The page of this round</a></p>'; out.focus();
    });
  });
})();
