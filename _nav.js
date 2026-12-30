/* Root navigation registry and renderer.
   Single source of truth for the project roadmap. Every html page in the project
   renders its sidebar from this file and never inlines a roadmap of its own.

   Page contract:
     <link rel="stylesheet" href="<BASE>_nav.css">
     <aside id="sidebar"></aside>
     <script>window.NAV_BASE='../';</script>          depth to repo root ('' at root)
     <script>window.NAV_SECTIONS=[{id,label},...];</script>   optional, own sections
     <script>window.NAV_ACTIVE='research/research.html';</script>  optional, pages outside the registry
     <script>window.NAV_ACTIVE_LABEL='Node 2.1 Case';</script>     optional, how to name that sub-item
     <script src="<BASE>_nav.js"></script>

   Inner panels. A satellite whose NAV_ACTIVE is a hub with a registered sibling list
   does not render the roadmap at all. It renders an INNER panel: the siblings of that
   hub and nothing else, with the current one marked, its own sections nested under it,
   and two ways back, the hub itself and the roadmap in the brand block. One hub has an
   inner panel today: ia/structure.html, whose siblings are the detail-layer nodes
   registered in ia/_nav.js as window.IA_NAV.

   Why a replacement rather than a branch inside the roadmap: thirteen stages plus
   the thirty detail nodes in one panel is a list nobody scans. Standing inside the detail
   layer, the only list that helps is the detail layer. The registry stays in
   ia/_nav.js and is never copied here: this file reads it if it is present and falls
   back to the roadmap with a single satellite item if it is not.

   Three manual flags, and they are not the same question.
     done: true   the page is FINISHED. It drives the Next badge and the stage count.
     wip: true    on a stage: its work has begun; taken off when it closes. The Next badge reads WIP.
     live: true   the page EXISTS and is reachable, while the stage is still in work.
   done was carrying both meanings and the second one lost: a stage in progress had a
   hub, two built screens and no way in from anywhere else in the project. A reader
   who cannot open the thing cannot check it.
   active / Next / SOON / accordion / relative links are computed at render time. */

