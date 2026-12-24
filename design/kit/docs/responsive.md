# Responsive: what already adapts, what each screen does with width, who carries it

Stage 10 of the pipeline. This file is the stage's source of truth for width. Step 1 wrote parts A, B and C on 15 December 2026, by `D-287`. Step 2 added the ladder of the three ways and the registry of points (`D-288`), step 3 the shell decision (`D-289`); step 4 adds the registry of container thresholds and what moved, and from where; step 5 the answer on new behaviour (`D-294`).

**Who reads it.**
- Step 2 derives the points from part A's list.
- Step 4 runs its rounds over part C, level by level.
- At stage 12 an agent reads its own screen's row in part B, so it does not decide width for itself.
- At stage 13 the developer reads the decisions here and does not have to guess them.

**Where it is seen.** On `design/kit/responsive.html`, the Responsive child of the Design System group, built at step 2: section "Census and audit" carries parts A, B and C, and the sections above it carry the ladder, the points and the rest.

**The rule it serves.** One layout that breathes, with at most two named changes of behaviour; there is no mobile, tablet or desktop version. The order is fluid first, then a container, and a breakpoint only when the fluid way cannot work. A component measures its place (`@container`); a screen's file holds no width query (stage pack `10 - Responsive.md`, "Принципи етапу").

## Decisions taken at step 1

The founder, 15 December 2026, to the review page of step 1: "все как рекомендуешь" (all as you recommend). Record: `D-287`.

- **Q1. History (5.9) is WIDER, AIR, not NEW BEHAVIOUR.** The audit draft proposed the selected roll's proof beside the list, on Related Job 3 (`research/docs/jtbd.md`). Refused for three reasons:
  - the node already specifies its desktop: the same rows widen into columns (`ia/docs/pages/history.md`, "Desktop from 900");
  - a split view is an IA change, which this stage may not make;
  - the job is secondary for The Opener, and the primary persona wins.

  The product has no NEW BEHAVIOUR screen, so step 5 runs in its short form.
- **Q2. Four across stays the maximum of a case grid,** held by `--grid-col-min` and the page container, not by a column count. The grey caps case grids at four columns on every wide screen (`wireframes/_wf.css`, round 14: "each section holds four"). Step 2 sets the numbers.
  **Corrected at step 2, for the founder (`D-288`).** Measured on the coloured screens with the pipeline panel closed, a minimum cannot hold a maximum. An `auto-fit` grid on `--grid-col-min` (176px) counts 2 at 360 and 6 at 1258, and the grey's "four" was never the product's only count: Home's Featured cases stands five a row by `D-198`, the catalogue's shelf four and never three over one by `D-246`. Both are chosen counts that `auto-fit` would break. So the Case grid keeps them as its own `@container` steps, the second way of the ladder, and `--grid-col-min` serves the Item grid and any grid with no chosen count. Rejected: a cap `minmax(max(var(--grid-col-min), (100% - 3 * gap) / 4), 1fr)`, which holds four but breaks Home's five and gives three over one on the shelf.
- **Q3. A layer over the page is a third legal home for `@media`, beside the shell.** The Dialog, the Popover menu and the Account menu turn into a sheet over the screen on a phone. They have no place to measure, so they measure the viewport. What a layer holds still adapts by `@container`, as the Field and the Sign-in block already do.
- **Q4. The event video on Home keeps `<source media>` as the one named exception** in a screen's file. It chooses which file downloads, and CSS cannot. Its number is read from the registry, and the step 6 grep allows it by name.
- **Q5. `design/system/screens/*.css` counts as a screen's file.** Its 18 `@media` and 7 `@container` move at step 4 into each block's own `@container`, declared by the screen's layout.

## The ladder of the three ways

Read top down, and take the first way that works (stage pack, "Три способи адаптації: де межа"):

| Way | The question | The means | How many in the product | When |
|---|---|---|---|---|
| Fluid | will the content stretch by itself? | `clamp()`, `%`, `minmax()` with `auto-fit`, `flex-wrap`, `aspect-ratio` | no limit | by default, always first |
| Container | is the line too long? | `max-width` with `margin-inline: auto`, the measure in `ch`; a component's `@container` on its place | one page container, one measure | text, forms, any continuous prose; a component that changes form in a narrow place |
| Point | does the behaviour change? | `@media`, in the shell and in a layer over the page only (Q3) | two | when the fluid way cannot work, with the audit row that says why |

