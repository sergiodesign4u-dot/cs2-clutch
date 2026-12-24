# Architecture of the system

The rules of `design/system/`, the code the product loads, and of `design/kit/`, the stand that shows it. Written at stage 08 step 4, 26 November 2026; brought to the system as it stands at the stage's close, step 9, 1 December 2026 (`D-278`). Its visible place is `design/kit/architecture.html`, the first page of Foundations, and a change here rebuilds that page in the same step.

## Two ladders, both called levels

They are different axes, and mixing them is the commonest mistake (`CLAUDE.md`, "Two ladders").

**The ladder of tokens: where a value comes from.** Two levels a theme can see, in one file, `design/system/tokens.css`, and a third a component owns. At the close of stage 08: 515 primitives, 132 roles and 47 component tokens; 532, 139 and 47 on 23 December 2026, counted by `handoff/tools/build-map.js`, which counts them again whenever it runs; every role and component token in both themes.

1. **Primitive.** A raw value with its origin comment beside it, carried from `design/kit/kit.css` line for line: `--color-*`, `--space-*`, `--radius-*`, `--size-*`, `--tracking-*`, `--font-*`, `--motion-*`, `--shadow-*`, `--gradient-*`, `--blur-*`, `--filter-*`, `--shape-*`, `--icon-*`. The pictures, `--art-*`, live beside it in `design/system/art.css` (`D-259`).
2. **Semantic.** A role a component reads: a job that repeats in two blocks or more, may part from its neighbour, and paints one surface. Every role is a `var()` of a primitive, never a literal, and its comment says who reads it, its parent and its contrast in both themes.

A component token, a third level, is made only at step 5 and only where a state finds no semantic role. A job that two components or more repeat is a role even when the components bring it, not a token of each: the atoms brought four (`--line-act`, `--line-lit`, `--line-control`, `--bg-error`, D-264), the molecules five (`--line-focus-on-plate`, `--text-meta-on-plate`, `--bg-scrim-sheet`, `--bg-handle`, `--depth-menu`, D-265), the organisms nine (`--bg-toggle-hover`, a state, `--text-fail`, `--bg-fail-wash`, `--text-risk-extreme`, `--bg-error-wash`, `--line-edge-lit-on-plate`, `--line-edge-on-plate`, `--line-lit-on-plate`, D-266; `--text-lead-on-plate`, D-267). What one block needs stays its own token, even on a plate that keeps its colour in both themes (D-266).

**The ladder of components: what contains what.** Level is one plus the highest level of what the component contains, capped at three:

1. **Atoms** contain no component.
2. **Molecules** contain an atom.
3. **Organisms** contain a molecule or an organism. The cap holds: whatever an organism contains, it stays an organism. Inside the level, one that contains another loads after it.

From stage 09, **patterns** stand above the organisms. The level is produced once, in `design/kit/inventory.md`, and only read after that: it sets the files, the `@import` order, the stand's groups and the order of the rounds. Grouping by purpose at the top level is forbidden: by purpose a button and the sign in dialog are both "forms", although one holds the other.

## Roles and their names

The prefix of a role names the surface it paints, because each surface has its own threshold (WCAG 1.4.3 and 1.4.11).

| Prefix | Surface | Threshold |
|---|---|---|
| `--text-*` | ink: words, and glyphs | 4.5:1; 3:1 for a glyph or large text |
| `--bg-*` | fill: grounds, plates, marks | 3:1 where the fill carries meaning; a ground is what ink is measured on |
| `--line-*` | line: rules, edges, rings | 3:1 where the line carries meaning; a decorative divider is exempt |
| `--depth-*` | a lift, a glow, a shadow under art | none; colour without a contrast job |

The suffix `-on-plate` marks the same job standing on a coloured plate or a picture rather than on the theme's ground (`--text-hi` and `--text-on-plate`): the theme moves the ground and leaves the plate, so the two part in the light theme. A role on one surface never paints another, even at the same value: a fill on a 12px label passes as a fill and fails as text.

## What a component reads

