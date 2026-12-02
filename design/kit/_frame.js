/* design/kit/_frame.js, stage 09 step 2 (D-282): a product screen shown live on a page of the stand, the way a pattern is seen.
 *
 *   <div class="kf" data-src="../fair.html" data-w="1440" data-h="620" data-fit="head" data-title="..."></div>
 *
 * A pattern is a placing in the column, so it cannot be drawn outside a screen: the frame loads the screen itself, at the width named by
 * data-w, scaled to the width of its box, inert (no focus, no press: the stand is read, the screen is not used here). data-fit="head"
 * cuts the frame 16px under the screen's .page-head. The design pipeline's panel is taken out with the room the screen keeps for it
 * (--nav-w, layout.css), so the frame shows the product as it ships; the stand's
 * theme is carried into the frame and follows the switch. Three seconds after load the screen's timers are cleared: the frame is a still,
 * so the live drops stop arriving and pulling their images. Keep frames to two or three a page: each screen is some 150 files, and at
 * seven frames the stand's checks (stand-walk.js waits for a quiet network) did not see the network go quiet, measured at D-282; a
 * head's look is shown by its own markup instead. KitFrame.on(box, fn) runs fn(doc, scale) once the screen has loaded and on every
 * resize, so a page can measure the screen and pin its parts. */
(function () {
  var all = [];
  function theme(doc) { if (!doc) return; var t = document.documentElement.getAttribute('data-theme'); if (t) doc.documentElement.setAttribute('data-theme', t); else doc.documentElement.removeAttribute('data-theme'); }
  function size(k) {
    var w = +k.box.dataset.w, s = Math.min(1, k.box.clientWidth / w);
    k.f.style.transform = 'scale(' + s + ')'; k.box.style.height = Math.round(k.h * s) + 'px'; k.s = s;
    if (k.ready) k.fns.forEach(function (fn) { fn(k.f.contentDocument, s); });
  }
  function make(box) {
    var w = +box.dataset.w, f = document.createElement('iframe'), k = { box: box, f: f, h: +box.dataset.h || 600, fns: [], ready: false };
    f.src = box.dataset.src; f.title = box.dataset.title || ''; f.width = w; f.height = k.h; f.tabIndex = -1;
    f.style.cssText = 'display:block;border:0;transform-origin:0 0;pointer-events:none';
    box.setAttribute('inert', ''); box.appendChild(f); box._kf = k; all.push(k); if (box._kfq) k.fns = box._kfq;
    f.addEventListener('load', function () {
      var d = f.contentDocument, st = d.createElement('style');
      st.textContent = ':root { --nav-w: 0px !important; } .nav-grip, .nav-toggle { display: none !important; } html { scrollbar-width: none; }';
      d.head.appendChild(st); theme(d); var sb = d.getElementById('sidebar'); if (sb) sb.remove(); // the screen as the product draws it: no pipeline panel, no room kept for it
      setTimeout(function () {
        if (box.dataset.fit === 'head') { var hd = d.querySelector('.page-head'); if (hd) { k.h = Math.ceil(hd.getBoundingClientRect().bottom + 16); f.height = k.h; } }
        k.ready = true; size(k);
      }, 400);
      // a still: once the screen has settled its timers are cleared, so the live drops stop arriving (the first comes about 10s in)
      setTimeout(function () { var w = d.defaultView, id = w.setTimeout(function () {}, 0); while (id > 0) { w.clearTimeout(id); w.clearInterval(id); id--; } }, 3000);
    });
    size(k);
  }
  window.KitFrame = { on: function (box, fn) { var k = box._kf; if (!k) { (box._kfq = box._kfq || []).push(fn); return; } k.fns.push(fn); if (k.ready) fn(k.f.contentDocument, k.s); } };
  function start() {
    document.querySelectorAll('.kf[data-src]').forEach(make);
    window.addEventListener('resize', function () { all.forEach(size); });
    new MutationObserver(function () { all.forEach(function (k) { theme(k.f.contentDocument); }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
