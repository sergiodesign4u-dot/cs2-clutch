/* design/kit/_nav.js: THE ONE REGISTRY OF THE STAND'S PAGES, stage 08 step 4. Nothing else lists them.
 *
 * It draws two things that must never disagree: the stand's own panel on every page of design/kit/ (no roadmap here; the way out is the
 * first row, "Design process") and the cards of the hub, design/kit/overview.html. Groups follow the component ladder, never purpose:
 * System, Foundations, then Atoms, Molecules and Organisms, which step 5 adds in that order, bottom up as the @import runs, and Check at
 * step 9. A page carries this file in its <head>, so the theme it was left in is set before the first paint.
 *
 * The theme switch writes data-theme on <html>: dark is the product's own (:root of tokens.css), light the pair of D-258. The choice is
 * kept in this browser only.
 *
 * Own namespace on purpose, KIT_NAV, KIT_SECTIONS and kp-* / kc-*: the root file owns NAV, NAV_BASE, NAV_SECTIONS and nav-*.
 */
(function () {
  var KEY = 'kit-theme', root = document.documentElement;
  function readTheme() { try { return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; } }
  function setTheme(t) {
    if (t === 'light') root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
    try { localStorage.setItem(KEY, t); } catch (e) {}
    var bs = document.querySelectorAll('.kp-theme button');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', String(bs[i].getAttribute('data-t') === t));
  }
  if (readTheme() === 'light') root.setAttribute('data-theme', 'light');

  window.KIT_NAV = {
    groups: [
      { label: 'System', pages: [
        { file: 'overview.html', label: 'Overview', about: 'The hub: every page of the stand as a card.' },
        // stage 09 step 3 (D-283): the roadmap's System guide opens here, second after the hub; one record, so it is listed once
        { file: 'why.html', label: 'System guide', about: 'Why the system looks as it does, where its values come from, the four doors into it, how it grows, its backlog.' } ] },
      { label: 'Foundations', pages: [
        { file: 'architecture.html', label: 'Architecture', mini: 'arch',
          about: 'The rules first: the ladder of tokens and the ladder of components, how roles are named, what a component reads, the two folders, the five things a component needs.' },
        { file: 'color.html', label: 'Colour', mini: 'color',
          about: 'Every role in the dark and the light theme side by side, the contrast of every role in both, and the whole primitive palette with its origins.' },
        { file: 'typography.html', label: 'Typography', mini: 'type',
          about: 'One family in four weights, the seventeen sizes the product sets, tracking, line height and the measure, each in the product\'s own words.' },
        { file: 'geometry.html', label: 'Geometry and motion', mini: 'geom',
          about: 'Space shown as space and corners as corners, the sizes of controls and of the shell, the breakpoints, and v4\'s 28 motion tokens until stage 11 step 3 sorts them.' },
        // stage 10 step 2 (D-288): width is geometry, so it reads beside the rest of it
        { file: 'responsive.html', label: 'Responsive', mini: 'resp',
          about: 'The three ways read top down, fluid, container and point, live: the two points, the measure, the auto-fit grid, the fluid type, and the census and audit of step 1.' },
        // stage 11 step 2 (D-299): motion's tokens and their demos, after width as the pack places it
        { file: 'motion.html', label: 'Motion', mini: 'motion',
          about: 'The four jobs live, the three durations, three curves and two distances side by side, the reduced motion block with a switch, the moments and their character references.' },
        { file: 'icons.html', label: 'Icons and art', mini: 'icons',
          about: 'The glyph set at working sizes in the roles\' colours, the payment and provider marks, and the 55 pictures of art.css.' },
        { file: 'depth.html', label: 'Depth and surface', mini: 'depth',
          about: 'Every shadow, gradient, blur, filter and clip shape on a tile, with the roles that read them (D-259).' } ] },
      // Components by level, bottom up as index.css imports them; inside a level, subgroups by purpose only order this panel (step 5 estimate)
      { label: 'Atoms', level: 1, pages: [
        { file: 'button.html', label: 'Button', sub: 'Acts', css: 'components/button.css', states: 'hover, active, focus-visible, disabled; busy',
          screens: 'every screen, 19 of 19', round: 0,
          about: 'The act of a zone and its second act, a glyph tile, a dialog\'s close. The reference of step 5: the four states and the component tokens were decided on it.',
          miniHtml: '<span class="button button--primary button--m">Open</span><span class="button button--ghost button--m">Sign in</span>' },
        // round 1, the other atoms, in the panel's order of subgroups
        { file: 'text-link.html', label: 'Text link', sub: 'Acts', css: 'components/text-link.css', states: 'hover, focus-visible', screens: "18 of 19 screens: all but System pages; waits hidden, in a dialog or a panel, on System pages", round: 1,
          about: 'The link that leads onward: pink in a sentence or with an arrow when it stands alone, quiet for a source, white on a plate; three sizes and a grown press.',
          miniHtml: '<a class="link link--arrow" href="#">What this case pays</a>' },
        { file: 'disclosure.html', label: 'Disclosure', sub: 'Acts', css: 'components/disclosure.css', states: 'focus-visible, open ([open])', screens: "Home, Provably fair, Deposit, Withdrawal, Cookie consent, Legal and policy, Support and contact; waits hidden, in a dialog or a panel, on 12 more", round: 1,
          about: 'A question that opens its answer: the details row with its plus turning to a minus and the pink edge when open.',
          miniHtml: '<details class="disclosure"><summary>How do I know a round was fair?</summary></details>' },
        { file: 'favourite-toggle.html', label: 'Favourite toggle', sub: 'Acts', css: 'components/favourite-toggle.css', states: 'hover, focus-visible, pressed (aria-pressed)', screens: "Home, Case catalogue, Sign in, Case screen, Deposit, Cookie consent, Geo gate", round: 1,
          about: 'The heart with its count, a veiled pill or a square of the heart alone; pressed it turns pink and draws a pink edge.',
          miniHtml: '<button class="fav" type="button" aria-pressed="true">830<i class="icon icon--heart" aria-hidden="true"></i></button>' },
        { file: 'tabs.html', label: 'Tabs', sub: 'Acts', css: 'components/tabs.css', states: 'hover, active, focus-visible', screens: "My items, Profile, Settings, Public profile, History; waits hidden, in a dialog or a panel, on Withdrawal", round: 1,
          about: 'Peers in a row, one of them current: the account\'s pages and a cash out\'s networks, plain on the page or on the account head\'s plate.',
          miniHtml: '<div class="tabs"><span class="tabs__t" aria-current="page">My items</span><a class="tabs__t" href="#">History</a><a class="tabs__t" href="#">Profile</a></div>' },
        { file: 'segmented-control.html', label: 'Segmented control', sub: 'Acts', css: 'components/segmented-control.css', states: 'hover, active, focus-visible', screens: "Case catalogue, Case screen, Deposit, My items; waits hidden, in a dialog or a panel, on 15 more", round: 1,
          about: 'Exclusive options in a row, one chosen and filled: the count of cases to open, a preset amount, the sort, the category bar\'s run. Sizes M 44 and S 32.',
          miniHtml: '<div class="seg"><span class="seg__opt" aria-pressed="true">1</span><span class="seg__opt" aria-pressed="false">2</span><span class="seg__opt" aria-pressed="false">3</span></div>' },
        { file: 'popover-menu.html', label: 'Popover menu', sub: 'Acts', css: 'components/popover-menu.css', states: 'focus-visible (trigger, option), hover (option); open (aria-expanded), chosen (aria-current, aria-selected), set by kit.js', screens: "every screen, 19 of 19", round: 2,
          about: 'A control that opens a short list over the page: the rail\'s language, nine options with one live, and the Select menu that stands in for the browser\'s list (country, network, a limit\'s period).',
          miniHtml: '<div class="popover popover--select" style="width:180px"><span class="popover__trigger" aria-expanded="false"><span class="popover__flag popover__flag--ua"></span><span class="popover__val">Ukraine</span></span></div>' },
        { file: 'breadcrumb.html', label: 'Breadcrumb', sub: 'Acts', css: 'components/breadcrumb.css', states: 'hover, focus-visible', screens: "14 of 19 screens: all but Home, Withdrawal, Public result, System pages, Cookie consent", round: 2,
          about: 'Where this page sits: the steps above it as soft links, the page itself in white; cut to its parent with a back mark on a phone.',
          miniHtml: '<nav class="crumb" aria-label="Breadcrumb"><ol><li><a href="#">Home</a></li><li><a href="#">Cases</a></li><li><span aria-current="page">Ironbound</span></li></ol></nav>' },
        { file: 'text-field.html', label: 'Text field', sub: 'Inputs', css: 'components/text-field.css', states: 'focus-visible, refusal (aria-invalid); no hover, as kit.css', screens: "Provably fair, Case catalogue, Responsible play, Deposit, My items, Support and contact; waits hidden, in a dialog or a panel, on 13 more", round: 1,
          about: 'One line of typed text on the tile\'s dark fill: M 40 or L 52, boxed or bare, with an optional unit; its edge turns pink under focus and red when it refuses.',
          miniHtml: '<input class="input" type="text" value="nightjar" aria-label="Client seed">' },
        { file: 'text-area.html', label: 'Text area', sub: 'Inputs', css: 'components/text-area.css', states: 'focus-visible, refusal (aria-invalid); no hover, as kit.css', screens: "Provably fair, Settings, Support and contact", round: 1,
          about: 'Several lines of typed text, the Text field\'s twin on the same tile: three rows tall, free to grow downward; its edge turns pink under focus and red when it refuses.',
          miniHtml: '<textarea class="textarea" rows="2" aria-label="Server seed hash">4f2a91c7e0b83d56</textarea>' },
        { file: 'checkbox.html', label: 'Checkbox', sub: 'Inputs', css: 'components/checkbox.css', states: 'hover, focus-visible; ticked (:checked)', screens: "Case catalogue, Sign in, Deposit, My items, Cookie consent; waits hidden, in a dialog or a panel, on 14 more", round: 1,
          about: 'A box that holds a yes, with its label or alone: the Field\'s declaration, a card\'s tick, a filter\'s row.',
          miniHtml: '<label class="check"><input type="checkbox" checked><span>Terms</span></label><label class="check"><input type="checkbox" aria-label="Select"></label>' },
        { file: 'radio.html', label: 'Radio', sub: 'Inputs', css: 'components/radio.css', states: 'hover, focus-visible; chosen (:checked)', screens: "Deposit; waits hidden, in a dialog or a panel, on 18 more", round: 1,
          about: 'A round mark that holds one choice among a few, inside the tile that is its label: a provider, a Steam offer.',
          miniHtml: '<span class="radio"><input type="radio" name="m" aria-label="A"></span><span class="radio"><input type="radio" name="m" checked aria-label="B"></span>' },
        { file: 'switch.html', label: 'Switch', sub: 'Inputs', css: 'components/switch.css', states: 'focus-visible; on (:checked); no hover', screens: "Settings", round: 1,
          about: 'A track and a thumb for an on or an off that takes effect at once; the kit\'s own form, on no coloured screen yet.',
          miniHtml: '<label class="switch"><input type="checkbox" checked aria-label="On"></label><label class="switch"><input type="checkbox" aria-label="Off"></label>' },
        { file: 'range.html', label: 'Range', sub: 'Inputs', css: 'components/range.css', states: 'focus-visible', screens: "Case catalogue; waits hidden, in a dialog or a panel, on Withdrawal", round: 1,
          about: 'A slider between two ends: a pill track in the tile\'s fill, the act pink up to a round thumb with a white rim, at the 20px of its thumb or the 44px floor of a finger.',
          miniHtml: '<input class="range" type="range" min="0" max="100" value="40" style="--fill:40%" aria-label="Maximum price">' },
        { file: 'figure.html', label: 'Figure', sub: 'Figures and words', css: 'components/figure.css', states: 'focus-visible (the link form only); the figure itself is not interactive', screens: "every screen, 19 of 19", round: 1,
          about: 'A value with its unit and its caption: a price, a balance, a stake, a gain, a counter, in six sizes by container.',
          miniHtml: '<span class="fig fig--money fig--l"><span class="fig__v">12.40 coins</span><span class="fig__c">Price, one open</span></span>' },
        { file: 'key-value-line.html', label: 'Key-value line', sub: 'Figures and words', css: 'components/key-value-line.css', states: 'none, not interactive', screens: "13 of 19 screens: all but Home, Case catalogue, Profile, Settings, System pages, Legal and policy; waits hidden, in a dialog or a panel, on 6 more", round: 1,
          about: 'A key in small caps and its value: the facts of a drop, a total, the lines of a payment, a limit\'s rule.',
          miniHtml: '<div class="kv kv--total"><span class="kv__k">Total charged</span><span class="kv__v">50.00 coins</span></div>' },
        { file: 'note-line.html', label: 'Note line', sub: 'Figures and words', css: 'components/note-line.css', states: 'none, not interactive', screens: "18 of 19 screens: all but Home; waits hidden, in a dialog or a panel, on Home", round: 1,
          about: 'One small line that qualifies a block; the refusal beside a control says what is missing, the stamp says as of when.',
          miniHtml: '<p class="note note--refuse">A nonce is a whole number.</p>' },
        { file: 'acts.html', label: 'Acts row', sub: 'Figures and words', css: 'components/acts.css', states: 'none, it lays out; its buttons answer', screens: "Profile, Settings, Public profile, History, Public result, System pages, Legal and policy, Support and contact", round: 12,
          about: 'Two or more acts of one moment side by side, wrapping whole; a stamp may stand after them.',
          miniHtml: '<div class="acts"><span class="button button--primary button--s">Send</span><span class="button button--ghost button--s">Cancel</span></div>' },
        { file: 'page-title.html', label: 'Page title', sub: 'Figures and words', css: 'components/page-title.css', states: 'none, not interactive', screens: "Provably fair, Responsible play, Public profile, System pages, Legal and policy, Support and contact", round: 12,
          about: 'The one H1 a screen opens with: the type alone, plain, on a plate, or leaning.',
          miniHtml: '<p class="page-title page-title--slant">Support</p>' },
        { file: 'prose.html', label: 'Prose', sub: 'Figures and words', css: 'components/prose.css', states: 'none, not interactive', screens: "Case catalogue, Responsible play", round: 1,
          about: 'The page\'s own text, the SEO layer among it, set to a measure of 68ch: lead 17 or text 16.',
          miniHtml: '<div class="prose prose--text"><p>Four limits you set yourself.</p></div>' },
        { file: 'hero.html', label: 'Hero', sub: 'Figures and words', css: 'components/hero.css', states: 'none, not interactive (the badge is a picture; its hover is motion)', screens: "Home, Cookie consent", round: 2,
          about: 'Home\'s H1 in capitals and, for a guest, the Trustpilot line as a glass badge with five score tiles.',
          miniHtml: '<span class="hero__title" style="display:block;max-width:220px;font-size:18px">CS2 case opening with published odds</span>' },
        { file: 'badge.html', label: 'Badge', sub: 'Figures and words', css: 'components/badge.css', states: 'none, not interactive', screens: "15 of 19 screens: all but Responsible play, Sign in, Cookie consent, Geo gate; waits hidden, in a dialog or a panel, on Responsible play, Sign in, Cookie consent, Geo gate", round: 1,
          about: 'Short text in a pill: a bonus pinned to an act, a ribbon on a tile, a status, a count beside a title; one shape, the tone changes the colour only.',
          miniHtml: '<span class="badge">5%</span><span class="badge badge--status">USDT</span><span class="badge badge--count">3</span><span class="badge badge--good">No fee</span>' },
        { file: 'wear-bar.html', label: 'Wear bar', sub: 'Figures and words', css: 'components/wear-bar.css', states: 'none, not interactive', screens: "Withdrawal", round: 12,
          about: 'The float of a copy as a mark on the game\'s wear scale.',
          miniHtml: '<span class="wear" style="--wear:25%;width:180px"></span>' },
        { file: 'status-steps.html', label: 'Status steps', sub: 'Figures and words', css: 'components/status-steps.css', states: 'none, not interactive', screens: "Deposit, Withdrawal", round: 1,
          about: 'Ordered steps of something that takes time, each with whom it waits on and the time gone: done is green, now is lit, later is quiet.',
          miniHtml: '<ol class="steps"><li class="steps__i is-done"><span class="steps__n">Sent</span></li><li class="steps__i is-now"><span class="steps__n">Crediting</span></li></ol>' },
        { file: 'icon.html', label: 'Icon', sub: 'Marks and pictures', css: 'components/icon.css', states: 'story form on the host\'s hover and focus-visible; the plain glyph is not interactive', screens: "every screen, 19 of 19", round: 1,
          about: 'A glyph by name in the colour and at the size of the words around it, and its story form, a mark that plays a small story under its host\'s pointer or focus.',
          miniHtml: '<i class="icon icon--shield" aria-hidden="true"></i> <i class="icon icon--steam" aria-hidden="true"></i> <i class="icon icon--gift" aria-hidden="true"></i> <i class="icon icon--coin" aria-hidden="true"></i>' },
        { file: 'logo.html', label: 'Logo', sub: 'Marks and pictures', css: 'components/logo.css', states: 'none, not interactive', screens: "every screen, 19 of 19", round: 1,
          about: 'The product\'s mark, the logo art on a link\'s line, small in the rail and large in the footer.',
          miniHtml: '<span class="logo logo--s"><span class="logo__mark"></span></span>' },
        { file: 'avatar.html', label: 'Avatar', sub: 'Marks and pictures', css: 'components/avatar.css', states: 'none, not interactive', screens: "every screen, 19 of 19", round: 1,
          about: 'A player\'s Steam picture in a circle with a hairline ring, a bot\'s empty disc, in four sizes by the container: 16, 32, 52, 64.',
          miniHtml: '<img class="avatar avatar--xl" src="../visuals/avatars/a1.webp" alt=""><img class="avatar" src="../visuals/avatars/a2.webp" alt=""><span class="avatar avatar--bot"></span>' },
        { file: 'media-slot.html', label: 'Media slot', sub: 'Marks and pictures', css: 'components/media-slot.css', states: 'none, not interactive', screens: "17 of 19 screens: all but Responsible play, System pages", round: 1,
          about: 'One framed area for a picture with its aspect: a skin floats on no plate, a case fills its picture and lets the skin lie in its tray.',
          miniHtml: '<span class="media media--case" style="--case-art:var(--art-case-ironbound);width:120px"><img src="../concept/assets/skins/ak-47-redline.webp" alt=""></span>' },
        // round 3, the atom the molecules' gate added (D-265, Q6)
        { file: 'rare-mark.html', label: 'Rare mark', sub: 'Marks and pictures', css: 'components/rare-mark.css', states: "none, not interactive (laid on by motion.js by the host's data-chance: .is-mark-a, -b, -c)", screens: "17 of 19 screens: all but Responsible play, System pages", round: 3,
          about: "The moving layer a script lays over a drop whose chance in its case is 5 % or less: A, an arc running round the ring; B, lightning; C, plasma. The rarest that applies; the host places it.",
          miniHtml: "<div class=\"feed-tile feed-tile--covert is-mark-b\" style=\"margin:8px\"><a class=\"feed-tile__hit\" href=\"rare-mark.html\" aria-label=\"Rare mark\" tabindex=\"-1\"><span class=\"media media--skin feed-tile__art\" aria-hidden=\"true\"><img src=\"../concept/assets/skins/awp-asiimov.webp\" alt=\"\"></span><span class=\"feed-tile__w\">AWP</span><span class=\"feed-tile__s\">Asiimov</span></a><span aria-hidden=\"true\" class=\"rare-mark rare-mark--bolt\"></span></div>" } ] },
      { label: 'Molecules', level: 2, pages: [
        // round 2, the molecules, in the panel's order of subgroups
        { file: 'case-tile.html', label: 'Case tile', sub: 'Cards', css: 'components/case-tile.css', states: 'hover, focus-visible (the face link), the bolts\' hover, favourite on (aria-pressed), skeleton (aria-busy)', screens: "Home, Case catalogue, Cookie consent", round: 2,
          about: 'A case as Home draws it: the case with its skin, its name, its risk as four bolts and its price in gold; pointed at, it takes its own card in the case\'s colour.',
          miniHtml: '<article class="case-tile case-tile--blue" style="width:150px"><a class="case-tile__link" href="#"><span class="case-tile__fx" aria-hidden="true"></span><span class="media media--case case-tile__art" aria-hidden="true" style="--case-art:var(--art-case-ironbound-m)"><img src="../concept/assets/skins/ak-47-redline.webp" alt=""></span><span class="case-tile__name">Ironbound</span><span class="case-tile__risk" data-risk="medium">Medium-risk case<span class="case-tile__bolts" aria-hidden="true"><span class="icon icon--bolt is-on"></span><span class="icon icon--bolt is-on"></span><span class="icon icon--bolt"></span><span class="icon icon--bolt"></span></span></span><span class="case-tile__price"><span class="case-tile__cost"><span class="icon icon--coin" aria-hidden="true"></span>12.40</span></span></a></article>' },
        { file: 'drop-card.html', label: 'Drop card', sub: 'Cards', css: 'components/drop-card.css', states: 'hover', screens: "Sign in, Case screen, Deposit, Geo gate", round: 2,
          about: 'One item of What is in this case: its value, the skin in its tier\'s ring, the gun and skin, then its chance and tickets over the line of the 100 000.',
          miniHtml: '<article class="drop-card drop-card--r2" style="--a:0;--b:0.64;width:170px"><span class="fig fig--money fig--title drop-card__v"><span class="fig__v"><span class="icon icon--coin"></span>47.30</span></span><span class="media media--skin drop-card__art"><img src="../concept/assets/skins/ak-47-redline.webp" alt=""></span><h4 class="drop-card__name"><span class="drop-card__w">AK-47</span><span class="drop-card__s">Redline</span></h4><p class="kv kv--fact drop-card__ch"><span class="kv__k">Chance</span><span class="kv__v">0.640 %</span></p></article>' },
        { file: 'recent-drop-card.html', label: 'Recent drop card', sub: 'Cards', css: 'components/recent-drop-card.css', states: 'hover, focus-visible', screens: "Sign in, Case screen, Deposit, Geo gate", round: 2,
          about: 'One best drop of a case, linked to its round; pointed at, the skin falls back and who won it stands over it.',
          miniHtml: '<a class="recent-drop recent-drop--r2" href="#" style="width:130px;height:200px"><span class="fig fig--money fig--title recent-drop__v"><span class="fig__v"><span class="icon icon--coin"></span>47.30</span></span><span class="media media--skin recent-drop__art"><img src="../concept/assets/skins/ak-47-redline.webp" alt=""></span><span class="recent-drop__w">AK-47</span><b class="recent-drop__s">Redline</b></a>' },
        { file: 'feed-tile.html', label: 'Feed tile', sub: 'Cards', css: 'components/feed-tile.css', states: 'hover, focus-visible (face), focus-visible (back face link), rare drop live (class set by the script)', screens: "17 of 19 screens: all but Responsible play, System pages", round: 2,
          about: 'One drop in the live ticker: the skin over its rarity\'s ring, its names, and a back face with the case and the winner that wipes in under the pointer.',
          miniHtml: '<div class="feed-tile feed-tile--covert"><a class="feed-tile__hit" href="#" aria-label="drop"><span class="media media--skin feed-tile__art" aria-hidden="true"><img src="../concept/assets/skins/ak-47-redline.webp" alt=""></span><span class="feed-tile__w">AK-47</span><span class="feed-tile__s">Redline</span></a><span class="icon icon--box feed-tile__mode" aria-label="Case opening"></span></div>' },
        { file: 'item-card.html', label: 'Item card', sub: 'Cards', css: 'components/item-card.css', states: 'hover, focus-visible (focus inside), ticked (:checked)', screens: "My items, Public profile, History", round: 2,
          about: 'One skin a person holds or held: its picture in its tier hexagon, its words and value, and the tick, acts and facts or the status band of its place.',
          miniHtml: '<article class="item-card" style="--item-tier: var(--bg-rarity-3); width:150px"><span class="item-card__art"><span class="media media--skin"></span></span><p class="item-card__w">AWP</p><p class="item-card__s">Asiimov</p><p class="item-card__wear">(Field-Tested)</p><span class="fig fig--money fig--title"><span class="fig__v"><i class="icon icon--coin" aria-hidden="true"></i>66.05</span></span></article>' },
        { file: 'mode-card.html', label: 'Mode card', sub: 'Cards', css: 'components/mode-card.css', states: 'hover', screens: "Home, Cookie consent", round: 2,
          about: 'One way to play on Home: colour, art breaking the top edge, name, a line, and a live act or the not-launched plate.',
          miniHtml: '<div style="container:mode-row / inline-size;width:150px"><article class="mode-card mode-card--cases mode-card--fit"><span class="mode-card__art" aria-hidden="true"></span><h3 class="mode-card__name">Cases</h3><p class="mode-card__line">Open a case, see every chance.</p><p class="mode-card__later">Not launched yet</p></article></div>' },
        { file: 'outcome-card.html', label: 'Outcome card', sub: 'Cards', css: 'components/outcome-card.css', states: 'none, not interactive (its batch Sell is the Button)', screens: "Case screen", round: 2,
          about: 'What came out of a round: chance, the skin in its tier ring, names, value and the multiple of the price on a tab; one round or a batch.',
          miniHtml: '<div class="outcome outcome--r5 outcome--batch" style="width:140px"><div class="outcome__card" style="height:170px"><span class="outcome__name"><span class="outcome__w">P250</span><b class="outcome__s">Asiimov</b></span><span class="fig fig--win outcome__v"><span class="fig__v"><i class="icon icon--coin" aria-hidden="true"></i>9.60</span></span><span class="outcome__x">&times;0.77</span></div></div>' },
        { file: 'copy-card.html', label: 'Copy card', sub: 'Cards', css: 'components/copy-card.css', states: 'hover, chosen (:has(:checked)), focus-visible', screens: "waits hidden, in a dialog or a panel, on Withdrawal", round: 12,
          about: 'One copy of a skin on sale: its price against Steam, the skin, stickers, float and price. The whole card is the press.',
          miniHtml: '<span style="font-size:14px;font-weight:900">Copy card</span>' },
        { file: 'share-card.html', label: 'Share card', sub: 'Cards', css: 'components/share-card.css', states: 'none, not interactive', screens: "none: it is the picture Public result names in og:image", round: 13,
          about: 'The picture a chat draws under a shared round: the skin in its ring, its name and marks, the case and the logo.',
          miniHtml: '<span style="font-size:14px;font-weight:900">Share card</span>' },
        { file: 'withdraw-item.html', label: 'Withdraw item', sub: 'Cards', css: 'components/withdraw-item.css', states: 'none, not interactive', screens: "Withdrawal", round: 2,
          about: 'The item on its way out to Steam: picture, names, value now with when it was read, and the account it goes to.',
          miniHtml: '<article class="withdraw-item" style="--item-tier: var(--bg-rarity-2); max-width:300px"><span class="withdraw-item__art"><span class="media media--skin"></span></span><div class="withdraw-item__b"><span class="withdraw-item__w">AK-47</span><span class="withdraw-item__s">Redline</span><span class="withdraw-item__wear">Field-Tested</span></div></article>' },
        { file: 'figure-group.html', label: 'Figure group', sub: 'Cards', css: 'components/figure-group.css', states: 'none, not interactive', screens: "Withdrawal, Profile, History, Public result, Support and contact", round: 12,
          about: 'Two or three figures read together and never summed, each over its caption, a hairline between them.',
          miniHtml: '<div class="figs"><span class="fig fig--m"><span class="fig__v">1 h 40 m</span><span class="fig__c">Median</span></span><span class="fig fig--m"><span class="fig__v">6 h 15 m</span><span class="fig__c">Nine in ten</span></span></div>' },
        { file: 'file-picker.html', label: 'File picker', sub: 'Inputs and menus', css: 'components/file-picker.css', states: 'empty, one file, several, focus-visible, refused (aria-invalid)', screens: "Support and contact", round: 12,
          about: 'A file attached to what a person writes: its name in a field, Choose a file at its end, the browser\'s own input over the whole of it.',
          miniHtml: '<div class="file" style="width:240px"><span class="file__name">No file chosen</span><span class="button button--ghost button--s">Choose a file</span></div>' },
        { file: 'amount-field.html', label: 'Amount field', sub: 'Inputs and menus', css: 'components/amount-field.css', states: 'none, not interactive (its states are the Text field\'s and the Segmented control\'s)', screens: "Deposit; waits hidden, in a dialog or a panel, on 18 more", round: 2,
          about: 'A label, the amount with its unit and the presets that set it: the card route\'s amount in Add funds.',
          miniHtml: '<div class="amount"><span class="amount__l">Amount, in US dollars</span><span class="input-unit"><input class="input" type="text" value="40.00" aria-label="Amount"><span>US dollars</span></span><div class="seg amount__presets"><span class="seg__opt">$20</span><span class="seg__opt" aria-pressed="true">$40</span></div></div>' },
        { file: 'copyable-value.html', label: 'Copyable value', sub: 'Inputs and menus', css: 'components/copyable-value.css', states: 'none, not interactive (Copy has the Button\'s states); the copied answer is shown as the script writes it', screens: "Provably fair, Sign in, Case screen, Deposit, Withdrawal, History, Public result, System pages, Support and contact; waits hidden, in a dialog or a panel, on 10 more", round: 2,
          about: 'A key over a value read one character at a time, and Copy; a green line says when it is copied.',
          miniHtml: '<div class="copy-value"><span class="copy-value__k">Reference</span><code class="copy-value__v">ID 7F3K9Q2M</code><div class="copy-value__row"><span class="button button--ghost button--s">Copy</span><span class="copy-value__said">Copied</span></div></div>' },
        { file: 'filter-chip.html', label: 'Filter chip', sub: 'Inputs and menus', css: 'components/filter-chip.css', states: 'none, not interactive (the cross has the Button\'s states)', screens: "Case catalogue", round: 2,
          about: 'A filter in force, said in words, and the cross that takes it off.',
          miniHtml: '<span class="chip"><span class="chip__t">High risk</span><button class="button button--close chip__x" type="button" aria-label="Remove"></button></span>' },
        { file: 'chosen-method.html', label: 'Chosen method', sub: 'Inputs and menus', css: 'components/chosen-method.css', states: 'none, not interactive (the Back tile has the Button\'s states)', screens: "Deposit; waits hidden, in a dialog or a panel, on 18 more", round: 2,
          about: 'The head of a route at step 2: Back, the method\'s mark and its name under its family.',
          miniHtml: '<div class="chosen"><span class="button button--icon chosen__back"></span><span class="chosen__mark"></span><div class="chosen__t"><span class="chosen__k">Crypto</span><h3 class="chosen__v">Bitcoin</h3></div></div>' },

        { file: 'account-menu.html', label: 'Account menu', sub: 'Inputs and menus', css: 'components/account-menu.css', states: 'focus-visible (pill, Copy, tile, Sign out), hover (Copy, tile, My items, Responsible play, Sign out); open (aria-expanded), Copied (.is-done), Not copied (.is-fail), set by kit.js', screens: "15 of 19 screens: all but Provably fair, Sign in, Cookie consent, Geo gate; waits hidden, in a dialog or a panel, on Provably fair, Sign in, Cookie consent, Geo gate", round: 2,
          about: 'The avatar pill in the header and the menu it opens: who is signed in with the ID and Copy, My items first, four destinations, Responsible play and Sign out; a sheet from the bottom under 900px.',
          miniHtml: '<div class="account-menu"><span class="account-menu__trigger"><img class="avatar" src="../visuals/avatars/a5.webp" alt=""><span class="account-menu__name">nightjar_cs</span><span class="account-menu__chev"></span></span></div>' },

        { file: 'category-bar.html', label: 'Category bar', sub: 'Heads and ways', css: 'components/category-bar.css', states: 'none of its own; the option\'s focus ring offset is the bar\'s (one snapshot)', screens: "Case catalogue", round: 2,
          about: 'The shelf\'s sections as a run of options with Search and Filters at its end: one sticky row at every width.',
          miniHtml: '<nav class="catbar" aria-label="Categories"><div class="catbar__run"><a class="seg__opt" href="#" aria-current="true">Daily</a><a class="seg__opt" href="#">Featured</a></div><div class="catbar__acts"><button class="button button--icon button--tap" type="button" aria-label="Search"><i class="icon icon--search" aria-hidden="true"></i></button></div></nav>' },
        { file: 'section-head.html', label: 'Section head', sub: 'Heads and ways', css: 'components/section-head.css', states: 'none, not interactive (its onward link is the Text link\'s)', screens: "17 of 19 screens: all but Public result, System pages; waits hidden, in a dialog or a panel, on Public result, System pages", round: 2,
          about: 'A section\'s title on a striped tile in a mode\'s colour, a fading line and a sub line with its onward link; size M and L.',
          miniHtml: '<div class="sec-head sec-head--upgrade"><div class="sec-head__title"><span class="sec-head__tile" aria-hidden="true"><span class="icon icon--cup"></span></span>Best drops</div></div>' },
        { file: 'daily-ladder.html', label: 'Daily ladder', sub: 'Blocks', css: 'components/daily-ladder.css', states: 'hover on a tier and on the live tier (the open control is the Button\'s)', screens: "Home, Case catalogue, Cookie consent", round: 2,
          about: 'The five tiers of Daily cases under a head with the reset and a guest\'s one act: a table of tiers, never a climb (D-220).',
          miniHtml: '<span class="daily__chip daily__chip--opened"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6 11-11-1.4-1.4z"/></svg><span>Opened today</span></span><span class="button button--primary button--m">Open Nova case</span>' },
        { file: 'event-banner.html', label: 'Event banner', sub: 'Blocks', css: 'components/event-banner.css', states: 'hover (the scene flares, the soldier leans); the act\'s own states are the Button\'s', screens: "Home, Cookie consent", round: 2,
          about: 'An event\'s scene edge to edge: its logotype, the countdown and one act over four moving layers.',
          miniHtml: '<span class="button button--ghost button--m">See Coldfront</span>' },

        { file: 'empty-state.html', label: 'Empty state', sub: 'Blocks', css: 'components/empty-state.css', states: 'none, not interactive', screens: "Case catalogue, My items, Withdrawal, Profile, Public profile, History, Public result", round: 2,
          about: 'A heading that says what is not here, the sentence that says what would put it here, and the way on: nothing yet, nothing matches (with ways to widen), and gone.',
          miniHtml: '<div class="empty"><span class="empty__art" aria-hidden="true"><i class="icon icon--box"></i></span><div class="empty__body"><p class="empty__h">No items yet.</p><p class="empty__p">Open a case and the item is listed here.</p></div></div>' },
        { file: 'money-strip.html', label: 'Money strip', sub: 'Blocks', css: 'components/money-strip.css', states: 'hover, focus-visible (links only)', screens: "Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate", round: 2,
          about: 'The numbers a player weighs before spending on one coloured plate: RTP, expected value, time to Steam, commission, and two checked rounds; the case screen\'s form shows the same strip with four panels.',
          miniHtml: '<div class="money-strip money-strip--pays"><div class="money-strip__in"><div class="money-strip__strip"><div class="money-strip__stub"><i class="icon icon--dollar money-strip__mark" aria-hidden="true"></i><h3 class="money-strip__title">What this case pays</h3></div><div class="money-strip__p"><span class="money-strip__k">RTP</span><span class="money-strip__v">94.2<small> %</small></span></div></div></div></div>' },
        { file: 'payment-record.html', label: 'Payment record', sub: 'Blocks', css: 'components/payment-record.css', states: 'none, not interactive', screens: "Deposit", round: 2,
          about: 'The record of a payment on its way: its lines, the line that decides a withdrawal last, the line that says when to ask, and the ways on.',
          miniHtml: '<div class="payment-record"><div class="payment-record__lines"><div class="kv kv--m"><span class="kv__k">Amount</span><span class="kv__v">$40.00</span></div><div class="kv kv--m kv--total"><span class="kv__k">Minimum to send to Steam</span><span class="kv__v">$5.00, met</span></div></div></div>' },
        // round 3, the two molecules the recount brought down (D-265, Q5)
        { file: 'field.html', label: 'Field', sub: 'Inputs and menus', css: 'components/field.css', states: "hover and focus-visible (the sentence's links); ticked (:checked) and named as missing (.is-missing, set by kit.js and pay.js); the controls' own states are the atoms'", screens: "Provably fair, Case catalogue, Responsible play, Sign in, Deposit, My items, Settings, Cookie consent, Support and contact; waits hidden, in a dialog or a panel, on 10 more", round: 3,
          about: "A label and its control with the words around it: stacked with the note under it, a row of words with its control at the right, or a declaration that is its own press, ticked, and named when missing.",
          miniHtml: "<label class=\"field field--declare check\"><input type=\"checkbox\" checked><span class=\"field__s\">I declare that I am 18 or over.</span></label>" },
        { file: 'account-head.html', label: 'Account head', sub: 'Heads and ways', css: 'components/account-head.css', states: "hover, focus-visible (the no-Steam chip, a link to Settings); the stage's tier, its hidden skin, a pistol drawn short (.is-short) and the words are set by items.js", screens: "My items, Profile, Settings, Public profile, History", round: 3,
          about: "Who this account is at the top of an account page: the breadcrumb, the picture, the name, the ID and the Steam account as chips, the money pair with Add funds and the four tabs; on My items the stage form, the band in the grade of the most valuable item held, its skin breaking out over the top.",
          miniHtml: "<div class=\"account-head\"><div class=\"account-head__row\"><div class=\"account-head__who\"><img class=\"avatar avatar--xl\" src=\"../visuals/avatars/a5.webp\" alt=\"\"><div class=\"account-head__names\"><p class=\"account-head__id\">ID acc-7f3a91c4</p><p class=\"account-head__name\">nightjar_cs</p></div></div></div></div>" } ] },
      { label: 'Organisms', level: 3, pages: [
        // round 3a, the organisms that hold no organism, in the panel's order of subgroups; then round 3b, the five that hold one
        { file: 'header.html', label: 'Header', sub: 'Shell', css: 'components/header.css', states: "focus-visible (a figure; the burger under 900px, with hover); open (the burger's aria-expanded, the account's sheet lifting the layer), set by kit.js", screens: "every screen, 19 of 19", round: 3,
          about: "The strip across the top that owns the money and the account and holds no destination: Sign in for a guest; signed in, the balance and the value of items held on one plate, never summed, Add funds and the Account menu.",
          miniHtml: "<div class=\"header\" style=\"position:relative;z-index:0;min-height:0;padding:14px 18px 6px\"><div class=\"header__end\"><a class=\"button button--primary button--m\" href=\"#\">Sign in</a></div></div>" },
        { file: 'rail.html', label: 'Rail', sub: 'Shell', css: 'components/rail.css', states: "hover, focus-visible (row, toggle, logo; the closed rail's chips); current (aria-current); open, closed (.is-closed), over the page (.is-overlay), the drawer (.is-open), set by kit.js", screens: "every screen, 19 of 19", round: 3,
          about: "The full height left carrier: the logo, Cases as the one live row and the eight ways to play not launched yet under one heading, the sound and the language, Social; open, closed to its marks, or the drawer on a phone.",
          miniHtml: "<div class=\"rail\" style=\"width:220px\"><span class=\"rail__item rail__item--cases\" aria-current=\"page\"><span class=\"rail__mark\" aria-hidden=\"true\"><i class=\"icon icon--box\"></i></span><span class=\"rail__label\">Cases</span></span><span class=\"rail__item rail__item--later rail__item--battles\"><span class=\"rail__mark\" aria-hidden=\"true\"><i class=\"icon icon--battle\"></i></span><span class=\"rail__label\">Case battles</span></span></div>" },
        { file: 'bottom-bar.html', label: 'Bottom bar', sub: 'Shell', css: 'components/bottom-bar.css', states: "hover, focus-visible, current (aria-current=\"page\", set by the screen's markup); not drawn from 900px", screens: "every screen, 19 of 19", round: 3,
          about: "The phone's shortcut bar fixed to the window's foot under 900px, Home and Cases, a subset of the rail; the current one white with its mark in pink.",
          miniHtml: "<nav class=\"bottom-bar\" style=\"position:static\" aria-label=\"Shortcuts\"><a class=\"bottom-bar__i\" href=\"#\" aria-current=\"page\"><span class=\"bottom-bar__mark\" aria-hidden=\"true\"><span class=\"icon icon--home\"></span></span>Home</a><a class=\"bottom-bar__i\" href=\"#\"><span class=\"bottom-bar__mark\" aria-hidden=\"true\"><span class=\"icon icon--box\"></span></span>Cases</a></nav>" },
        { file: 'footer.html', label: 'Footer', sub: 'Shell', css: 'components/footer.css', states: "hover (counter, link, plate, payment card), focus-visible (counter, link, plate, payment card, Cookie settings); the counters' and the round plate's marks play the Icon's story under the pointer (motion.js dresses them)", screens: "every screen, 19 of 19", round: 3,
          about: "The foot of every page as one block: four counters, the brand with Need help, three columns of links, the two trust plates (Play responsibly, Every round) with the payment cards, the age and market lines, the language and the fine print; its own width decides its layout.",
          miniHtml: "<div class=\"footer\" style=\"padding:0\"><a class=\"footer__plate footer__plate--fair\" href=\"#\"><span class=\"footer__pt\" aria-hidden=\"true\"><span class=\"icon icon--target\"></span></span><span class=\"footer__ptx\"><b>Every round</b><span>Checkable without an account</span></span><span class=\"footer__go\" aria-hidden=\"true\"></span></a></div>" },
        { file: 'case-grid.html', label: 'Case grid', sub: 'Shelves and strips', css: 'components/case-grid.css', states: "none, not interactive (tiles, tips and Favourite toggles keep their own); a filtered-out cell or section wears hidden, set by catalogue.js", screens: "Home, Case catalogue, Cookie consent", round: 3,
          about: "A shelf of cases under its section head: Home's row centred, two, three or five a row by its own width with All cases under it; the catalogue's shelf four a row, never three over one.",
          miniHtml: "<section class=\"case-grid\"><ul class=\"case-grid__list\"><li class=\"case-grid__cell\"><article class=\"case-tile case-tile--blue\"><span class=\"case-tile__link\"><span class=\"media media--case case-tile__art\" style=\"--case-art: var(--art-case-ironbound)\"><img src=\"../concept/assets/skins/ak-47-redline.webp\" alt=\"\"></span><span class=\"case-tile__name\">Ironbound</span><span class=\"case-tile__price\"><span class=\"case-tile__cost\"><span class=\"icon icon--coin\"></span>12.40</span></span></span></article></li><li class=\"case-grid__cell\"><article class=\"case-tile case-tile--gold\"><span class=\"case-tile__link\"><span class=\"media media--case case-tile__art\" style=\"--case-art: var(--art-case-warsteel)\"><img src=\"../concept/assets/skins/awp-asiimov.webp\" alt=\"\"></span><span class=\"case-tile__name\">Warsteel</span><span class=\"case-tile__price\"><span class=\"case-tile__cost\"><span class=\"icon icon--coin\"></span>4.90</span></span></span></article></li></ul></section>" },
        { file: 'item-grid.html', label: 'Item grid', sub: 'Shelves and strips', css: 'components/item-grid.css', states: "none, not interactive (the sort keys are the Segmented control's; items.js sets aria-pressed, data-dir, their words and the list's order)", screens: "My items, Public profile, History", round: 3,
          about: "A shelf of item cards with its title and the sort keys: one card to a row on a phone, from 600px as many as fit at 176px.",
          miniHtml: "<section class=\"item-grid\"><div class=\"item-grid__bar\"><h3 class=\"item-grid__h\">All items</h3><div class=\"item-grid__sort\"><span class=\"item-grid__l\">Sort by</span><div class=\"seg seg--s\"><span class=\"seg__opt\" aria-pressed=\"true\">Newest first</span><span class=\"seg__opt\">Highest value</span></div></div></div></section>" },
        { file: 'mode-row.html', label: 'Mode row', sub: 'Shelves and strips', css: 'components/mode-row.css', states: "none, not interactive (the live card's act is the Button's, the lift and the art the Mode card's)", screens: "Home, Cookie consent", round: 3,
          about: "The four ways to play on Home, one live and three not launched: four side cards from 992px of row, four stacked from 624, two side from 516, two stacked under it.",
          miniHtml: "<div class=\"mode-row\"><div class=\"mode-row__grid\"><article class=\"mode-card mode-card--cases mode-card--fit\"><span class=\"mode-card__art\" aria-hidden=\"true\"></span><h3 class=\"mode-card__name\">Cases</h3></article><article class=\"mode-card mode-card--battles mode-card--fit is-later\"><span class=\"mode-card__art\" aria-hidden=\"true\"></span><h3 class=\"mode-card__name\">Case battles</h3></article></div></div>" },
        { file: 'recent-drops.html', label: 'Recent drops', sub: 'Shelves and strips', css: 'components/recent-drops.css', states: "none drawn on a screen (the cards are links with the Recent drop card's states); the strip's :focus-visible ring is carried", screens: "Sign in, Case screen, Deposit, Geo gate", round: 3,
          about: "The best drops of a case by value: a strip of cards that scrolls sideways and snaps, each the link to its round, under its section head.",
          miniHtml: "<div class=\"recent-drops\"><ol class=\"recent-drops__strip\"><li class=\"recent-drops__cell\"><span class=\"recent-drop recent-drop--r2\"><span class=\"fig fig--money fig--title recent-drop__v\"><span class=\"fig__v\"><span class=\"icon icon--coin\"></span>47.30</span></span><span class=\"media media--skin recent-drop__art\"><img src=\"../concept/assets/skins/ak-47-redline.webp\" alt=\"\"></span><span class=\"recent-drop__w\">AK-47</span><b class=\"recent-drop__s\">Redline</b></span></li></ol></div>" },
        { file: 'ticker.html', label: 'Ticker', sub: 'Shelves and strips', css: 'components/ticker.css', states: "running (dot), hover and focus-within (the pause in the dot's place), pause hover and focus-visible; paused (.is-held, the pause's words Resume) and a drop arriving (.is-new), set by kit.js", screens: "17 of 19 screens: all but Responsible play, System pages", round: 3,
          about: "The live drops strip under the header: feed tiles newest first in one clipped row, a new one swinging in at the front, and the Live drops chip whose pause takes the dot's place on hover and focus.",
          miniHtml: "<div class=\"ticker\" style=\"min-height:0;padding:8px\" role=\"region\" aria-label=\"Live drops\"><div class=\"ticker__head\" style=\"position:static;display:inline-flex\"><button class=\"ticker__pause\" type=\"button\">Pause</button><span class=\"ticker__lbl\">Live drops</span></div></div>" },
        { file: 'case-stage.html', label: 'Case stage', sub: 'Case and proof', css: 'components/case-stage.css', states: "none of its own for the pointer or the keyboard (a batch prize's Sell is the Button's); its phases are set by stage.js: data-phase open and won, data-spin run, slow, land, --stage-charge, .case-stage--played, .is-landed, .is-at, .is-won, .is-leaving", screens: "Sign in, Case screen, Deposit, Geo gate", round: 3,
          about: "Where the case stands, the open runs and the prize lands: one region in three phases, at rest, open and won, for one to five cases, that never leaves the screen.",
          miniHtml: "<div style=\"display:flex;gap:6px;justify-content:center\"><div style=\"display:flex;width:72px;height:84px\"><div class=\"case-stage__card case-stage__card--r2\" style=\"flex:1\"><span class=\"case-stage__card-plate\"></span><img src=\"../concept/assets/skins/ak-47-redline.webp\" alt=\"\"><span class=\"case-stage__card-v\"><span class=\"icon icon--coin\"></span>47.30</span><span class=\"case-stage__card-glow\"></span></div></div><div style=\"display:flex;width:72px;height:84px\"><div class=\"case-stage__card case-stage__card--r3\" style=\"flex:1\"><span class=\"case-stage__card-plate\"></span><img src=\"../concept/assets/skins/m4a1-s-hyper-beast.webp\" alt=\"\"><span class=\"case-stage__card-v\"><span class=\"icon icon--coin\"></span>24.60</span><span class=\"case-stage__card-glow\"></span></div></div></div>" },
        { file: 'commit-block.html', label: 'Commit block', sub: 'Case and proof', css: 'components/commit-block.css', states: "focus-visible (Round details); guest, funded, short, open, outcome, interrupted set by stage.js as data-state", screens: "Sign in, Case screen, Deposit, Geo gate", round: 3,
          about: "Where money is spent: how many to open, the act with the total riding in it, the case's risk, and under them the balance after, the coin's peg, the RTP and expected value, and the hash before the act.",
          miniHtml: "<div class=\"commit\"><div class=\"commit__plate\"><div class=\"commit__act\"><button class=\"button button--primary button--l button--priced commit__go\" type=\"button\"><span>Open 1 case</span><span class=\"button__price\"><i class=\"icon icon--coin\" aria-hidden=\"true\"></i>12.40</span></button></div></div><p class=\"commit__line\">1 coin = $1.00 &middot; <a class=\"link\" href=\"#\">RTP 94.2 %, expected value 11.68&#160;coins</a></p></div>" },
        { file: 'data-table.html', label: 'Data table', sub: 'Case and proof', css: 'components/data-table.css', states: "none, not interactive (a ledger row's data-state=\"mismatch\" is data)", screens: "Sign in, Case screen, Deposit, History, Geo gate", round: 3,
          about: "Figures in rows that can be checked: every item in a case by tier as Drop cards, or a ledger, one row per event with its state and the reason beside it.",
          miniHtml: "<div class=\"data-table data-table--ledger\"><table class=\"data-table__t\"><tbody><tr><td class=\"data-table__when\">2026-08-18 09:12</td><td class=\"data-table__num\">50.00 coins</td><td><span class=\"data-table__state\">Complete</span></td></tr></tbody></table></div>" },
        { file: 'case-how.html', label: 'How this case works', sub: 'Case and proof', css: 'components/case-how.css', states: "none, not interactive; .is-on and .is-still set by motion.js", screens: "Provably fair, Sign in, Case screen, Deposit, Geo gate", round: 3,
          about: "How a price buys one round and how a round is checked, beside a ruler of the 100 000 tickets where a pin runs to the round's ticket and the item it lands in shows under the tear.",
          miniHtml: "<div class=\"case-how__ruler case-how__ruler--r2 is-on is-still\" style=\"--t: 0.417\"><div class=\"case-how__top\"><div class=\"case-how__line\"><i class=\"case-how__seg case-how__seg--r2 is-hit\" style=\"--a: 0; --w: 0.64\"></i><i class=\"case-how__seg\" style=\"--a: 0.64; --w: 99.36\"></i><b class=\"case-how__pin\"><span class=\"case-how__n\">417</span></b></div></div></div>" },
        { file: 'proof-fields.html', label: 'Proof fields', sub: 'Case and proof', css: 'components/proof-fields.css', states: "none, not interactive", screens: "Provably fair, Public result", round: 3,
          about: "The field set of a round proof in the dark hash well on the provably fair blue: what each field is, or a round's own values with Copy.",
          miniHtml: "<div class=\"proof-fields\"><p class=\"proof-fields__h\">What a round proof is made of</p><dl class=\"proof-fields__list\"><div><dt>Server seed hash</dt><dd>Published before the round runs</dd></div></dl></div>" },
        { file: 'settlement.html', label: 'Settlement', sub: 'Forms and notices', css: 'components/settlement.css', states: 'onto the balance, taken from it, nothing to send, written by copy-picker.js', screens: "Withdrawal", round: 12,
          about: 'What sending does to the balance, beside Send; on a phone a bar at the foot of the window.',
          miniHtml: '<span style="font-size:14px;font-weight:900">Settlement</span>' },
        { file: 'deposit-dock.html', label: 'Deposit dock', sub: 'Forms and notices', css: 'components/deposit-dock.css', states: "none, not interactive; the refusal above the act and the terms row's .is-missing are written by pay.js", screens: "Deposit; waits hidden, in a dialog or a panel, on 18 more", round: 3,
          about: "What arrives in coins at the peg, the bonus and its cap, what is charged, the terms row and the one act that pays; a refusal is said above the act.",
          miniHtml: "<div class=\"dock\"><div class=\"dock__recv\"><div class=\"dock__top\"><span class=\"dock__k\">You will receive</span><span class=\"dock__rate\">1 coin = $1.00</span></div><p class=\"dock__sum\"><span class=\"fig fig--money fig--head\"><span class=\"fig__v\"><i class=\"icon icon--coin\" aria-hidden=\"true\"></i>40.00</span></span><span class=\"dock__plus\">+</span><span class=\"dock__bonus-v\"><i class=\"icon icon--coin\" aria-hidden=\"true\"></i>2.00<small>Bonus</small></span></p></div></div>" },
        { file: 'limits-panel.html', label: 'Limits panel', sub: 'Forms and notices', css: 'components/limits-panel.css', states: "none, not interactive; the answer to a press (.note--hi saved, .note--refuse refused) and the said status line (.is-said) are written by rp.js", screens: "Responsible play", round: 3,
          about: "Responsible play's own block: what is in force now as stated moments, what a limit closes and never closes, the four limits as rows, and help that is not ours; never a countdown or a score.",
          miniHtml: "<div class=\"limits\"><section class=\"limits__force\"><h3 class=\"limits__force-h\">What is in force now</h3><ul class=\"limits__list\"><li class=\"limits__item\"><span class=\"limits__n\">Deposit limit</span><span class=\"limits__e\">$40.00 per week</span></li></ul></section></div>" },
        { file: 'verify-form.html', label: 'Verify form', sub: 'Forms and notices', css: 'components/verify-form.css', states: "recounting; not interactive itself; fair.js writes the refusals under the fields (aria-invalid), the result area and the form's own line", screens: "Provably fair", round: 3,
          about: "Paste a round and recompute it: four fields, the act, and one result area each recomputation replaces; matched, failed with a reference, unavailable, malformed; never a verified mark.",
          miniHtml: "<div class=\"verify\"><div class=\"verify__out\"><p class=\"verify__say\">Your recomputation and ours agree.</p></div></div>" },
        { file: 'copy-picker.html', label: 'Copy picker', sub: 'Forms and notices', css: 'components/copy-picker.css', states: 'shut, open, narrowed, no copy on sale, sold, written by copy-picker.js', screens: "Withdrawal", round: 12,
          about: 'One item on its way to Steam, shut on its cheapest copy; Change opens the shelf of copies.',
          miniHtml: '<span style="font-size:14px;font-weight:900">Copy picker</span>' },
        { file: 'status-notice.html', label: 'Status notice', sub: 'Forms and notices', css: 'components/status-notice.css', states: "none, not interactive; the tone (--progress, --stopped, --failed) is in the markup it arrives with", screens: "Sign in, Deposit, Withdrawal, Profile, Settings, History, Legal and policy, Support and contact", round: 3,
          about: "What happened to a payment or a sign in, in words with what still holds: a mark tile in its tone, the state as a heading, the sentences, the steps, the moment, the reference and the acts.",
          miniHtml: "<div class=\"notice notice--progress\"><span class=\"notice__mark\" aria-hidden=\"true\"><i class=\"icon icon--history\"></i></span><div class=\"notice__body\"><p class=\"notice__h\">Crediting</p></div></div>" },
        { file: 'proof-block.html', label: 'Proof block', sub: 'Case and proof', css: 'components/proof-block.css', states: "focus-visible (the scope line's link); the round's state (settled, matched, mismatched, no proof, failed) is content, the badge's words and the well's lines the product writes", screens: "Public result",
          about: "The round and how to check it on its public page: the title and the round's state as a badge in words, the round's values in the dark hash well with Copy, the one line that says what the proof covers and what it does not, and the act; no verified mark anywhere.",
          miniHtml: "<section class=\"proof\"><div class=\"proof__head\"><p class=\"proof__h\">The round, and how to check it</p><span class=\"badge badge--status\">Settled</span></div><div class=\"proof-fields proof-fields--values\"><div class=\"proof-fields__list\"><div class=\"kv kv--on-plate\"><span class=\"kv__k\">Nonce</span><span class=\"kv__v\">41 207</span></div></div></div></section>" },
        { file: 'case-head.html', label: 'Case head', sub: 'Case and proof', css: 'components/case-head.css', states: "none, not interactive (the favourite, the crumb and How it works keep their own; the stage's phases are set by stage.js on the stage)", screens: "Sign in, Case screen, Deposit, Geo gate",
          about: "The case block's head and the ground its stage stands on: the breadcrumb and How it works, the case's name with its one line, the favourite, and under them the Case stage on the head's navy, which stays dark in both themes.",
          miniHtml: "<section class=\"case-head\" style=\"padding-bottom:12px\"><div class=\"case-head__head\"><div class=\"case-head__nav\"></div><div class=\"case-head__title\"><p class=\"case-head__name\">Ironbound</p><p class=\"note note--soft note--label case-head__line\">Nine items, one open.</p></div><div class=\"case-head__flank\"></div></div></section>" },
        { file: 'signin-block.html', label: 'Sign-in block', sub: 'Forms and notices', css: 'components/signin-block.css', states: "asked, one of two, both made, on the way out: set by kit.js (.is-missing and aria-invalid on the row, the Note line in .signin__why); no hover, focus or press of its own", screens: "Sign in; waits hidden, in a dialog or a panel, on 16 more",
          about: "The two declarations, each its own row and act, the refusal under them that names what is missing, Sign in with Steam, the three other providers and the foot plate that says what Steam is needed for; a failure takes the providers' place.",
          miniHtml: "<div class=\"signin\"><p class=\"signin__or\">or continue with</p><div class=\"signin__note\"><p class=\"signin__line signin__line--guard\"><span class=\"signin__tile signin__tile--guard\" aria-hidden=\"true\"><i class=\"icon icon--shield\"></i></span><span>We never ask for your password.</span></p></div></div>" },
        { file: 'payment-panel.html', label: 'Payment panel', sub: 'Forms and notices', css: 'components/payment-panel.css', states: "the provider tile: hover, focus-visible, chosen (:checked, the person's press); the step is pay.js's [hidden] on the panes", screens: "Deposit; waits hidden, in a dialog or a panel, on 18 more",
          about: "Add funds as one form in two steps: the bonus strip, the code and the country, then the ways to pay; a route's head, a notice where one stands, the route's form beside the dock that says what arrives, what is charged and Pay.",
          miniHtml: "<div class=\"pay-panel\"><div class=\"pay-panel__offer\" style=\"padding-right:20px;min-height:0\"><span class=\"pay-panel__offer-v\" aria-hidden=\"true\">+5%</span><p><strong>+5.00% bonus</strong></p></div></div>" },
        { file: 'dialog.html', label: 'Dialog', sub: 'Forms and notices', css: 'components/dialog.css', states: "open and closed: [hidden] on .dialog__layer, set by kit.js (shown open in a stand frame); no hover, focus or press of its own (the close and the acts are the Button's)", screens: "Case catalogue, Responsible play, Sign in, Deposit, My items, Geo gate; waits hidden, in a dialog or a panel, on 13 more",
          about: "One layer over the page with a close, a heading and its content, the page dimmed behind: sign in in two columns, a plain question, Add funds, the filters at the right edge; a sheet at 360, a card from 600px.",
          miniHtml: "<div class=\"dialog dialog--plain\" style=\"max-width:240px\"><div class=\"dialog__body\" style=\"padding:14px\"><p class=\"dialog__h\" style=\"font-size:16px\">Cash out</p><p class=\"dialog__p\" style=\"font-size:12px\">Sold to us, paid to your wallet.</p></div></div>" },
        { file: 'cookie-consent.html', label: 'Cookie consent', sub: 'Forms and notices', css: 'components/cookie-consent.css', states: "asked, the purposes, answered ([hidden]): set by kit.js from the body's data-cookie and the footer's Cookie settings; its controls keep their own", screens: "every screen, 19 of 19", round: 12,
          about: 'The question about cookies and its answer: a card at the foot of the window over a page that stays free to read, Accept all and Reject all in one form.',
          miniHtml: '<div style="display:grid;gap:8px;width:220px;padding:12px;border-radius:12px;background:var(--bg-layer);box-shadow:var(--line-edge-lit)"><b style="font-size:12px">Before we store anything on your device</b><span style="display:flex;gap:6px"><span class="button button--ghost button--s">Accept all</span><span class="button button--ghost button--s">Reject all</span></span></div>' } ] },
      // The patterns, stage 09 step 2 (D-282): fixed compositions of the components above, after the last level as their @import stands
      // after the components'; the pack's ladder Foundations, Atoms, Molecules, Organisms, Patterns, Check. level 'pattern' puts the rows
      // into the hub's inventory beside the components
      { label: 'Patterns', level: 'pattern', pages: [
        { file: 'patterns.html', label: 'Patterns', sub: 'The group', css: 'patterns/', states: 'none: a pattern has no states, its components keep theirs',
          screens: 'the rule of choice, the condition of three screens, the candidates',
          about: 'When to take a pattern and when the components alone, the condition a pattern exists on (three grey screens), every pattern as a card with its two counts, and the candidates that wait for a third screen.',
          miniHtml: '<div style="display:grid;gap:6px;width:180px"><i style="height:22px;border-radius:6px;background:var(--bg-fair)"></i><i style="height:10px;border-radius:3px;background:var(--bg-wash)"></i><i style="height:10px;width:70%;border-radius:3px;background:var(--bg-wash)"></i></div>' },
        { file: 'page-head.html', label: 'Page head', sub: 'Patterns', css: 'patterns/page-head.css', states: 'none: the placing only; the crumb, the acts and the heads keep their own',
          screens: 'grey 9: the catalogue, Provably fair, Responsible play, Legal, Support, My items, History, Profile, Settings; in colour 4 of them, and the case screen outside the count',
          about: 'The head a screen below Home opens with, the crumb, the one H1, a line and sometimes its acts, standing as a band at the top of the column from 900px.',
          miniHtml: "<header class=\"shelf-head\" style=\"width:300px;padding:14px 16px;min-height:0\"><nav class=\"crumb crumb--lit\" aria-label=\"Breadcrumb\"><ol><li><a href=\"#\">Home</a></li><li><span aria-current=\"page\">Cases</span></li></ol></nav><p class=\"shelf-head__h\" style=\"font-size:16px;margin:6px 0 0\"><span class=\"shelf-head__h-1\" style=\"font-size:18px\">All CS2 cases,</span> <span class=\"shelf-head__h-2\" style=\"font-size:10px\">with published chances and values</span></p></header>" } ] },
      // The check, stage 08 step 9: evidence about the system, not a part of it, so it stands after the levels (the pack's group of the check)
      { label: 'Check', pages: [
        { file: 'batch-1.html', label: 'Blocks for batch 1', about: 'What Profile, Settings and Public profile need and the system did not have, live, wide and on a phone, before any screen is built.' },
        { file: 'batch-2.html', label: 'Blocks for batch 2', about: 'What History and Public result need and the system did not have: the round row and its filters, the prize, the case, the winner, the owner\'s acts, live, wide and on a phone, before any screen is built.' },
        { file: 'batch-3.html', label: 'Blocks for batch 3', about: 'What System pages, Cookie consent and Geo gate need and the system did not have: the failure card, figures that cannot be read, the cookie card and its purposes, the check and the cap, live, wide and on a phone, before any screen is built.' },
        { file: 'batch-4.html', label: 'Blocks for batch 4', about: 'What Support and the legal pages need and the system did not have: questions by topic, the form, the appeal with a file attached, the ticket and its answers, one template for every legal document, live, wide and on a phone, before any screen is built.' },
        { file: 'batch-5.html', label: 'Blocks for Send to Steam and Deposit', about: 'What the two money screens lacked: the copy picker and its shelf, the total beside Send, the payment being sent and the payment landing, live, wide and on a phone, before the screens change.' },
        { file: 'critique-12.html', label: 'The whole product, the critique', about: 'Stage 12, step 7: what two instruments found over all 19 screens, what is the founder\'s to decide, what is corrected and what was withdrawn.' },
        { file: 'audit-12.html', label: 'Everything so far, the audit', about: 'Stage 12, before the close: the look, the behaviour, the research, the system and the words, checked after the corrections.' },
        { file: 'audit-close.html', label: 'After the close, the last audit', about: 'Stage 12, after the close: the look, the behaviour, a new reader and the source, before stage 13.' },
        { file: 'account-review.html', label: 'The account on a phone, a critique', about: 'After the handoff: My items, History, Profile and Settings on a phone, 15 findings, before and after.' },
        { file: 'large-text.html', label: 'Large text, before and now', about: 'Backlog 54: the text enlarged in the browser, 12 places on a phone and a computer, before and now, D-352.' },
        { file: 'late-letter.html', label: 'The late withdrawal letter', about: 'Backlog 47: the letter that says a withdrawal is late, two forms, when it is sent and to which address, D-354.' },
        { file: 'whole-product.html', label: 'The whole product, counted', about: 'The third census, the first over all 19 screens: one job in several forms, a control without a form, and what the system draws and no screen wears, with what waits for the founder.' },
        { file: 'pixel-proof.html', label: 'The proof', about: 'Every screen of the sample before the move onto the system and after it, each difference with the row that explains it; the critique by class, the audit, the consolidation and the census in numbers.' } ] }
    ]
  };

  function here() { var p = location.pathname.split('/').pop(); return p || 'overview.html'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function panel() {
    var cur = here(), h = [];
    h.push('<a class="kp-out" href="../../index.html">&larr; Design process</a>');
    h.push('<div class="kp-head"><span class="kp-badge">Design system</span><span class="kp-sub">tokens and components</span><a class="kp-all" href="overview.html">Whole system &rarr;</a></div>');
    h.push('<div class="kp-theme" role="group" aria-label="Theme"><button type="button" data-t="dark">Dark</button><button type="button" data-t="light">Light</button></div>');
    h.push('<nav class="kp-tree" aria-label="The stand">');
    window.KIT_NAV.groups.forEach(function (g, gi) {
      var open = g.pages.some(function (p) { return p.file === cur; }), lastSub = null;
      h.push('<div class="kp-group' + (open ? ' is-open' : '') + '"><button type="button" class="kp-gh" aria-expanded="' + open + '" aria-controls="kp-g' + gi + '">' + esc(g.label) + ' <span class="kp-n">' + g.pages.length + '</span></button><div class="kp-pages" id="kp-g' + gi + '">');
      g.pages.forEach(function (p) {
        var is = p.file === cur;
        if (p.sub && p.sub !== lastSub) { h.push('<span class="kp-sub-h">' + esc(p.sub) + '</span>'); } lastSub = p.sub;
        h.push('<a class="kp-page' + (is ? ' is-current' : '') + '" href="' + p.file + '"' + (is ? ' aria-current="page"' : '') + '>' + esc(p.label) + '</a>');
        if (is && window.KIT_SECTIONS && window.KIT_SECTIONS.length) {
          h.push('<div class="kp-secs">' + window.KIT_SECTIONS.map(function (s) { return '<a class="kp-sec" href="#' + s.id + '">' + esc(s.label) + '</a>'; }).join('') + '</div>');
        }
      });
      h.push('</div></div>');
    });
    h.push('</nav><div class="kp-foot"><a href="../overview.html">&larr; Product (all screens)</a><a href="../concept/concept.html">Product language (Concept) &#8599;</a></div>');
    var aside = document.createElement('aside'); aside.className = 'kp'; aside.id = 'kit-panel'; aside.setAttribute('aria-label', 'Design system'); aside.innerHTML = h.join('');
    var scrim = document.createElement('div'); scrim.className = 'kp-scrim';
    var tog = document.createElement('button'); tog.type = 'button'; tog.className = 'kp-toggle'; tog.setAttribute('aria-controls', 'kit-panel'); tog.setAttribute('aria-expanded', 'false');
    tog.innerHTML = '<span aria-hidden="true">&#9776;</span> Design system';
    document.body.insertBefore(scrim, document.body.firstChild); document.body.insertBefore(aside, scrim); document.body.insertBefore(tog, aside);
    function shut() { aside.classList.remove('is-open'); scrim.classList.remove('is-open'); tog.setAttribute('aria-expanded', 'false'); }
    tog.addEventListener('click', function () { aside.classList.add('is-open'); scrim.classList.add('is-open'); tog.setAttribute('aria-expanded', 'true'); });
    scrim.addEventListener('click', shut);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
    aside.addEventListener('click', function (e) {
      var b = e.target.closest('.kp-gh');
      if (b) { var g = b.parentNode, o = !g.classList.contains('is-open'); g.classList.toggle('is-open', o); b.setAttribute('aria-expanded', String(o)); return; }
      var t = e.target.closest('.kp-theme button'); if (t) { setTheme(t.getAttribute('data-t')); return; }
      if (e.target.closest('a')) shut();
    });
    setTheme(readTheme());
  }

  var MINI = {
    arch: '<i style="width:34px;height:22px;border-radius:5px;background:var(--bg-act)"></i><i style="width:34px;height:34px;border-radius:5px;background:var(--bg-card-deep);box-shadow:var(--line-edge-lit)"></i><i style="width:34px;height:48px;border-radius:5px;background:var(--bg-layer);box-shadow:var(--line-edge-lit)"></i>',
    color: ['--bg-page', '--bg-card', '--bg-tile', '--bg-act', '--bg-lit', '--text-money', '--bg-match', '--bg-rarity-3', '--bg-rarity-5', '--text-body'].map(function (v) { return '<i style="width:22px;height:60px;border-radius:5px;background:var(' + v + ');box-shadow:var(--line-edge)"></i>'; }).join(''),
    type: '<span style="font-weight:900;font-size:40px;line-height:1;color:var(--text-hi)">Aa</span><span style="display:grid;gap:4px;font-size:12px;line-height:1.2"><b style="color:var(--text-hi);text-transform:uppercase;font-size:13px;font-weight:900">Before you spend</b><span style="color:var(--text-body)">RTP, in coins</span><span style="color:var(--text-money);font-weight:900">1 250</span></span>',
    geom: [4, 8, 12, 16, 24, 32].map(function (n) { return '<i style="width:' + n + 'px;height:' + n + 'px;background:var(--bg-lit);border-radius:2px"></i>'; }).join('') + '<i style="width:40px;height:40px;border:3px solid var(--text-hi);border-radius:12px 0 0 0;border-right:0;border-bottom:0;margin-left:10px"></i>',
    icons: ['box', 'battle', 'shield', 'steam', 'gift', 'crown', 'bolt', 'skull'].map(function (n) { return '<i class="kt-ic" style="--i:var(--icon-' + n + ');font-size:24px;color:var(--text-hi)"></i>'; }).join(''),
    resp: [40, 64, 96].map(function (w) { return '<i style="width:' + w + 'px;height:48px;border-radius:6px;background:var(--bg-tile);box-shadow:var(--line-edge-lit)"></i>'; }).join(''),
    motion: [0, 18, 30].map(function (x) { return '<i style="width:44px;height:44px;border-radius:50%;background:var(--text-link);opacity:' + (0.35 + x / 50) + ';translate:0 ' + (30 - x) + 'px"></i>'; }).join(''),
    depth: '<i style="width:44px;height:44px;border-radius:10px;background:var(--bg-card);box-shadow:var(--depth-card)"></i><i style="width:44px;height:44px;border-radius:10px;background:var(--bg-mode-cases);box-shadow:var(--line-lit-top)"></i><i style="width:44px;height:44px;border-radius:10px;background:var(--bg-fair);box-shadow:var(--depth-fair)"></i>'
  };
  // a card is a link, so a link in its sample is drawn as a span: a link inside a link breaks the card in two
  function cards() {
    var box = document.getElementById('kit-cards'); if (!box) return;
    var h = [];
    window.KIT_NAV.groups.forEach(function (g) {
      g.pages.forEach(function (p) {
        if (p.file === 'overview.html') return;
        h.push('<a class="kc" href="' + p.file + '"><div class="kc-mini" aria-hidden="true" inert>' + (p.miniHtml || MINI[p.mini] || '').replace(/<a\b([^>]*)>/g, function (t, at) { var c = at.match(/class="[^"]*"/); return '<span' + (c ? ' ' + c[0] : '') + '>'; }).replace(/<\/a>/g, '</span>') + '</div><span class="kt-eyebrow">' + esc(g.label) + '</span><b>' + esc(p.label) + '</b><p>' + esc(p.about) + '</p></a>');
      });
    });
    box.innerHTML = h.join('');
    var inv = document.getElementById('kit-inventory'); if (!inv) return;
    var rows = [];
    window.KIT_NAV.groups.forEach(function (g) { if (!g.level) return; g.pages.forEach(function (p) {
      if (/\/$/.test(p.css || '')) return; // a group's own page (patterns.html) is not a row
      rows.push('<tr><td><a href="' + p.file + '">' + esc(p.label) + '</a></td><td class="n">' + g.level + '</td><td>' + esc(p.sub || '') + '</td><td><code>design/system/' + esc(p.css) + '</code></td><td>' + esc(p.states) + '</td><td>' + esc(p.screens) + '</td></tr>'); }); });
    inv.innerHTML = rows.join('');
  }
  function start() { panel(); cards(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