- **Colour only through the semantic level.** The theme and a rebrand override colour, and a component that reads a colour primitive is a hole the first theme finds. The exception is named: a colour read in one block only stays a primitive that block reads, its own picture; step 9 decided the 167 such colours one by one (`D-278`, `tokens-audit.md`, "Step 9: the verdict on the single-reader colours"). A colour that gains a second reader becomes a role (`--bg-price-plate`, the same step).
- **Geometry, type and motion straight from the primitives.** A radius, a gap or a duration has nothing to override.
- **No literal.** No hex and no pixel value in a component's file; a state reads a state token (`--bg-hover`, `--bg-active`, `--line-focus`), made at step 5 in both themes, or, where it lands on no role, a component token (`--button-bg-disabled`) made by the founder's decision at the round's gate (`D-263`). There is no opacity for disabled: disabled is drawn once, on the Button, and a control otherwise stays live and refuses (`D-58`).

## The themes

The product is dark from its first day (design principle 4, `D-258`) and ships dark only (`D-276`, Q7): the light pair is the system's stress test, kept so that a role doing two jobs shows, switched on the stand alone (`design/kit/_nav.js`); the screens carry no switch since `D-277`. `:root` holds the dark roles, and `[data-theme="dark"]` repeats them, so a part of a page can stay dark inside a light one. `[data-theme="light"]` overrides the semantic level only, never a primitive. Every role has its pair. A pair is not a mirror: contrast is measured against the opposite ground, so the light theme takes another step of a colour, or a new value named "variable, value, why" in `tokens-audit.md`.

## Two folders

```
design/system/      what the product loads; a package that can be lifted out whole
  tokens.css        primitive, semantic, the light pair
  base.css          reset, the page's type and ground
  art.css           the pictures
  index.css         from step 5: tokens, base, art, then @import by level, then layout, then the screens
  js/  marks/       the product's scripts and its marks, moved in at step 8 (D-274)
  layout.css        the shell's layout and the screen's column, after the components (step 6, D-269)
  components/       one file per component
  screens/          one file per screen for its own blocks and their placing (D-259; written at step 6)
design/kit/         what shows the system to a person
  _nav.js _page.css the stand's panel and its own styles; _tokens.js reads tokens.css for the pages
  overview.html     the hub
  *.html            a page per foundation, per component
  pixel-proof.html  the proof of stage 08, in its own group "Check" after the levels
  docs/             the audit, the census, the critique log, the backlog, this file; the inventory stays at design/kit/inventory.md (D-258)
design/v4/kit.css   stage 07's flat kit, frozen at step 8 (D-275, Q12); no screen links it
```

A product class in the stand, or a stand style in a component's file, is a defect. No screen of `design/` links `_page.css`.

## States

