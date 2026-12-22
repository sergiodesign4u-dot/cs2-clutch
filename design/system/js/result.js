/* design/system/js/result.js, stage 12, before batch 2 (D-315): Public result's one control of its own, Copy the link on the owner's view (node 7.1, block
   7). It copies the page's own address and says so under the acts, microcopy R155 and R34. Copy in the Proof block is kit.js's. */
(function () {
  var d = document;
  d.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy-link]'); if (!b) return;
    var s = b.closest('.result-own').querySelector('.result-own__say');
    function said(t) { if (s) { s.textContent = t; if (window.KitAppear) KitAppear(s, 'soft'); } }
    try { navigator.clipboard.writeText(new URL(b.getAttribute('data-copy-link'), location.href).href).then(function () { said('Copied'); }, function () { said('Not copied, select it by hand'); }); }
    catch (x) { said('Not copied, select it by hand'); }
  });
})();
