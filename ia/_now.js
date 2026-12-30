/* ia/_now.js: the "As it is now" block of a node, read at load from docs/pages/<node>.md or docs/<node>.md, so the page and the
   file cannot part (D-363). A page holds <section id="now" data-node="case"></section> and nothing of the block's text.
   The block is the part between "## As it is now" and the next "## " or a line of three dashes. The rules of its form: ia/CLAUDE.md. */
(function () {
  var at = document.getElementById('now'); if (!at) return;
  var node = at.getAttribute('data-node'), src = at.getAttribute('data-src') || 'docs/pages/' + node + '.md';
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function code(all, t) {
    var page = /^[a-z0-9-]+\.html(\?[^\s]*)?$/.test(t);
    return page ? '<a href="../design/' + t + '"><code>' + t + '</code></a>' : '<code>' + t + '</code>';
  }
  function slug(s) { return 'now-' + s.split('. ')[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function inline(s) { return esc(s).replace(/`([^`]+)`/g, code).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
  function cells(l) { return l.trim().replace(/\\\|/g, '\u0001').replace(/^\||\|$/g, '').split('|').map(function (c) { return inline(c.trim().replace(/\u0001/g, '|')); }); }
  function render(md) {
    var out = '', L = md.split('\n'), i = 0;
    while (i < L.length) {
      var l = L[i];
      if (/^```mermaid/.test(l)) { /* a drawing: the page that holds one draws it on the event "now" */
        var d = ''; i++; while (i < L.length && !/^```/.test(L[i])) d += esc(L[i++]) + '\n'; i++;
        out += '<div class="diagram" tabindex="0"><pre class="mermaid">' + d + '</pre></div>'; continue;
      }
      if (/^\|/.test(l)) {
        out += '<div class="table-wrap" tabindex="0"><table><thead><tr><th>' + cells(l).join('</th><th>') + '</th></tr></thead><tbody>'; i += 2;
        while (i < L.length && /^\|/.test(L[i])) { out += '<tr><td>' + cells(L[i]).join('</td><td>') + '</td></tr>'; i++; }
        out += '</tbody></table></div>'; continue;
      }
      if (/^(- |\d+\. )/.test(l)) {
        var tag = /^- /.test(l) ? 'ul' : 'ol', re = tag === 'ul' ? /^- / : /^\d+\. /;
        out += '<' + tag + '>'; while (i < L.length && re.test(L[i])) { out += '<li>' + inline(L[i].replace(re, '')) + '</li>'; i++; } out += '</' + tag + '>'; continue;
      }
      if (/^### /.test(l)) out += '<h3 id="' + slug(l.slice(4)) + '">' + inline(l.slice(4)) + '</h3>'; else if (l.trim()) out += '<p>' + inline(l) + '</p>';
      i++;
    }
    return out;
  }
  function put(html) {
    at.innerHTML = '<div class="sec-head"><h2>As it is now</h2><p>Read from <a href="' + src + '"><code>ia/' + src + '</code></a>. Everything under this section is the record of how the node came to be.</p></div>' + html;
  }
  put('<p>The text is loading.</p>');
  fetch(src, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw r.status; return r.text(); }).then(function (t) {
    var m = /^## As it is now\s*\n([\s\S]*?)(?=^## |^---\s*$)/m.exec(t); if (!m) throw 0;
    put(render(m[1])); document.dispatchEvent(new Event('now')); if (location.hash) { var to = document.getElementById(location.hash.slice(1)); if (to) to.scrollIntoView(); }
  }).catch(function () { put('<p>The text did not load. Open the file above, or start the local server from README.</p>'); });
})();