A state is drawn by the component that has it, never added to one that has none, and never faked with a class the product does not wear. The ring is `:focus-visible`, never `:focus`. Hover sits under `@media (hover: hover)`, so a touch screen opens what hover opens by focus or by the choice itself (the Item card's acts open with the tick). Each interactive page shows rest live and the other states as snapshots in both themes, re-shot by `design/kit/tools/shoot-states.js` and checked byte for byte with `--check`.

**A press area is drawn by nothing.** Where a control is drawn smaller than its press, a centred `::before` of at least `--size-tap` (44px) is the press, and nothing visible moves: a standing Text link, the shell's buttons and links, the language trigger; a small control inside content keeps at least 32px, the small button's height (`D-144`, `D-278`). Two controls stacked closer than that part their presses at the middle of their gap.

## Why `@import` goes by level

`index.css` loads `tokens.css`, `base.css` and `art.css` first, then the atoms, then the molecules, then the organisms, then `layout.css`, then the patterns (`patterns/`, from stage 09, `D-281`), then the screens' own blocks. A pattern is built from components and places a block in the column, so it loads after both and before a screen's own rules. `layout.css` comes after every component because the column sets a block's margins at the same weight a component may set its own: loaded first, from `base.css`, it lost to the Note line's `margin: 0`, the Dialog's `margin: auto` and the Limits panel (found at step 6, `D-269`). Inside a level, a component that contains another loads after it. The cascade then lets a container adjust what it holds, and never the other way round. Alphabetical order would let a Button load after the Dialog that styles it.

## Contribution to the system

**New appears first in `design/system/`, then on a screen, never the other way round** (`D-284`). A screen that needs what the system lacks orders it from the system; it does not draw it. Eight kinds, each with its addresses.

1. **A component.** All five at once, or it is not ready:
   1. `design/system/components/<name>.css`, its states in both themes;
   2. `design/kit/<name>.html`, its page with the five blocks: anatomy, variants, when to use, rule and anti-rule, states;
   3. its record in `design/kit/_nav.js`, **in the group of its level**;
   4. its row in `design/kit/inventory.md`, **with its level**;
   5. its `@import` **in its level's group** of `index.css`, never at the end of the file.

   The last two are written out because they are the ones skipped: the system is already assembled, appending at the end looks safe, and that is how the ladder of levels falls apart in a few months. A card on the hub is not a sixth: the registry draws it.
2. **A rule of use.** A row in "Rules of use" above, its source filled in: counted on the grey screens, taken by a decision, or caught by a critique on two screens or more. Then "Constraints" on the page of every component it names, with a link back. A rule that lives in someone's head or in a chat does not hold the next time.
3. **A composition.** On three grey screens, counted on `wireframes/`, never on the coloured sample: a pattern, the same five a step up. `design/system/patterns/<name>.css`, its page, its record in the registry's Patterns group, its row in the inventory, its `@import` after `layout.css` and before the screens. It holds a placing, no look: a look it seems to need is a missing component, built first. On two screens: markup, and a row under Candidates on `design/kit/patterns.html`.
4. **A value.** In `tokens.css` at its level: a raw value with its origin is a primitive; a role named by the surface it paints is semantic; a component token only where no role holds it (`D-263`). A state's token has its value in both themes at once. A change to a value is a row in `tokens-audit.md`, "variable, was, becomes, why".
5. **Anything else on a screen: forbidden.** A screen's page holds markup on the system's classes and the data a component's page names, nothing more: no `<style>`, no value, no colour of its own. A block that one screen alone wears lives in `design/system/screens/<screen>.css` and reads roles and primitives as a component does. **A new coloured screen** is its page, `design/<name>.html`, flat, with the design-only sidebar contract (an empty `<aside id="sidebar">`, `NAV_BASE`, `_nav.css`, `_nav.js`), plus its entry in `design/_nav.js` (`DESIGN_NAV.screens`: the node, its states and each state's grey original), which also draws it on the coverage map of `design/overview.html`; its behaviour, where it has one, sits in `design/system/js/` beside `pay.js` (`D-286`, `D-313`).
6. **A width rule.** Into a token (a value shared), a component's file through `@container` (how a brick behaves in its place), a pattern's file (how a composition behaves), or through `@media` into the shell's file, `layout.css`, and the files of the shell's organisms and the layers, which measure the window. **In a screen's file, a width `@media` is forbidden** (a query on the person's settings, `prefers-reduced-motion` or `hover`, is not a width rule and stands where its block is, `D-295`): a block that one screen alone wears measures its place with `@container`, the column `page` or its own, at the numbers of the registry in `design/kit/docs/responsive.md`. **A new point is the founder's decision,** with its row in `tokens-audit.md`: the product's two points, `--bp-layer-float` and `--bp-shell-wide`, are enough, and a third is never added quietly (stage 10, `D-293`). **A heading's or a lead's size does not switch at a width:** it is a `clamp()` measured on its place, `cqi` with a rem addend so zoom still scales it (`D-295`). Small sizes that switch with a compact component's form are the founder's named exceptions (`D-296`), listed in `responsive.md`, "Type that still switches"; a new one is added there with its reason or not at all.
7. **A movement.** Its length and curve into a token (a value shared), the movement into the component's file (how a brick answers), a pattern's file (how a composition moves). **On a screen, `transition`, `animation` and `@keyframes` are forbidden:** in `design/*.html` and in `design/system/screens/` alike. Four blocks that are no components keep theirs in a screen's file, on tokens, a closed list (`D-304`, `D-310`): My items' selection bar and Steam state, the catalogue's shelf head, the ways to pay. A state a press brings asks `KitAppear` in `kit.js` for its fade. **A fourth duration, a new curve or a new exception is the founder's decision** with its row in `design/kit/docs/motion.md`, "Named exceptions". A new screen starts from its row in "Screens to moments" and passes `less-motion.js`.
8. **A behaviour.** What a press does lives in `design/system/js/`, never in a screen's file: what two screens share in `kit.js`, one screen's own in one script a screen (`pay.js`, `items.js`, `copy-picker.js`, `settings.js`, `profile.js`). It reads classes, states and `data-` hooks, writes a state and never a style, takes its words from `microcopy.md`, and does nothing where its root is missing. Counted before it was written: eleven scripts already lived there (`D-313`); sixteen since stage 12.