window.NAV = [
  { label: 'Foundation Research', pageLabel: 'Research', page: 'research/research.html', done: true },

  { label: 'User Research', children: [
      { label: 'Personas',   page: 'research/personas.html',   done: true },
      { label: 'JTBD',       page: 'research/jtbd.html',       done: true },
      { label: 'CJM As-Is',  page: 'research/cjm-as-is.html',  done: true  },
      { label: 'CJM To-Be',  page: 'research/cjm-to-be.html',  done: true  }
  ]},

  { label: 'Information Architecture (IA)', children: [
      { subhead: 'Base layer', items: [
          { label: 'Flows',       page: 'ia/flows.html',        done: true  },
          { label: 'Concept map', page: 'ia/concept-map.html',  done: true  }
      ]},
      { subhead: 'Detail layer', items: [
          { label: 'Sitemap',   page: 'ia/sitemap.html',   done: true  },
          { label: 'Structure', page: 'ia/structure.html', done: true  }
      ]}
  ]},

  { label: 'Wireframes',         pageLabel: 'Overview',  page: 'wireframes/overview.html', done: true },
  { label: 'Voice',              pageLabel: 'Voice',     page: 'voice/voice.html',         done: true },

  // Each Home in colour is registered under its version, the current one first, founder of 1 November 2026: "надо добавить концепты
  // v1-v4 какие есть и в текущем ... Concept v4 а в нем подпункты Home rare-drops cases". Every one was a satellite of concept.html before.
  { label: 'Concept', children: [ // stage 06 closed, 11 Nov 2026, D-222: wip off and every page in it done, which moves Next to UI + Visual
      { label: 'Directions', page: 'design/concept/directions.html', done: true },
      { label: 'Concept',    page: 'design/concept/concept.html',    done: true },
      // A page's parts sit under it, founder of 4 Nov 2026: "то что ми делали варианти блоки части хоум єто должно стать подпунтами Home, ее
      // часть, типа откріваем нажимаем на хоум и у нас появлется пункти". A leaf may carry parts: [...]; they show while the page or one of
      // its parts is open, and stay folded otherwise.
      { subhead: 'Concept v4', items: [
          { label: 'Home', pageLabel: 'Home v4', page: 'design/v4/index.html', done: true, parts: [
              { label: 'Rare drops',  pageLabel: 'Rare drops v4',      page: 'design/v4/rare-drops.html', done: true },
              { label: 'Case art',    pageLabel: 'Case art v4',        page: 'design/v4/cases-lab.html',  done: true },
              { label: 'Mode cards',  pageLabel: 'Mode cards v4',      page: 'design/v4/modes-lab.html',  done: true },
              { label: 'Side menu',   pageLabel: 'Side menu v4',       page: 'design/v4/rail-lab.html',   done: true },
              { label: 'Daily cases', pageLabel: 'Daily cases v4',     page: 'design/v4/daily-lab.html',  done: true },
              { label: 'Before you spend', pageLabel: 'Before you spend v4', page: 'design/v4/proof-lab.html', done: true },
              { label: 'What opening involves', pageLabel: 'What opening involves v4', page: 'design/v4/seo-lab.html', done: true },
              { label: 'Logo and coin', pageLabel: 'Logo and coin v4',  page: 'design/v4/brand-lab.html',  done: true },
              { label: 'Buttons',     pageLabel: 'Buttons v4',         page: 'design/v4/buttons-lab.html', done: true },
              { label: 'Case tile hover', pageLabel: 'Case tile hover v4', page: 'design/v4/tile-hover-lab.html', done: true },
              { label: 'Section headings', pageLabel: 'Section headings v4', page: 'design/v4/heading-lab.html', done: true },
              { label: 'Footer', pageLabel: 'Footer v4', page: 'design/v4/footer-lab.html', done: true },
              { label: 'Sign in', pageLabel: 'Sign in v4', page: 'design/v4/signin-lab.html', done: true },
              { label: 'Account', pageLabel: 'Account v4', page: 'design/v4/account-lab.html', done: true }
          ]},
          // The case page's parts are its blocks, as Home's are, founder of 4 Nov 2026: "я хотел что би ти сделал мне страници для например
          // первий єкран и варианти, потом страница с блоком Best drops и варианти". The open and the outcome are states of the page, not
          // blocks, and stand beside it ("я би делал би их верхним уровнем а не подуровнем кейса").
          { label: 'Case screen', pageLabel: 'Case screen v4', page: 'design/v4/case.html', done: true, parts: [
              { label: 'Competitors', pageLabel: 'Case pages, 8 competitors', page: 'design/v4/case-research.html', done: true },
              { label: 'Case block', pageLabel: 'Case block v4', page: 'design/v4/stage-lab.html', done: true },
              { label: 'Skin cards', pageLabel: 'Skin cards v4', page: 'design/v4/card-lab.html', done: true },
              { label: 'Rare skins', pageLabel: 'Rare skins in the band v4', page: 'design/v4/rare-lab.html', done: true },
              { label: 'Rare marks', pageLabel: 'Rare marks, live drops and cards v4', page: 'design/v4/rare-marks-lab.html', done: true },
              { label: 'Before you open', pageLabel: 'Before you open v4', page: 'design/v4/info-lab.html', done: true },
              { label: 'Best drops', pageLabel: 'Best drops v4', page: 'design/v4/drops-lab.html', done: true },
              { label: 'What is in this case', pageLabel: 'What is in this case v4', page: 'design/v4/table-lab.html', done: true },
              { label: 'What this case pays', pageLabel: 'What this case pays v4', page: 'design/v4/pays-lab.html', done: true },
              { label: 'Published against observed', pageLabel: 'Published against observed v4', page: 'design/v4/observed-lab.html', done: true },
              { label: 'How this case works', pageLabel: 'How this case works v4', page: 'design/v4/how-lab.html', done: true }
          ]},
          { label: 'Case opening', pageLabel: 'Case opening v4', page: 'design/v4/open-lab.html', done: true },
          { label: 'Case outcome', pageLabel: 'Case outcome v4', page: 'design/v4/win-lab.html', done: true },
          { label: 'My items head', pageLabel: 'My items head v4', page: 'design/v4/myitems-lab.html', done: true }
      ]},
      { subhead: 'Concept v3', items: [
          { label: 'Home',        pageLabel: 'Home v3',            page: 'design/v3/index.html',      done: true }
      ]},
      { subhead: 'Concept v2', items: [
          { label: 'Home, direction A', pageLabel: 'Home v2 A',    page: 'design/v2-a/index.html',    done: true },
          { label: 'Home, direction B', pageLabel: 'Home v2 B',    page: 'design/v2-b/index.html',    done: true },
          { label: 'Home, direction C', pageLabel: 'Home v2 C',    page: 'design/v2-c/index.html',    done: true }
      ]},
      { subhead: 'Concept v1', items: [
          { label: 'Home',           pageLabel: 'Home v1',           page: 'design/archive/index-d2.html',       done: true },
          { label: 'Home, signed in', pageLabel: 'Home v1 signed in', page: 'design/archive/index-account-d2.html', done: true }
      ]}
  ]},

  { label: 'UI + Visual',        pageLabel: 'Overview',  page: 'design/overview.html',     done: true, live: true }, // stage 07 begun 12 Nov 2026 with the fold of v4's values, D-224; its hub exists since D-225; closed 25 Nov 2026, D-254 and D-255: wip off and done, which moves Next to Tokens + Components
  // Stages 08 to 11 lead into one room, the stand design/kit/, so they are one group of four (course CLAUDE.md, "Design System").
  // wip sits on the group from stage 08 step 1, 26 Nov 2026, D-258, and stage 11 step 6 took it off, 22 Dec 2026, D-311; done goes on each child when its page exists.
  { label: 'Design System', children: [
      { label: 'Tokens + Components', page: 'design/kit/overview.html',   done: true }, // the stand's hub exists since stage 08 step 4
      { label: 'System guide',        page: 'design/kit/why.html',        done: true }, // stage 09 step 3, D-283: the page exists
      { label: 'Responsive',          page: 'design/kit/responsive.html', done: true }, // stage 10 step 2, D-288: the page exists
      { label: 'Animation',           page: 'design/kit/motion.html',     done: true }  // stage 11 step 2, D-299: the page exists; stage 11 closed 22 Dec 2026, D-311
  ]},
  { label: 'Rollout',            pageLabel: 'Home',      page: 'design/index.html',        done: true }, // stage 12 begun 22 Dec 2026; the product's home is its page since step 6, D-325; closed 23 Dec 2026, D-328
  { label: 'Handoff',            page: 'handoff/handoff.html',     done: true } // stage 13 begun and closed 23 Dec 2026, D-340
];

