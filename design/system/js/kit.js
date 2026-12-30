/* design/system/js/kit.js, THE KIT'S BEHAVIOUR, stage 07 step 5, D-234: one script for the shell and every screen in colour, reading the kit's
   classes and states only, as kit.css is one sheet for their look. It was the shell's own inline script (D-232); a screen copy loads this
   file instead of carrying a copy of it.

   Signed in with ?account, as v4, or always on a page whose body says data-account: the header takes the template #shell-account, and any element marked data-when="guest" or
   data-when="account" shows in its state only. The rail: its toggle closes it to marks and opens it, over the page with the page dimmed
   where the product column is 1440px or less, beside the page where it is wider; under 900px the header's burger opens it as the drawer.
   A press on the dimmed page, Escape or a choice in the drawer closes it. The popovers open and close on their trigger, their close, their
   scrim, a press outside and Escape; a Select menu's option is the choice it shows, and its list walks by the arrows (D-238). The ticker pauses and resumes, starts paused for reduced motion, and while it runs a drop arrives at
   the front, paced as v4's with a rare drop after four to six (D-235). The sound tile says on or off. A layer (.dialog__layer) opens on any data-layer naming it
   and closes on its close, a press on the scrim and Escape, giving the keyboard back where it came from; while it is open Tab walks its own
   controls only, and a layer drawn open on arrival takes the keyboard (D-251). Copy answers on a Copyable value marked data-copy. The sign in declarations behave
   as signin-home.js did, D-58: a press with one missing is refused, the row is marked, the line names it, the keyboard goes to it. A
   favourite toggles signed in and asks a guest to sign in. The Daily ladder's open control opens its tier (D-246). */