## Where a change goes

- **A value** (a colour, a size, a duration): one line in `tokens.css` and a row in `tokens-audit.md`, "variable, was, becomes, why". It reaches every component through `var()`.
- **A form** (a variant, a part, a state): the component's file and its page.
- **A screen's markup:** the screen, wearing the system's classes. A screen never holds a value of its own.
- **A value a page hands the system:** only as data a component's page names (the Item card's tier from a rarity role, the Money strip's two plate colours, `D-278`), never a look of the screen's own.

## Rules of use

Written at stage 09 step 1, 2 December 2026 (`D-281`), from one pass over the whole product: the grey corpus, all 133 pages of `wireframes/` rendered at 1440 and 375, gave the count; the 44 coloured pages of `design/` gave the check. A pattern is what repeats on three screens or more; a rule of use is what never happened although it could. Each rule names where it comes from, and a rule with no source is not taken. Its visible place is the section "Rules of use" on `design/kit/architecture.html`, and each component a rule names carries it again, under "Constraints" in its own Rule and anti-rule block, with a link back here. This section is the one author.

Two classes, and neither is an anti-rule. **Composition**: how many of a component stand together, or beside what; checked by counting on the new screen. **Context**: where a component never appears; checked against the list of screens. A rule that says "take this component, not that one" is a substitution and stays the anti-rule on the component's page.

A screen here is what is in view at once, a window of 1440 by 900 or 375 by 812, not the whole page (the founder, `D-281`): "одна дія на екран праймери а не на страницу" (one primary act per screen, not per page). A layer is a screen of its own, and what stands behind its scrim is not counted against it.