(function () {

  // KEEP THE LIST WHERE THE READER LEFT IT, D-53. Every navigation reset this panel to
  // the top, so walking a set of states meant scrolling back to the row you were on,
  // every time, and the selected row was usually off screen when the page arrived.
  // TWO PARTS AND THEY ARE NOT THE SAME PART. Restoring the scroll offset is what keeps
  // a person in the place they were reading. Bringing the current row into view is what
  // handles the arrival that did not come from this panel: a link inside the page, a
  // flow step, a typed address. The offset is restored first and the row is only pulled
  // into view if it is not already visible, so the common case does not move at all.
  // FIRST BY PRIORITY, NOT FIRST IN DOCUMENT ORDER, and the difference cost an hour.
  // A comma selector returns whichever match appears earliest in the document, so
  // ".nav-subitem.is-current, .nav-home.is-current" returned the row in the roadmap list at the top, which is always visible, so the reveal never had
  // anything to do. The row a person is actually looking at is the one in the cluster
  // outline further down.
  function firstOf(root, sels) {
    for (var i = 0; i < sels.length; i++) {
      var hit = root.querySelector(sels[i]);
      if (hit) return hit;
    }
    return null;
  }

  function keepScroll(box, key, current) {
    if (!box) return;
    var mine = false, settled = false;
    function place() {
      if (settled) return;
      mine = true;
      try {
        var saved = sessionStorage.getItem(key);
        if (saved !== null) box.scrollTop = parseFloat(saved) || 0;
      } catch (e) { /* private mode has no storage and this is not worth failing over */ }
      if (current) {
        var b = box.getBoundingClientRect(), c = current.getBoundingClientRect();
        if (c.top < b.top + 8 || c.bottom > b.bottom - 8) {
          box.scrollTop += (c.top - b.top) - (b.height / 2) + (c.height / 2);
        }
      }
      setTimeout(function () { mine = false; }, 0);
    }
    // PLACED MORE THAN ONCE, AND THAT IS THE WHOLE OF THE SECOND ATTEMPT'S FAILURE.
    // Measured at render time the current row sat at y=675 in an 800px panel, so it
    // looked visible and nothing moved. The rows are two lines once the real type is
    // applied: the same row ends up at y=1694 in a panel 2209 tall. THE FIRST
    // MEASUREMENT WAS HONEST AND EARLY, WHICH IS THE SAME AS WRONG. It runs again on the
    // next frame, on load and when the fonts resolve, and stops the moment a person
    // scrolls it themselves.
    place();
    requestAnimationFrame(place);
    window.addEventListener('load', place);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(place); }
    var t = 0;
    box.addEventListener('scroll', function () {
      if (!mine) settled = true;
      clearTimeout(t);
      t = setTimeout(function () {
        try { sessionStorage.setItem(key, String(box.scrollTop)); } catch (e) {}
      }, 80);
    });
  }

  var host = document.getElementById('sidebar');
  if (!host) return;

  var BASE = typeof window.NAV_BASE === 'string' ? window.NAV_BASE : '';
  var REG = window.NAV;

  function leavesOf(stage) {
    if (stage.children) {
      var out = [];
      stage.children.forEach(function (c) {
        (c.items || [c]).forEach(function (i) { out.push(i); (i.parts || []).forEach(function (p) { out.push(p); }); });
      });
      return out;
    }
    return stage.page ? [stage] : [];
  }

  function currentPath() {
    if (window.NAV_ACTIVE) return window.NAV_ACTIVE;
    var depth = (BASE.match(/\.\.\//g) || []).length + 1;
    var p = location.pathname;
    if (p.charAt(p.length - 1) === '/') { p += 'index.html'; }
    var parts = p.split('/').filter(Boolean);
    return parts.slice(Math.max(0, parts.length - depth)).join('/');
  }

  var active = currentPath();
  var isSatellite = !!window.NAV_ACTIVE;

  // Next is computed by STAGE, not by page: the first stage that is not fully done.
  var nextIdx = -1;
  var meta = REG.map(function (s, i) {
    var lv = leavesOf(s);
    var doneCount = lv.filter(function (l) { return l.done; }).length;
    var complete = lv.length > 0 && doneCount === lv.length && !s.wip; // a stage in work is not complete, whatever its pages say
    var owns = lv.some(function (l) { return l.page === active; });
    if (!complete && nextIdx === -1) { nextIdx = i; }
    return { leaves: lv, doneCount: doneCount, complete: complete, owns: owns };
  });

  // Reachable is not the same as finished. A stage in work whose hub exists is linked,
  // and it still counts as incomplete for the Next badge.
  function reachable(leaf) { return !!(leaf.done || leaf.live); }

  function firstReachable(lv) {
    for (var i = 0; i < lv.length; i++) { if (reachable(lv[i])) return lv[i]; }
    return null;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function link(cls, leaf, label) {
    var a = el('a', cls, label || leaf.label);
    a.href = BASE + leaf.page;
    return a;
  }

  function badge(kind, text) {
    return el('span', 'nav-badge nav-badge-' + kind, text);
  }
  // A stage marked wip is the Next stage with its work begun: the badge says so, and Next does not move.
  function nextBadge(stage) { return stage.wip ? badge('wip', 'WIP') : badge('next', 'Next'); }

  function sectionsBlock() {
    var secs = window.NAV_SECTIONS;
    if (!secs || !secs.length) return null;
    var wrap = el('div', 'nav-sections');
    secs.forEach(function (s) {
      var a = el('a', 'nav-section', s.label);
      a.href = '#' + s.id;
      a.setAttribute('data-section', s.id);
      wrap.appendChild(a);
    });
    return wrap;
  }

  // The current file on disk, which is what tells a satellite which sibling it is.
  // NAV_ACTIVE points at the hub, so it cannot answer this and must not be used for it.
  function currentFile() {
    var p = location.pathname;
    return p.substring(p.lastIndexOf('/') + 1) || 'index.html';
  }

  // Sibling lists, keyed by the hub the satellite declares. One entry today.
  var SIBLINGS = {
    // The wireframes hub. onHub means the list also renders on the hub page itself,
    // where the roadmap sidebar otherwise offers no way into a screen at all.
    // Only BUILT pages are listed: sixty three dim rows in a sidebar is the wall the
    // accordion rule exists to prevent, and the coverage map in the content already
    // answers "what is still owed".
    'wireframes/overview.html': {
      dir: 'wireframes/',
      back: 'All screens, the hub',
      title: 'Built screens',
      onHub: true,
      registry: function () { return window.WF_NAV && window.WF_NAV.screens; },
      rows: function () {
        var out = [];
        (window.WF_NAV.screens || []).forEach(function (sc) {
          var pages = [{ label: sc.base, file: sc.file, status: sc.status, isBase: true }]
            .concat(sc.states || []);
          pages.forEach(function (p) {
            if (p.status !== 'built') return;
            // ONE NAMING SCHEME, D-46. This list used to print sc.node for every page
            // and fold the state's own name into "Case screen, <state>" after stripping
            // the code out of its label, while the sidebar on the screens themselves
            // printed 3.4 through 3.7 for the same pages. Two renderers, two answers,
            // one set of files. Both read the same two fields now: the state's own node
            // code where it has one, the host's where it does not, and the state's own
            // label untouched.
            out.push({ node: p.node || sc.node, label: p.label, file: p.file, done: true });
          });
        });
        return out;
      }
    },
    // The colour hub, D-225, founder of 12 Nov 2026: Visual in the side menu works as the wireframes
    // do. Every coloured screen declares NAV_ACTIVE = this hub, so its sidebar is the hub's own list:
    // a head per screen, its states as addresses, the grey original, and the way back to the hub.
    // The list is design/_nav.js's; a state is an address, so the current row is matched by it.
    'design/overview.html': {
      dir: 'design/',
      back: 'All screens in colour, the hub',
      title: 'Screens in colour',
      onHub: true,
      registry: function () { return window.DESIGN_NAV && window.DESIGN_NAV.screens; },
      rows: function () { return window.DESIGN_NAV.rows(); },
      isCurrent: function (n, rows) { return window.DESIGN_NAV.isCurrent(n, rows); }
    },
    'ia/structure.html': {
      dir: 'ia/',
      back: 'Structure, the chip index',
      title: 'Detail layer nodes',
      registry: function () { return window.IA_NAV; },
      groups: [
        { key: 'global', title: 'Global elements' },
        { key: 'pages',  title: 'Pages' }
      ]
    }
  };

  function siblingBlock(hub) {
    var cfg = SIBLINGS[hub];
    if (!cfg) return null;
    var reg = cfg.registry();
    if (!reg || !reg.length) return null;

    var cur = currentFile();
    var wrap = el('div', 'nav-siblings');
    var matched = false;

    // Flat form: the config supplies its own rows, already normalised.
    if (cfg.rows) {
      var flat = cfg.rows();
      if (!flat.length) return null;
      flat.forEach(function (n) {
        // a head row names a group of rows, design/_nav.js's screens; it links nowhere
        if (n.head) { wrap.appendChild(el('div', 'nav-siblings-head', n.head)); return; }
        var isCur = cfg.isCurrent ? cfg.isCurrent(n, flat) : n.file === cur;
        if (isCur) matched = true;
        var row = el('a', 'nav-sibling' + (isCur ? ' is-current' : ''));
        row.href = BASE + cfg.dir + n.file;
        if (isCur) row.setAttribute('aria-current', 'page');
        row.appendChild(el('span', 'nav-sibling-n', n.node));
        row.appendChild(el('span', 'nav-sibling-l', n.label));
        wrap.appendChild(row);
      });
      return wrap;
    }
    cfg.groups.forEach(function (g) {
      var rows = reg.filter(function (n) { return n.group === g.key; });
      if (!rows.length) return;
      wrap.appendChild(el('div', 'nav-siblings-head', g.title));
      rows.forEach(function (n) {
        var isCur = n.file === cur;
        if (isCur) matched = true;
        var row;
        if (n.done) {
          row = el('a', 'nav-sibling' + (isCur ? ' is-current' : ''));
          row.href = BASE + cfg.dir + n.file;
          if (isCur) row.setAttribute('aria-current', 'page');
        } else {
          row = el('span', 'nav-sibling is-soon');
        }
        row.appendChild(el('span', 'nav-sibling-n', n.node));
        row.appendChild(el('span', 'nav-sibling-l', n.label));
        wrap.appendChild(row);
        if (isCur) {
          var sb = sectionsBlock();
          if (sb) wrap.appendChild(sb);
        }
      });
    });

    // A satellite of the hub that is not one of its siblings, a critique page for one,
    // still gets the list. It names itself above it rather than disappearing from it.
    if (!matched) {
      var own = el('div', 'nav-siblings-own');
      own.appendChild(satelliteItem());
      var sbOwn = sectionsBlock();
      if (sbOwn) own.appendChild(sbOwn);
      wrap.insertBefore(own, wrap.firstChild);
    }
    return wrap;
  }

  function satelliteItem() {
    var a = el('a', 'nav-subitem nav-link is-current', window.NAV_ACTIVE_LABEL || document.title);
    a.href = '#';
    a.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo(0, 0); });
    return a;
  }

  // An old version of the product says so and leads to the current one, D-361.
  if (/\/design\/(v\d[\w-]*|archive)\//.test(location.pathname)) {
    var old = document.createElement('script'); old.src = BASE + 'design/_old.js'; document.body.appendChild(old);
  }

  var root = el('div', 'nav-roadmap');

  var brand = el('div', 'nav-brand');
  brand.appendChild(el('strong', null, 'CS2 Clutch'));
  brand.appendChild(el('span', null, 'Product design pipeline'));
  // Root level pages: they belong to no stage and are reachable from every page.
  [
    { label: 'Project roadmap', page: 'index.html' },
    { label: 'What comes next', page: 'docs/roadmap.html' },
    { label: 'Decision records', page: 'docs/decisions.html' }
  ].forEach(function (r) {
    var a = el('a', 'nav-home' + (r.page === active && !isSatellite ? ' is-current' : ''), r.label);
    a.href = BASE + r.page;
    brand.appendChild(a);
  });
  root.appendChild(brand);

  // INNER PANEL. Standing inside a hub's world, the roadmap is not what helps.
  // The panel replaces it with that hub's own list and two ways back out: the hub
  // itself, and the roadmap link that is already in the brand block above.
  var innerCfg = isSatellite ? SIBLINGS[active] : null;
  var innerList = innerCfg ? siblingBlock(active) : null;
  if (innerList) {
    root.className = 'nav-roadmap nav-inner';

    var back = el('a', 'nav-inner-back', innerCfg.back);
    back.href = BASE + active;
    root.appendChild(back);

    if (innerCfg.title) root.appendChild(el('div', 'nav-inner-title', innerCfg.title));
    root.appendChild(innerList);
    host.appendChild(root);
    mountChrome();
    return;
  }

  // A page outside the roadmap still shows its own sections, at root level.
  if (!meta.some(function (m) { return m.owns; })) {
    var sbRoot = sectionsBlock();
    if (sbRoot) root.appendChild(sbRoot);
  }

  REG.forEach(function (stage, i) {
    var m = meta[i];
    var cls = 'nav-item';
    if (m.owns) cls += ' is-active';
    if (m.complete) cls += ' is-done';
    else if (m.doneCount > 0) cls += ' is-partial';
    else if (i !== nextIdx) cls += ' is-soon';
    // A stage you can actually open reads as open. A link that is styled like a
    // disabled item is a link nobody clicks, which is the same defect as no link.
    if (i === nextIdx && m.leaves.some(reachable)) cls += ' is-live';

    var item = el('div', cls);
    var head;

    // Collapsed: every stage that is not the one we are standing on.
    if (!m.owns) {
      var target = firstReachable(m.leaves);
      if (target) {
        head = link('nav-top nav-link', target, stage.label);
      } else {
        head = el('span', 'nav-top', stage.label);
      }
      // A group folded to one row shows its progress as a count, or folding hides it (course CLAUDE.md, "Design System" group).
      if (stage.children) head.appendChild(el('span', 'nav-count', ' ' + m.doneCount + '/' + m.leaves.length));
      item.appendChild(head);
      if (i === nextIdx) item.appendChild(nextBadge(stage));
      else if (!m.complete) item.appendChild(badge('soon', 'SOON'));
      root.appendChild(item);
      return;
    }

    // Expanded: the active stage only.
    var isGroup = !!stage.children;
    if (isGroup) {
      head = el('span', 'nav-top', stage.label);
      head.appendChild(el('span', 'nav-count', ' ' + m.doneCount + '/' + m.leaves.length));
      item.appendChild(head);
      if (i === nextIdx) item.appendChild(nextBadge(stage));

      var sub = el('div', 'nav-sub');
      stage.children.forEach(function (c) {
        if (c.items) {
          sub.appendChild(el('div', 'nav-subhead', c.subhead));
          c.items.forEach(function (leaf) { sub.appendChild(leafRow(leaf)); });
        } else {
          sub.appendChild(leafRow(c));
        }
      });
      item.appendChild(sub);
    } else {
      head = link('nav-top nav-link' + (isSatellite ? '' : ' is-current'), stage, stage.label);
      item.appendChild(head);
      if (i === nextIdx) item.appendChild(nextBadge(stage));
      if (isSatellite) {
        var sub2 = el('div', 'nav-sub');
        sub2.appendChild(satelliteItem());
        var sb = sectionsBlock();
        if (sb) sub2.appendChild(sb);
        item.appendChild(sub2);
      } else {
        var sb2 = sectionsBlock();
        if (sb2) item.appendChild(sb2);
        // A hub that declares onHub shows its own list here, because the roadmap
        // sidebar otherwise offers no route into anything the hub is a hub for.
        var hub = SIBLINGS[active];
        if (hub && hub.onHub) {
          var hubList = siblingBlock(active);
          if (hubList) {
            var wrapHub = el('div', 'nav-sub');
            if (hub.title) wrapHub.appendChild(el('div', 'nav-subhead', hub.title));
            wrapHub.appendChild(hubList);
            item.appendChild(wrapHub);
          }
        }
      }
    }
    root.appendChild(item);

    function leafRow(leaf) {
      var frag = document.createDocumentFragment();
      var current = leaf.page === active;
      var row;
      if (reachable(leaf) || current) {
        row = link('nav-subitem nav-link' + (current && !isSatellite ? ' is-current' : ''), leaf);
      } else {
        row = el('span', 'nav-subitem is-soon', leaf.label);
        row.appendChild(badge('soon', 'SOON'));
      }
      frag.appendChild(row);
      if (current) {
        if (isSatellite) frag.appendChild(satelliteItem());
        var sb3 = sectionsBlock();
        if (sb3) frag.appendChild(sb3);
      }
      // a page's parts unfold under it while the page or one of them is open
      var parts = leaf.parts || [];
      if (parts.length) {
        var open = current || parts.some(function (p) { return p.page === active; });
        row.classList.add('has-parts');
        if (open) row.classList.add('is-open');
        if (open) {
          var box = el('div', 'nav-parts');
          parts.forEach(function (p) { box.appendChild(leafRow(p)); });
          frag.appendChild(box);
        }
      }
      return frag;
    }
  });

  host.appendChild(root);
  mountChrome();

  // The off-canvas toggle and the section observer are the same on every panel, so
  // they live in one function that both the inner panel and the roadmap call once.
  function mountChrome() {
  // From 900px the panel can be put away, founder of 1 November 2026: "хочу чтобы панель скрывалась ... полосочку между боковой
  // панелью и сайтом с тремя кружками ... нажимаешь и панель скрывается, потом нажимаешь обратно и появляется". A grip with three
  // dots sits on the seam; hidden, the panel slides out, --nav-w drops to 0 so every page that keeps clear of it takes the width,
  // and the grip stays at the window's edge as a tab. The choice is kept per browser.
  var grip = el('button', 'nav-grip');
  grip.type = 'button';
  grip.appendChild(el('span', 'nav-grip-dots'));
  document.body.appendChild(grip);
  function setHidden(v) {
    document.documentElement.classList.toggle('nav-is-hidden', v);
    grip.setAttribute('aria-expanded', String(!v));
    grip.setAttribute('aria-label', v ? 'Show navigation' : 'Hide navigation');
    grip.title = v ? 'Show navigation' : 'Hide navigation';
    try { localStorage.setItem('nav-hidden', v ? '1' : '0'); } catch (e) {}
    // pages that measure their own body (the Home copies' rail) re-measure on resize
    window.dispatchEvent(new Event('resize'));
  }
  var wasHidden = false;
  try { wasHidden = localStorage.getItem('nav-hidden') === '1'; } catch (e) {}
  setHidden(wasHidden);
  grip.addEventListener('click', function () { setHidden(!document.documentElement.classList.contains('nav-is-hidden')); });

  // Mobile: the panel is off-canvas below 900px and needs a way in.
  var toggle = el('button', 'nav-toggle');
  toggle.innerHTML = '<span class="nav-toggle-i" aria-hidden="true">☰</span><span>Project roadmap</span>';
  toggle.setAttribute('aria-expanded', 'false');
  var scrim = el('div', 'nav-scrim');
  document.body.appendChild(toggle);
  document.body.appendChild(scrim);
  function setOpen(v) {
    host.classList.toggle('is-open', v);
    scrim.classList.toggle('is-open', v);
    toggle.setAttribute('aria-expanded', v ? 'true' : 'false');
  }
  toggle.addEventListener('click', function () { setOpen(!host.classList.contains('is-open')); });
  scrim.addEventListener('click', function () { setOpen(false); });
  keepScroll(host, 'nav-sidebar-scroll',
    firstOf(host, ['.nav-subitem.is-current', '.nav-sibling.is-current', '.nav-top.is-current', '.nav-home.is-current']));

  host.addEventListener('click', function (e) {
    if (e.target.tagName === 'A' && window.innerWidth < 900) setOpen(false);
  });

  // Section highlighting inside the current page.
  var marks = host.querySelectorAll('.nav-section[data-section]');
  if (marks.length && 'IntersectionObserver' in window) {
    var byId = {};
    marks.forEach(function (a) { byId[a.getAttribute('data-section')] = a; });
    var seen = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { seen[e.target.id] = e.isIntersecting; });
      var first = null;
      Object.keys(byId).forEach(function (id) { if (!first && seen[id]) first = id; });
      marks.forEach(function (a) {
        a.classList.toggle('is-current', a.getAttribute('data-section') === first);
      });
    }, { rootMargin: '-10% 0px -70% 0px' });
    Object.keys(byId).forEach(function (id) {
      var t = document.getElementById(id);
      if (t) io.observe(t);
    });
  }
  }
})();
