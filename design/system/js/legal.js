/* design/system/js/legal.js, stage 12, before batch 4 (D-319): Legal and policy played, what wireframes/_nav.js does for node 0.9 (mountLegalCollapse,
   mountLegalVersion, mountLegalDoc), on the system's classes.
   - The contents and the version history are open in the markup, so the page reads without a script; where the page has one column they start shut.
   - The contents mark the clause being read (aria-current).
   - ?v= on an earlier version draws the version asked for; ?doc= on the unpublished state names its document. Dates are samples (D-124). */
(function () {
  var d = document, root = d.querySelector('[data-legal]');
  if (!root) return;
  var grid = root.querySelector('.doc'), narrow = grid && getComputedStyle(grid).gridTemplateColumns.split(' ').length < 2; /* legal.css decides the columns, this reads them */
  if (narrow) root.querySelectorAll('.doc-toc, .doc-hist').forEach(function (x) { x.open = false; });

  var links = [].slice.call(root.querySelectorAll('.doc-toc__a')), parts = links.map(function (a) { return d.getElementById(a.getAttribute('href').slice(1)); });
  var held = -1; /* a clause that was pressed stays marked until the person scrolls: a short clause near the end never reaches the top */
  function mark() {
    var line = (parseFloat(getComputedStyle(parts[0]).scrollMarginTop) || 0) + 8, at = 0;
    parts.forEach(function (p, i) { if (p && p.getBoundingClientRect().top <= line) at = i; });
    if (held > -1) at = held;
    links.forEach(function (a, i) { if (i === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  if (links.length) { var due = 0; addEventListener('scroll', function () { if (!due) due = requestAnimationFrame(function () { due = 0; mark(); }); }, { passive: true });
    links.forEach(function (a, i) { a.addEventListener('click', function () { held = i; mark(); }); });
    ['wheel', 'touchmove', 'keydown'].forEach(function (n) { addEventListener(n, function (e) { if (n !== 'keydown' || /Arrow|Page|Home|End| /.test(e.key)) held = -1; }, { passive: true }); }); mark(); }

  var V = { '3': ['4 Apr 2026', '2026-04-04', '4 Apr 2026', '2026-04-04', '1 Aug 2026'], '2': ['12 Jan 2026', '2026-01-12', '10 Jan 2026', '2026-01-10', '4 Apr 2026'], '1': ['3 Sep 2025', '2025-09-03', '3 Sep 2025', '2025-09-03', '12 Jan 2026'] };
  var v = (/[?&]v=(\d)/.exec(location.search) || [])[1], old = root.querySelector('[data-old]');
  if (old && V[v]) {
    var R = V[v], time = function (t, m) { return '<time datetime="' + m + '">' + t + '</time>'; };
    root.querySelector('[data-ver]').textContent = 'v' + v;
    root.querySelector('[data-eff]').innerHTML = time(R[0], R[1]);
    root.querySelector('[data-pub]').innerHTML = time(R[2], R[3]);
    old.innerHTML = '<strong>v' + v + '</strong> governed from ' + R[0] + ' until ' + R[4] + '. It is kept because a decision taken while it was in force is answered under it.';
    root.querySelectorAll('[data-v]').forEach(function (li) {
      var n = li.getAttribute('data-v'), a = li.querySelector('.doc-ver__a');
      a.innerHTML = n === v ? '<span class="note">You are reading it</span>' : '<a class="button button--ghost button--s" href="' + KitLink(n === '4' ? 'legal.html' : 'legal-superseded.html?v=' + n) + '">Read this version</a>';
    });
  }

  var docs = root.querySelectorAll('[data-doc]'), D = { privacy: 'Privacy policy', cookie: 'Cookie policy' };
  if (docs.length) {
    var k = (/[?&]doc=([a-z]+)/.exec(location.search) || [])[1]; if (k === 'refund') { location.replace(KitLink('legal-refund.html')); return; } if (!D[k]) k = 'privacy';
    root.querySelector('h1').textContent = D[k]; root.querySelector('.crumb [aria-current]').textContent = D[k]; d.title = d.title.replace(D.privacy, D[k]);
    docs.forEach(function (a) { a.hidden = a.getAttribute('data-doc') === k; });
  }
})();