| # | Rule, in the system's classes | Class | Where it comes from | Components | How to check it on a new screen |
|---|---|---|---|---|---|
| R1 | No more than one `.button--primary` in view at once, shell and content together. A second act in view takes `.button--ghost`. A page for reading may carry none, and Responsible play carries none. **Named exceptions**, as the colour stands on 2 December 2026, the founder's choice of naming them over changing the screens (`D-281`): (a) the outcome, Open again and Sell, both main; (b) a guest's header Sign in beside the screen's own filled act: the case screen's Sign in, Provably fair's Check a round, Public result's Recompute it yourself, Report this round and Check a round (stage 12, `D-316`), an earlier version's Read the current version and Support's Send (`D-320`), the catalogue's Sign in to see your tier, Home's Open a case; (c) the Footer's Support beside a screen's last act once the footer scrolls into view: Deposit's Pay, Try again, Redeem, Done, I have sent it and Add skins, the catalogue's empty and filtered states, Responsible play, Send to Steam's Send at 1440 (stage 09 step 5, `D-285`: the first screen built after the rule met the same pair and the list was too narrow by one; the case is the class, the Footer's Support in the last window, not the list); (d) an account page, the Account head's Add funds beside the page's own act: My items' Send to Steam or See the cases, and since `D-314` Profile's See it as a stranger does, since `D-316` History's Appeal this while withdrawals are paused, since `D-348` the same on My items, and Settings' Save trade URL or Go to My items, the pair the founder accepted on `batch-1.html`; (e) Home, Open a case beside All cases at 1440, All cases beside the daily case's act at 375; (f) the case screen at 360, the sticky commit bar repeating the commit's own act: one act in two places, counted once | composition | `wireframes/docs/conventions.md` 1.6 and 9; stage 04 critique 3.3 (twelve pages with two, one with three, fixed by `D-140`); `DESIGN.md` "Do's and Don'ts" (`D-226`); the count: in grey 124 of 266 windows hold one and 14 hold two, all of them (a) and (f); in colour 30 of 94 hold one and 60 hold two or three, all of them (a) to (e) | Button, Header, Footer, Account head, Commit block | scroll the screen by half a window and count the filled acts in each; any window with two that is not one of (a) to (f) is a defect of the screen |
| R3 | One Status notice on a screen; two never stack | composition | the count: never more than one on a page, on the 6 screens that carry one | Status notice | count the notices |
| R4 | One Empty state on a screen | composition | the count: never more than one, on 7 screens | Empty state | count them |
| R5 | One Dialog open at a time; while it is open its act is the screen's act | composition | the count: never more than one, on 5 screens; `conventions.md` 1.6, a layer is its own screen | Dialog | open every layer of the screen and see that none opens over another |
| R6 | One Breadcrumb, at the head of the screen, alone or inside a head | composition | the count: never more than one, on 11 screens | Breadcrumb | count it; it is the first thing in the column or in the head |
| R8 | An act that refuses, or that costs, carries its Note line beside it; a disabled look never stands alone | composition | `D-58`; `conventions.md` 9, the control contract; the count: a Button beside a Note line on 9 screens. The one disabled act, Exchange on My items, carries its reason (`D-239`) | Button, Note line | every refusing or costing act has a Note line in the same zone |
| C1 | On the named boundaries the Ticker is not shown and the Header's Add funds carries no bonus: Responsible play in every state, Deposit at its ceiling, the system pages. The set is named, not derived from "a failure": a stop elsewhere, Send to Steam's five failure states among them, keeps the Ticker as its grey does (stage 09 step 6, `D-286`) | context | the count: `feed: false` on 13 grey pages; `D-79`, `D-94`, node 0.8 section 3. Holds in colour. Add funds on Responsible play with no limit set still leads to Deposit and its bonus, as the grey does | Ticker, Header | on such a screen, no Ticker and Add funds without its percentage |
| C2 | The shell is never stripped: Header, Rail, Bottom bar and Footer on every screen. The one exception is the 500 whose carriers cannot render | context | the count: 132 of 133 grey pages; `conventions.md` 4, no dead end | Header, Rail, Bottom bar, Footer | all four carriers present |
| C3 | Money is never a Bottom bar item; the Bottom bar holds only what the Rail holds | context | root `CLAUDE.md`, "Information architecture" and "Baseline" | Bottom bar, Rail | every Bottom bar item is a Rail item and none is a figure |
| C4 | The Limits panel, the Daily ladder and the Money strip never carry a streak, a status, a score or a completion mark | context | root `CLAUDE.md`, "Product substance"; `DESIGN.md` "Don'ts" | Limits panel, Daily ladder, Money strip | no count up, no progress to a goal, no badge earned |
| C5 | While a layer is open the Bottom bar stays behind its scrim with the page, and the Header's Sign in behind it does not count against the layer's act | context | `conventions.md` 1.6 and 9.1 | Dialog, Bottom bar, Header | open the layer at 360: the bar is under the scrim |

**Weighed and not taken.** R2, "no filled act in the Footer", from `conventions.md` 1.6: the colour fills the Footer's Support on every page, and the founder named it as exception (c) of R1 instead (`D-281`). R7, one Account head and first, and C6, no Breadcrumb on eight screens: the count holds, but no decision says why, and the founder judged both chance. The values that already live in `DESIGN.md` (stripes only on a filled act and beside a section head, nothing glows at rest but a rarity, a colour never takes another's job) are not rules of use: they are looks, not placing.

**Patterns.** One, the Page head (`design/system/patterns/page-head.css`), on five grey screens and four more folded in from the Account head; the candidates that did not reach three screens wait as markup: a Section head over a list of Disclosures (Provably fair, Support), a Section head over a Data table (the case screen, Withdrawal), a Section head over a Button (Legal, Support), an H1 over key-value lines and acts (Provably fair, the system pages), an Empty state with its way on (Public profile, Public result). Patterns load after `layout.css` and before the screens' own blocks: they place a block in the column, so they read after the column's general rule. Their stand is the Patterns group, after the Organisms: `design/kit/patterns.html` (when to take a pattern, the condition of three screens, the candidates) and a page per pattern, `design/kit/page-head.html` (D-282).

## Checking the system

The instruments stage 08 used to prove a change moved nothing it did not name, kept in `design/kit/tools/` so the next stage runs them as they were run, never from memory. Each script says in its head what it reads, what it writes and what counted as clean at the close (`D-279`). They need Playwright and the local server on port 8765; what they write goes to `.playwright-mcp/tools-out/`, which git ignores.

