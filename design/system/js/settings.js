/* design/system/js/settings.js, stage 12, before batch 1 (D-313): Settings played, what wireframes/_nav.js does for node 5.11 (mountSettings,
   mountCountry, mountSwitches), on the system's classes.
   - A switch says what it did: its value line is one of the two sentences the row carries (data-on, data-off), D-130.
   - Sound is one setting with the rail's: either moves the other (D-136).
   - Save country keeps the country for Add funds and answers with the date; Save trade URL checks the link when it is offered, never at the exit: what is missing is named under the field
     and the field keeps the ring (D-58). Nothing saves without a press. Words: microcopy.md 5.11, R153, R154.
   - Save email keeps the address for the letter about a late withdrawal (D-354); its words are D354-11 to D354-17. */
(function () {
  var d = document, root = d.querySelector('[data-settings]');
  if (!root) return;
  var TODAY = 'Last changed 21\u00a0Aug\u00a02026';
  function stamp(b) { var s = b.parentNode.querySelector('[data-stamp]'); if (s) s.textContent = TODAY; }
  /* Make me anonymous is read by the best drops and the public result (samples.js, D-343) */
  var anon = root.querySelector('[data-anon]');
  if (anon) { try { anon.checked = sessionStorage.getItem('cs2-anon') === '1'; } catch (e) {}
    anon.addEventListener('change', function () { try { sessionStorage.setItem('cs2-anon', anon.checked ? '1' : '0'); } catch (e) {} }); }
  /* Make me anonymous switches the public profile off and says so (D-366): the person's own choice for it is kept underneath and comes back with the name */
  var pub = root.querySelector('[data-public]'), pubNote = root.querySelector('[data-public-note]'), pubWas = pubNote && pubNote.textContent;
  function hush(pressed) {
    var on = !!anon && anon.checked, own = true; try { own = sessionStorage.getItem('cs2-public') !== '0'; } catch (e) {}
    if (!pub) return; pub.checked = own && !on; pub.dispatchEvent(new Event('change'));
    if (pubNote) { pubNote.textContent = on ? 'Off while Make me anonymous is on. Turn that off first to show your profile.' : pubWas; pubNote.setAttribute('role', 'status'); pubNote.classList.toggle('note--hi', on && !!pressed); if (pressed && window.KitAppear) KitAppear(pubNote); }
  }
  /* Public profile and promotions are kept for the visit: the first decides which public page answers (kit.js), the second what Profile lists (profile.js), D-350 */
  [['[data-public]', 'cs2-public'], ['[data-promo]', 'cs2-promo']].forEach(function (p) {
    var i = root.querySelector(p[0]); if (!i) return;
    try { i.checked = sessionStorage.getItem(p[1]) !== '0'; } catch (e) {}
    i.addEventListener('change', function (e) { if (i === pub && !e.isTrusted) return; if (i === pub && anon && anon.checked) { hush(true); return; } try { sessionStorage.setItem(p[1], i.checked ? '1' : '0'); } catch (e) {} });
  });
  root.querySelectorAll('.switch > input').forEach(function (i) {
    var v = i.closest('.field').querySelector('[data-on]');
    function paint() { if (v) v.textContent = v.getAttribute(i.checked ? 'data-on' : 'data-off'); }
    i.addEventListener('change', paint); paint();
  });
  hush(); if (anon) anon.addEventListener('change', function () { hush(); });
  /* Link Steam (D-366): the way out to Steam and back, as a sign in goes; ?steam=down plays a Steam that does not answer. Linked, what is still missing is the trade URL */
  var link = root.querySelector('[data-link-steam]'), linkSay = root.querySelector('[data-steam-say]');
  if (link) link.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); if (link.hasAttribute('aria-busy')) return;
    var was = link.innerHTML, down = /[?&]steam=down\b/.test(location.search);
    link.style.minWidth = link.offsetWidth + 'px'; link.setAttribute('aria-busy', 'true'); link.innerHTML = '<span>Opening Steam<span class="button__dots" aria-hidden="true"><i></i><i></i><i></i></span></span>';
    function tell(t, bad) { linkSay.className = 'note' + (bad ? ' note--refuse' : ''); linkSay.textContent = t; linkSay.hidden = false; if (window.KitAppear) KitAppear(linkSay); }
    function stay() { link.removeAttribute('aria-busy'); link.style.minWidth = ''; link.innerHTML = was; }
    tell('You confirm on Steam\u2019s own page, then come back here.'); addEventListener('pageshow', function (p) { if (p.persisted) { stay(); linkSay.hidden = true; } });
    setTimeout(function () { if (!down) { location.href = link.href; return; } stay(); tell('Not linked: Steam is not answering right now, and that is on Steam\u2019s side. Try again shortly.', true); }, down ? 3000 : 900);
  });
  var snd = root.querySelector('[data-sound]'), rail = d.querySelector('.rail__amb .button[aria-pressed]');
  if (snd && rail) {
    var isOn = function () { return rail.getAttribute('aria-pressed') === 'true'; };
    if (snd.checked !== isOn()) { snd.checked = isOn(); snd.dispatchEvent(new Event('change')); }
    snd.addEventListener('change', function () { if (isOn() !== snd.checked) rail.click(); });
    new MutationObserver(function () { if (isOn() !== snd.checked) { snd.checked = isOn(); snd.dispatchEvent(new Event('change')); } }).observe(rail, { attributes: true, attributeFilter: ['aria-pressed'] });
  }
  /* Language: nine are offered and one is live (D-42), so a press on another leaves English chosen and the line beside it answers why */
  var lang = root.querySelector('[data-lang]');
  if (lang) root.addEventListener('click', function (e) {
    var o = e.target.closest('.popover__opt'); if (!o || !lang.contains(o) || o.getAttribute('aria-selected') === 'true') return;
    e.stopPropagation(); var n = lang.closest('.field').querySelector('.note'); n.classList.add('note--hi'); if (window.KitAppear) KitAppear(n, '');
  });
  var country = root.querySelector('[data-save-country]');
  if (country) {
    /* one country, two screens (D-143, D-174): what is saved here is what Add funds offers its methods for, and the other way round */
    var pick = country.closest('.set__group, section').querySelector('.popover--select'), opts = [].slice.call(pick.querySelectorAll('.popover__opt')), nameOf = function (o) { return o.textContent.trim(); };
    try { var was = sessionStorage.getItem('wf-country'), at = opts.filter(function (o) { return nameOf(o) === was; })[0]; if (at && at.getAttribute('aria-selected') !== 'true') at.click(); } catch (e) {}
    country.addEventListener('click', function () { var on = pick.querySelector('.popover__opt[aria-selected="true"]'); try { if (on) sessionStorage.setItem('wf-country', nameOf(on)); } catch (e) {} stamp(country); var t = country.parentNode.querySelector('[data-stamp]'); if (t) { t.setAttribute('role', 'status'); t.textContent = 'Saved. ' + TODAY; } });
  }

  /* the address for one letter, a late withdrawal (D-354): optional, so emptying a saved one removes it. Kept for the visit */
  var mail = root.querySelector('[data-mail]'), mailSave = root.querySelector('[data-save-mail]'), mailSay = root.querySelector('[data-mail-say]');
  if (mail && mailSave && mailSay) {
    var had = ''; try { had = sessionStorage.getItem('cs2-mail') || ''; } catch (e) {}
    mail.value = had;
    var mailLit = function () { var on = mail.value.trim() !== had; mailSave.classList.toggle('button--primary', on); mailSave.classList.toggle('button--ghost', !on); };
    var mailTell = function (text, bad) {
      mailSay.className = 'note ' + (bad ? 'note--refuse' : 'note--hi'); mailSay.textContent = text; mailSay.hidden = false;
      if (bad) { mail.setAttribute('aria-invalid', 'true'); mail.focus(); } else mail.removeAttribute('aria-invalid');
      if (window.KitAppear) KitAppear(mailSay, bad ? '' : 'soft');
    };
    mail.addEventListener('input', mailLit);
    mail.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); mailSave.click(); } });
    mailSave.addEventListener('click', function () {
      var v = mail.value.trim();
      if (!v && !had) { mailTell('Nothing to save yet: the field is empty.', true); return; }
      if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { mailTell('Not saved: this is not a whole email address. It looks like name@example.com.', true); return; }
      had = v; try { if (v) sessionStorage.setItem('cs2-mail', v); else sessionStorage.removeItem('cs2-mail'); } catch (e) {}
      mailTell(v ? 'Saved. We write here if a withdrawal is late.' : 'Removed. We no longer write to this address.'); mailLit();
    });
  }

  var save = root.querySelector('[data-save-url]'), url = root.querySelector('[data-url]'), say = root.querySelector('[data-url-say]');
  if (!save || !url || !say) return;
  /* what this page shows is what Send to Steam asks about: with no trade URL nothing is sent (D-333, D-342). A link refused is neither */
  /* the link saved in this visit is the one shown again (D-361) */
  if (url.value.trim() && url.getAttribute('aria-invalid') !== 'true') try { url.value = sessionStorage.getItem('cs2-trade-url') || url.value; } catch (e) {}
  function keep(v) { try { sessionStorage.setItem('cs2-trade', v); } catch (e) {} }
  if (d.querySelector('.shell') && url.getAttribute('aria-invalid') !== 'true') keep(url.value.trim() ? 'set' : 'none');
  function answer(text, bad) {
    say.className = 'note ' + (bad ? 'note--refuse' : 'note--hi'); say.textContent = text; say.hidden = false;
    if (bad) { url.setAttribute('aria-invalid', 'true'); url.focus(); } else url.removeAttribute('aria-invalid');
    if (window.KitAppear) KitAppear(say, bad ? '' : 'soft');
  }
  /* Save lights up once there is something to save (D-350); quiet, it still answers */
  var kept = url.value;
  function lit() { var on = url.value !== kept; save.classList.toggle('button--primary', on); save.classList.toggle('button--ghost', !on); }
  url.addEventListener('input', lit); lit();
  url.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); save.click(); } });
  save.addEventListener('click', function () {
    var v = url.value.trim(), miss = [];
    if (!v) { answer('Nothing to save yet. Until this is filled in, nothing can be sent to Steam.', true); return; }
    var path = v.indexOf('https://steamcommunity.com/tradeoffer/new/') === 0, who = /[?&]partner=\d+/.test(v), key = /[?&]token=[\w-]+/.test(v);
    if (!path) miss.push('It does not start with the Steam trade offer address');
    var no = [who ? '' : 'no partner number', key ? '' : 'no token'].filter(Boolean).join(' and ');
    if (no) miss.push((path ? 'It' : 'it') + ' has ' + no);
    if (miss.length) { answer('Not saved: Steam will not accept this link. ' + miss.join(', and ') + '. Get a fresh link from Steam and paste it whole.', true); return; }
    answer('Saved. Withdrawals go to this address.'); stamp(save); keep('set'); try { sessionStorage.setItem('cs2-trade-url', v); } catch (e) {} kept = url.value; lit();
    var stop = url.closest('section').querySelector('.notice--stopped'); if (stop) stop.hidden = true; /* it said nothing can be sent until this is set */
    /* a person sent here by a refused Send goes back to the items they chose */
    try { var was = JSON.parse(sessionStorage.getItem('wd-kept') || 'null'); if (was && /^withdraw[\w-]*\.html/.test(was.at)) { var a = d.createElement('a'); a.className = 'link'; a.href = was.at; a.textContent = 'Back to the items you chose'; say.append(' ', a); } } catch (e) {}
  });
})();
