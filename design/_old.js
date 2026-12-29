/* design/_old.js, D-361: what an old version says of itself. /_nav.js loads it on the pages of design/v2-*, v3, v4 and archive and nowhere else.
 * Those pages draw themselves through wireframes/_nav.js, which went on growing after they were closed, so their links led to the grey pages and
 * Add funds opened a layer they have no look for. The pages stay as they were; this file adds two things over them:
 * 1. A line at the top: this is a record, and the way to the current product.
 * 2. A link to a grey page leads to the same screen of the current product, and Add funds goes to its page instead of opening the grey layer. */
(function () {
  if (document.querySelector('.old-note')) return;
  var ROOT = (window.NAV_BASE || '../../') + 'design/', signed = /[?&]account\b/.test(location.search) || /account/.test(location.pathname);
  /* a grey page whose coloured one has another address; every other name is the same in both folders */
  var OTHER = { 'index-account.html': 'index.html?account', 'case-account.html': 'case.html?account', 'case-account-2.html': 'case.html?account&count=2', 'case-account-5.html': 'case.html?account&count=5',
    'case-open.html': 'case.html?account', 'case-open-2.html': 'case.html?account&count=2', 'case-open-5.html': 'case.html?account&count=5',
    'case-outcome.html': 'case.html?account', 'case-outcome-2.html': 'case.html?account&count=2', 'case-outcome-5.html': 'case.html?account&count=5', 'legal-guest.html': 'legal.html', 'responsible-guest.html': 'responsible.html' };
  function twin(h) {
    var m = /(?:^|\/)wireframes\/([\w-]+\.html)(\?[^#]*)?(#.*)?$/.exec(h || ''); if (!m) return null;
    var to = OTHER[m[1]] || m[1], q = (m[2] || '').slice(1);
    if (signed && !/[?&]account\b/.test(to) && !/(^|&)account\b/.test(q)) to += (to.indexOf('?') < 0 ? '?' : '&') + 'account';
    return ROOT + to + (q ? (to.indexOf('?') < 0 ? '?' : '&') + q : '') + (m[3] || '');
  }
  function relink(root) { root.querySelectorAll('a[href*="wireframes/"]').forEach(function (a) { if (a.closest('#sidebar')) return; var t = twin(a.getAttribute('href')); if (t) a.setAttribute('href', t); }); }

  var note = document.createElement('p'); note.className = 'old-note';
  note.innerHTML = '<b>Old version, kept as a record.</b> ';
  var go = document.createElement('a'); go.href = ROOT + (/\/case\.html$/.test(location.pathname) ? 'case.html' : 'index.html') + (signed ? '?account' : ''); go.textContent = 'Open the current product'; note.appendChild(go);
  document.body.insertBefore(note, document.body.firstChild);

  relink(document);
  new MutationObserver(function () { relink(document); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  /* before the grey script hears the press, which would open its own layer over the page */
  window.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (a && /\/design\/deposit\.html/.test(a.href) && !a.closest('#sidebar')) e.stopImmediatePropagation();
  }, true);
})();