| Tool | What it proves | When to run it |
|---|---|---|
| `shoot-states.js <base> <component> [--check]` | the state snapshots a component page cites, re-shot or compared byte for byte | after any change to a component or its page; a drift is looked at before it is re-shot |
| `snap-screens.js <tag>` and `snap-diff.py a b [noise]` | the computed style of every element on the 51 states and the hub, before and after | around any change to `design/system/`: two records before (the noise), one after |
| `proof-pairs.js <before> <after>` | the full-page pairs of the eight screens, the bands that moved and how far | when the screens move as a whole; it made the pairs of `pixel-proof.html` |
| `recount-roles.py [--write]` | the readers of every role, written into its comment | after a change that moves a read; a figure that counts the past is a defect (C1) |
| `unread-tokens.py` | the primitives no product file reads | before a stage closes; a name it prints is deleted or kept by a decision (R3) |
| `screen-numbers.py` | the pixel numbers in the screens' own rules, beside the primitives of the same value | when a screen's block is touched; a primitive is read only where its job is the same (Q1) |
| `press-areas.js` | how far a press lands on each small control at 360 with touch | after a change to a control's size or to the shell |
| `stand-walk.js` | every page of the stand's registry at 375 and 1440: errors, sideways scroll, text under 11px or at a half pixel, every token named on a page | before a stand change is published |
| `census.js <out> [base]`, then `census-fold.py <out> [jobs|drift|missing|classes]` | the forms of every control on every coloured state at two widths, beside its grey page; what no screen wears | after a change that adds or renames a class, and before a stage closes |
| `registry-walk.js [base]` | every record of `design/_nav.js` opens, and so does every address the coloured pages lead to; none leads to `wireframes/` | on every new page and every new link |
| `page-weight.js [base]` | what eight product pages cost on a phone and on a desktop, by kind, the banner's story apart (`D-346`) | after a picture, a font or a script is added |
| `shoot-share.js <base>` | makes the picture of a shared round from the Share card, 1200 by 630 (`D-345`) | after a change to the Share card, the logo or the art it holds |
| `less-motion.js [base] [--use]` | less motion stops everything: every page at 360 and 1440 with and without the setting, and with `--use` twelve acts in Chromium and WebKit | on every batch of stage 12, and after any change to motion; it stands in place of a safety net on `*` (`D-309`) |
| `reel-check.js [base] [engine] [widths]` | every run of an open, one, two and five cases, with and without less motion, stops with the won card under the line | after any change to the case stage or `stage.js` (`D-349`) |

**Which pages each tool reads** (stage 09 step 6, `D-286`: a reader of the stand took the wrong one). On the stand: `shoot-states.js` and `stand-walk.js`. The floor of 11px and no half pixel is the stand's own text (the founder, 1 December 2026), so `stand-walk.js` holds the stand to it and no tool holds a screen: the product's type is its scale in `tokens.css`, the 10px of a Badge and a table head included. On the screens: `snap-screens.js` reads every state of every screen in `design/_nav.js` and the hub, so a registered screen is in it by itself (Send to Steam's eight pages included: 120 loads); `proof-pairs.js` (each screen's first state at 1440 and 375, or the widths in `PP_WIDTHS`) and `press-areas.js` (each screen's first state at 360, a control behind an open modal layer skipped) read the same registry, so they hold Send to Steam too: `D-286` said both kept a list in their head, which was true of `press-areas.js` alone and is fixed (stage 10, `D-287`); `screen-numbers.py` reads the screens' own files, which Send to Steam has none of.

**What the instruments taught, so it is not learnt twice.** A snapshot is compared by its bytes, so a PNG optimiser run over `screens/states/` makes every one drift; optimise only the images a page cites. A change to the stand's own type moves the captions above a snapshot by a fraction of a pixel and re-shoots it with nothing in the component changed; look at it before accepting. A hover snapshot can drift once and not again (the Money strip, the Switch): repeat the check before believing it. A value equal to a primitive is not the same value unless the job is the same. A text rewrite done by pattern can cut a sentence inside a `<code>` span: count the tags before and after.

**What a visit does is written in one place** (`D-345`): `KitSession` in `design/system/js/kit.js` keeps the money, the rounds, the items, withdrawals and payments of the tab. A script that spends, sells, sends or credits goes through it, and a new list of the account is filled in `design/system/js/session.js`. A page never types a balance into its script.