A component measures its place, the shell and a layer measure the viewport. Whoever places a component declares the `container-type`, not the component itself (the pack's principle; today 10 components declare their own, which step 4 sorts out).

## The registry of points

Written into `design/system/tokens.css`, block "Width", at step 2 (`D-288`). `@media` cannot read `var()`: it is computed before the cascade of variables, so the query carries the same number as a literal. The token is the registry, the query its use; they are not two sources of truth. Step 6 checks by grep that every `@media` in `design/system/` gives exactly these two numbers.

| Point | rem | px | What changes there | Where it comes from |
|---|---|---|---|---|
| `--bp-layer-float` | 37.5rem | 600 | a layer (the Dialog) stops being a sheet from the bottom edge and floats with its radius and shadow | part A: 61 of the 120 width conditions stand at 600; part B: the layer screens 2.1, 2.2, 2.4, 6.2 and the layers of 4.1 and 5.1 |
| `--bp-shell-wide` | 56.25rem | 900 | the rail stands as a column beside the page instead of a drawer, the bottom bar goes, the header's menus (Account menu, Popover menu) stop being sheets | part A: 45 conditions, the shell switching here already; the shell of every screen, `ia/docs/pages/navigation.md` |

**Not taken.**
- **1200.** It moves 9 conditions today. The shell's gutter (32 to 56px) turns fluid at step 3, and the components' 1200 turn into `@container` at step 4.
- **760, 808, 1100 and 360.** These are strays, one or two conditions each: the case screen's blocks, the Dialog's width, the Event banner and the Popover menu. They become container or fluid at step 4.

A third point would be a founder decision named out loud, not a side effect. The very narrow form of `D-352`, 18rem, is such a decision and is not a point of the window: it is a threshold of the page's column, listed under "Container thresholds".

**Other values of width, also in `tokens.css`:**
- `--container-page: 97.5rem` (1560px): the widest product column, read by `layout.css` as `--shell-column`.
- `--size-measure: 68ch`: the measure of prose, the pack's `--container-text`. It was already read by 17 blocks before this stage.
- `--grid-gap: var(--space-4)` and `--grid-col-min: 11rem`: a grid counts its own columns by `repeat(auto-fit, minmax(var(--grid-col-min), 1fr))`, and the column count is never a token. The Item grid reads `--grid-col-min` today.
- **Fluid type.** The shared scale is in rem since step 2, the same at 16px. Two fluid steps were added at step 2 and are read since step 6 (`D-295`), measured on the place, not the window:
  - `--size-page-title`: `clamp(1.625rem, .429rem + 5.8333cqi, 2.5rem)`, 26px where the column is 328px (a 360 window) or less, 40px from a 568px column, fluid between; read by the Catalogue's, Provably fair's and Responsible play's heads;
  - `--size-block-title`: `clamp(1.25rem, .737rem + 2.5cqi, 1.625rem)`, 20px in a place of 328px, 26px from 568px; read by the Account head's name and the Chosen method's figure.

  The low end is the 360 size, so a phone does not move. The middle term has a rem addend, so zoom still scales it. `cqi` in a custom property resolves where the property is used, so the same token gives each head its own place's size. Step 2 wrote them on `vw` and nothing read them; the check found that and the switches they were made to replace (`D-295`). **A heading's or a lead's size never switches at a width:** the switches step 6 converted are listed in `tokens-audit.md`, "Stage 10 step 6". Small sizes inside compact components still switch with their component's form: named exceptions by the founder (`D-296`), listed in "Type that still switches" below.

None of these values has a theme pair: width is geometry, not colour.

## The shell

Written at step 3 (`D-289`). The founder: "да как рекомендуешь делай" (yes, do as you recommend). Stages 12 and 13 read this section.

**The form: B, a vertical rail on the left.** It is what the product already does. The pack's three questions put to the navigation model (`ia/docs/pages/navigation.md`, node 0.1) give it:

| Question | Answer | Source |
|---|---|---|
| How many top-level items? | nine rows in the rail, Cases live and eight marked Not launched yet; Home in the bottom bar | `D-197`, `D-40` |
| A second level that must stay visible? | no; the catalogue's category bar stands in the page, not in the shell | node 3.1 |
| A screen that takes side space for new behaviour? | no; the audit found no new behaviour | `D-287`, Q1 |

**Why not the other two forms.**
- **A, the items moved into the header,** is forbidden by the locked model: the header holds no destination at all (`D-19`, `D-21`). Nine rows is also past the pack's five. Wanting A would be a change to stage 03a, not to a layout.
- **C, a shell that does not change,** does not fit: the carrier really changes at 900. So `--bp-shell-wide` stays, and the shell is its main reader.

**What changes, and where.**

| Width | Rail | Bottom bar | Header |
|---|---|---|---|
| under 900 (`--bp-shell-wide`) | a modal drawer, closed by default, opened by the header's Menu; closed, it is `visibility: hidden` once it has slid out; open, it holds Tab (`D-164`) | Home and Cases, at the foot | Menu, the money and the account; under 600 (`--bp-layer-float`) the account control drops its name |
| from 900 | a column beside the page, with its own toggle on the seam | `display: none` | the money and the account, from the rail's edge |
| a product column of 1440 or less, from 900 | starts collapsed and opens over the dimmed page (`D-171`); measured by `kit.js` on the shell's width, not the window's, so it is not a viewport point | `display: none` | as above |

The shell's width queries are written with the registry's number since this step, `(width >= 56.25rem)`, `(width < 56.25rem)` and `(width < 37.5rem)`, where they were 900, 899 and 599px; the same width at the default font size, and a reader's larger font now reaches them. Two points remain in the shell's files: 900 in `layout.css`, `rail.css`, `bottom-bar.css`, `header.css`, `account-menu.css` and `kit.js`, and 600 in `header.css` and `account-menu.css`. A height query, `rail.css` `(max-height: 600px)`, shortens the rail's rows in a short window: it measures height, not width, and the registry of points does not cover it.

**The page's side gutter is fluid.**
- Was: it jumped from 32px to 56px at 1200.
- Now: `--shell-gutter: clamp(2rem, 8vw - 2.5rem, 3.5rem)`, which gives 32px at 900, 40 at 1000, 48 at 1100 and 56 from 1200.
- The `@media (min-width: 1200px)` of `layout.css` is gone. Under 900 the gutter is not read; the column keeps its own 16px.

**A divergence from the pack, named.** The pack wants exactly one top-level carrier at any width. Under 900 there are two, the drawer and the bar, by the founder's model: the bar is a shortcut subset of the rail and the rail is always the superset (`CLAUDE.md`, "Baseline"; `D-22`, `D-40`). The pack's rule protects two things, that nothing is passed twice and nothing is focused while hidden, and both hold by measurement.

**Measured on Home, by computed style and a Tab walk.** Widths 360, 600, 899, 900, 1000, 1100, 1199, 1200, 1440 and 1600.
- **Before step 3,** under 900 the closed drawer had only been moved off the left edge. It held 4 tab stops no one could see: the logo, Cases, Sound and Language. The open drawer let Tab out after its last control, although `D-164` says it keeps focus.
- **After,** there are 0 invisible stops and 0 duplicates at every width. The open drawer holds 12 Tabs of 12, and Escape closes it and returns focus to Menu. With motion on, the drawer still slides out: it is visible at 50 and 100ms and hidden at 250ms.

## Container thresholds

Written at step 4, level by level (`D-290` onwards). A container threshold is the width of a component's place, not of the window, so it is never a token; each one is listed here, so that step 6's grep can tell it from a point. Part A lists the 22 thresholds that stood before this stage; the rows below are those step 4 wrote or rewrote.

**Who declares the container.** The placer, never the component: a place is not a property of the brick. Round 1 named the Hero the one exception, the container of its own row. Its reason, that the page column could not be a container, was wrong and is corrected at round 2 (`D-291`): `container-type` is not the containing block of fixed or absolute children in Chromium 151 or WebKit 26.5 (measured; Firefox unchecked), and the dialog layers stand outside `.shell__main` anyway. Since round 2 the column is the container `page`, and a dialog names itself `page` too. The Hero keeps its own row, which still measures the right box.

**When a threshold cannot repeat the old point.** A place's width does not always grow with the window: at 900 the rail takes 70px. Where a container cannot repeat the old viewport point exactly, the threshold keeps 360 and 1440 identical, and the band that moved is named.

### Level 1, atoms (round 1, `D-290`)

| Component, form | Query | px | Its place, declared by | Why this number | The band that moved |
|---|---|---|---|---|---|
| Button, `--priced` | `@container (width < 35.5rem)` | 568 | the Commit, `container: commit`, `commit-block.css` | the Commit's width at a 600 window | none: exact at every window |
| Button, `--stack` | `@container (width < 35rem)` | 560 | the selection bar, `container: selbar`, `screens/account.css` | the bar is 543 at a 599 window and 532 at 600, its padding changing there, so no number repeats 600 | the stack lasts to a 628 window |
| Tabs, `--plate` | `@container (width >= 50rem)` | 800 | the Account head, `container: account-head`, `account-head.css` | the head is 810 at a 900 window and 867 at 899 | the 24px padding also reaches windows 832 to 899 |
| Breadcrumb, `--fit` | `@container (width < 37.5rem)` | 600 | the Case head, `container: case-head`, `case-head.css` | the head is the window's width under 900, so phones fold as before | from 600 to 899 the whole trail shows; it used to fold there |
| Hero | `@container hero (width >= 47.5rem)` | 760 | the Hero itself, `container: hero`, `hero.css`; the named exception | the Hero is 766 at a 900 window and 867 at 899 | the row also reaches windows 792 to 899 |

**What did not become a container, and why.** Two of the Button's phone modes are set by the holder that measures the window: Add funds folding in the Header (`header.css`), and the 44px tap floor in the page column (`layout.css`) and in a layer's head (`dialog.css`). The rule is named "the holder sets its Button's mode at the point". The Popover menu is a layer, so its sheet keeps `@media (width < 56.25rem)` (Q3).

### Level 2, molecules (round 2, `D-291`)

**The page.** Five molecules style their own box at a width (Category bar, Event banner, Section head, Withdraw item, Account head), so their container is the column above them, `page`. Its width repeats 600 and 1100 exactly (568, 1030). For 1200 the threshold is 70rem (1120), not the column's 1130: the stand's pipeline panel takes 248px, so a 1440 stand window gives the column 1122, and 1130 would have changed every stand screen at 1440; in the product only windows 1190 to 1199 take the wide form early. It cannot repeat 900: the column is 867 at an 899 window and 830 at 900, so the threshold is 830 and windows 862 to 899 take the desktop form early, while the rail is still a drawer.

| Component, form | Query | px | Its place, declared by | The band that moved |
|---|---|---|---|---|
| Category bar | `@container page`, 35.5rem and 70rem | 568, 1120 | the column, `layout.css` | windows 1190 to 1199 |
| Chosen method | `@container pay-panel (width < 35.5rem)` | 568 | the Payment panel, `payment-panel.css` | in the deposit dialog, to a window near 650 |
| Copyable value, `--address` | `@container pay-form (width >= 35.5rem)` | 568 | the panel's form, `payment-panel.css` | windows 900 to about 1085 stack the address |
| Drop card, `--fit` | `@container data-table (width < 35.5rem)` | 568 | the Data table's grid form, `.data-table--drops .data-table__t`, `data-table.css`; a real table under size containment loses its rows' height, so the ledger form declares nothing | none |
| Drop card, small | `@container drop-card (width <= 10rem)` | 160 | itself, as before | none |
| Event banner | `@container page`, under 35.5, 35.5 to 51.875, 51.875 to 64.375, from 70.625 | 568, 830, 1030, 1120 | the column | 862 to 899, 1190 to 1199 |
| Feed tile | `@container ticker (width < 37.5rem)` | 600 | the Ticker, `ticker.css`; the window's width under 900 | none |
| Outcome card | `@container stage-row (width < 36.25rem)` | 580 | the stage row, `case-stage.css` | none |
| Recent drop card | `@container recent-strip (width < 35.5rem)` | 568 | the strip, `recent-drops.css` | none |
| Section head | `@container page`, 35.5rem, 51.875rem, 70rem | 568, 830, 1120 | the column, or the dialog that holds it | 862 to 899 and 1190 to 1199; in the deposit dialog the tile follows the dialog: wide at a 599 sheet, phone from 600 to about 650 |
| Withdraw item | `@container page (width >= 35.5rem)` | 568 | the column | none |
| Account head | `@container page`, 35.5rem, 51.875rem, 70rem | 568, 830, 1120 | the column | 862 to 899, 1190 to 1199 |
| Daily ladder, Money strip, Mode card, Field | their own containers, thresholds rewritten from px to rem | as before | as before | none |

**Why the Section head reads the page and not its own box.** It stands in 16 places, and at 1440 some are narrow: 518 in the fair algorithm's head, 599 in What opening a case here involves, 682 in How this case works. Measured on its own box, those heads would lose the wide form while the heads above and below keep it, and one page would show two forms of the same head.

### Level 3, organisms (round 3, `D-292`)

**The shell and the layers keep the point.** The Header, the Rail and the Bottom bar since `D-289`; the Ticker and the Footer stand in the shell outside the page column and are the window's width under 900, so `page` cannot hold them and table C's container is withdrawn for both (Q1); the Dialog is a layer (`D-287` Q3). Their queries are in rem now.

| Organism | Query | px | Its place, declared by | The band that moved |
|---|---|---|---|---|
| Case stage | `@container page`, under 35.5, 35.5 to 51.875, under 51.875 | 568, 830 | the column, `layout.css` | windows 862 to 899 |
| Case stage, a card | `@container (width <= 6.875rem)` | 110 | the nearest, the card | none |
| Commit block | `@container page`, under 35.5, under and from 51.875 | 568, 830 | the column | 862 to 899 |
| Case head | `@container page`, under 35.5, under 51.875, from 70 | 568, 830, 1120 | the column | 862 to 899, 1190 to 1199 |
| Data table | `@container page (width < 35.5rem)` | 568 | the column | none |
| Item grid | `@container page (width >= 35.5rem)` | 568 | the column; table C drafted it fluid, withdrawn (Q3) | none |
| Recent drops | `@container page (width < 35.5rem)` | 568 | the column; table C drafted it fluid, withdrawn (Q3) | none |
| How this case works | `@container page`, under 35.5 and 66.875 | 568, 1070 | the column | one column at windows 862 to about 1140 |
| Proof fields, Proof block | `@container page (width < 35.5rem)` | 568 | the column | none |
| Verify form, Limits panel | `@container page`, under and from 35.5rem | 568 | the column | none |
| Payment panel | `@container page`, under 35.5, from 35.5, from 51.875 | 568, 830 | the column, or the deposit dialog that holds it | 862 to 899; in the deposit dialog the phone form lasts to a window near 650 |
| Mode row | `@container page (width >= 51.875rem)` for its top padding; its own `mode-row` thresholds in rem | 830; as before | the column; itself | none: at windows 862 to 899 the row is 624 to 991px wide, and its own later rule, `mode-row` 39 to 61.9375rem, sets 28px over it; withdrawn on verification at round 4: no screen rule was involved |
| Case grid | `@container case-grid`, 30, 40, 45rem | 480, 640, 720 | itself; the counts stay the founder's, five on Home (`D-198`), four on the shelf (`D-246`) | none |
| Sign-in block | `@container dialog (width <= 47.5rem)`; its two headings fluid between 520 and 760 since `D-295` | 760 | the Dialog | the headings' sizes between a 520 and a 760 dialog |
| Footer | `@media` 37.5 and 56.25rem for its frame; `@container footer` and `footer-brand` in rem | 600, 900; as before | the window; itself | none |
| Ticker | `@media (width < 37.5rem)`, `(width < 56.25rem)` | 600, 900 | the window | none |
| Dialog | `@media` 37.5rem for the sheet and the card; Sign in's one-column card by `@container layer` or `page (width < 47.5rem)` inside it, since `D-295` | 600; 760 of its host | the window; the layer's frame (`container: layer`) or the page column | the layer gives the 808 window of before exactly; on Sign in's own page two columns arrive at a 792 window, 16px sooner |
| Header, Rail, Bottom bar | `@media` 56.25rem, since `D-289` | 900 | the window | none |

**How this case works takes its own number, not a window point (D-292).** At the old 900 point its text column was 190 to 390px beside the ruler, and the longest title, How a round is fixed before you click on Provably fair, broke over three to seven lines, a word to a line. Measured window by window, the title holds two lines from a 968px block, which is a 1070px page column on all twelve screens that hold it, so the block stays in one column under 66.875rem; swept from 860 to 1440 in steps of 10 on all twelve, it never shows more than two lines in two columns. A window from 862 to about 1140 now shows the ruler under the text; with the stand's panel open, to about 1388.

**The frame against the column's edge is the shell's (Q2).** Under 900 the Case head runs edge to edge with a square, flat corner, and the Commit block takes the column's width less 16px a side. Both follow the bleed `layout.css` sets, so both moved there, beside it, as the banner's frame did in round 2.

### Level 4, the pattern and the screens' own blocks (round 4, `D-293`)

**The Page head's band is the shell's (Q1).** Its one rule at a width, the band's margins and its 8px under the live drops from a 900 window, is the relation of the column's edge and the ticker, as the Event banner's frame is. It must switch with the bleed at the window's 900, or a head would stand as a band at windows 862 to 899 beside a banner that bleeds. It moved to `layout.css`, `@media (width >= 56.25rem)`, into the banner's own rules; `patterns/page-head.css` holds no query.

**The screens' own blocks measure `page` (Q2).** They stay in their screen files (`D-259`: one IA node each, not components), and Q5 of `D-287` gave them `@container`, never `@media`.

| Block, screen file | Query | px | Its place | The band that moved |
|---|---|---|---|---|
| Selection bar, `account.css` | `@container page (width < 35.5rem)` | 568 | the column | none |
| Selection bar's foot | `bottom: calc(var(--shell-sticky-bottom) + var(--selbar-gap))` | the bar's height under 900, 0 from 900 | the shell's token (Q3) | none |
| Steam state in the inventory's head, `account.css` | `@container page`, 51.875rem and 70rem | 830, 1120 | the column, as the Section head it stands in (`D-291`) | 862 to 899, 1190 to 1199 |
| Before you open and Published against observed, `case.css` | `@container page`, 45.5rem and 35.5rem | 728, 568 | the column; 45.5rem is the column at a 760 window, exact | none |
| The shelf head, `catalogue.css` | `@container page (width < 35.5rem)` | 568 | the column | none |
| A section's stop under the sticky bar, `catalogue.css` | `@container page (width >= 51.875rem)`, reading `--shell-sticky-top` | 830 | the column, the shell's token (Q3) | 862 to 899: 92px, 8px more air |
| The filter drawer's sides, `catalogue.css` | `var(--dialog-drawer-pad)`, set by the Dialog at `@media (width < 37.5rem)` | 600 | the layer (Q4) | none |
| Provably fair's head, check and algorithm, `fair.css` | `@container page`, 51.875rem and 35.5rem | 830, 568 | the column | 862 to 899 |
| Responsible play's head and its panel in the middle, `responsible.css` | `@container page`, 35.5rem and 51.875rem | 568, 830 | the column | 862 to 899: the panel centred |
| Involves, FAQ, About, `home.css` | their own containers, thresholds rewritten from px to rem | as before | themselves | none |

**Q4, why the drawer reads a variable.** The drawer is the whole window under 600 and 420px from 600, so no container width tells the two forms apart: a 420 drawer and a 420 window are the same box. The Dialog sets `--dialog-drawer-pad` at its own point, 20px and 16px under 600, and the drawer's head, body and foot read it.

### The very narrow form (`D-352`, the founder's decision)

One number for the whole system: the page's column under 18rem. At the ordinary text it is 288px, and a 320 window holds exactly 288, so nobody meets it there; at 150 % it is a window under about 464px, at 200 % under about 608px. A block that needs the form writes it at the end of its own file, headed "VERY NARROW IN LETTERS".

| Component or block | Query | px | Its place | What it does |
|---|---|---|---|---|
| Account head, Badge, Button, Case head, Case how, Commit block, Copy picker, Data table (ledger), Empty state, Event banner, Figure, File picker, Item card, Key-value line, Money strip, Settlement, Page title, Popover menu (select), Section head, Segmented control, Sign-in block, Withdraw item; the blocks of `catalogue.css`, `fair.css`, `history.css`, `player.css`, `profile.css`, `responsible.css`, `result.css`, `support.css`; the column itself, `layout.css` | `@container page (width < 18rem)` | 288 | the column, or the Dialog, which carries the same name | the parts stand one under another, words wrap, a large heading takes a ceiling in `cqi` |
| Dialog's art title, the filter drawer | `@container dialog (width < 18rem)` | 288 | the layer | the title takes the band whole; the steppers one to a line |
| Tabs in the Account head; Case grid | the same width on `account-head` and on `case-grid` | see the file | their own container | two by two; one in a row |
| A round in History, a chosen Item card, Chosen method | `@container page (width < 20rem)` | 320 | the column | a 320 window of the ordinary text needs it: the figures lay over the name, two market lines ran together, Mastercard broke in two |
| Drop card | `@container drop-card (width < 8rem)` | 128 | the card | the facts stand key over value; at the ordinary size a card's inside is never under 8.5rem |

## What moved, and from where

Step 3 moved the shell, recorded in "The shell" above. Step 4 moves the rest, level by level.

### Level 1, atoms (round 1, `D-290`)

**The count.** 27 atoms: 10 adapt (4 fluid, 5 container, 1 point), 17 do not. 10 + 17 = 27.

| From | To |
|---|---|
| `button.css` `@media (max-width: 599px)` `.button--priced` | the same file, `@container (width < 35.5rem)` |
| `button.css` `@media (max-width: 599px)` `.button--stack` | the same file, `@container (width < 35rem)` |
| `button.css` `@media (max-width: 599px)` `.button--s-tap` | `layout.css` and `dialog.css`, `@media (width < 37.5rem)`, set by the holder |
| `button.css` `@media (max-width: 599px)` `.button--fold` | `header.css`, `@media (width < 37.5rem)`, set by the holder |
| `tabs.css` `@media (min-width: 900px)` | the same file, `@container (width >= 50rem)` |
| `breadcrumb.css` `@media (max-width: 899px)` | the same file, `@container (width < 37.5rem)` |
| `hero.css` `@media (min-width: 900px)` on `.hero` | the same file, `@container hero (width >= 47.5rem)` on the new `.hero__row`; Home's markup carries the row |
| `popover-menu.css` `@media (max-width: 359px)` | removed: below the 360 base nothing is designed, and its place is 128px at both 359 and 360 |
| `popover-menu.css` `@media (max-width: 899px)` | the same file, `@media (width < 56.25rem)`, a layer |

**The proof.**
- **360 and 1440.** `snap-screens.js` compared all 120 coloured loads against the record of step 3. The only differences are on Home's `.hero` itself, whose layout moved onto the new `.hero__row`, and the wrapper's place in the tree. Home's every element box, colour and size, compared one by one before and after, is the same at 360 and 1440.
- **The band that moved, before and after,** in `design/kit/screens/`. Each is predicted by part B, where the screen is WIDER:
  - `s10-r1-stack-620-before.png` and `s10-r1-stack-620-after.png`: My items, the stacked acts at a 620 window;
  - `s10-r1-crumb-700-before.png` and `s10-r1-crumb-700-after.png`: the case head's whole trail at 700;
  - `s10-r1-tabs-850-before.png` and `s10-r1-tabs-850-after.png`: the account head's 24px tabs at 850;
  - `s10-r1-hero-850-before.png` and `s10-r1-hero-850-after.png`: Home's hero laid as the wide row at 850, which wraps there, left aligned.
- **Each threshold, checked by narrowing.** Measured at windows 360, 599, 600, 629, 700, 833, 899, 900 and 1440: every container rule fires on its side of the threshold and not on the other.

**Also in this round.**
- **The space scale moved from px to rem,** identical at 16px: `--space-1` to `--space-7` and the half steps. `--space-hair` (2px) and `--space-thin` (3px) stay in px.
- **`--hero-title` moved to rem:** `clamp(1.5rem, 4.5vw + .5rem, 1.75rem)`.


### Level 2, molecules (round 2, `D-291`)

**The count.** 22 molecules: 19 adapt (2 fluid, 15 container, 2 point), 3 do not. 19 + 3 = 22. Table C had the Filter chip as a container; its floor is set by its holder at the point, so it counts as a point.

| From | To |
|---|---|
| `category-bar.css` 3 `@media` (600, 1200, under 1200) | the same file, `@container page` |
| `category-bar.css` `@media (min-width: 900px)` sticky top | `top: var(--shell-sticky-top)`, the shell's token set in `layout.css` at the point |
| `chosen-method.css` `@media (max-width: 599px)` | `@container pay-panel (width < 35.5rem)` |
| `copyable-value.css` `@media (min-width: 600px)` | `@container pay-form (width >= 35.5rem)` |
| `drop-card.css` `@media (max-width: 599px)` | `@container data-table (width < 35.5rem)` |
| `event-banner.css` `@media (min-width: 900px)`, radius and shadow | `layout.css`, `@media (width >= 56.25rem)`, beside the bleed it ends |
| `event-banner.css` 4 more `@media` | the same file, `@container page` |
| `feed-tile.css` 3 `@media (max-width: 599px)` | `@container ticker (width < 37.5rem)` |
| `filter-chip.css` `@media (max-width: 599px)` | `layout.css`, `@media (width < 37.5rem)`, set by the holder |
| `outcome-card.css` `@media (max-width: 599px)` | `@container stage-row (width < 36.25rem)` |
| `recent-drop-card.css` `@media (max-width: 599px)` | `@container recent-strip (width < 35.5rem)` |
| `section-head.css` 3 `@media` | `@container page` |
| `withdraw-item.css` `@media (min-width: 600px)` | `@container page (width >= 35.5rem)` |
| `account-head.css` 7 `@media` | `@container page` |
| `tokens.css` `@media (max-width: 599px)`, `--size-drop-v4` | the same token, `@media (width < 37.5rem)`: a token may switch at a point |
| `daily-ladder.css` 12, `money-strip.css` 9, `mode-card.css` 2, `field.css` 1, `drop-card.css` 1 `@container` in px | the same, in rem |

**Also in this round.** The D-290 queries got their names (`commit`, `selbar`, `account-head`, `case-head`), so a new container above them can never capture them.

**The proof.**
- **360 and 1440, the screens.** `snap-screens.js` compared all 120 coloured loads with the record of the committed copy: no difference at either width, beyond the server's port inside `url()` values. The first pass found two, both fixed before this record: a real `<table>` under size containment lost its rows' height (the ledger tables on Withdraw grew 8px at 360), so the `data-table` container moved to the grid form only; and the stand's pipeline panel leaves a 1440 stand window a 1122px column, under the column's 1130 at a 1200 window, so the 1200 threshold became 70rem.
- **Each threshold, by narrowing.** Rules compared on the committed copy and this one at windows 360, 599, 600, 649, 650, 861, 862, 899, 900, 1085, 1086, 1189, 1190, 1199, 1200 and 1440: only the bands named above moved.
- **The band, before and after,** in `design/kit/screens/`: `s10-r2-banner-880-before.png` and `s10-r2-banner-880-after.png`, `s10-r2-account-head-880-before.png` and `s10-r2-account-head-880-after.png`, `s10-r2-sec-head-880-before.png` and `s10-r2-sec-head-880-after.png` (the desktop form at 880) and `s10-r2-address-1000-before.png` and `s10-r2-address-1000-after.png` (the address stacked in a 414 to 567 form).

**The stand.** A component shown alone on a stand page has none of its placers, so the stand column (`.kt-main` in `_page.css`, `main` in `kit.html`) declares every placer name the system measures; an example that holds its real placer reads that one, the nearest. Comparing every stand page before and after found what this changes and what it brings back:
- **Brought back.** Round 1 had moved the examples of the priced Button, the fitting Breadcrumb and the plate Tabs onto containers their stand pages did not hold, so on the stand they stopped answering the width, unseen because the proof read the screens only. With the column as their place they answer it again, as before D-290.
- **Changed, and named.** A stand page's column at a 1440 window is 1096px, under 70rem, so a Section head or an Account head shown there takes the form of a 1096 place. The Filter chip alone has no 44px floor at 360, since its holder sets it. The three previews on `overview.html` that are size containers (Ticker, Payment panel, Recent drops) take the preview's width, since a size container has no width of its own content. In the stand's Dialog example at 1440 the crypto form is narrower than 568, so the address stacks.

### Level 3, organisms (round 3, `D-292`)

**The count.** 23 organisms: 21 adapt (0 fluid, 15 container, 6 point), 2 do not (Status notice, Deposit dock). 21 + 2 = 23. Table C had the Ticker and the Footer as containers and the Item grid and Recent drops as fluid; the founder took the point for the first two and the container for the other two ("да", Q1 and Q3).

| From | To |
|---|---|
| `case-stage.css` 9 `@media` (599, 600 to 899, 899) | `@container page` |
| `case-stage.css` 2 `@container (max-width: 110px)` | the same, `(width <= 6.875rem)` |
| `commit-block.css` `@media (max-width: 899px)`, width and margins | `layout.css`, `@media (width < 56.25rem)`, beside the bleed |
| `commit-block.css` 5 more `@media` | `@container page` |
| `case-head.css` `@media (max-width: 899px)`, square and flat corner | `layout.css`, `@media (width < 56.25rem)`, beside the bleed |
| `case-head.css` 3 more `@media` (1200, 899, 599) | `@container page` |
| `data-table.css` 2, `item-grid.css` 1, `recent-drops.css` 1, `case-how.css` 2, `proof-fields.css` 1, `proof-block.css` 1, `verify-form.css` 2, `limits-panel.css` 3, `payment-panel.css` 3 `@media` | `@container page` |
| `mode-row.css` `@media (min-width: 900px)` | `@container page (width >= 51.875rem)` |
| `ticker.css` 2, `footer.css` 1, `dialog.css` 4 `@media` in px | the same, in rem: the shell and a layer keep the point |
| `case-grid.css` 4, `mode-row.css` 3, `footer.css` 4, `signin-block.css` 1, `dialog.css` 1 `@container` in px | the same, in rem; `case-grid`'s `(min-width: 0)` became `(width >= 0)` |
| `popover-menu.css` `@container (max-width: 59px)` | `(width <= 3.6875rem)`, the last px threshold in a component |

**The proof.**
- **360 and 1440, the screens.** `snap-screens.js` compared all 120 coloured loads with the record of the committed copy: no difference at either width.
- **Each threshold, by narrowing.** Rules compared on the committed copy and this one at windows 360, 599, 600, 649, 650, 861, 862, 899, 900, 1085, 1086, 1189, 1190, 1199, 1200 and 1440: on the case screen the stage's case size and reach, the Commit's plate and act, the Case head's columns, and on Deposit the providers' grid moved at 862 to 899, How this case works went to one column at 862 to 1139, and the Case head's columns at 1190 to 1199. Nothing else moved: the Data table, Item grid, Recent drops, Mode row, Ticker, Footer, Verify form, Proof fields, Limits panel and both dialogs kept every value at every window.
- **The band, before and after,** in `design/kit/screens/`: `s10-r3-case-880-before.png` and `s10-r3-case-880-after.png` (the case screen's desktop form at 880) and `s10-r3-how-880-before.png` and `s10-r3-how-880-after.png`.

**The stand.** Comparing every stand page before and after found two differences, both named:
- **The phone frame on `case-head.html`** is an inline document with no column, so the Case head inside it lost its phone form and the frame grew 80px. Its body now declares `container: page / inline-size`, as the column it plays, and it matches the committed copy again.
- **The pipeline panel on the coloured screens.** The panel of the roadmap takes 248px beside the column from a 900 window, so with the panel open the column is the window less 318px, and what measures `page` takes its wide forms later than the window points it replaced: the 830 forms from a 1148 window, the 1030 forms from 1348, the 1120 forms from 1438. That is the container doing its job, the column really is that narrow, and the panel is the stand's, not the product's. It holds for round 2's molecules as well, which did not name it. With the panel closed every screen answers as the product does, and every threshold check above ran that way.
- **At a 1440 window** the stand column is 1096px, under 70rem, so the Case head on its own page and on `overview.html` takes the padding of a column under 1120 (24px, not 48px). The same note as round 2's for the Section head and the Account head.

### Level 4, the pattern and the screens' own blocks (round 4, `D-293`)

**The count.** The pattern: N = 1, the Page head adapts, K = 0; table C had it as a container, it is the shell's band. The screen files: 25 queries in 6 files, 18 `@media` and 7 `@container` in px; after the round, no width `@media` in a screen file and no px threshold in one. *Corrected at step 6 (`D-295`):* six `@media` remain in `account.css`, `catalogue.css` and `deposit.css`, all on reduced motion or hover; they are not width rules, and rule 8 of `design/system/CLAUDE.md` now says width.

| From | To |
|---|---|
| `patterns/page-head.css` `@media (min-width: 900px)`, the band | `layout.css`, `@media (width >= 56.25rem)`, `.shell__main > :is(.banner, .commit, .page-head)` and `:is(.banner, .page-head):first-child` |
| `account.css` `@media (min-width: 900px)`, the Selection bar's foot | `--shell-sticky-bottom`, new in `layout.css` beside `--shell-sticky-top` |
| `account.css` 3, `case.css` 3, `catalogue.css` 2, `fair.css` 6, `responsible.css` 2 `@media` | `@container page` |
| `catalogue.css` `var(--size-header)` in the scroll margin | `var(--shell-sticky-top)` |
| `catalogue.css` `@media (max-width: 599px)`, the drawer's sides | `--dialog-drawer-pad`, set in `dialog.css` |
| `home.css` 7 `@container` in px | the same in rem |

**The proof.**
- **360 and 1440, the screens.** All 120 coloured loads match the record of the committed copy.
- **Each threshold, by narrowing,** at windows 360, 599, 600, 649, 650, 759, 760, 861, 862, 899, 900, 1085, 1086, 1189, 1190, 1199, 1200 and 1440: on Provably fair the head's row, the check and the algorithm, on My items the Steam state's head, on the catalogue a section's scroll margin and on Responsible play the panel's centring moved at 862 to 899, and the Steam state's head at 1190 to 1199. Nothing else moved; the drawer's sides were compared at 360, 599, 600 and 1440 and match.
- **The band, before and after,** in `design/kit/screens/`: `s10-r4-fair-head-880-before.png` and `s10-r4-fair-head-880-after.png` and `s10-r4-fair-check-880-before.png` and `s10-r4-fair-check-880-after.png`, Provably fair's head and check in two columns at 880.
- **The stand.** Every stand page compared before and after: no difference.

**The rule for stage 12** is written where the next screens will read it: `architecture.md`, "Contribution to the system", item 6, and one line in `design/system/CLAUDE.md`.

## New behaviour (step 5, `D-294`)

**The product needs no new behaviour at width.** The width audit holds no NEW BEHAVIOUR row (part B, "The estimate"), so step 5 runs in its short form: no split view, no new pattern, no new state, no new string.

**The threshold it was weighed against.** The stage pack opens a split view on two list and detail pairs or more, or on one pair of the main flow, because a split view brings a new state, managed focus and work with history. Six pairs were weighed in part B, "List and detail pairs considered and refused", and none passes:

| Pair | In the main flow | Why it does not pass |
|---|---|---|
| `5.9` History to the selected roll's proof | no, Related Job 3 | Q1: the node already widens the rows into columns; a split view is an IA change; the job is secondary for The Opener |
| `3.1` Cases to `3.3` the case screen | yes | the case screen is the stage of the main job, a long page with its own SEO (`ia/docs/pages/case.md`); beside a list it does not read |
| `3.3` the item table beside the open control | yes | it rebuilds the composition `D-30` took from the baseline: an IA and baseline decision, not this stage's |
| `5.1` My items to `5.3` Send to Steam | no | the strip of copies takes the whole width on purpose (`D-111`); beside the inventory it loses the comparison it exists for |
| `7.3` Public profile to `7.1` the public result | no | `7.3` has no parent in the three legal classes (`ia/docs/sitemap.md`, "Cluster 7") |
| `0.10` the ticket list to one ticket | no | `B8-3` and `G4` are removed by the deadline and the written ground, not by two tickets side by side |

**What follows.** The points stay two, `--bp-layer-float` and `--bp-shell-wide`, and the shell's question "a screen that takes side space for new behaviour" stays no (`D-289`). At stage 12 a screen that seems to want a split view is an IA change and goes back to the founder; it is not a layout call (stage pack, step 5, item 3).

## For stage 12 (step 6, `D-295`)

Six questions a reader of this file could not answer from it, asked by the check's reader (`design/kit/docs/critique.md`, "Stage 10, step 6"). The answers, so a builder does not guess:

1. **Which file is a screen's own.** `design/system/screens/<screen>.css`: the blocks that one screen alone wears. It holds no width `@media`; such a block measures the column `page` or its own container with `@container`, at the numbers of "Container thresholds". A query on the person's settings, reduced motion or hover, may stand there: it is not a width rule.
2. **How a new container threshold is added.** In the component's own file, in rem, with a row in "Container thresholds" above: the component, the query, the px at 16px, the place it measures, the band that moved. It is never a token. A new window point is the founder's decision with its row in `tokens-audit.md`; the two points are enough.
3. **A heading's or a lead's size at a width.** It never switches. It is a `clamp()` on its place: `cqi` with a rem addend, the 360 size as the floor, the wide size as the ceiling. The two fluid tokens above are the shared ones. A small size that moves with a compact component's form is an exception only with its row in "Type that still switches" (`D-296`).
4. **Build with the roadmap panel closed.** The panel is the stand's, not the product's. Open, it takes 318px from the column, so the product's wide layouts arrive later on the stand than in the product (`D-293`, item 2). Measure and compare with it closed: `localStorage` `nav-hidden` set to `1`.
5. **68ch and the Limits panel's 720px.** Different things. `--size-measure` (68ch) is the measure of a line of prose; `--limits-measure` (720px) is the width of the panel that holds the limit's controls and rows. Prose inside the panel stops at 68ch by its own rule; the Note line carries the measure since `D-295`.
6. **The Breadcrumb on a Page head screen, and the Daily ladder at a 1018px place.** The Breadcrumb folds only inside the Case head (`@container case-head (width < 37.5rem)`); on a Page head screen it shows the whole trail and wraps, and the sweep found no screen scrolling sideways. The Daily ladder reads its own container `daily`: at 1018px it is in its middle form, 761 to 1079px (`47.5625rem` to `67.4375rem`), the wide form from 1080px.

## Type that still switches (step 6, `D-296`)

The founder: "да" (yes), to keeping these as named exceptions. The pack forbids any `font-size`, `line-height` or `letter-spacing` inside a width query; this list is the divergence, named. Each one moves with its component's form: the card or the chip changes its layout at the same threshold, so a fluid size inside a layout that jumps would not remove the jump. 45 declarations in 15 files, 32 of them `font-size`; the headings and leads that switched were converted at step 6 (`D-295`).

| File | font-size | line-height | letter-spacing | The form that switches with it |
|---|---|---|---|---|
| `components/daily-ladder.css` | 7 | 1 | 0 | the ladder's narrow and middle forms (`daily`) |
| `components/drop-card.css` | 4 | 0 | 0 | the fitted card in a narrow table (`data-table`) |
| `components/outcome-card.css` | 4 | 1 | 0 | the batch of five in a narrow row (`stage-row`) |
| `components/rail.css` | 3 | 2 | 3 | the closed rail's chips, from 900 (`@media`, the shell) |
| `components/event-banner.css` | 2 | 0 | 1 | the banner's clock under a 568px column |
| `components/mode-card.css` | 2 | 0 | 1 | the fitted card in a narrow row (`mode-row`), already `min()` on `cqw` |
| `components/recent-drop-card.css` | 2 | 0 | 0 | the narrow strip (`recent-strip`) |
| `components/section-head.css` | 2 | 0 | 0 | the stacked head under a 568px column |
| `components/breadcrumb.css` | 1 | 1 | 0 | the folded trail in the Case head |
| `components/button.css` | 1 | 0 | 1 | the price button's stacked form |
| `components/data-table.css` | 1 | 0 | 1 | the ledger's stacked rows and their labels |
| `components/commit-block.css` | 1 | 0 | 0 | the stacked block |
| `components/field.css` | 1 | 0 | 0 | the roomy declaration in a two-column dialog |
| `components/feed-tile.css` | 0 | 1 | 0 | the narrow ticker |
| `screens/case.css` | 1 | 0 | 0 | the note's smaller tile under a 568px column |
| **all** | **32** | **7** | **6** | |

A new exception is a row here with its reason, or it is not made. The grep that counts them: every `font-size`, `line-height` and `letter-spacing` inside `@media` or `@container` on width in `design/system/`; it gives 45 today.

## The stage in numbers (step 6, `D-296`)

| What | At the stage's entry (`a67459e`) | Now |
|---|---|---|
| viewport widths in the product's width `@media` | 7: 600, 900, 1200, 760, 808, 1100 and 360 (part A) | 2, `37.5rem` and `56.25rem`; one height condition, the rail's `max-height: 600px`, is not a width |
| width `@media` in `design/system/` | 116 in 45 files | 26, every one at a registry number |
| width `@media` in a screen's own file | 18 | 0 |
| width `@media`, `@container` or inline width rule in `design/*.html` | the story video's `<source media>` in px; the hub `overview.html`, two `@media` in px | 0; the video's `<source>` reads the registry's number |
| `@container` queries | 48 in 13 files | 130, thresholds in rem, 37 distinct, each listed in "Container thresholds" |
| type inside a width query | 60 declarations in 23 files | 45 in 15, the named exceptions above |
| fluid type tokens read | 0 | 2, on `cqi` |
| screens by audit category | SAME 19, WIDER GRID 11, WIDER AIR 12, NEW BEHAVIOUR 0 | the same; no rollout, `design/_nav.js` unchanged |
| components that adapt | 51 of 73 (estimate) | 51 of 73: 6 fluid, 35 container, 10 point; 22 do not, each with its reason |
| pixel pairs at 360, nine screens, before the stage and now | | 0 pixels moved on all nine |
| pixel pairs at 1440 | | 6 of 9 identical; Sign in, Account and Send to Steam differ, each by a row of `tokens-audit.md` |

## A. The census: what adapts today, and by what

Counted on 15 December 2026, by a script reading every file with comments stripped. In html, only the `<style>` bodies and the style attributes were read.

### The main number

**Seven viewport widths in the product's `@media`, 22 thresholds in its `@container`. None of them is in `rem` and none is a token.** A max-width of N-1 and a min-width of N are counted as one width, N.

| Width | `@media` using it | Where |
|---|---|---|
| 600 | 61 | 29 components, 5 of the 7 files in `screens/`, `tokens.css`: 35 files |
| 900 | 45 | the shell (`layout.css`, Rail, Bottom bar, Header, Account menu; `kit.js` reads it too), 15 other components, 4 files in `screens/`, the Page head pattern: 26 files |
| 1200 | 9 | the shell's gutter in `layout.css`, Account head, Case head, Category bar, Event banner, Section head, `screens/account.css`: 7 files |
| 760 | 2 | `screens/case.css` (Before you open, Published against observed) |
| 808 | 1 | Dialog, its width between 600 and 807, written `max-width: 807px` |
| 1100 | 1 | Event banner, between 900 and 1099 |
| 360 | 1 | Popover menu, a part folded under 359 |

**Container thresholds, 22:** 60, 110, 160, 342, 440, 460, 480, 516, 560, 576, 600, 624, 640, 720, 760, 820, 900, 980, 992, 1000, 1080 and 1200. Their owners:
- Daily ladder: 440, 460, 760, 900, 1080, 1200;
- Money strip: 480, 576, 820, 980;
- Footer: 342, 560, 1000;
- Mode row and Mode card: 160, 516, 624, 992;
- Case grid: 480, 640, 720;
- Dialog, Field and Sign-in block: 760;
- Case stage: 110;
- Drop card: 160;
- Popover menu: 60;
- `screens/home.css`: 560, 600, 720, 900, 1000.

**Type switched at a point: 60 declarations of `font-size`, `line-height` or `letter-spacing` inside a width query, in 23 files.** The pack forbids it: type grows by `clamp()` and never switches. The type scale has no `clamp()` today. The files: `components/account-head.css` (1), `components/breadcrumb.css` (2), `components/button.css` (2), `components/chosen-method.css` (1), `components/commit-block.css` (1), `components/daily-ladder.css` (8), `components/data-table.css` (2), `components/dialog.css` (3), `components/drop-card.css` (4), `components/event-banner.css` (3), `components/feed-tile.css` (1), `components/field.css` (1), `components/mode-card.css` (3), `components/money-strip.css` (2), `components/outcome-card.css` (5), `components/rail.css` (8), `components/recent-drop-card.css` (2), `components/section-head.css` (2), `screens/case.css` (1), `screens/catalogue.css` (2), `screens/fair.css` (1), `screens/home.css` (4), `screens/responsible.css` (1).

**The counts.** In `design/system/` there are 116 `@media` on width in 45 files: 81 in components, 18 in `screens/`, 15 in the shell, 1 in the pattern and 1 in `tokens.css`. There are 48 `@container` in 13 files. A further 83 `@media` test hover, pointer or reduced motion; they are not about width and stay out of this stage. Fluid and container signs (`clamp`, `minmax`, `auto-fit`, `flex-wrap`, `aspect-ratio`, a width in `%`, `vw` or `ch`, max-width, min-width) number 316 fluid and 424 container signs, and they stay where they are.

### The corpora and their fate

| Corpus | What it holds | Fate |
|---|---|---|
| `design/system/` | the 164 queries above, the shell's script, the tokens | home: adaptation lives here |
| `design/*.html`, the coloured screens | no `@media`, no `@container`, no inline width rule; one `<source media="(max-width: 599px)">` on Home's event video | the video is the named exception (Q4); nothing else to move |
| `design/overview.html`, the stage hub | 2 `@media` of its own, `min-width: 900px` and `max-width: 900px`, both true at 900 exactly | not a product screen; a finding for the hub |
| `design/kit/*.html`, `_page.css`, the stand | 43 `@media` at 600, 700, 900, 1100; 225 inline widths on its own pages | the stand, not the product: stays in the stand |
| `wireframes/_wf.css` and `wireframes/*.html`, the grey | viewport 420, 600, 700, 760, 900, 1000, 1100, 1200; 15 container thresholds | frozen, read only: evidence of what the product already does; nothing is moved from it, stage 12 carries it |
| `_nav.css`, `_nav.js`, the project's sidebar | 900 | not the product |

### Every width query in the product, file by file

"Kind" is the pack's way: a point measures the viewport, a container measures the place. "Lives in" and "Stays or moves" follow the rule above and Q3 to Q5. "What it changes" lists the properties inside the query.

| File and line | Query | What it changes | Kind | Lives in | Stays or moves |
|---|---|---|---|---|---|
| `components/account-head.css:77` | `@media (min-width: 600px)` | 1 rule: height, width | point | component | moves to @container on its place |
| `components/account-head.css:78` | `@media (min-width: 900px)` | 1 rule: --account-head-pad | point | component | moves to @container on its place |
| `components/account-head.css:79` | `@media (min-width: 1200px)` | 2 rules: background, bottom, content, height, padding-right, pointer-events, position, right, and more | point | component | moves to @container on its place |
| `components/account-head.css:83` | `@media (max-width: 599px)` | 5 rules: display, flex-basis, font-size, grid-template-columns, margin-left, padding, width | point | component | moves to @container on its place |
| `components/account-head.css:120` | `@media (max-width: 1199px)` | 1 rule: --account-head-title | point | component | moves to @container on its place |
| `components/account-head.css:121` | `@media (max-width: 899px)` | 6 rules: --account-head-agents, --account-head-hero, --account-head-lift, --account-head-skin, --account-head-word, align-items, align-self, grid-template, and more | point | component | moves to @container on its place |
| `components/account-head.css:129` | `@media (max-width: 599px)` | 3 rules: --account-head-hero, --account-head-lift, --account-head-skin, --account-head-title, left, right, width | point | component | moves to @container on its place |
| `components/account-menu.css:98` | `@media (max-width: 899px)` | 5 rules: animation, background, border-radius, content, display, height, inset, margin, and more | point | shell | stays, number from the registry in rem |
| `components/account-menu.css:106` | `@media (max-width: 599px)` | 2 rules: display, padding | point | shell | stays, number from the registry in rem |
| `components/bottom-bar.css:26` | `@media (min-width: 900px)` | 1 rule: display | point | shell | stays, number from the registry in rem |
| `components/breadcrumb.css:45` | `@media (max-width: 899px)` | 3 rules: content, display, font-size, line-height, margin-right | point | component | moves to @container on its place |
| `components/button.css:23` | `@media (max-width: 599px)` | 1 rule: min-height | point | component | moves to @container on its place |
| `components/button.css:55` | `@media (max-width: 599px)` | 1 rule: flex-direction, font-size, gap, letter-spacing, padding | point | component | moves to @container on its place |
| `components/button.css:57` | `@media (max-width: 599px)` | 4 rules: clip-path, height, overflow, padding, position, white-space, width | point | component | moves to @container on its place |
| `components/button.css:71` | `@media (max-width: 599px)` | 1 rule: justify-content, padding-left | point | component | moves to @container on its place |
| `components/case-grid.css:21` | `@container case-grid (min-width: 480px)` | 1 rule: flex-basis | container | component | stays, threshold to rem |
| `components/case-grid.css:22` | `@container case-grid (min-width: 720px)` | 1 rule: flex-basis | container | component | stays, threshold to rem |
| `components/case-grid.css:27` | `@container case-grid (min-width: 0)` | 1 rule: flex-basis | container | component | stays, threshold to rem |
| `components/case-grid.css:28` | `@container case-grid (min-width: 640px)` | 1 rule: flex-basis | container | component | stays, threshold to rem |
| `components/case-head.css:34` | `@media (max-width: 899px)` | 1 rule: border-radius, box-shadow | point | component | moves to @container on its place |
| `components/case-head.css:39` | `@media (min-width: 1200px)` | 1 rule: padding-left | point | component | moves to @container on its place |
| `components/case-head.css:50` | `@media (max-width: 899px)` | 4 rules: align-items, flex-direction, grid-area, grid-template-areas, grid-template-columns, justify-content, padding, row-gap, and more | point | component | moves to @container on its place |
| `components/case-head.css:56` | `@media (max-width: 599px)` | 1 rule: margin-top | point | component | moves to @container on its place |
| `components/case-how.css:56` | `@media (max-width: 899px)` | 2 rules: grid-area, grid-template-columns, margin-top | point | component | moves to @container on its place |
| `components/case-how.css:110` | `@media (max-width: 599px)` | 4 rules: display, height, margin-inline, padding, width | point | component | moves to @container on its place |
| `components/case-stage.css:65` | `@media (max-width: 899px)` | 1 rule: --stage-band-h, --stage-card-h, --stage-card-w, --stage-case, --stage-inset | point | component | moves to @container on its place |
| `components/case-stage.css:66` | `@media (min-width: 600px) and (max-width: 899px)` | 1 rule: --stage-reach | point | component | moves to @container on its place |
| `components/case-stage.css:67` | `@media (max-width: 599px)` | 1 rule: --stage-band-fade, --stage-band-h, --stage-card-h, --stage-card-w, --stage-case, --stage-col-room, --stage-h, --stage-mark-h, and more | point | component | moves to @container on its place |
| `components/case-stage.css:79` | `@media (max-width: 599px)` | 3 rules: height | point | component | moves to @container on its place |
| `components/case-stage.css:108` | `@media (max-width: 599px)` | 1 rule: display | point | component | moves to @container on its place |
| `components/case-stage.css:124` | `@container (max-width: 110px)` | 1 rule: height, top | container | component | stays, threshold to rem |
| `components/case-stage.css:154` | `@media (max-width: 599px)` | 2 rules: left | point | component | moves to @container on its place |
| `components/case-stage.css:177` | `@media (max-width: 899px)` | 1 rule: column-gap | point | component | moves to @container on its place |
| `components/case-stage.css:203` | `@media (max-width: 599px)` | 2 rules: align-content, grid-template-columns, row-gap | point | component | moves to @container on its place |
| `components/case-stage.css:235` | `@media (max-width: 899px)` | 1 rule: --stage-bam | point | component | moves to @container on its place |
| `components/case-stage.css:261` | `@container (max-width: 110px)` | 2 rules: height, inset, top | container | component | stays, threshold to rem |
| `components/category-bar.css:28` | `@media (max-width: 1199px)` | 2 rules: clip-path, height, overflow, padding, position, white-space, width | point | component | moves to @container on its place |
| `components/category-bar.css:32` | `@media (min-width: 600px)` | 1 rule: gap, padding | point | component | moves to @container on its place |
| `components/category-bar.css:33` | `@media (min-width: 1200px)` | 2 rules: display, padding | point | component | moves to @container on its place |
| `components/category-bar.css:38` | `@media (min-width: 900px)` | 1 rule: top | point | component | moves to @container on its place |
| `components/chosen-method.css:27` | `@media (max-width: 599px)` | 2 rules: --chosen-mark, font-size | point | component | moves to @container on its place |
| `components/commit-block.css:39` | `@media (max-width: 899px)` | 1 rule: margin-inline, width | point | component | moves to @container on its place |
| `components/commit-block.css:41` | `@media (min-width: 900px)` | 4 rules: align-items, column-gap, display, grid-column, grid-template-columns, justify-self | point | component | moves to @container on its place |
| `components/commit-block.css:47` | `@media (max-width: 599px)` | 1 rule: padding | point | component | moves to @container on its place |
| `components/commit-block.css:55` | `@media (max-width: 899px)` | 2 rules: align-items, flex-direction, gap, text-align | point | component | moves to @container on its place |
| `components/commit-block.css:59` | `@media (max-width: 599px)` | 4 rules: align-items, flex, flex-direction, font-size, gap, min-width, text-align, width | point | component | moves to @container on its place |
| `components/commit-block.css:85` | `@media (max-width: 599px)` | 2 rules: flex-direction, width | point | component | moves to @container on its place |
| `components/copyable-value.css:33` | `@media (min-width: 600px)` | 1 rule: grid-template-columns | point | component | moves to @container on its place |
| `components/daily-ladder.css:67` | `@container daily (min-width: 1080px)` | 6 rules: align-items, display, gap, grid-column, grid-row, grid-template-columns, justify-content, justify-self, and more | container | component | stays, threshold to rem |
| `components/daily-ladder.css:75` | `@container daily (min-width: 761px) and (max-width: 1079px)` | 3 rules: flex, flex-basis | container | component | stays, threshold to rem |
| `components/daily-ladder.css:117` | `@container daily (min-width: 761px) and (max-width: 1199px)` | 2 rules: bottom, margin-top | container | component | stays, threshold to rem |
| `components/daily-ladder.css:139` | `@container daily (max-width: 760px)` | 20 rules: -webkit-mask, align-items, background, border-radius, bottom, display, flex-basis, font-size, and more | container | component | stays, threshold to rem |
| `components/daily-ladder.css:162` | `@container daily (max-width: 760px)` | 1 rule: translate | container | component | stays, threshold to rem |
| `components/daily-ladder.css:163` | `@container daily (min-width: 440px) and (max-width: 760px)` | 4 rules: font-size, grid-column, grid-template-columns | container | component | stays, threshold to rem |
| `components/daily-ladder.css:169` | `@container daily (max-width: 459px)` | 5 rules: align-items, display, gap, grid-template-columns, height, white-space, width | container | component | stays, threshold to rem |
| `components/daily-ladder.css:176` | `@container daily (min-width: 761px) and (max-width: 1079px)` | 1 rule: flex | container | component | stays, threshold to rem |
| `components/daily-ladder.css:179` | `@container daily (min-width: 900px) and (max-width: 1079px)` | 5 rules: align-items, display, flex, gap, grid-column, grid-row, grid-template-columns, justify-content, and more | container | component | stays, threshold to rem |
| `components/daily-ladder.css:186` | `@container daily (min-width: 460px) and (max-width: 760px)` | 6 rules: display, flex, flex-wrap, grid-column, grid-template-columns, width | container | component | stays, threshold to rem |
| `components/daily-ladder.css:194` | `@container daily (min-width: 761px) and (max-width: 899px)` | 3 rules: align-items, display, flex, gap, grid-column, grid-row, grid-template-columns, width | container | component | stays, threshold to rem |
| `components/daily-ladder.css:199` | `@container daily (min-width: 761px)` | 1 rule: font-size | container | component | stays, threshold to rem |
| `components/data-table.css:36` | `@media (max-width: 599px)` | 1 rule: gap, grid-template-columns | point | component | moves to @container on its place |
| `components/data-table.css:58` | `@media (max-width: 599px)` | 7 rules: align-items, background, border-radius, box-shadow, clip-path, color, content, display, and more | point | component | moves to @container on its place |
| `components/dialog.css:58` | `@media (min-width: 600px)` | 1 rule: border-radius, box-shadow | point | layer over the page | stays (Q3), number from the registry in rem |
| `components/dialog.css:59` | `@media (min-width: 600px) and (max-width: 807px)` | 1 rule: max-width | point | layer over the page | stays (Q3), number from the registry in rem |
| `components/dialog.css:86` | `@container dialog (min-width: 760px)` | 7 rules: --dialog-art-pad-side, --dialog-art-pad-top, --dialog-art-title, --dialog-close-side, --dialog-close-top, --dialog-pad-foot, --dialog-pad-side, --dialog-pad-top, and more | container | component | stays, threshold to rem |
| `components/dialog.css:102` | `@media (max-width: 599px)` | 2 rules: align-items, min-height, padding | point | layer over the page | stays (Q3), number from the registry in rem |
| `components/dialog.css:108` | `@media (max-width: 599px)` | 1 rule: max-width, min-height | point | layer over the page | stays (Q3), number from the registry in rem |
| `components/drop-card.css:74` | `@container drop-card (max-width: 160px)` | 1 rule: flex-basis | container | component | stays, threshold to rem |
| `components/drop-card.css:115` | `@media (max-width: 599px)` | 8 rules: align-items, align-self, column-gap, flex-wrap, font-size, gap, grid-template-areas, grid-template-columns, and more | point | component | moves to @container on its place |
| `components/event-banner.css:105` | `@media (min-width: 900px)` | 1 rule: border-radius, box-shadow | point | component | moves to @container on its place |
| `components/event-banner.css:109` | `@media (min-width: 900px) and (max-width: 1099px)` | 2 rules: grid-template-columns, width | point | component | moves to @container on its place |
| `components/event-banner.css:114` | `@media (min-width: 1200px)` | 1 rule: left | point | component | moves to @container on its place |
| `components/event-banner.css:118` | `@media (min-width: 600px) and (max-width: 899px)` | 4 rules: bottom, height, left, right, top, width | point | component | moves to @container on its place |
| `components/event-banner.css:126` | `@media (max-width: 599px)` | 14 rules: --ph-h, --scene-pos, --scene-size, -webkit-backdrop-filter, -webkit-mask, backdrop-filter, background, bottom, and more | point | component | moves to @container on its place |
| `components/feed-tile.css:60` | `@media (max-width: 599px)` | 1 rule: --feed-back-gap, --feed-back-pad-foot, --feed-back-pad-side, --feed-back-pad-top, --feed-bar, --feed-case-h, --feed-case-w, --feed-hex-h, and more | point | component | moves to @container on its place |
| `components/feed-tile.css:85` | `@media (max-width: 599px)` | 1 rule: line-height | point | component | moves to @container on its place |
| `components/feed-tile.css:130` | `@media (max-width: 599px)` | 1 rule: --mark-bolt-out, --mark-ring-h, --mark-ring-top, --mark-ring-w | point | component | moves to @container on its place |
| `components/field.css:46` | `@container dialog (min-width: 760px)` | 1 rule: font-size, min-height, padding | container | component | stays, threshold to rem |
| `components/filter-chip.css:17` | `@media (max-width: 599px)` | 2 rules: min-height, width | point | component | moves to @container on its place |
| `components/footer.css:101` | `@container footer-brand (max-width: 341px)` | 1 rule: grid-template-columns | container | component | stays, threshold to rem |
| `components/footer.css:147` | `@container footer (max-width: 1000px)` | 8 rules: --footer-agents-w, --footer-stat-tile, --footer-stat-v, gap, grid-template-columns, height, justify-content, width | container | component | stays, threshold to rem |
| `components/footer.css:157` | `@container footer (max-width: 560px)` | 14 rules: --footer-band-pad, --footer-foot-pad, --footer-stat-c, --footer-stat-gap, --footer-stat-tile, --footer-stat-v, align-items, border-radius, and more | container | component | stays, threshold to rem |
| `components/footer.css:173` | `@media (max-width: 899px)` | 2 rules: --footer-light-h, --footer-light-inset, border-radius, box-shadow, padding | point | component | moves to @container on its place |
| `components/footer.css:183` | `@container footer (max-width: 1000px)` | 1 rule: height | container | component | stays, threshold to rem |
| `components/header.css:65` | `@media (max-width: 899px)` | 11 rules: -webkit-tap-highlight-color, align-items, background, border, border-radius, box-shadow, content, cursor, and more | point | shell | stays, number from the registry in rem |
| `components/header.css:82` | `@media (hover: hover) and (max-width: 899px)` | 1 rule: background | point | shell | stays, number from the registry in rem |
| `components/header.css:85` | `@media (max-width: 599px)` | 5 rules: --header-fig-hit, bottom, content, height, left, position, right, top | point | shell | stays, number from the registry in rem |
| `components/hero.css:26` | `@media (min-width: 900px)` | 2 rules: align-items, display, flex-wrap, gap, justify-content, margin, padding, text-align, and more | point | component | moves to @container on its place |
| `components/item-grid.css:27` | `@media (min-width: 600px)` | 1 rule: gap, grid-template-columns | point | component | moves to @container on its place |
| `components/limits-panel.css:40` | `@media (min-width: 600px)` | 1 rule: grid-template-columns | point | component | moves to @container on its place |
| `components/limits-panel.css:53` | `@media (min-width: 600px)` | 5 rules: flex, flex-basis, flex-wrap, justify-content, min-width, width | point | component | moves to @container on its place |
| `components/limits-panel.css:60` | `@media (max-width: 599px)` | 5 rules: flex, flex-basis, max-width | point | component | moves to @container on its place |
| `components/mode-card.css:59` | `@container (max-width: 159px)` | 1 rule: letter-spacing, padding | container | component | stays, threshold to rem |
| `components/mode-card.css:87` | `@container mode-row (max-width: 515px) or ((min-width: 624px) and (max-width: 991px))` | 7 rules: --dy, --rx, --ry, -webkit-mask, align-self, aspect-ratio, font-size, margin, and more | container | component | stays, threshold to rem |
| `components/mode-row.css:21` | `@media (min-width: 900px)` | 1 rule: padding-top | point | component | moves to @container on its place |
| `components/mode-row.css:22` | `@container mode-row (min-width: 624px)` | 1 rule: grid-template-columns | container | component | stays, threshold to rem |
| `components/mode-row.css:23` | `@container mode-row (max-width: 515px)` | 1 rule: column-gap | container | component | stays, threshold to rem |
| `components/mode-row.css:24` | `@container mode-row (max-width: 515px) or ((min-width: 624px) and (max-width: 991px))` | 1 rule: padding-top, row-gap | container | component | stays, threshold to rem |
| `components/money-strip.css:46` | `@container money-strip (max-width: 819px)` | 1 rule: --money-strip-fig, --money-strip-row-gap, --money-strip-rtp, --money-strip-stub | container | component | stays, threshold to rem |
| `components/money-strip.css:47` | `@container money-strip (max-width: 575px)` | 1 rule: --money-strip-case-h, --money-strip-rtp | container | component | stays, threshold to rem |
| `components/money-strip.css:48` | `@container money-strip (max-width: 479px)` | 1 rule: --money-strip-case-h | container | component | stays, threshold to rem |
| `components/money-strip.css:135` | `@container money-strip (max-width: 819px)` | 11 rules: --money-strip-col-b, --money-strip-col-c, --money-strip-fig-max, --money-strip-hash-grow, --money-strip-row-fold-gap, --money-strip-shield-h, --money-strip-shield-w, align-items, and more | container | component | stays, threshold to rem |
| `components/money-strip.css:148` | `@container money-strip (max-width: 575px)` | 6 rules: background, border-radius, bottom, content, grid-column, grid-template-columns, height, left, and more | container | component | stays, threshold to rem |
| `components/money-strip.css:156` | `@container money-strip (max-width: 479px)` | 14 rules: --money-strip-case-bottom-s, --money-strip-row-stack-gap, --money-strip-skin-rise-s, align-items, border-radius, bottom, content, flex, and more | container | component | stays, threshold to rem |
| `components/money-strip.css:174` | `@container money-strip (max-width: 479px)` | 1 rule: right | container | component | stays, threshold to rem |
| `components/money-strip.css:188` | `@container money-strip (max-width: 979px)` | 9 rules: align-items, border-radius, border-top, display, flex-direction, font-size, gap, grid-column, and more | container | component | stays, threshold to rem |
| `components/money-strip.css:199` | `@container money-strip (max-width: 479px)` | 5 rules: border-radius, border-top, display, grid-template-columns, min-height | container | component | stays, threshold to rem |
| `components/outcome-card.css:99` | `@media (max-width: 599px)` | 9 rules: display, font-size, gap, height, justify-self, line-height, max-width, min-width, and more | point | component | moves to @container on its place |
| `components/payment-panel.css:50` | `@media (max-width: 599px)` | 2 rules: align-items, flex-direction, gap, padding, width | point | component | moves to @container on its place |
| `components/payment-panel.css:90` | `@media (min-width: 600px)` | 1 rule: grid-template-columns | point | component | moves to @container on its place |
| `components/payment-panel.css:91` | `@media (min-width: 900px)` | 2 rules: gap, grid-template-columns, position, top | point | component | moves to @container on its place |
| `components/popover-menu.css:56` | `@media (max-width: 359px)` | 1 rule: display | point | layer over the page | stays (Q3), number from the registry in rem |
| `components/popover-menu.css:87` | `@container (max-width: 59px)` | 4 rules: bottom, display, flex-basis, gap, height, left, padding, width | container | component | stays, threshold to rem |
| `components/popover-menu.css:95` | `@media (max-width: 899px)` | 4 rules: animation, background, border, border-radius, box-shadow, content, display, flex, and more | point | layer over the page | stays (Q3), number from the registry in rem |
| `components/proof-block.css:28` | `@media (max-width: 599px)` | 1 rule: --proof-pad | point | component | moves to @container on its place |
| `components/proof-fields.css:27` | `@media (max-width: 599px)` | 1 rule: padding | point | component | moves to @container on its place |
| `components/rail.css:119` | `@media (min-width: 900px)` | 26 rules: align-items, background, border, border-radius, bottom, box-shadow, box-sizing, clip-path, and more | point | shell | stays, number from the registry in rem |
| `components/rail.css:157` | `@media (min-width: 900px) and (max-height: 600px)` | 2 rules: display, min-height | point | shell | stays, number from the registry in rem |
| `components/rail.css:162` | `@media (max-width: 899px)` | 7 rules: background, border-radius, box-shadow, box-sizing, content, display, flex, gap, and more | point | shell | stays, number from the registry in rem |
| `components/rail.css:188` | `@media (min-width: 900px) and (hover: hover) and (prefers-reduced-motion: no-preference)` | 1 rule: background | point | shell | stays, number from the registry in rem |
| `components/recent-drop-card.css:75` | `@media (max-width: 599px)` | 4 rules: font-size, height, padding | point | component | moves to @container on its place |
| `components/recent-drops.css:24` | `@media (max-width: 599px)` | 1 rule: gap, grid-auto-columns | point | component | moves to @container on its place |
| `components/section-head.css:36` | `@media (max-width: 599px)` | 3 rules: border-radius, flex-basis, font-size, height, width | point | component | moves to @container on its place |
| `components/section-head.css:41` | `@media (min-width: 900px)` | 4 rules: align-items, align-self, background, content, display, gap, grid-area, grid-column, and more | point | component | moves to @container on its place |
| `components/section-head.css:47` | `@media (min-width: 1200px)` | 3 rules: grid-area, grid-template-columns | point | component | moves to @container on its place |
| `components/signin-block.css:59` | `@container dialog (min-width: 760px)` | 4 rules: --signin-go-above, --signin-or-above, --signin-or-below, flex, gap, margin-bottom, margin-top | container | component | stays, threshold to rem |
| `components/tabs.css:19` | `@media (min-width: 900px)` | 1 rule: --tabs-plate-pad | point | component | moves to @container on its place |
| `components/ticker.css:70` | `@media (max-width: 899px)` | 1 rule: --ticker-start, padding-block | point | component | moves to @container on its place |
| `components/ticker.css:71` | `@media (max-width: 599px)` | 1 rule: --ticker-chip-inset, min-height, padding-block | point | component | moves to @container on its place |
| `components/verify-form.css:20` | `@media (max-width: 599px)` | 1 rule: padding | point | component | moves to @container on its place |
| `components/verify-form.css:30` | `@media (min-width: 600px)` | 1 rule: grid-template-columns | point | component | moves to @container on its place |
| `components/withdraw-item.css:34` | `@media (min-width: 600px)` | 2 rules: --art, gap, left, padding | point | component | moves to @container on its place |
| `layout.css:16` | `@media (min-width: 900px)` | 7 rules: --rail-logo-x, --rail-page-x, display, grid-area, grid-column, grid-row, grid-template-areas, grid-template-columns, and more | point | shell | stays, number from the registry in rem |
| `layout.css:26` | `@media (max-width: 899px)` | 3 rules: padding, padding-bottom, padding-top | point | shell | stays, number from the registry in rem |
| `layout.css:60` | `@media (min-width: 900px)` | 5 rules: margin-inline, margin-top, padding-inline, width | point | shell | stays, number from the registry in rem |
| `layout.css:67` | `@media (min-width: 1200px)` | 1 rule: --shell-gutter | point | shell | moved at step 3: the gutter is fluid and the query is gone (`D-289`) |
| `layout.css:68` | `@media (max-width: 899px)` | 4 rules: margin-inline, margin-top | point | shell | stays, number from the registry in rem |
| `patterns/page-head.css:25` | `@media (min-width: 900px)` | 2 rules: margin-inline, margin-top | point | pattern | stays, the pattern's one query |
| `screens/account.css:37` | `@media (max-width: 599px)` | 4 rules: display, flex-basis, gap, grid-template-columns, margin-left, padding | point | a screen's own blocks | moves (Q5) |
| `screens/account.css:43` | `@media (min-width: 900px)` | 1 rule: bottom | point | a screen's own blocks | moves (Q5) |
| `screens/account.css:69` | `@media (min-width: 900px)` | 2 rules: grid-area, grid-template-columns, margin-top | point | a screen's own blocks | moves (Q5) |
| `screens/account.css:73` | `@media (min-width: 1200px)` | 2 rules: grid-area, grid-template-columns | point | a screen's own blocks | moves (Q5) |
| `screens/case.css:28` | `@media (max-width: 759px)` | 1 rule: grid-template-columns | point | a screen's own blocks | moves (Q5) |
| `screens/case.css:29` | `@media (max-width: 599px)` | 2 rules: flex-basis, font-size, gap, height, padding, width | point | a screen's own blocks | moves (Q5) |
| `screens/case.css:75` | `@media (max-width: 759px)` | 9 rules: clip-path, display, gap, grid-area, grid-template-areas, grid-template-columns, height, margin, and more | point | a screen's own blocks | moves (Q5) |
| `screens/catalogue.css:21` | `@media (max-width: 599px)` | 5 rules: font-size, gap, height, margin-top, min-height, padding, right, width | point | a screen's own blocks | moves (Q5) |
| `screens/catalogue.css:36` | `@media (min-width: 900px)` | 1 rule: scroll-margin-top | point | a screen's own blocks | moves (Q5) |
| `screens/catalogue.css:62` | `@media (max-width: 599px)` | 3 rules: padding, padding-inline, padding-left | point | a screen's own blocks | moves (Q5) |
| `screens/fair.css:24` | `@media (max-width: 899px)` | 1 rule: gap, grid-template-columns | point | a screen's own blocks | moves (Q5) |
| `screens/fair.css:25` | `@media (max-width: 599px)` | 4 rules: flex, font-size, gap, padding | point | a screen's own blocks | moves (Q5) |
| `screens/fair.css:49` | `@media (max-width: 899px)` | 1 rule: grid-template | point | a screen's own blocks | moves (Q5) |
| `screens/fair.css:50` | `@media (max-width: 599px)` | 1 rule: padding | point | a screen's own blocks | moves (Q5) |
| `screens/fair.css:64` | `@media (max-width: 899px)` | 1 rule: grid-template-columns | point | a screen's own blocks | moves (Q5) |
| `screens/fair.css:65` | `@media (max-width: 599px)` | 1 rule: padding | point | a screen's own blocks | moves (Q5) |
| `screens/home.css:42` | `@container involves (max-width: 1000px)` | 2 rules: --involves-stage-h, column-gap, font-size | container | a screen's own blocks | moves (Q5) |
| `screens/home.css:46` | `@container involves (min-width: 721px) and (max-width: 1000px)` | 2 rules: grid-template-columns, left, right, top | container | a screen's own blocks | moves (Q5) |
| `screens/home.css:50` | `@container involves (max-width: 720px)` | 2 rules: --involves-art, --involves-stage-h, grid-template-areas, grid-template-columns, grid-template-rows, margin-top, row-gap | container | a screen's own blocks | moves (Q5) |
| `screens/home.css:54` | `@container involves (max-width: 560px)` | 6 rules: --involves-art, --involves-pad, --involves-stage-h, align-items, align-self, bottom, display, flex-direction, and more | container | a screen's own blocks | moves (Q5) |
| `screens/home.css:71` | `@container faq (max-width: 900px)` | 4 rules: align-items, display, flex-wrap, gap, grid-template-columns, justify-content, margin-top, max-width | container | a screen's own blocks | moves (Q5) |
| `screens/home.css:77` | `@container faq (max-width: 600px)` | 1 rule: font-size | container | a screen's own blocks | moves (Q5) |
| `screens/home.css:88` | `@container about (max-width: 600px)` | 3 rules: font-size, grid-template-columns, padding | container | a screen's own blocks | moves (Q5) |
| `screens/responsible.css:16` | `@media (max-width: 599px)` | 2 rules: font-size, padding | point | a screen's own blocks | moves (Q5) |
| `screens/responsible.css:20` | `@media (min-width: 900px)` | 1 rule: margin-inline | point | a screen's own blocks | moves (Q5) |
| `tokens.css:646` | `@media (max-width: 599px)` | 1 rule: --size-drop-v4 | point | token | moves: fluid, or the Feed tile's container |
| `js/kit.js:25` | `matchMedia('(min-width: 900px)')` | the shell's script: the rail as a column or a drawer | point | shell | stays, number from the registry |
| `design/index.html:25` | `<source media="(max-width: 599px)">` | the event video picks its phone file | point | a screen's file | stays as the one named exception (Q4) |

## B. The width audit: what a wider screen gives the person, screen by screen

The corpus is the grey, where the whole product stands: 133 pages over 42 IA nodes, a screen being a node (`design/kit/inventory.md`, "How it was counted", item 1). The node of every page was read from `wireframes/_nav.js`, evaluated rather than grepped. All 133 pages map, each to exactly one node, checked against the files on disk. A layer counts only what is inside it. Every answer was read with `research/docs/jtbd.md` and `research/docs/cjm-to-be.md`, and every node was rendered at 360 and 1440.

**The categories:**
- **SAME:** width adds air and nothing else. This is the default.
- **WIDER, GRID:** like items read across. Fluid, `auto-fit`.
- **WIDER, AIR:** text, a form or a record that must not stretch. A container with a measure.
- **NEW BEHAVIOUR:** only with a job from `jtbd.md` or a barrier from `research/docs/cjm-as-is.md`.

| Node | Screen | Pages | What the person does here | Category | Mechanism | Job or barrier | Why |
|---|---|---|---|---|---|---|---|
| `0.3` | System pages | 7 | Lands on a wrong address or a failure and takes one of two ways out | SAME | none, the message box keeps its width | n/a | One message and two routes (`sitemap.md` "Cluster 0. Global shell"); at 1440 the message measures 491px and nothing else is on the page |
| `0.4` | Cookie consent | 8 | Answers the consent question, or opens layer 2 and sets three switches | SAME | fluid, `flex-wrap` puts the two actions beside the text when they fit | n/a | A layer over Home; only what is inside the layer counts, and inside it is three short rows and two buttons |
| `0.9` | Legal and policy | 6 | Reads a document: the short version, the contents, the clauses, the version history | WIDER, AIR | container, the document held to its measure; the contents list beside it | n/a | Reading continuous text is the whole job; today a 220px contents column stands beside the document from 900 (`_wf.css`, node 0.9 block); the identity grid of six facts is the GRID part and is minor |
| `0.10` | Support and contact | 10 | Reads the answers, writes a message or an appeal, follows a ticket to its answer | WIDER, AIR | container on the form and the answers | n/a | Accordions, a three-field form and a ticket record; a form must not stretch to 1156px |
| `1.0` | Home | 1 | Decides whether this place is real, then picks a case from the featured grid | WIDER, GRID | fluid, `auto-fit` on the case tile grids and the figures row | n/a | "The featured case grid directly on the page" (`sitemap.md` "Cluster 1"); grids go 2 across at 360 and 4 at 1440 today; the closing prose is the AIR part |
| `1.1` | Home, account exists | 1 | The same page in the account state | WIDER, GRID | fluid, as `1.0` | n/a | "A different first screen, not a different page" (`sitemap.md` "Cluster 1"); same grids |
| `1.2` | Provably fair, public, with the verifier | 4 | Reads what is proven and what is not, then pastes a round and recomputes it | WIDER, AIR | container, prose and the verifier form held to the measure | n/a | "Opens and explains before it asks anyone to paste a seed" (`sitemap.md` "Cluster 1"); prose and a four-field form; the two scope boxes side by side are minor |
| `1.3` | Verifier, malformed round | 1 | Sees which part of the round is missing and fixes it | WIDER, AIR | container, as `1.2` | n/a | The node is the verifier form in an error state; the form's measure governs |
| `1.4` | Verifier, our own proof failed | 1 | Reads that our proof failed and takes the report route | WIDER, AIR | container, as `1.2` | n/a | The node is the verifier block with a report route and a deadline; read, not arranged |
| `2.1` | Geo gate | 3 | Waits for the market check, reads the verdict, continues or stops | SAME | none, the dialog keeps its width (520px at 1440, measured) | n/a | A dialog with one verdict and one route; "dialog" in `sitemap.md` "Cluster 2" |
| `2.2` | Geo blocked | 2 | Reads why this market is not served | SAME | none, as `2.1` | n/a | A dead end by design with its legal ground; a few lines in the same dialog |
| `2.4` | Sign in with Steam | 5 | Ticks the two declarations and signs in with Steam | SAME | none for the form; the art panel beside it, if kept, is the dialog's own `@container` | n/a | A consent gate and four buttons; at 1440 the dialog widens to 900px (`--dialog-w`; the grey's 700, corrected at step 6, `D-295`) to add an image panel, which no job asks for (see section 4) |
| `2.5` | Steam refused | 1 | Reads a readable failure and tries again | SAME | none | n/a | One message, route back into `2.4` (`sitemap.md` "Cluster 2", `B5`) |
| `2.6` | Steam unavailable | 1 | Reads that Steam is down and keeps reading the product | SAME | none | n/a | One message, route into `3.3` |
| `3.1` | Case catalogue | 6 | Browses sections of case tiles, filters, picks one | WIDER, GRID | container steps on the tile grid, the Case grid's 30, 40 and 45rem, four across at the widest by the founder (`D-246`), which `auto-fit` cannot hold (corrected at step 6, `D-295`; drafted fluid, `auto-fit`); the filter drawer stays a drawer | n/a | Cards in columns is the screen (`flows.md` "Flow 1a"); 2 across at 360, 4 at 1440 in the grey; in colour one at 360, the Item grid's own (`D-232`, `D-314`) |
| `3.2` | Catalogue, nothing matches | 1 | Learns nothing matches and which facet to relax | SAME | none | n/a | The node is the empty message with its route out (`flows.md` "Flow 1a", "States"); the grid it replaces is gone |
| `3.3` | Case screen, phase 1 choosing | 6 | Reads chance, value, RTP and EV for every item and presses open | WIDER, GRID | fluid, `auto-fit` on the item grid, best drops and the figures; the tier table in its own container | n/a | Nine item cards, six best drops and four figures read across; item grid 4 across at 1440 today; the stage stays one capped block |
| `3.5` | Case screen, phase 2, the open | 3 | Watches the reveal land on the settled roll, 1, 2 or 5 reels | WIDER, GRID | fluid, the reel is a strip of cells that shows more of the run as it widens; the stage frame is capped | n/a | The reel is a one-row grid of item cells; width shows more of the run, it does not change what the reveal does (see section 4) |
| `3.6` | Case screen, phase 3, the outcome | 3 | Reads what was won and its value, then opens again, sells or sends | WIDER, GRID | container, one row of N won cards (N is 1, 2 or 5) and each card adapts by `@container` | n/a | The row holds 5 cards at 360 and at 1440 alike (measured); width goes into each card, not into more columns (see section 4) |
| `3.7` | Interrupted reveal | 1 | Finds the settled result waiting and acts on it | SAME | none | n/a | One result card, its value line and three actions; nothing to arrange |
| `4.1` | Deposit | 7 | Picks a method from 35 tiles or picks skins, enters an amount, reads the receipt and pays | WIDER, GRID | fluid, `auto-fit` on the method grid and the skin grid; container on the amount form; the receipt dock's placement by `@container` | n/a | 27 plus 8 method tiles go 2 across at 360 and 6 to 8 at 1440 today; the amount form with its receipt beside it from 900 is the AIR part |
| `4.2` | Deposit limit reached this period | 1 | Reads that deposits stop and what still works | SAME | none | n/a | A stop with what still works (`sitemap.md` "Cluster 4"), two short blocks |
| `4.3` | Limit raise pending | 1 | Reads that the old limit holds, and can still deposit inside it | WIDER, AIR | container on the form, as the amount step of `4.1` | n/a | The node is the amount form with a notice above it; the form governs |
| `4.4` | Crediting, with a named timer | 1 | Waits on a named state with its timer | SAME | none | n/a | One status and one receipt, `C3` |
| `4.5` | Payment declined | 1 | Reads the decline and tries again with the ceiling preserved | WIDER, AIR | container on the form, as `4.3` | n/a | The amount form again, with the decline above it |
| `5.1` | Account and inventory | 3 | Sees what they hold, selects items, sends, sells or cashes out | WIDER, GRID | fluid, `auto-fit` on the inventory grid; the cash out layer keeps its dialog width | n/a | Item cards are the screen; one column at 360, 5 across at 1440 today; the cash out layer inside it is SAME |
| `5.2` | Inventory empty | 1 | Reads that nothing is held yet and goes back to the catalogue | SAME | none | n/a | One empty message with its route, `sitemap.md` "Cluster 5" |
| `5.3` | Withdrawal, with the public clock | 3 | Picks a copy on sale, reads the settlement, sends to Steam, follows the clock | WIDER, GRID | fluid, the strip of copies on sale shows more copies as it widens; the settlement table in its own container | n/a | "A strip whose whole job is to be compared across" (`_wf.css`, withdrawal block, `D-111`), which took the whole width for that reason; the settlement and clock are the AIR part |
| `5.4` | Not eligible, limit stated | 1 | Reads which limit stops this withdrawal | SAME | none | n/a | One refusal with its limit, `G5` |
| `5.5` | Steam degraded | 1 | Reads the live banner and where the withdrawal is now | SAME | none | n/a | A status record with a banner; the clock reads the same at every width |
| `5.6` | Account restricted, notice and appeal | 1 | Reads the ground and goes to appeal | SAME | none | n/a | A notice, the frozen balance and one route into `0.10` |
| `5.7` | Restriction upheld | 1 | Reads that the restriction stands, with its ground | SAME | none | n/a | A dead end by design with its record, two short blocks |
| `5.8` | Trade offer expired | 1 | Reads why the figure changed and resends from the same record | SAME | none; the settlement table in its own container | n/a | A record with one decision; the table is a table, not a reason for the screen to change |
| `5.9` | History | 16 | Reads every roll with its hash and checks rolls against `1.2`, one route per row; reads the other ledgers | WIDER, AIR | container, the ledger held to its column; its rows widen into columns from the shell's point, the order kept and no column dropped | n/a | The node decided its desktop at 03b (`ia/docs/pages/history.md`, "Desktop from 900"); a proof beside the list would be an IA change, and Related Job 3 is secondary for The Opener (Q1) |
| `5.10` | Profile | 3 | Reads the daily case status, the messages, the public profile entry | WIDER, GRID | fluid, the three panels go into columns by `auto-fit` | n/a | Three independent panels; 1 column at 360, 2 at 1440 today; each panel's own text is held by the panel |
| `5.11` | Settings | 4 | Sets the trade URL and the switches | WIDER, AIR | container on every form group; the groups may sit in two columns as a consequence | n/a | A form must not stretch; the trade URL field is the precondition of the exit (`sitemap.md` "Cluster 5") |
| `6.1` | Responsible play | 2 | Reads what the tools do and sets a limit | WIDER, AIR | container on the prose and the four limit rows | n/a | Text plus four label and control rows; at 1440 the page already holds to a column of about 720px |
| `6.2` | Self exclusion confirmation | 1 | Confirms with the period stated | SAME | none, the dialog keeps its width (520px at 1440) | n/a | "The one choice on this screen a person cannot undo on impulse" (`sitemap.md` "Cluster 6"); a confirmation is the pack's own example of SAME |
| `6.3` | Boundary in force | 2 | Reads what is in force and what still works | WIDER, AIR | container, as `6.1` | n/a | The `6.1` page with the boundary block on top; "holds without being a thing to engage with" (`sitemap.md` "Cluster 6"), so width must add nothing to it |
| `7.1` | Public result | 5 | A stranger reads one result and its round proof, and can recompute it | WIDER, AIR | container on the record; the art band capped (`_wf.css`, result block) | n/a | One object and its proof record; at width a 64 character hash sits on one line instead of wrapping, which is the only gain |
| `7.2` | Result gone or private | 1 | Reads that the result is not available and goes to `1.2` | SAME | none | n/a | One message and its route |
| `7.3` | Public profile | 5 | A stranger reads the shelf of what one account has won | WIDER, GRID | fluid, `auto-fit` on the shelf | n/a | "The shelf of `0.6` cards" (`sitemap.md` "Cluster 7"); 2 across at 360, 4 at 1440 in the grey; in colour one at 360, the Item grid's own (`D-232`, `D-314`) |

### The estimate

| Category | Screens | Nodes |
|---|---|---|
| SAME | 19 | `0.3`, `0.4`, `2.1`, `2.2`, `2.4`, `2.5`, `2.6`, `3.2`, `3.7`, `4.2`, `4.4`, `5.2`, `5.4`, `5.5`, `5.6`, `5.7`, `5.8`, `6.2`, `7.2` |
| WIDER, GRID | 11 | `1.0`, `1.1`, `3.1`, `3.3`, `3.5`, `3.6`, `4.1`, `5.1`, `5.3`, `5.10`, `7.3` |
| WIDER, AIR | 12 | `0.9`, `0.10`, `1.2`, `1.3`, `1.4`, `4.3`, `4.5`, `5.9`, `5.11`, `6.1`, `6.3`, `7.1` |
| NEW BEHAVIOUR | 0 | none, by Q1 |

### List and detail pairs considered and refused

Step 5 quotes these:
- **`5.9` to the proof:** Q1.
- **`3.1` to `3.3`:** the case screen is the stage of the main job, a long page with its own SEO (`ia/docs/pages/case.md`). Beside a list it does not read.
- **`5.1` to `5.3`:** Send to Steam's strip of copies took the whole width on purpose (`D-111`). Beside the inventory it would lose the comparison it exists for.
- **`7.3` to `7.1`:** `7.3` has no parent in the three legal classes (`ia/docs/sitemap.md`, "Cluster 7").
- **`0.10`, the ticket list to one ticket:** `B8-3` and `G4` are removed by the deadline and the written ground, not by seeing two tickets at once.
- **`3.3`, the item table beside the open control:** that rebuilds the composition `D-30` took from the baseline, an IA and baseline decision.

### Judgement calls kept as drafted

- **`3.5` and `3.6`: GRID.** They could be SAME, with the adaptation inside the Case stage and the Outcome card. The outcome row holds 1, 2 or 5 cards at every width, so the width goes into each card. Whichever reading holds, nothing about the landing of the reveal may differ by width (`E1`, `E2`).
- **`0.4` Cookie: SAME.** A layer; only its two acts wrap beside the text.
- **`2.4` Sign in: SAME.** The art panel the dialog gains from 760, which v4 drew and the founder approved, stays as the Dialog's own `@container`.
- **`0.9` Legal: AIR.** Its contents column beside the document from 900 is a layout switch today. Its only parent is a compliance constraint, which NEW BEHAVIOUR does not accept.
- **`4.1` Deposit: GRID.** Choosing a method is the first act and every route opens on the grid. By page count it would be AIR, which gives GRID 10 and AIR 12.
- **`5.5` and `5.8`: SAME.** The decision they ask for is short, though the record is long.

### Two findings for the owners of the grey

The registry and `wireframes/docs/screens.md`, section 2, disagree twice:
- `gate-notlaunched.html` is under `2.2` in the registry and under `2.1` in `screens.md`;
- `responsible-excluded.html` is under `6.3` in the registry and under `6.1` in `screens.md`.

This audit follows the registry, as `inventory.md` does. Neither page changes category under the other reading. The grey is frozen, so both stay as findings, not edits.

## C. The component registry: who carries width

The corpus is `design/kit/inventory.md`, section "Stage 08 step 2", "The table":
- 27 atoms, 22 molecules and 23 organisms, the File picker included though it has no css yet (`design/kit/docs/backlog.md`, row 1);
- plus the Page head pattern (`inventory.md`, "Stage 09 step 2").

The audit is per screen and adaptation lives in the component, so this list cannot be derived from part B. Every row of the inventory has a verdict here, and NOT ADAPTING carries its reason.

**How the columns were read.**
- **Screens:** the grey nodes whose pages wear the component, read from all 133 grey pages rendered at 1440. The Switch, the Rare mark and the Page head were read from their inventory rows.
- **Widest category:** the widest of those nodes' categories in part B.
- **Why:** the reason, and what the component's own css does today, counted in part A.

**The verdicts:**
- **FLUID:** it breathes without a rule.
- **CONTAINER:** it measures its place by `@container`.
- **POINT:** it measures the viewport by `@media`; the shell, and the layers by Q3.
- **NOT ADAPTING:** it follows its parent's width and nothing in it switches.

### The estimate

| Level | In the registry | Adapts | Fluid | Container | Point | Not adapting, with a reason |
|---|---|---|---|---|---|---|
| level 1 | 27 | 10 | 4 | 5 | 1 | 17 |
| level 2 | 22 | 19 | 2 | 16 | 1 | 3 |
| level 3 | 23 | 21 | 2 | 15 | 4 | 2 |
| pattern | 1 | 1 | 0 | 1 | 0 | 0 |
| **all** | **73** | **51** | **8** | **37** | **6** | **22** |

*Updated at step 6 (`D-295`).* The table above is step 1's estimate. What step 4 measured, round by round, and what stands now:

| Level | In the registry | Adapts | Fluid | Container | Point | Not adapting, with a reason |
|---|---|---|---|---|---|---|
| level 1 | 27 | 10 | 4 | 5 | 1 | 17 |
| level 2 | 22 | 19 | 2 | 15 | 2 | 3 |
| level 3 | 23 | 21 | 0 | 15 | 6 | 2 |
| pattern | 1 | 1 | 0 | 0 | 1 | 0 |
| **all** | **73** | **51** | **6** | **35** | **10** | **22** |

Four rows of the registry below still carry step 1's verdict: the Footer and the Ticker, drafted CONTAINER, are points by the founder's answer (`D-292`); the Item grid and Recent drops, drafted FLUID, measure the column as containers (`D-292`, Q3). The Filter chip, drafted a container, counts as a point (`D-291`); the Page head, drafted a container, is the shell's band (`D-293`).

### The registry

| Level | Component | Screens | Widest category | Verdict | Why, and what it does today |
|---|---|---|---|---|---|
| 1 | Avatar | 42 | WIDER, GRID | NOT ADAPTING | its size is a variant the placer picks (S, M, L, XL); nothing switches on width |
| 1 | Badge | 42 | WIDER, GRID | NOT ADAPTING | a chip of fixed size on its host |
| 1 | Button | 42 | WIDER, GRID | CONTAINER | 4 @media 599 today (height, stacked form, the label folded to its glyph, start alignment): read the placer's container |
| 1 | Checkbox | 10 | WIDER, GRID | NOT ADAPTING | a control of fixed size |
| 1 | Disclosure | 42 | WIDER, GRID | NOT ADAPTING | takes its parent's width; nothing switches |
| 1 | Favourite toggle | 12 | WIDER, GRID | NOT ADAPTING | a control of fixed size |
| 1 | Figure | 42 | WIDER, GRID | NOT ADAPTING | size variants are set by the placer (rename row 28) |
| 1 | Icon | 42 | WIDER, GRID | NOT ADAPTING | a glyph of fixed size |
| 1 | Key-value line | 15 | WIDER, GRID | NOT ADAPTING | a flex line that takes its parent's width |
| 1 | Logo | 42 | WIDER, GRID | NOT ADAPTING | one form at every width |
| 1 | Media slot | 19 | WIDER, GRID | FLUID | aspect-ratio and percentages: the picture follows its slot |
| 1 | Note line | 33 | WIDER, GRID | NOT ADAPTING | text that takes its parent's width |
| 1 | Prose | 13 | WIDER, GRID | CONTAINER | the measure: continuous text held to --size-measure (68ch) on every AIR screen |
| 1 | Radio | 4 | WIDER, GRID | NOT ADAPTING | a control of fixed size |
| 1 | Range | 2 | WIDER, GRID | FLUID | the track fills its field |
| 1 | Segmented control | 3 | WIDER, GRID | NOT ADAPTING | options keep their size; the bar is placed by its host |
| 1 | Status steps | 6 | WIDER, GRID | FLUID | the steps share the width |
| 1 | Switch | 1 | WIDER, AIR | NOT ADAPTING | a control of fixed size |
| 1 | Tabs | 6 | WIDER, GRID | CONTAINER | 1 @media 900 today (the plate's padding) |
| 1 | Text area | 5 | WIDER, AIR | NOT ADAPTING | fills its Field |
| 1 | Text field | 12 | WIDER, GRID | NOT ADAPTING | fills its Field |
| 1 | Text link | 42 | WIDER, GRID | NOT ADAPTING | inline text |
| 1 | Rare mark | 8 | WIDER, GRID | FLUID | percentages of the card it marks |
| 1 | Breadcrumb | 24 | WIDER, GRID | CONTAINER | 1 @media 899 today (folds to one back link, smaller type) |
| 1 | Hero | 3 | WIDER, GRID | CONTAINER | 1 @media 900 today (lays the line in a row) |
| 1 | Popover menu | 42 | WIDER, GRID | POINT | layer: @media 899 turns it into a sheet over the screen, @media 359 folds a part; it is drawn over the page, so it measures the viewport |
| 1 | File picker | 1 | WIDER, AIR | NOT ADAPTING | no css yet (backlog row 1) |
| 2 | Amount field | 3 | WIDER, GRID | NOT ADAPTING | fills its form |
| 2 | Case tile | 4 | WIDER, GRID | FLUID | sized by its grid |
| 2 | Category bar | 2 | WIDER, GRID | CONTAINER | 4 @media today (the word folds under 1200, padding from 600, sticky offset from 900) |
| 2 | Chosen method | 3 | WIDER, GRID | CONTAINER | 1 @media 599 today (mark and type) |
| 2 | Copyable value | 8 | WIDER, GRID | CONTAINER | 1 @media 600 today (two columns) |
| 2 | Daily ladder | 4 | WIDER, GRID | CONTAINER | 12 @container already, on 10 px thresholds |
| 2 | Drop card | 8 | WIDER, GRID | CONTAINER | 1 @container already, plus one large @media 599 block to move in |
| 2 | Empty state | 7 | WIDER, GRID | NOT ADAPTING | a message centred in its place |
| 2 | Event banner | 3 | WIDER, GRID | CONTAINER | 5 @media today, and the art direction of its video on Home |
| 2 | Feed tile | 37 | WIDER, GRID | CONTAINER | 3 @media 599 today (the phone tile at half height, founder 4 Nov 2026) |
| 2 | Filter chip | 2 | WIDER, GRID | CONTAINER | 1 @media 599 today (height, width) |
| 2 | Item card | 3 | WIDER, GRID | FLUID | sized by its grid |
| 2 | Mode card | 3 | WIDER, GRID | CONTAINER | 2 @container already |
| 2 | Outcome card | 2 | WIDER, GRID | CONTAINER | 1 @media 599 today; on 3.6 the width goes into this card |
| 2 | Account menu | 35 | WIDER, GRID | POINT | layer of the header: @media 899 turns it into a sheet |
| 2 | Recent drop card | 8 | WIDER, GRID | CONTAINER | 1 @media 599 today (type, height) |
| 2 | Section head | 29 | WIDER, GRID | CONTAINER | 3 @media today (599, 900, 1200) |
| 2 | Withdraw item | 5 | WIDER, GRID | CONTAINER | 1 @media 600 today |
| 2 | Money strip | 16 | WIDER, GRID | CONTAINER | 9 @container already |
| 2 | Payment record | 5 | WIDER, GRID | NOT ADAPTING | a record that takes its parent's width |
| 2 | Field | 14 | WIDER, GRID | CONTAINER | 1 @container already (the roomy row inside a Dialog) |
| 2 | Account head | 6 | WIDER, GRID | CONTAINER | 7 @media today (600, 900, 1200, 599, 899, 1199) |
| 3 | Bottom bar | 42 | WIDER, GRID | POINT | shell: shown under 900, gone from 900 |
| 3 | Case grid | 1 | WIDER, GRID | CONTAINER | 4 @container steps of flex-basis today, kept: the counts are founder decisions, five on Home (D-198), four on the shelf (D-246), which auto-fit cannot hold (Q2 corrected at step 2) |
| 3 | Case stage | 8 | WIDER, GRID | CONTAINER | 9 @media and 2 @container today; the reveal, so 360 must not move a pixel |
| 3 | Commit block | 8 | WIDER, GRID | CONTAINER | 6 @media today |
| 3 | Data table | 12 | WIDER, GRID | CONTAINER | 2 @media 599 today (rows become cards) |
| 3 | Footer | 42 | WIDER, GRID | CONTAINER | 4 @container already, plus 1 @media 899 to move in |
| 3 | Header | 42 | WIDER, GRID | POINT | shell: 2 @media today (899, 599) |
| 3 | Item grid | 3 | WIDER, GRID | FLUID | 1 @media 600 today (columns); becomes auto-fit |
| 3 | Mode row | 3 | WIDER, GRID | CONTAINER | 3 @container already, plus 1 @media 900 |
| 3 | Rail | 42 | WIDER, GRID | POINT | shell: 3 @media today (900, 899, and a short window) |
| 3 | Recent drops | 8 | WIDER, GRID | FLUID | 1 @media 599 today (the strip's column size) |
| 3 | Status notice | 14 | WIDER, GRID | NOT ADAPTING | a notice that takes its parent's width |
| 3 | Ticker | 37 | WIDER, GRID | CONTAINER | 2 @media today (899, 599): it sits at the top of the main column |
| 3 | How this case works | 13 | WIDER, GRID | CONTAINER | 2 @media today (899, 599) |
| 3 | Proof fields | 4 | WIDER, AIR | CONTAINER | 1 @media 599 today (padding) |
| 3 | Deposit dock | 3 | WIDER, GRID | NOT ADAPTING | placed by the Payment panel; nothing of its own switches |
| 3 | Limits panel | 3 | WIDER, AIR | CONTAINER | 3 @media today (600, 599) |
| 3 | Verify form | 3 | WIDER, AIR | CONTAINER | 2 @media today (599, 600) |
| 3 | Proof block | 4 | WIDER, AIR | CONTAINER | 1 @media 599 today (padding) |
| 3 | Case head | 8 | WIDER, GRID | CONTAINER | 4 @media today (899, 1200, 599) |
| 3 | Sign-in block | 3 | SAME | CONTAINER | 1 @container already (inside the Dialog) |
| 3 | Payment panel | 3 | WIDER, GRID | CONTAINER | 3 @media today (599, 600, 900: the receipt beside the form from 900) |
| 3 | Dialog | 6 | WIDER, GRID | POINT | layer: 4 @media today (599 a sheet, 600 radius, 600 to 807 width) plus 1 @container for its content |
| pattern | Page head | 13 | WIDER, GRID | CONTAINER | one query, 1 @media 900 today (margin): the pattern adapts in its own file |
