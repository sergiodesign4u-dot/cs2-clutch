/* design/kit/_tokens.js: the stand reads design/system/tokens.css and art.css themselves, stage 08 step 4, so a foundation page shows
 * what the files say today and never a copy. KitTokens.load() resolves to { prims, roles, art }:
 *   prims: [{ name, value, comment, section }]   the primitive :root block, in file order, the section a block comment opened
 *   roles: [{ name, dark, light, comment, lightComment, group }]   the semantic level and its [data-theme="light"] pair
 *   art:   [{ name, value, comment, section }]   art.css
 * And the measures the colour page needs: rgba(), contrast(), over(). A stand file: no screen of design/ loads it. */
(function () {
  /* The comments of tokens.css keep the founder's words as said and the origin labels of stage 06 in Ukrainian; a page shows them in English
   * (D-297, the founder's rule of 3 Nov 2026: no Russian or Ukrainian in what a page renders). Longest first; a quote that already carries its
   * English in brackets keeps one copy. */
  var EN = [
    ['кнопки везде сделать одинаковые ... большая средняя и маленькая', 'the same buttons everywhere ... large, medium and small'],
    ['более темний мне больше нравится как в футере давай поставим на главной в боковом меню', 'I like the darker one better, as in the footer; let\'s put it on the home page in the side menu'],
    ['карточки сделать меньше, сейчас они сильно много места занимают', 'make the cards smaller, they take up far too much space now'],
    ['на кнопках при ховери фон робити трохи світлишим', 'on the buttons, make the background a little lighter on hover'],
    ['нам би сделать скелето как сейчас кейси новие', 'we should make the skeleton like the new cases now'],
    ['черепа нам ни к чему, давай сделаем молнии', 'we have no use for skulls, let\'s make lightning bolts'],
    ['самый внутренний бордер сделаем градиентом', 'let\'s make the innermost border a gradient'],
    ['о вот это прикольно смотрится - берем', 'oh, this looks cool, we take it'],
    ['лайв фид в раза два меньше по высоте', 'the live feed about half as tall'],
    ['4 штуки: Low, Medium, High и Extreme', '4 of them: Low, Medium, High and Extreme'],
    ['просто иконку share поставим', 'just put a share icon'],
    ['одинаковые по закруглениям', 'the same rounding'],
    ['крестик становится красным', 'the cross turns red'],
    ['Q1 и Q2 как рекомендуешь', 'Q1 and Q2 as you recommend'],
    ['как рекомендуешь', 'as you recommend'],
    ['вот єтот берем', 'we take this one'],
    ['"1 а"', '"1 a"'],
    ['"да"', '"yes"'],
    [/r?[рР]ішення користувача/g, 'founder decision'],
    [/наявний\s+бренд/g, 'existing brand'],
    ['підібрано під характер', 'fitted to the character'],
    ['технічне рішення', 'technical decision'],
    ['атрибут', 'attribute'],
    ['структура', 'structure'],
    ['смак', 'taste']
  ];
  function en(t) {
    if (!t || !/[\u0400-\u04FF]/.test(t)) return t;
    EN.forEach(function (r) { t = typeof r[0] === 'string' ? t.split(r[0]).join(r[1]) : t.replace(r[0], r[1]); });
    return t.replace(/"([^"]+)" \(\1\)/g, '"$1"');
  }
  function scan(block) {
    var out = [], i = 0, n = block.length, section = '';
    while (i < n) {
      var c = block[i];
      if (/\s/.test(c)) { i++; continue; }
      if (block.substr(i, 2) === '/*') { var e = block.indexOf('*/', i + 2); if (e < 0) break; section = block.slice(i + 2, e).replace(/\s+/g, ' ').trim(); i = e + 2; continue; }
      if (block.substr(i, 2) !== '--') { i++; continue; }
      var colon = block.indexOf(':', i), name = block.slice(i, colon).trim(), j = colon + 1, depth = 0, q = '';
      for (; j < n; j++) {
        var ch = block[j];
        if (q) { if (ch === q) q = ''; continue; }
        if (ch === '"' || ch === "'") { q = ch; continue; }
        if (ch === '(') depth++; else if (ch === ')') depth--; else if (ch === ';' && depth === 0) break;
      }
      var value = block.slice(colon + 1, j).trim(), k = j + 1, comment = '';
      while (k < n && (block[k] === ' ' || block[k] === '\t')) k++;
      if (block.substr(k, 2) === '/*') { var ce = block.indexOf('*/', k + 2); comment = block.slice(k + 2, ce).replace(/\s+/g, ' ').trim(); k = ce + 2; }
      out.push({ name: name, value: value, comment: en(comment), section: en(section) });
      i = k;
    }
    return out;
  }
  function between(text, start, endMark) {
    var a = text.indexOf(start); if (a < 0) return '';
    a += start.length; var b = text.indexOf(endMark, a); return text.slice(a, b < 0 ? undefined : b);
  }
  function parseTokens(t) {
    var prims = scan(between(t, '/* ===== PRIMITIVE ===== */\n:root {', '\n}\n'));
    var semText = between(t, ':root, [data-theme="dark"] {', '\n}\n'), litText = between(t, '[data-theme="light"] {', '\n}\n');
    var sem = scan(semText), lit = scan(litText), L = {};
    lit.forEach(function (d) { L[d.name] = d; });
    var roles = sem.map(function (d) {
      var l = L[d.name] || {};
      return { name: d.name, dark: d.value.replace(/^var\(|\)$/g, ''), light: (l.value || '').replace(/^var\(|\)$/g, ''), comment: d.comment, lightComment: l.comment || '', group: d.section };
    });
    return { prims: prims, roles: roles };
  }
  function rgba(s) {
    var m = String(s).match(/rgba?\(([^)]+)\)/); if (!m) return null;
    var v = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat); return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1];
  }
  function lum(c) { var f = function (x) { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); }
  function over(c, bg) { var a = c[3]; return [a * c[0] + (1 - a) * bg[0], a * c[1] + (1 - a) * bg[1], a * c[2] + (1 - a) * bg[2], 1]; }
  function contrast(fg, bg) { var f = fg[3] < 1 ? over(fg, bg) : fg, a = lum(f), b = lum(bg); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }
  window.KitTokens = {
    load: function () {
      return Promise.all([fetch('../system/tokens.css').then(function (r) { return r.text(); }), fetch('../system/art.css').then(function (r) { return r.text(); })])
        .then(function (x) { var o = parseTokens(x[0]); o.art = scan(between(x[1], ':root {', '\n}')); return o; });
    },
    rgba: rgba, contrast: contrast, over: over,
    esc: function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); },
    surface: function (n) { return /^--text-/.test(n) ? 'ink' : /^--bg-/.test(n) ? 'fill' : /^--line-/.test(n) ? 'line' : /^--depth-/.test(n) ? 'depth' : ''; }
  };
})();