(function () {
  var d = document, account = /[?&]account\b/.test(location.search) || d.body.hasAttribute('data-account'); /* a page drawn signed in only, case-interrupted.html, D-236 */
  d.querySelectorAll('[data-when]').forEach(function (n) { n.hidden = n.getAttribute('data-when') !== (account ? 'account' : 'guest'); });
  /* signed in travels between the screens in colour, as the grey prototype's session carries it (D-152): with ?account, a link to another
     screen of design/ keeps it, D-236, and so does a link from a page drawn signed in only, D-316. Links out of design/ and links that already
     ask for a state are left as they are, and so is Sign out in Settings, which ends the session (data-signout, D-342); player.html is the owner's look at their page as a stranger sees it, so it stays a guest's */
  window.KitLink = function (h) { /* a link a script writes goes through here too, D-320 */
    if (!account) return h;
    if (/^(?!player\.html)[\w-]+\.html(#.*)?$/.test(h)) return h.replace(/\.html/, '.html?account');
    return /^(case|player|result(-owner)?|(fair|legal|support)[\w-]*)\.html\?(?!.*\baccount\b)/.test(h) ? h.replace('?', '?account&') : h; }; /* these name a case, a round, a person, a document or a ticket in the address */
  if (account) d.querySelectorAll('a[href]:not([data-signout])').forEach(function (a) { var h = a.getAttribute('href'), k = KitLink(h); if (k !== h) a.setAttribute('href', k); });

  /* THE LIMITS A PLAYER SET (node 6.1), read by every page, as sessBoundary does in wireframes/_nav.js (D-152, D-327). rp.js writes them. A cool down or a self
     exclusion closes opening (stage.js asks here) and every way to add funds: a way in goes to what is in force, an act that pays refuses beside itself. A
     deposit limit caps what a payment may be; what is already in this period is the sample History prints. Sending items to Steam is never closed */
  window.KitMoney = window.KitMoney || function (n) { return (Math.round(n * 100) / 100 || 0).toFixed(2).replace(/\B(?=(\d{3})+\.)/g, '\u00a0'); }; /* D-329, samples.js has the same */
  var FULL = 'deposit-ceiling-reached.html'; /* where a way in leads while the deposit limit is used up (D-364) */
  var IN = { 'per day': 0, 'per week': 50, 'per month': 119.6 };
  window.KitLimits = {
    get: function () { try { return JSON.parse(sessionStorage.getItem('cs2-limits') || '{}') || {}; } catch (e) { return {}; } },
    shut: function () {
      var L = account ? this.get() : {}, M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], t = L.cool ? Date.parse(L.cool + ':00Z') : 0, x = new Date(t);
      if (L.excl) return { name: 'self exclusion', until: L.excl.until, route: 'responsible-excluded.html?x=' + encodeURIComponent(L.excl.per) };
      if (t > Date.UTC(2026, 7, 21, 9, 31)) return { name: 'cool down', until: x.getUTCDate() + ' ' + M[x.getUTCMonth()] + ' ' + x.getUTCFullYear() + ', 09:31', route: 'responsible-in-force.html?c=' + encodeURIComponent(L.coolPer || '24 hours') };
      if (this.over(L)) return { name: 'session limit', until: '22 Aug 2026, 09:31', route: 'responsible-session.html' };
      return null;
    },
    /* a session limit runs on the visit's own clock from the moment it was saved; ?session=over ends it at once, to see the state (D-329) */
    over: function (L) {
      if (/[?&]session=over\b/.test(location.search)) { L.session = L.session || '2 hours'; L.sessionAt = 1; try { sessionStorage.setItem('cs2-limits', JSON.stringify(L)); } catch (e) {} }
      return !!(L.session && L.sessionAt && Date.now() - L.sessionAt >= parseFloat(L.session) * (/hour/.test(L.session) ? 36e5 : 6e4));
    },
    left: function () { var D = account && this.get().dep; return D ? Math.max(0, Math.round((D.amt - (IN[D.per] || 0) - this.spent()) * 100) / 100) : null; },
    used: function (per) { return (IN[per] || 0) + this.spent(); },
    /* what this visit has paid in counts too, whichever period the limit has (D-327) */
    spent: function () { try { return parseFloat(sessionStorage.getItem('cs2-paid')) || 0; } catch (e) { return 0; } },
    paid: function (n) { try { if (n > 0) sessionStorage.setItem('cs2-paid', this.spent() + n); } catch (e) {} }
  };
  /* ONE VISIT IS ONE ACCOUNT (D-345, the grey's WF_SESS): what was opened, sold, sent and paid is kept in this tab, and every page starts from it. The sample
     balance and value held are the start; a page drawn at a state of its own prints other figures and keeps them. On the stand nothing is kept */
  var BAL = 74.20, HELD = 140.95, LIVE = !d.documentElement.hasAttribute('data-design-base');
  window.KitSession = {
    get: function () { var v = null; try { v = LIVE && JSON.parse(sessionStorage.getItem('cs2-visit')); } catch (e) {} v = v || {};
      return { bal: v.bal || 0, held: v.held || 0, wager: v.wager || 0, opens: v.opens || [], gone: v.gone || {}, wd: v.wd || [], dep: v.dep || [], co: v.co || [], pend: v.pend || null }; },
    put: function (v) { if (LIVE) try { sessionStorage.setItem('cs2-visit', JSON.stringify(v)); } catch (e) {} },
    change: function (f) { var v = this.get(), r = f(v); v.bal = Math.round(v.bal * 100) / 100; v.held = Math.round(v.held * 100) / 100; v.wager = Math.round(v.wager * 100) / 100; this.put(v); return r; },
    balance: function () { return Math.round((BAL + this.get().bal) * 100) / 100; },
    held: function () { return Math.round((HELD + this.get().held) * 100) / 100; },
    /* an item leaves: sold brings its value to the balance, cashed does not, and neither can happen twice */
    leave: function (k, v, how) { return this.change(function (s) { if (!k || s.gone[k]) return false; s.gone[k] = how; s.held -= v; if (how === 'sold') s.bal += v; return true; }); },
    /* a card's payment lands once, on the page that shows it or on the next one opened */
    land: function () { return this.change(function (s) { var p = s.pend; if (!p) return null; s.pend = null; var n = s.dep.length, sum = p.a + Math.min(p.a * .05, 100), was = Math.round((BAL + s.bal) * 100) / 100;
      s.bal += sum; s.dep.push({ a: p.a, m: p.m, was: was, at: '09:32', ref: 'dep-4c1d' + (30 + n), pay: String(140012480 + n * 37) }); return s.dep[n]; }); },
    draw: function () { var S = this; d.querySelectorAll('.header__fig .fig__v, [data-money]').forEach(function (e) {
      var held = e.getAttribute('data-money') === 'held' || !!e.closest('.fig--soft'), t = e.lastChild; if (!t || t.nodeType !== 3 || t.nodeValue.trim() !== (held ? HELD : BAL).toFixed(2)) return;
      var v = KitMoney(held ? S.held() : S.balance()), a = e.closest('[aria-label]'); t.nodeValue = v; if (a && a.classList.contains('header__fig')) a.setAttribute('aria-label', a.getAttribute('aria-label').replace(/[\d.\u00a0]+(?= coins)/, v)); }); }
  };
  if (!/deposit-crediting/.test(location.pathname) && KitSession.get().pend) KitSession.land();

  /* the daily cases of this visit (D-344): what was wagered since 00:00 UTC and which are opened. The sample day begins with Silver opened, as the ladder,
     the profile and the case screen print it */
  window.KitDaily = {
    wagered: 87.5 + KitSession.get().wager, /* what this visit opens counts from the next page on (D-345) */
    list: function () { try { return ['silver'].concat(JSON.parse(sessionStorage.getItem('cs2-daily') || '[]')); } catch (e) { return ['silver']; } },
    opened: function (k) { return this.list().indexOf(k) > -1; },
    open: function (k) { try { sessionStorage.setItem('cs2-daily', JSON.stringify(this.list().slice(1).concat(k))); } catch (e) {} },
    held: function () { var L = KitLimits.get(); return !!(KitLimits.shut() || L.dep || L.session); }
  };
  if (account) d.addEventListener('click', function (e) {
    var S = KitLimits.shut(); if (!S && KitLimits.left() !== 0) return;
    var pay = e.target.closest('.pay-panel__route .dock__act .button, .pay-panel__side .field__acts .button, .copy-value__row a[href*="deposit-crypto"], a[href*="deposit-crediting"]');
    if (!S && pay) return; /* a limit used up is refused by the pay act itself, pay.js */
    if (pay && pay.closest('.pay-panel')) {
      e.preventDefault(); e.stopPropagation(); var at = pay.closest('.dock__act, .field__acts, .copy-value__row') || pay, p = at.previousElementSibling;
      if (!p || !p.hasAttribute('data-shut')) { p = d.createElement('p'); p.className = 'note note--refuse'; p.setAttribute('data-shut', ''); p.setAttribute('role', 'status'); at.before(p); }
      p.innerHTML = 'Nothing went through: adding funds is closed until ' + S.until + ' by the ' + S.name + ' you set. <a class="link" href="' + S.route + '">What is in force</a>';
      if (window.KitAppear) KitAppear(p); p.scrollIntoView({ block: 'center' }); return;
    }
    var way = e.target.closest('[data-layer="deposit-layer"], a[href^="deposit"]');
    if (!way || way.closest('.pay-panel') || /deposit-(crediting|declined)/.test(way.getAttribute('href') || '')) return;
    e.preventDefault(); e.stopPropagation(); location.href = S ? S.route : FULL;
  }, true);

  var shell = d.querySelector('.shell');
  var rail = shell && shell.querySelector('.rail'), toggle = rail && rail.querySelector('.rail__toggle'), menu = shell && shell.querySelector('.header__menu');
  var wide = matchMedia('(width >= 56.25rem)'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (shell && account) { var tp = d.getElementById('shell-account'), end = shell.querySelector('.header__end'); if (tp && end) end.innerHTML = tp.innerHTML; }
  /* adding funds is closed by a limit: the offer comes off every Add funds, and the button and the balance lead to that limit with its own end (D-154, D-364) */
  var CLOSED = account && LIVE && (KitLimits.shut() || (KitLimits.left() === 0 ? { route: FULL } : null));
  if (CLOSED) {
    d.querySelectorAll('.header__money .button--fold, .account-head__add').forEach(function (a) { var pin = a.querySelector('.button__pin'); if (pin) pin.remove(); a.setAttribute('href', CLOSED.route); a.removeAttribute('data-layer'); a.setAttribute('aria-label', 'Adding funds is closed for now. Your limits'); });
    d.querySelectorAll('a.header__fig').forEach(function (a) { if (!/^account/.test(a.getAttribute('href'))) a.setAttribute('href', CLOSED.route); });
  }
  /* a figure of the header that could not be read afresh says when it was read last (node 0.1, D-364): data-asof on the figure, and ?stale shows both so */
  if (/[?&]stale\b/.test(location.search)) d.querySelectorAll('.header__end a.header__fig').forEach(function (a) { a.setAttribute('data-asof', '09:12'); });
  d.querySelectorAll('.header__end .header__fig[data-asof]').forEach(function (a) {
    var s = d.createElement('span'), at = a.getAttribute('data-asof'); s.className = 'header__asof'; s.setAttribute('aria-hidden', 'true'); s.textContent = 'as of ' + at; a.appendChild(s); a.setAttribute('aria-label', a.getAttribute('aria-label') + ', as of ' + at + '. It could not be read since'); });
  if (LIVE) KitSession.draw();
  /* sound is one setting for the visit (D-136), so the next page keeps it (D-361) */
  var amb = rail && rail.querySelector('.rail__amb .button[aria-pressed]');
  if (amb && LIVE) try { if (sessionStorage.getItem('cs2-sound') === '0') sound(amb, false); } catch (e) {}
  /* the account's favourites, one list for the shelf, Home and the case screen, kept for the visit (D-361) */
  var LIKED = ['Warsteel', 'Blacklight'];
  function favs() { try { return LIVE && JSON.parse(sessionStorage.getItem('cs2-fav')) || {}; } catch (e) { return {}; } }
  function favName(b) { var t = b.closest('.case-tile'), n = t ? t.querySelector('.case-tile__name') : LIVE && d.querySelector('.case-head__name'); return n ? n.textContent.trim() : ''; }
  function drawFavs() {
    var F = favs();
    d.querySelectorAll('.fav:not([disabled])').forEach(function (b) {
      var n = favName(b); if (!n) return;
      var was = LIKED.indexOf(n) > -1, on = n in F ? F[n] : was, c = b.querySelector('.case-tile__count, .fav__count'); b.setAttribute('aria-pressed', String(on)); if (!c) return;
      if (!b.hasAttribute('data-n')) b.setAttribute('data-n', c.textContent.replace(/\D/g, '')); c.textContent = String(+b.getAttribute('data-n') + on - was).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
    });
  }
  if (account) drawFavs();

  function compact() { return wide.matches && shell.clientWidth <= 1440; }
  function isOpen() { return wide.matches ? !rail.classList.contains('is-closed') : rail.classList.contains('is-open'); }
  function setRail(open) {
    if (wide.matches) {
      var over = compact();
      rail.classList.toggle('is-closed', !open); rail.classList.toggle('is-overlay', open && over); shell.classList.toggle('is-wide', open && !over);
    } else {
      rail.classList.remove('is-closed', 'is-overlay'); rail.classList.toggle('is-open', open); menu.setAttribute('aria-expanded', String(open));
      if (open) { var f = rail.querySelector('a[href], button'); if (f) f.focus(); }
    }
    toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Collapse the menu' : 'Expand the menu');
  }
  function shut() { setRail(false); (wide.matches ? toggle : menu).focus(); }
  /* where the open rail stands beside the page and not over it, the person's choice goes with them to the next page (D-364) */
  function kept() { try { return LIVE ? sessionStorage.getItem('cs2-rail') : null; } catch (e) { return null; } }
  function settle() { rail.classList.remove('is-open', 'is-overlay'); menu.setAttribute('aria-expanded', 'false'); setRail(wide.matches && !compact() && kept() !== '0'); }
  if (rail) { settle(); wide.addEventListener('change', settle); }

  /* the account menu answers under its own name (.account-menu, rename map row 2, D-269); the screens wear it since their markup moved at
     step 8 (D-274), and no coloured screen wears .popover--account any more */
  function closePops(keep) { d.querySelectorAll('.popover__trigger[aria-expanded="true"], .account-menu__trigger[aria-expanded="true"]').forEach(function (t) { if (t !== keep) t.setAttribute('aria-expanded', 'false'); }); }
  /* the Select menu (.popover--select, D-238): an option is the choice, shown on the trigger with its flag; the list closes, the keyboard goes
     back to the trigger and the page hears "pick" with the value and its place in the list */
  function opts(p) { return [].slice.call(p.querySelectorAll('.popover__opt')); }
  function chosenOpt(p) { return p.querySelector('.popover__opt[aria-selected="true"]') || opts(p)[0]; }
  function pick(o) {
    var p = o.closest('.popover'), t = p.querySelector('.popover__trigger'), v = p.querySelector('.popover__val'), f = t.querySelector('.popover__flag'), of = o.querySelector('.popover__flag');
    opts(p).forEach(function (n) { n.setAttribute('aria-selected', String(n === o)); });
    if (v) v.textContent = o.textContent.trim(); if (f && of) f.className = of.className;
    t.setAttribute('aria-expanded', 'false'); t.focus();
    p.dispatchEvent(new CustomEvent('pick', { bubbles: true, detail: { value: o.textContent.trim(), index: opts(p).indexOf(o) } }));
  }
  function sound(b, on) { var w = on ? 'Sound on' : 'Sound off', s = b.querySelector('.rail__sr'), i = b.querySelector('.icon'), c = b.closest('[data-lbl]');
    b.setAttribute('aria-pressed', String(on)); if (s) s.textContent = w; if (c) c.setAttribute('data-lbl', w); if (i) { i.classList.toggle('icon--sound', on); i.classList.toggle('icon--mute', !on); } }
  function copy(b) { var t = b.querySelector('.popover__copy-t, .account-menu__copy-t'), v = (b.parentNode.querySelector('.popover__id-v, .account-menu__id-v') || {}).textContent || '';
    function said(w, ok) { t.textContent = w; b.classList.toggle('is-done', ok); b.classList.toggle('is-fail', !ok); clearTimeout(b._t); b._t = setTimeout(function () { t.textContent = 'Copy'; b.classList.remove('is-done', 'is-fail'); }, 2400); }
    try { navigator.clipboard.writeText(v.replace(/^ID\s+/, '')).then(function () { said('Copied', true); }, function () { said('Not copied, select it by hand', false); }); } catch (e) { said('Not copied, select it by hand', false); } }

  /* the ticker, D-235 as v4 has it (wireframes/_nav.js arrive, rare.js pace, idle.js slide): a new drop arrives at the front and the row
     slides one place to make room, the oldest leaving past the far edge, 24 kept, and more where the strip is wider than they are (D-359). The arrivals replay the sample rows oldest first, D-124, in
     runs of one to three close together (450 to 800ms), then a pause (1.6 to 3.8s); after four to six of them a held breath (2.6 to 3.5s)
     and one of the three rare drops in turn (template.ticker__rare), which keeps the strip to itself for 4.2 to 5.4s, founder of 1 Nov 2026:
     "4-5 ordinary ones, then one rare ... make the pace not quite so even". Nothing arrives while the strip is held, pointed at or
     holds focus. motion.js marks each arrival by its chance and lands a rare one */
  var ticker = shell && shell.querySelector('.ticker'), pause = ticker && ticker.querySelector('.ticker__pause'), run = ticker && ticker.querySelector('.ticker__run');
  // the control says what a press does, Pause or Resume, so it carries no pressed state as well (stage 07 step 7, D-254, audit N13)
  function hold(on) { ticker.classList.toggle('is-held', on); pause.removeAttribute('aria-pressed'); pause.textContent = on ? 'Resume' : 'Pause'; }
  /* a tile past the strip's clip cannot be seen, so it is not a tab stop: focus never lands where no ring can show (stage 07 step 7, D-254,
     audit N1, WCAG 2.4.11). Recounted after each arrival and on a resize */
  function reach() {
    if (!ticker || !run) return; var clip = (run.parentElement || run).getBoundingClientRect();
    [].forEach.call(run.querySelectorAll('a'), function (a) { var r = a.getBoundingClientRect(); if (r.right > clip.right + 1 || r.left < clip.left - 1) a.setAttribute('tabindex', '-1'); else a.removeAttribute('tabindex'); });
  }
  if (ticker && run) {
    var KEEP = 24, SAMPLE = [].slice.call(run.children).map(function (n) { return n.cloneNode(true); }), next = SAMPLE.length - 1;
    function past(l) { return !l || l.getBoundingClientRect().right >= (run.parentElement || run).getBoundingClientRect().right; }
    function fill() { for (var i = 0; SAMPLE.length && i < 60 && !past(run.lastElementChild); i++) run.appendChild(SAMPLE[run.children.length % SAMPLE.length].cloneNode(true)); } // on a wide screen the row reaches the strip's end from the first moment, D-359
    function fit() { fill(); reach(); }
    hold(reduce); fit(); addEventListener('resize', fit);
    var tpl = ticker.querySelector('template.ticker__rare'), RARE = tpl ? [].slice.call(tpl.content.children) : [];
    var left = 4 + Math.floor(Math.random() * 3), burst = 0, turn = 0;
    function between(a, b) { return a + Math.random() * (b - a); }
    function pace() {
      if (RARE.length && left === 0) { left = 4 + Math.floor(Math.random() * 3); burst = 0; return { li: RARE[turn++ % RARE.length].cloneNode(true), rare: true, wait: between(4200, 5400) }; }
      var li = SAMPLE[next].cloneNode(true); next = (next + SAMPLE.length - 1) % SAMPLE.length;
      if (!RARE.length) return { li: li, wait: 3000 };
      left--; if (burst <= 0) burst = 1 + Math.floor(Math.random() * 3); burst--;
      return { li: li, wait: left === 0 ? between(2600, 3500) : (burst > 0 ? between(450, 800) : between(1600, 3800)) };
    }
    function slide(li) { /* each card slides on its own translate, added, so two arrivals close together add up; cards past the far edge stay still */
      if (reduce || !li.animate) return;
      var w = li.offsetWidth + (parseFloat(getComputedStyle(run).columnGap) || 0), edge = (run.parentElement || run).getBoundingClientRect().right;
      var kf = [{ translate: (-w) + 'px 0' }, { translate: '0 0' }], rs = getComputedStyle(d.documentElement), ds = rs.getPropertyValue('--dur-slow').trim(), o = { duration: parseFloat(ds) * (/ms$/.test(ds) ? 1 : 1000) || 0, easing: rs.getPropertyValue('--ease-enter').trim() || 'ease', composite: 'add' }; /* the motion tokens, D-305 */
      [].forEach.call(run.children, function (c) { if (c.getBoundingClientRect().left - w > edge) return; try { c.animate(kf, o); } catch (e) { c.animate(kf, { duration: o.duration, easing: o.easing }); } });
    }
    function arrive() {
      var wait = 3000;
      if (SAMPLE.length && !(d.hidden || ticker.classList.contains('is-held') || ticker.matches(':hover') || ticker.contains(d.activeElement) || d.querySelector('.case-stage[data-phase]'))) { /* it stands still from the press on Open until the outcome is left (node 0.4, D-364) */
        var p = pace(), li = p.li, tile = li.querySelector('.feed-tile'), M = window.KitMotion;
        li.classList.add('is-new');
        li.addEventListener('animationend', function f(e) { if (e.target === li) { li.classList.remove('is-new'); li.removeEventListener('animationend', f); } });
        run.insertBefore(li, run.firstChild);
        while (run.children.length > KEEP && past(run.lastElementChild.previousElementSibling)) run.removeChild(run.lastElementChild);
        if (M) { M.mark(tile); if (p.rare) M.land(tile); }
        slide(li); wait = p.wait; setTimeout(reach, 450);
      }
      setTimeout(arrive, wait);
    }
    setTimeout(arrive, 3000);
  }

  /* the Daily ladder's one open control leads to the tier's own screen, its items and chances above the open (D-344); a limit in force refuses it here
     too, as any other open (D-329). A tier opened there reads Opened today on the ladder */
  function openTier(b) {
    var S = KitLimits.shut(), say0 = b.closest('.daily').querySelector('.daily__say');
    if (S) {
      if (say0) { say0.innerHTML = '<span class="note note--refuse">Not opened: opening cases is closed until ' + S.until + ' by the ' + S.name + ' you set. <a class="link" href="' + S.route + '">What is in force</a></span>'; say0.setAttribute('role', 'status'); KitAppear(say0); }
      return; }
    location.href = b.closest('.daily__tier').querySelector('.daily__go').href;
  }
  /* with a limit in force no page says what the person wagered today (node 1.0, 2.5 rule 2): the case screen's rule, on Home and the catalogue too (D-366) */
  if (account && LIVE && KitDaily.held()) d.querySelectorAll('.daily--acct .daily__box--money').forEach(function (b) { b.hidden = true; });
  /* the wager of the visit moves the ladder and the profile's figure (D-345) */
  d.querySelectorAll('.daily--acct').forEach(function (l) {
    var w = KitDaily.wagered, f = l.querySelector('.daily__box--money .daily__box-v'), open = l.querySelector('.is-live > .button'); if (!LIVE || w === 87.5) return; if (f) f.firstChild.nodeValue = KitMoney(w);
    l.querySelectorAll('.daily__tier.is-locked').forEach(function (t) { var c = t.querySelector('.daily__chip--locked'), m = c && c.querySelector('.daily__money'); if (!open || !m || parseFloat(m.childNodes[1].nodeValue.replace(/[^\d.]/g, '')) > w) return;
      var b = open.cloneNode(true); b.setAttribute('aria-label', 'Open case, ' + t.querySelector('.daily__go').firstChild.nodeValue); c.replaceWith(b); t.classList.remove('is-locked'); t.classList.add('is-live'); });
  });
  d.querySelectorAll('.daily--acct .daily__tier.is-live .daily__go').forEach(function (a) {
    if (!KitDaily.opened((/case=([a-z]+)/.exec(a.href) || [])[1])) return;
    var li = a.closest('.daily__tier'), chip = li.closest('.daily').querySelector('.daily__chip--opened'), b = li.querySelector('.button'); if (b && chip) b.replaceWith(chip.cloneNode(true)); li.classList.remove('is-live'); });

  /* a state a press brought fades in where it stands (base.css, .is-appearing, D-307); how: '' an answer, 'calm' nothing found, 'soft' saved */
  window.KitAppear = function (el, how) {
    if (!el) return;
    if (el.classList.contains('is-appearing')) return; /* it is appearing already, 200 to 300ms: its new words come with it */
    el.classList.add('is-appearing'); if (how) el.classList.add('is-appearing--' + how);
    function done(e) { if (e.target !== el || e.animationName !== 'state-appear') return; el.removeEventListener('animationend', done); el.removeEventListener('animationcancel', done); el.classList.remove('is-appearing', 'is-appearing--calm', 'is-appearing--soft'); }
    el.addEventListener('animationend', done); el.addEventListener('animationcancel', done);
  };

  /* the grade of an item in words, for a screen reader (D-366): sighted, it is the card's colour, and the look does not change. Read from the colour the card
     already wears, so the two never differ. samples.js, session.js and copy-picker.js ask again for the cards they add; stage.js takes the word for the outcome */
  var GRADE = { 1: 'Extraordinary', 2: 'Covert', 3: 'Classified', 4: 'Restricted', 5: 'Mil-Spec', 7: 'Consumer Grade' };
  window.KitGrade = function () {
    d.querySelectorAll('.item-card, .recent-drop, .withdraw-item').forEach(function (c) {
      var own = ['item-card', 'recent-drop', 'withdraw-item'].filter(function (k) { return c.classList.contains(k); })[0], n = (own !== 'recent-drop' ? /rarity-(\d)/.exec(c.style.getPropertyValue('--item-tier')) || [] : /recent-drop--r(\d)/.exec(c.className) || [])[1], at = c.querySelector('.' + own + '__s'), was = c.querySelector('[data-grade]');
      if (!at || !GRADE[n]) return; if (!was) { was = d.createElement('span'); was.className = own + '__sr'; was.setAttribute('data-grade', ''); at.after(was); }
      was.textContent = ', ' + GRADE[n] + ', '; });
  };
  KitGrade.word = function (n) { return GRADE[n] || ''; };
  KitGrade();

  /* a link into an account's own page, on a page a guest reads: Sign in, not someone's account (D-326) */
  if (!account && d.getElementById('signin-layer')) d.querySelectorAll('[data-account-link]').forEach(function (a) { a.setAttribute('data-layer', 'signin-layer'); });

  /* layers */
  var back = null;
  /* every sign in passes the country check, whichever control opened it (D-331, D-342): a page that draws its own check or its refusal shows that one,
     any other page gets the check here. passed says the check has just answered. The words: microcopy.md 2.1-16 */
  function checkLayer() { var g = d.getElementById('gate-layer'); if (g || !shell) return g;
    g = d.createElement('div'); g.className = 'dialog__layer'; g.id = 'gate-layer'; g.hidden = true; g.setAttribute('data-gate-next', 'signin-layer');
    g.innerHTML = '<div class="dialog dialog--plain" role="dialog" aria-modal="true" aria-label="Checking your country"><div class="dialog__body" tabindex="-1"><p class="dialog__wait" role="status">Checking whether we serve your country</p></div></div>';
    return d.body.appendChild(g); }
  /* a sign in lands on the page it was opened over with its address, the same case, round or filter (D-161, D-342): the link in the markup names the
     page's signed in version, the rest of the address is added here, read when the layer opens because a filter changes it */
  function landHere(l) { var q = location.search.slice(1).split('&').filter(function (x) { return x && !/^account(=|$)/.test(x); }).join('&');
    l.querySelectorAll('a[data-go]').forEach(function (a) { var h = a.getAttribute('data-land') || a.getAttribute('href'); a.setAttribute('data-land', h);
      a.setAttribute('href', h + (q ? (h.indexOf('?') < 0 ? '?' : '&') + q : '') + location.hash); }); }
  function openLayer(id, from, passed) { if (id === 'signin-layer' && !passed && d.getElementById(id) && checkLayer()) id = 'gate-layer';
    var l = d.getElementById(id); if (!l) return; if (id === 'signin-layer') landHere(l); back = from || d.activeElement; l.hidden = false; d.documentElement.classList.add('has-layer');
    var f = l.querySelector('.dialog__close, button, a[href], input') || l.querySelector('[tabindex="-1"]'); if (f) f.focus(); if (l.hasAttribute('data-gate-next')) gate(l); }
  function closeLayer(l) { l.hidden = true; d.documentElement.classList.remove('has-layer'); if (back && back.focus) back.focus(); back = null; }

  /* a layer drawn open on arrival (deposit-dialog, signin-dialog) is open as a press opens it: the page under it held, the keyboard on its close */
  var pinned = d.querySelector('.dialog__layer:not([hidden])');
  if (pinned) { if (pinned.id === 'signin-layer') landHere(pinned); d.documentElement.classList.add('has-layer'); var pf = pinned.querySelector('.dialog__close, button, a[href], input') || pinned.querySelector('[tabindex="-1"]'); if (pf) pf.focus({ preventScroll: true }); }
  /* the keyboard stays in an open layer, the modal contract of 0.1 section 6 as wireframes/_nav.js holds it (D-251): Tab walks the layer's
     own controls round and round, links and buttons too, which Safari's default Tab passes over; a script that holds its own layer first wins */
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || e.defaultPrevented) return;
    var l = d.querySelector('.dialog__layer:not([hidden])') || (rail && rail.classList.contains('is-open') ? rail : null); if (!l) return; /* the open drawer too, D-164; it had no hold, found by stage 10 step 3's Tab walk (D-289) */
    var f = [].slice.call(l.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])')).filter(function (x) { return !x.disabled && x.getClientRects().length; });
    if (!f.length) { e.preventDefault(); return; } /* the gate's check holds no control, D-317 */
    e.preventDefault(); var i = f.indexOf(d.activeElement);
    f[(i < 0 ? 0 : i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
  });

  /* Copy on a Copyable value that names no script of its own (data-copy): a sign in refused, its reference for support (D-251); the line
     under it says Copied, or what to do, microcopy R155 and R34 */
  d.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy] .copy-value__row button'); if (!b) return;
    var box = b.closest('.copy-value'), s = box.querySelector('.copy-value__said'), v = [].map.call(box.querySelectorAll('.copy-value__v'), function (x) { return x.title || x.textContent; }).join('\n'); /* a hash shown short is copied whole (D-366) */
    function said(t) { if (s) s.textContent = t; }
    try { navigator.clipboard.writeText(v).then(function () { said('Copied'); }, function () { said('Not copied, select it by hand'); }); }
    catch (x) { said('Not copied, select it by hand'); }
  });

  /* the File picker says what was chosen, D-319: one file by its name, more by their number; the native input announces it itself */
  d.addEventListener('change', function (e) {
    var i = e.target; if (!i.classList || !i.classList.contains('file__in')) return;
    var b = i.closest('.file'), n = i.files.length; b.classList.toggle('has-file', n > 0);
    b.querySelector('.file__name').textContent = !n ? 'No file chosen' : n === 1 ? i.files[0].name : n + ' files chosen';
  });

  /* the geo gate (node 2.1, D-317): a press that opens it waits for the check, and an open country passes on to the layer the gate names; a
     refusal is a page of its own, drawn open. Closed before the answer, nothing follows */
  var then = null; /* where the sign in page itself goes once the check has passed: it has no layer to open (D-342) */
  function gate(l) { var next = l.getAttribute('data-gate-next'), from = back, go = then; then = null; if (!next) return;
    setTimeout(function () { if (l.hidden) return; closeLayer(l); if (go) leave(go); else openLayer(next, from, true); }, 700); }

  /* COOKIE CONSENT (node 0.4, D-317): the region, its two forms and what is remembered, in one place for every page. A page that asks says which
     state it draws in body[data-cookie]; Cookie settings in the footer opens the purposes on any page. An answer given here is kept for the
     visit; a page's own state wins over it. It never holds the keyboard. Escape is not an answer: it closes the purposes only where one already stands (D-366) */
  var CK = { pending: { ask: 1 }, expired: { ask: 1, why: ['You answered this before and that answer has run out, so we are asking again. Nothing beyond the strictly necessary set has been stored since it ran out.', 'We ask again after 12 months.'] },
    nostore: { ask: 1, why: ['We could not save your last answer because this browser does not let the site store it, so we are asking again. Only the strictly necessary set runs meanwhile.'] },
    manage: {}, accepted: { a: true, m: true, at: '20 Aug 2026 at 14:02' }, rejected: { a: false, m: false, at: '20 Aug 2026 at 14:02' }, partial: { a: true, m: false, at: '20 Aug 2026 at 14:02' },
    changed: { a: false, m: false, at: '21 Aug 2026 at 09:12', changed: 1 } };
  var ck = null, ckBox = null, ckLive = null, ckFrom = null;
  function ckRead() { try { return JSON.parse(sessionStorage.getItem('cs2-cookie')); } catch (e) { return null; } }
  function ckBody(s, ask) {
    var policy = d.querySelector('.footer__link[href*="legal-cookie"]'), href = policy ? policy.getAttribute('href') : '#cookie-policy';
    var acts = '<div class="consent__acts"><button class="button button--ghost button--m button--tap" type="button" data-ck="all">Accept all</button><button class="button button--ghost button--m button--tap" type="button" data-ck="none">Reject all</button></div>';
    var link = '<a class="link link--tap" href="' + href + '">Cookie policy</a>';
    if (ask) return '<div class="consent__in"><div class="consent__t"><p class="consent__h" id="consent-h">Before we store anything on your device</p>' +
      (s.why || ['A few things are stored on your device to keep this site working. Beyond those we store nothing until you say so, and you can change your answer at any time from the foot of any page.']).map(function (t) { return '<p class="consent__p">' + t + '</p>'; }).join('') +
      '</div>' + acts + '<div class="consent__more"><button class="link link--tap" type="button" data-ck="manage">Manage purposes</button>' + link + '</div></div>';
    function row(k, n, t) { return '<li><label class="field--declare check"><input type="checkbox" data-ck-p="' + k + '"' + (s[k] === true ? ' checked' : '') + '><span class="consent__row"><b>' + n + '</b><span>' + t + '</span></span></label></li>'; }
    function kv(k, v) { return '<div class="kv kv--m"><span class="kv__k">' + k + '</span><span class="kv__v">' + v + '</span></div>'; }
    return '<div class="consent__in"><div class="consent__scroll" tabindex="0" role="group" aria-labelledby="consent-h"><p class="consent__h" id="consent-h">Choose what we may store</p>' +
      (s.changed ? '<p class="consent__p">Your new answer applies from the moment you save it. It does not undo what was collected while the old answer stood.</p>' : '') +
      '<ul class="consent__list"><li><div class="consent__fixed"><span class="consent__on">ON</span><span class="consent__row"><b>Strictly necessary</b><span>Signing you in, keeping you signed in, security, and remembering the answer you give here. <strong>Always on.</strong></span></span></div></li>' +
      row('a', 'Analytics', 'Counting how many people use each part of the site, so we can tell what is working. Nothing here identifies you to anyone outside this company.') + row('m', 'Marketing', 'Measuring whether an advert brought you here.') + '</ul>' +
      '<div class="consent__rec">' + (s.at ? kv('Your answer, as we have it', 'Analytics ' + (s.a ? 'on' : 'off') + ', marketing ' + (s.m ? 'on' : 'off')) + kv('Saved', s.at) + kv('Under', 'Cookie policy v1') :
        '<span class="kv kv--m"><span class="kv__k">Your answer, as we have it</span></span><p class="note">Nothing recorded yet. Until you answer, only the strictly necessary set is stored.</p>') + '</div></div>' +
      '<div class="consent__foot">' + acts + '<div class="consent__more"><button class="button button--ghost button--s" type="button" data-ck="save">Save my choices</button>' + (s.at ? '<button class="button button--ghost button--s" type="button" data-ck="close">Close</button>' : '') + link + '</div></div></div>';
  }
  function ckRoom() { d.documentElement.style.setProperty('--consent-room', (ckBox && !ckBox.hidden ? ckBox.offsetHeight : 0) + 'px'); }
  function ckDraw(ask) {
    if (!ckBox) { ckBox = d.createElement('section'); ckBox.setAttribute('aria-labelledby', 'consent-h'); d.body.insertBefore(ckBox, shell || d.body.firstChild); if (window.ResizeObserver) new ResizeObserver(ckRoom).observe(ckBox); }
    ckBox.className = 'consent' + (ask ? '' : ' consent--choose'); ckBox.innerHTML = ckBody(ck, ask); ckBox.hidden = false; ckRoom();
  }
  function ckOpen(from) { ckFrom = from; ck = ck || ckRead() || {}; ckDraw(false); KitAppear(ckBox); ckBox.querySelector('input').focus({ preventScroll: true }); }
  function ckAct(b) {
    var w = b.getAttribute('data-ck');
    if (w === 'manage') { ckOpen(null); return; }
    if (w === 'close') { ckShut(); return; }
    var on = function (k) { return w === 'all' || (w === 'save' && ckBox.querySelector('[data-ck-p="' + k + '"]').checked); };
    var kept = d.body.getAttribute('data-cookie') !== 'nostore'; ck = { a: on('a'), m: on('m'), at: 'just now' };
    try { if (kept) sessionStorage.setItem('cs2-cookie', JSON.stringify(ck)); } catch (e) { kept = false; }
    if (!kept) ck = {}; /* a browser that stores nothing is never told its answer was saved (D-318, audit) */
    ckLive.textContent = kept ? 'Your choice is saved. You can change it from Cookie settings at the foot of any page.' : 'This browser does not let the site store your choice, so we will ask again. Only the strictly necessary set runs meanwhile.';
    if (!kept) { /* and it is told so where it can be read, not only aloud (D-366) */
      ckBox.className = 'consent'; ckBox.innerHTML = '<div class="consent__in"><div class="consent__t"><p class="consent__h" id="consent-h">Your choice was not saved</p><p class="consent__p">This browser does not let the site store it, so we will ask again. Only the strictly necessary set runs meanwhile.</p></div><div class="consent__acts"><button class="button button--ghost button--m button--tap" type="button" data-ck="close">Close</button></div></div>';
      ckRoom(); KitAppear(ckBox); ckBox.querySelector('button').focus({ preventScroll: true }); return; }
    ckShut();
  }
  /* closed with nothing changed: only once an answer exists, so it is never a way around the question (D-366) */
  function ckShut() {
    ckBox.hidden = true; ckRoom();
    var to = ckFrom && ckFrom.isConnected ? ckFrom : d.querySelector('.shell__main'); if (to) { if (to !== ckFrom && !to.hasAttribute('tabindex')) to.tabIndex = -1; to.focus({ preventScroll: true }); } ckFrom = null; /* never to the top of the page (D-329) */
  }
  window.KitConsent = { html: function (state) { return ckBody(CK[state], CK[state].ask); } }; /* the stand draws every state from here, cookie-consent.html */
  if (shell) { ckLive = d.createElement('span'); ckLive.className = 'consent__sr'; ckLive.setAttribute('role', 'status'); d.body.appendChild(ckLive);
    var ckHere = CK[d.body.getAttribute('data-cookie')]; if (ckHere) { ck = ckHere; ckDraw(ck.ask); } }

  /* try again on a page that says the service is down (node 0.3, D-317): a press, never a loop; it says what it found and counts */
  d.querySelectorAll('[data-retry]').forEach(function (r) { var n = 0, say = r.querySelector('[role="status"]');
    r.querySelector('button').addEventListener('click', function () { n += 1;
      say.textContent = 'Asked again just now. Still unavailable, and it is still us. ' + (n === 1 ? '' : n + ' attempts from here so far. ') + 'Nothing is reloading on its own.'; }); });

  /* the way out to Steam and back (moment 39): the pressed act is busy and says where it goes, the line says the person comes back, a second press does
     nothing, and closing the layer stays here. It never waits without an end (signin.md 6.3): past its limit it says Steam is not answering. Here the
     trip is played, .9s; ?steam=down plays a Steam that does not answer, 3s, where the product waits 10; ?google=down, ?discord=down and ?x=down play
     the other three */
  function leave(go) {
    var s = go.closest('[data-signin]'), l = go.closest('.dialog__layer'), why = s.querySelector('.signin__why'), all = s.querySelectorAll('[data-go]');
    var who = go.textContent.trim().replace(/^Sign in with /, ''), was = go.innerHTML, by = who.toLowerCase(), down = new RegExp('[?&]' + by + '=down\\b').test(location.search);
    s.setAttribute('data-leaving', ''); go.style.width = go.offsetWidth + 'px'; go.setAttribute('aria-busy', 'true');
    go.innerHTML = '<span>' + (who === 'Steam' ? 'Opening Steam' : who) + '<span class="button__dots" aria-hidden="true"><i></i><i></i><i></i></span></span>';
    all.forEach(function (a) { a.setAttribute('aria-disabled', 'true'); });
    why.innerHTML = '<p class="note">You sign in on ' + (who === 'Steam' ? 'Steam' : who) + '\u2019s own page, then come back here.</p>'; KitAppear(why.firstChild);
    function stay() { s.removeAttribute('data-leaving'); go.style.width = ''; go.removeAttribute('aria-busy'); go.innerHTML = was; all.forEach(function (a) { a.removeAttribute('aria-disabled'); }); why.innerHTML = ''; removeEventListener('pageshow', back2); }
    function back2(e) { if (e.persisted) stay(); } addEventListener('pageshow', back2); /* Back from Steam finds the form as it was */
    setTimeout(function () { if (l && l.hidden) return stay(); location.href = down ? 'signin-steam-unavailable.html' + (by === 'steam' ? '' : '?by=' + by) : go.href; }, down ? 3000 : 900);
  }

  /* the two pages of a sign in that failed name the provider it was: Steam as written, another by ?by= (D-358). An account made with Google, Discord or X
     opens only with it, so this page asks to wait for that one and never sends its owner through another door */
  (function () {
    var by = { google: 'Google', discord: 'Discord', x: 'X' }[(/[?&]by=(\w+)/.exec(location.search) || [])[1]], n = d.querySelector('.signin__fail .notice'); if (!by || !n) return;
    var h = n.querySelector('.notice__h'), p = n.querySelector('.notice__p'), key = by.toLowerCase();
    d.title = d.title.replace('Steam', by); h.textContent = h.textContent.replace('Steam', by);
    if (/unavailable/.test(location.pathname)) {
      n.querySelector('.notice__mark .icon').className = 'icon icon--' + key;
      p.innerHTML = '<b>This is on ' + by + '\u2019s side.</b> An account made with ' + by + ' opens only with ' + by + ', so try again shortly. Everything public still works without an account.';
      n.querySelector('.notice__acts').innerHTML = '<a class="button button--primary button--m" href="signin.html">Try again</a><a class="button button--ghost button--m" href="catalogue.html">See the cases</a>';
    } else p.innerHTML = p.innerHTML.replace('Steam', by);
  })();

  /* the sign in declarations, D-58 */
  var whyN = 0;
  d.querySelectorAll('[data-signin]').forEach(function (s) {
    var rows = [].slice.call(s.querySelectorAll('.field--declare')), why = s.querySelector('.signin__why');
    var DONE = 'Both declarations made.', SAY = { both: '<b>Tick both to continue.</b> Neither declaration has been made yet.', terms: '<b>The agreement to the terms is still missing.</b>', age: '<b>The age declaration is still missing.</b>' };
    function miss() { return rows.map(function (r) { return !r.querySelector('input').checked; }); }
    function say(m) { why.innerHTML = '<p class="note note--refuse">' + (m[0] && m[1] ? SAY.both : m[0] ? SAY.terms : SAY.age) + '</p>'; }
    /* a declaration named as missing is marked invalid and points at the line that names it (stage 07 step 7, D-254, audit N8, WCAG 3.3.1) */
    function tie() { if (!why.id) why.id = 'signin-why-' + (++whyN); rows.forEach(function (r) { var i = r.querySelector('input');
      if (r.classList.contains('is-missing')) { i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', why.id); } else { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); } }); }
    tie();
    /* both made: the line says so, the grey's wireAuth and microcopy 2.4-19 (D-251); it was left empty since D-232 */
    rows.forEach(function (r) { r.querySelector('input').addEventListener('change', function () { if (this.checked) r.classList.remove('is-missing'); var m = miss(); if (!m[0] && !m[1]) why.innerHTML = '<p class="note">' + DONE + '</p>'; else if (why.innerHTML.indexOf(DONE) > -1) why.innerHTML = ''; else if (why.innerHTML) say(m); tie(); }); });
    s.addEventListener('click', function (e) {
      var go = e.target.closest('[data-go]'); if (!go) return; if (s.hasAttribute('data-leaving')) { e.preventDefault(); return; } var m = miss();
      if (!m[0] && !m[1]) { if (!s.closest('.dialog__layer') && checkLayer()) { e.preventDefault(); then = go; openLayer('gate-layer', go); return; }
        if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); leave(go); return; } e.preventDefault();
      rows.forEach(function (r, i) { if (m[i]) { r.classList.remove('is-missing'); void r.offsetWidth; r.classList.add('is-missing'); } });
      say(m); tie(); rows[m[0] ? 0 : 1].querySelector('input').focus({ preventScroll: true });
    });
  });

  /* THE RISK TIP TURNS (design/v4/case-tiles.js, never carried until stage 08 step 6, D-269 Q3): a case tile's band in words opens on the bolts'
     right; where that would run past the screen's column, as on the last tile of a row, it opens on their left (.case-tile__tip.is-left).
     Read each time the pointer arrives, so a resized window is read fresh */
  d.addEventListener('pointerover', function (e) {
    var r = e.target.closest && e.target.closest('.case-tile__risk'), tip = r && r.querySelector('.case-tile__tip'); if (!tip) return;
    var box = (r.closest('.shell__main') || d.documentElement).getBoundingClientRect(), edge = Math.min(box.right, d.documentElement.clientWidth) - 8;
    tip.classList.toggle('is-left', r.getBoundingClientRect().right + 10 + tip.offsetWidth > edge);
  });

  d.addEventListener('click', function (e) {
    var x = e.target.closest('[data-layer]'), lid = x && (!account && x.hasAttribute('data-account-only') ? 'signin-layer' : x.getAttribute('data-layer')); /* a layer for an account asks a guest to sign in first, D-237 */
    if (x && d.getElementById(lid)) { e.preventDefault(); var under = x.closest('.dialog__layer'); if (under) { var f0 = back; closeLayer(under); openLayer(lid, f0 || x, under.id === 'gate-layer'); } else openLayer(lid, x); return; }
    x = e.target.closest('.footer__social a[href="#"]'); if (x) { e.preventDefault(); /* no page of ours stands there yet: it says so and the screen stays where it is (D-366) */
      var sb = x.closest('.footer__social'), st = sb.parentNode.querySelector('[data-social-say]'); if (!st) { st = d.createElement('p'); st.className = 'note'; st.setAttribute('role', 'status'); st.setAttribute('data-social-say', ''); sb.after(st); }
      st.textContent = 'We have no page on ' + x.getAttribute('aria-label') + ' yet.'; KitAppear(st); return; }
    x = e.target.closest('.dialog [data-close]'); if (x) { closeLayer(x.closest('.dialog__layer')); return; } /* Not now, D-317 */
    x = e.target.closest('.consent [data-ck]'); if (x && ckBox && ckBox.contains(x)) { ckAct(x); return; }
    x = shell && e.target.closest('.footer__link--button'); if (x) { ckOpen(x); return; }
    x = e.target.closest('.dialog__layer'); if (x && (e.target === x || e.target.closest('.dialog__close'))) { closeLayer(x); return; }
    x = e.target.closest('.daily__tier.is-live > .button'); if (x) { openTier(x); return; }
    x = e.target.closest('.fav'); if (x) { if (!account) { openLayer('signin-layer', x); return; }
      var on = x.getAttribute('aria-pressed') !== 'true', c = x.querySelector('.case-tile__count, .fav__count'), nm = favName(x);
      if (nm && LIVE) { var F = favs(); F[nm] = on; try { sessionStorage.setItem('cs2-fav', JSON.stringify(F)); drawFavs(); return; } catch (err) {} }
      x.setAttribute('aria-pressed', String(on));
      if (c) { var n = parseInt(c.textContent.replace(/\D/g, ''), 10) || 0; c.textContent = String(n + (on ? 1 : -1)); } return; }
    /* a list opens on a page with no rail too, the kit's own pages among them (D-315) */
    x = rail && e.target.closest('.rail__toggle, .header__menu'); if (x) { setRail(!isOpen()); if (LIVE && wide.matches && !compact()) try { sessionStorage.setItem('cs2-rail', isOpen() ? '1' : '0'); } catch (err) {} return; }
    if (rail && e.target.closest('.rail__scrim')) { shut(); return; }
    x = e.target.closest('.popover--select .popover__opt'); if (x) { pick(x); return; }
    x = e.target.closest('.popover__trigger, .account-menu__trigger'); if (x) { closePops(x); var op = x.getAttribute('aria-expanded') !== 'true'; x.setAttribute('aria-expanded', String(op));
      if (op && x.parentNode.classList.contains('popover--select') && e.detail === 0) chosenOpt(x.parentNode).focus(); return; }
    x = e.target.closest('.popover__scrim, .popover__x, .account-menu__scrim, .account-menu__x'); if (x) { var t = x.closest('.popover, .account-menu').querySelector('.popover__trigger, .account-menu__trigger'); t.setAttribute('aria-expanded', 'false'); t.focus(); return; }
    x = e.target.closest('.popover__copy, .account-menu__copy'); if (x) { copy(x); return; }
    x = e.target.closest('.ticker__pause'); if (x) { hold(!ticker.classList.contains('is-held')); return; }
    x = e.target.closest('.rail__amb .button'); if (x) { var so = x.getAttribute('aria-pressed') !== 'true'; sound(x, so); if (LIVE) try { sessionStorage.setItem('cs2-sound', so ? '1' : '0'); } catch (err) {} return; }
    if (!e.target.closest('.popover__panel, .account-menu__panel')) closePops();
    if (rail && e.target.closest('.rail a[href]') && rail.classList.contains('is-open')) setRail(false);
  });
  d.addEventListener('keydown', function (e) {
    var sel = e.target.closest && e.target.closest('.popover--select');
    if (sel && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { /* the Select menu's list by the keyboard: down opens it at the choice, the arrows walk it */
      e.preventDefault(); var t = sel.querySelector('.popover__trigger'), all = opts(sel);
      if (t.getAttribute('aria-expanded') !== 'true') { closePops(t); t.setAttribute('aria-expanded', 'true'); chosenOpt(sel).focus(); return; }
      var i = all.indexOf(e.target); all[Math.max(0, Math.min(all.length - 1, i < 0 ? 0 : i + (e.key === 'ArrowDown' ? 1 : -1)))].focus(); return;
    }
    if (e.key !== 'Escape') return;
    var l = d.querySelector('.dialog__layer:not([hidden])'), open = d.querySelector('.popover__trigger[aria-expanded="true"], .account-menu__trigger[aria-expanded="true"]');
    if (open && (!l || l.contains(open))) { closePops(); open.focus(); return; } /* a list open inside a layer closes before the layer */
    if (l) { closeLayer(l); return; }
    if (ckBox && !ckBox.hidden && ck && ck.at && ckBox.classList.contains('consent--choose')) { ckShut(); return; }
    if (rail && (rail.classList.contains('is-open') || rail.classList.contains('is-overlay'))) shut();
  });

  /* a tabs row wider than its place opens on its current tab, not on its first: at 360 Settings, the fourth, stood outside the window (D-313) */
  d.querySelectorAll('.tabs').forEach(function (r) {
    var c = r.querySelector('[aria-current="page"], [aria-selected="true"]'); if (!c || r.scrollWidth <= r.clientWidth) return;
    r.scrollLeft += c.getBoundingClientRect().left - r.getBoundingClientRect().left - (r.clientWidth - c.offsetWidth) / 2;
  });
})();

/* the public profile switched off in Settings (node 5.11, D-93, D-350): its owner gets the hidden page, a stranger the one that says there is no page */
(function () {
  var f = location.pathname.split('/').pop(), u = (location.search.match(/[?&]u=([^&]*)/) || [])[1], off = false;
  try { off = sessionStorage.getItem('cs2-public') === '0' || sessionStorage.getItem('cs2-anon') === '1'; } catch (e) {} /* anonymous switches it off too (D-366) */
  if (off && f === 'player-owner.html') location.replace('player-hidden.html' + location.search);
  if (off && f === 'player.html' && (!u || u === 'nightjar_cs')) location.replace('player-gone.html' + (/[?&]account\b/.test(location.search) ? '?account' : ''));
})();
