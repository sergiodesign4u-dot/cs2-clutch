# Critique log of the kit zone

The first log of `design/kit/`. Stage 07 opens it at step 6, the critique of the sample of eight screens in colour; stages 08 to 11 append their own sections. A row is never deleted: a finding that does not survive verification stays, marked "withdrawn on verification" with its reason.

## Stage 07, step 6: the sample in colour, 24 Nov 2026

**What was read.** The 44 coloured screens `design/*.html` (eight screens, 51 states; the hub `design/overview.html` aside), against `design/kit/kit.css`, `design/kit/kit.html`, `design/kit/shell.html` and `design/kit/inventory.md`.

**Instruments, each taken in full before any merge.**

| Instrument | How it ran | Coverage it reported |
|---|---|---|
| Wiring check (mechanical) | grep over every `design/*.html`, `design/kit/kit.html` and `shell.html`, then the hub loaded in Chromium | 45 pages plus 2 kit pages; 1 hit |
| Codex, read only | five tasks on gpt-5.6-terra, effort medium, one per class (classes 4 and 6 share a task), no `--write` | 44/44 screens opened in every task; raw hits before filtering: class 1, 1 186; class 2, 148; class 3, 26 signatures; classes 4 and 6, 86 tokens; class 5, 37 candidates |
| Reader, clean context | a Claude subagent with the repository only, forbidden the chat, the critique logs and `docs/decisions.md`; the stage pack's question | 9 "could not understand", 5 "understood as" |
| `/impeccable critique`, assessment B | `impeccable detect --json` over the 44 screens (exit 2, 2 590 findings, about 17 distinct sources) plus the browser overlay on Home, the case screen, Deposit and Sign in | 4 pages in the browser at desktop width; 83 findings per page inside the side panel, out of scope |
| `/impeccable critique`, assessment A | a design review subagent, isolated from B | see its section below |
| Claude in the browser | Chromium at 360 over every screen in both account states (81 page states); the case stage measured through rest, open and outcome at 1440 and 360, both motion settings | 81/81 |

### The wiring check, before the critique

| Check | Files | Hits | What |
|---|---|---|---|
| 1. `wireframes/` inside a `<link href>` or `<script src>` | 44 screens, the hub, `kit.html`, `shell.html` | 1 | `design/overview.html:132`, `<script src="../wireframes/_nav.js"></script>`. The hub reads the grey registry to draw Coverage (`D-225`). Loaded in Chromium: it mounts no shell, writes no inline variable on `<html>` at load or on resize, and logs no error; it defines twelve `WF_*` globals. The 44 screens: 0. |
| 2. `wf` plus a capital called from markup | the same | 0 | none on any page, none in `design/kit/*.js` or `design/_nav.js` |

Decision owed: unhook the hub now, or carry it to the backlog. The screens themselves are clean.

### Findings, merged

Found by: Codex, Reader, Imp-A (impeccable design review), Imp-B (impeccable detector and overlay), Claude, Wiring. Status: verified (re-read in the current file), withdrawn on verification (with the reason), to verify (not yet re-read), deliberate (a recorded decision covers it, named).

| # | Class | Where | What | Found by | Status |
|---|---|---|---|---|---|
| W1 | Wiring | `design/overview.html:132` | the hub loads `../wireframes/_nav.js` for the Coverage registry | Wiring | verified; the hub, not a screen |
| K1 | Style past the kit | 44 screens | 1 186 `style=""` matches: every one a custom property carrying data (`--case-art`, the ruler's `--a --b --w --t --k`, the observed bar's `--p --o`, `--item-tier`, `--skin`, `--fill`, `--r1 --r2`), consumed by a kit rule; 44 are SVG `font-style`; 0 `<style>` blocks | Codex | withdrawn on verification: data in `style` is allowed ("the only style attributes carry data", `D-234`) |
| K2 | Literal instead of a variable | `design/kit/shell.html` footer pay marks, so 44 screens (88), `kit.html` (2) | `fill="#0B0A22"` on the Bitcoin and Tether glyphs where `--color-tile: #0B0A22` exists | Codex | verified |
| K3 | Literal instead of a variable | `design/index.html:35` | `stroke="#060A1E"` on the check mark of `.spend__ok` where `--color-ground` exists | Codex | verified |
| K4 | Literal instead of a variable | `kit.css` lines 674 to 1903, about 36 declarations | `gap: 2px`, `font-size: 10px`, `margin-right: 6px` and the like beside `--space-hair`, `--size-badge-text`, `--space-1-5` | Codex | verified; the lines sit in part 2 and part 3, the `.wf-*` layer no coloured screen uses (K10) |
| K5 | Literal instead of a variable | `kit.css:3287, 5393, 5481, 5516, 5529, 5530, 5564, 5582, 5602` | the product layer: `padding: 1.5px`, `font-size: 15px`, `font-size: 32px`, `gap: 5px`, `margin-left: 13px`, `border-radius: 18px`, `margin-top: 5px`, `inset: 6px` | Codex | verified as literals. Where Codex names a variable of another job (32px font to `--space-6`, 18px radius to `--size-m`, 13px margin to `--size-xs`, 10px radius to `--size-badge-text`) that mapping is withdrawn: an equal number is not the same value. Each is a token question for stage 08 |
| K6 | Markup diverged | 44 screens against `kit.html` | 26 raw structural signatures, all recorded states or variants | Codex | 0 findings |
| K7 | Modifier without a base | screens | `account-head__id--steam`, `before__p--price`, `daily__chip--info`, `notice--stopped`, `observed__tier--r5`, `rail__item--rewards`, `ruler__seg--r5`: used in markup, no rule of their own in `kit.css`, no script reads them | Codex | verified |
| K8 | Class with no rule | screens | `before__say`, `fair-q`, `observed__ov`, `stack` (styled only by `kit.html`'s own showcase block, so inert on the Responsible play screens) | Codex | verified. Withdrawn on verification: `commit__hash` (read by `stage.js`), `has-layer` (set by `kit.js`), `dock__bonus` (read by `pay.js`), the showcase's chrome classes `sc-*`, `vis-*`, `kit-*` and the rest (styled by `kit.html`'s own block). `data-table__empty`, in `kit.html` only: verified, minor |
| K9 | Contextual overrider | `kit.css` | 18 foreign selectors. Button `min-height` takes 4 values (`--size-button-s`, `-m`, `--size-close`, `--size-tap`), set from contexts by `.catbar__acts > .button`, `.shelf-state__chips > .button`, `.filter-drawer__head > .button--s`, `.chip > .button--close`. The crumb's link turns white under three heads (`.fair-head`, `.shelf-head`, `.rp-head`, for contrast on the blue, `D-245`). Also `.sec-head__title > .badge` (height, padding, size), `.steam-state .link` (colour), `.cashout__calc > .kv--total .kv__v` (colour), `.selbar__sum > .fig .fig__v` (size), `.dialog.filter-drawer` (height, margin, corners), `.filter-drawer__set > .range` (height), `.stepper > .input` (padding, fill), `.rp-sec > .prose` (size), `.shell__main > .commit`, `.shell__main > .catbar` | Codex | verified; each is an undeclared variant: a tap-height button, a crumb on a plate, a count badge |
| K10 | Kit weight | `kit.css` part 2 and part 3, lines 674 to 1903, about 117 KB | 1 139 `.wf-*` selectors; no coloured screen uses a `wf-` class (0 of 44); they serve the v4 labs, which load `kit.css` | Claude | verified |
| K11 | One rule written many times | `kit.css` | the visually hidden pattern (`clip-path: inset(50%)` on a 1px box) is written 21 times under 21 names (`.fav__sr`, `.commit__sr`, `.spend__vh`, `.mode-row__h`, `.data-table__cap` and others), one of them with `1px` where `--size-hairline` exists | Claude | verified |
| R1 | Could not understand | `inventory.md` "Totals", `kit.html` `#inventory` | 38 one-offs in Totals and in `kit.html`'s list; 46 rows in the md table | Reader | verified |
| R2 | Could not understand | `inventory.md` "One-off, kept out of the kit" | defined as "on one IA node only", yet four rows list two nodes (How this case works, the catalogue's head, Filters in force, Responsible play's head) and only `.spend` and How this case works are said to be owed to the components | Reader | verified |
| R3 | Could not understand | `inventory.md` | the one-off table is cut by the "Added at..." paragraphs, so the rows from System page block to Profile strip stand under no header and do not render as a table | Reader | verified |
| R4 | Could not understand | `inventory.md` "Level 2, molecules", `kit.html` | the Deposit dock sits under the molecules heading with level 3; Totals read "22 molecules, 21 organisms; 21 and 22 since D-238"; the showcase draws `#c-dock` among the molecules | Reader | verified |
| R5 | Could not understand | `inventory.md` "Control census", `kit.css` BUTTON | the census ranks primary, secondary, tertiary; the kit draws primary, ghost, icon, close; nothing maps secondary to ghost or says what a labelled tertiary becomes (255 uses), and the bare `.button` is never named | Reader | verified |
| R6 | Could not understand | the census against `--size-button-m` | the census names M "the 44px tap floor"; the kit's M is 40 (`D-209`) | Reader | verified |
| R7 | Could not understand | `#c-button`, `kit.css` | "No button is disabled to express a precondition, D-58" beside a drawn `.button:disabled` (Exchange, `D-239`) | Reader | to verify |
| R8 | Could not understand | `inventory.md` "Icons", `kit.css` ICON | the md leaves filled against outline open; `kit.css` says "one style, filled, D-227"; 40 icons in the md, 44 `--icon-*` in the kit | Reader | to verify |
| R9 | Could not understand | `kit.css` part 1 | lines and depth "open until the founder picks"; two "a pair for stage 08" | Reader | to verify |
| R10 | Understood wrongly | the Reader's answer 4 | it would carry 38 one-offs into stage 08, where the table holds 46 | Reader | follows from R1 |
| R11 | Understood as | the Reader's answer 5 | merge Select with Popover menu `--select`; split the square buttons (`--icon`, `--close`) off the s, m, l axis; promote `.spend`. The third is what was meant; the first two are stage 08 questions no line answers | Reader | to verify |
| I1 | Contrast | `.spend__stub` (Home, the case screen, two dialogs), the chosen `.pay-panel__prov` (Deposit) | white on `#fb3f8a`, 3.4:1, the lightest pixel under the text | Imp-B | to verify by measurement |
| I2 | Contrast | `.item-card` (My items, cash out) | `#fb3f8a` on `#1b2a73`, 3.8:1; `#9e9db1` on `#5c1868`, 4.4:1 | Imp-B | to verify |
| I3 | Contrast | `.pay-panel__offer p span` (Deposit) | `#f5e5f1` on `#b84498`, 4.0:1 | Imp-B | to verify |
| I4 | Contrast | `.button--primary:hover`, every page | white on `#e8156a`, 4.4:1 | Imp-B | deliberate: recorded at `kit.css:186` with its ratio |
| I5 | Size of text | the case screen's `.kv__k` (Chance, Tickets), the cash out labels, Responsible play's options, `.badge` in the ways to pay, `.drop-card__ax`, the rail's Not launched yet when open | 9px to 11px | Imp-B | to verify against the type scale's own floor |
| I6 | Overflow | Home, `span.spend__ok` in Before you spend | overflows its box by 36 to 43px at 1280 to 1312 wide | Imp-B, Claude | verified: at 1280 "Recomputed: matches" (nowrap) runs 40px past its 87px box and under the Check button, read as "Recomputed: ma"; 2px at 1440, 0 at 360 |
| I7 | Headings | `cashout-dialog.html` and My items (`h2` Cash out to `h4` What goes out); `deposit-card`, `deposit-ceiling-pending`, `deposit-declined`, `deposit-skins` (to `h4` Choose a provider) | a level skipped | Imp-B | verified |
| I8 | Motion | five infinite sweeps and five pulses (`.hero__trust::after`, `.banner__act::after`, `.case-stage__run`, `.footer__live`, `.ticker__lbl::after` and others) | whether reduced motion stops each one | Imp-B | withdrawn on verification: with reduced motion, `document.getAnimations()` holds no running infinite animation on Home, the case screen, Deposit or My items |
| I9 | Type | `code` (seeds, hashes, the address, a ticket) | SFMono, a face `DESIGN.md` does not declare | Imp-B | verified; a DESIGN.md gap, not drift |
| I10 | Detector config | `.impeccable/config.json` | the founder's iGaming ignores (`D-209`) cover only `design/v4/*` and the concept page, so about 1 100 of the 2 590 findings on the coloured screens are those approved devices again | Imp-B | verified |
| C1 | Breaks at 360 | 44 screens, both account states, 81 page states | no horizontal scroll; the only clipped text is deliberate (an ellipsis on a ticker name, visually hidden labels, the fold of a button's label) | Claude | 0 findings |
| C2 | Strategic dimension | `design/case.html`, `.case-stage` | one size through every phase holds at 1440 (1058 by 340 at rest, open and outcome) and breaks at 360: 250 at rest and open, 348 at the outcome, in both motion settings | Claude | verified by measurement; whether v4 did the same is to verify |

### Strategy check, the whole sample

| Line | What the sample shows | Status |
|---|---|---|
| The riskiest assumption, `research/docs/lean-ux-canvas.md` section 7: "Institutional trust signals placed in the hero, a named third-party RNG auditor badge plus a visible Trustpilot score, move a first-time visitor into the deposit flow at a rate meaningfully above what the same hero space achieves with the reveal animation alone." | Home's hero (`design/index.html`, `.hero__trust`) carries the Trustpilot score for a guest. The auditor half does not render, by rule: there is no auditor, and its empty state is that it does not render (`D-25`; the slot left Home by `D-126`). The badge is `role="img"` on an `<a>` with no `href`, so a person presses nothing there; the hero holds no act into deposit; no page draws variant B. **No screen tests the assumption with an element a person presses.** | P1 by the stage pack's rule; the founder decides |
| The strategic dimension, `research/docs/benchmark.md`: the reveal moment, carried by the case stage, one size through every phase (`D-48`, `wireframes/docs/screens.md` section 3) | Present on the case screen and its states; no other screen of the sample draws a second reveal, so it has not dissolved. It holds at 1440 and breaks at 360 at the outcome (C2) | measured |

### Assessment A, the design review, merged in

Its own scores: Nielsen 26/40 (consistency 2, recognition 2, flexibility 2, minimalism 2, the rest 3), cognitive load moderate (3 of 8 failed: single focus, hierarchy, minimal choices). Strengths it named: money honesty at the act, every drawn control answers, a straight voice.

| # | Class | Where | What | Found by | Status |
|---|---|---|---|---|---|
| A1 | Reveal | `design/case.html?account`, the reel when the result is the cheapest item | seven or more identical P250 cards fill the strip for about 3 s before it lands; the result is told early and looks scripted | Imp-A | verified on its shot `rev-d-1500.png`. A side effect of the no near miss rule (`stage.js` `strip()`, node 3.3 section 7.1 E2): the floor pool holds one item |
| A2 | Hierarchy | Home signed in (six filled acts: Open a case, All cases, Open Nova case, Check, Provably fair, Support), My items (the Newest first sort, a second Add funds), the catalogue (the Daily chip), Deposit (the chosen provider) | the filled pink act marks several acts and selections in one state; `DESIGN.md` says one per state | Imp-A, Imp-B (I1 on the provider) | to verify against `DESIGN.md` |
| A3 | Layering | the ticker's first rare tile, every page | its flame rises over the header: over the menu button at 360, near the logo at 1440 | Imp-A | verified on `z-home360-head.png`; whether v4, approved with this motion (`D-235`), does the same is to verify |
| A4 | Reveal at 360 | `design/case.html?account`, the outcome | after a win Sell and Open again sit under the bottom bar; with five at once the columns are about 55px, prices clip ("1 0.90") | Imp-A | joins C2: the stage grows 98px at the outcome at 360 |
| A5 | Counter | the footer strip, every page | "Upgrades" counts a mode marked Not launched yet | Imp-A | deliberate: `D-121`, "two numbers in it are decoration by decision", the cost printed in node 0.2 |
| A6 | Compliance | Home and the catalogue, Daily cases | tiers by amount wagered read as a status ladder fed by spend, near the rule "a limit never acquires completion mechanics, streaks, status or a session score" | Imp-A | deliberate in form: `D-25`, the daily case as a tier ladder, a founder decision with no parent (`CLAUDE.md` Scope). The tension with the compliance line is a question for the founder, not a defect |
| A7 | Selection bar | `design/account.html?account`, `.selbar` | "6 items 140.95" with nothing ticked reads as a selection; at 360 the bar plus the bottom bar take about a quarter of the window and cover the balance plate | Imp-A | to verify |
| A8 | Every control answers | My items, Exchange | natively disabled with no reason beside it, where the rail says Not launched yet | Imp-A, Reader (R7) | to verify against `D-239` |
| A9 | Recognition | the collapsed rail at 1440 | nine icons, the one live destination not told apart from eight dead ones on Home; the dead rows take no focus | Imp-A | maybe deliberate: `D-197` |
| A10 | Deposit | `deposit.html?account`, `deposit-dialog.html` | 35 ways to pay at once, no search or recent; the limit status shows only after a method is chosen | Imp-A | maybe deliberate: the baseline's composition (`CLAUDE.md` Baseline) |
| A11 | Proof | `design/fair-matched.html` | "Your recomputation and ours agree." carries no success treatment | Imp-A | to verify |
| A12 | Copy and figures | the case act line (EV and RTP in pink where money is gold; "94.2" and "%" break apart at 360); "Server seed hash" under the act with no gloss; the fair page's worked example (USP-S at 11 001 to 23 000 against Ironbound's 6 791 to 10 490); Sign in's "commission free" beside the case screen's "settles against your balance in either direction"; a filled Sign in in the header on the sign in page; the declined payment's shield icon; Self exclusion preselected at 5 years and Session limit at 2 hours while nothing is set | Imp-A | to verify, each |
| A13 | Layout at 1440 | the footer card wider than the content column (x 326 against 374); the outcome card touching "Nine items, one open." | Imp-A | to verify |
| A14 | Detail | a one-thumb price range for a two-ended filter; four bolts for a three-level risk; the Live drops pill over a tile's art (`D-226`); the second header figure named only by a 10px glyph (`CLAUDE.md`, money as two figures) | Imp-A | to verify; the last two maybe deliberate |

### What happened to each row, after the founder's "do as you recommend" (`D-252`)

| Row | Outcome | Where it went |
|---|---|---|
| W1 | carried | the hub's grey registry becomes a data file when stage 08 splits the kit |
| K9 | fixed | fourteen declared forms in their components' blocks (`.button--tap`, `.button--s-tap`, `.chip__x`, `.chip--tap`, `.crumb--lit`, `.badge--l`, `.link--hi`, `.kv--money`, `.fig--title`, `.range--tap`, `.input--bare`, `.prose--text`, `.dialog--drawer`, `.catbar--sticky`); the class on every screen through the builders and `catalogue.js`. Two rules withdrawn on verification as the page's composition, not a variant: `.shell__main > .commit` and the category bar's margin in the flow |
| I6 | fixed | `.spend__ok` wraps; its mark, squeezed to 0px wide before, now shows |
| I1 | fixed for the provider tile, withdrawn for the stub | the chosen provider starts from `--color-button` (`--gradient-mode-cases-deep`); the stub's heading is large bold text and holds 3:1 |
| I2 | fixed for the band | an item on its way to Steam takes `--color-pink-on-dark`; the card's other small text is carried to the step 7 measurement |
| I3 | carried | to the step 7 measurement |
| R1 to R8 | fixed | `inventory.md`: 46 one-offs and the eight named, the one-off rule as one screen, the table whole, the dock among the organisms, rank, size, the 44px press and the disabled button in colour, the icon question marked decided; the kit page's list and lede from the same source, the dock's card moved to the organisms |
| R9, R11 | carried | stage 08's questions (open tokens; Select against Popover menu `--select`; the square buttons on the size axis) |
| C2 | withdrawn on verification | v4's frame does the same at 360 (250 to 348), measured on `design/v4/case.html`; a founder pick carried by `D-232`, so `D-48`'s one size holds from 600px up and the phone outcome is its named exception |
| A1 | fixed, `D-253` | the identical cards on the cheapest item were what `E2` produced when one item is the floor; the founder took the narrower reading: the cards that pass while slowing and the one after the stop, the case's own mix from the second card after it. At 360 the stopped frame still shows three of the same (one card each side) |
| S1 | recorded | the hero A/B runs after launch, `D-252` |
| K2, K3, K5, K7, K8, K10, K11, I5, I7, A2, A3 | carried | the first step of stage 08 |

**Proof the overriders moved without a value.** The computed style of every element (pseudo-elements included) on the 44 screens, both account states, at 1440 and 360, 146 loads, before and after: the only differences are the three fixes above (the chosen provider's fill on the hidden deposit layer of every page, the band's colour on My items, the proof line on Home) and the case art's baked shadow on one load, which `stage.js` draws when the page is idle and two runs never agree on. The smoke check of 114 rows matches its baseline except the kit page's counts, 22 organisms and 21 molecules, the dock's move. The walks pass: the catalogue 104/104 in Chromium and WebKit, Responsible play 57/57 in both, Sign in 68/68, Provably fair, My items and Deposit all pass, the case screen opens, sells and opens again at one, three and five.

## Stage 07, step 7: the final check, 25 Nov 2026

**What was read.** The same 44 coloured screens and the hub, against `kit.css`, `kit.html`, `DESIGN.md`, `voice/docs/microcopy.md` and their grey originals in `wireframes/`. The classes step 6 already ran mechanically (wiring, overriders, literals, markup signatures) were not walked again by hand.

**Instruments, each taken in full before any merge.**

| Instrument | How it ran | Coverage it reported |
|---|---|---|
| Codex, read only | gpt-5.6-terra, effort medium, no `--write`: two tasks on structure and text against the grey and `microcopy.md` (index, case, deposit, cash out, My items; catalogue, fair, Responsible play, sign in), one on source hygiene, one more classifying the word diff below | 44/44 screens; the first two reported clean, the third four rows |
| Claude, word diff | the visible words of each `<main>`, coloured against grey, rendered at 1440 (`scratchpad/s7/sync.js`) | 44 pairs, 38 differ; every difference classified |
| Claude, wireframes untouched | `git log de3780a.. -- wireframes/` | no commit touches `wireframes/` in stage 07 |
| Claude, pixel contrast | every visible text run: its colour against every pixel under it with the text hidden, the lightest included (`px.js`); every FAQ answer opened by a press on its question (`faq.js`); the pixels within 2px of the glyphs with a text shadow kept (`halo.js`) | 94 loads, 11 441 runs; 50 answers, 218 runs |
| Claude, 360 | every page at 360 by 740: sideways scroll, text cut by its box, images past the column, the first primary act against the fold, the bottom bar over the last content (`s360.js`) | 47 loads |
| `/impeccable audit` | a subagent, read only: Playwright with reduced motion and touch at 360, 100 loads, plus the detector on the eight main pages | 44 screens, 1440 and 360, both account states |

### Findings, merged, and what happened to each

Found by: Codex, Claude, Imp-audit. Status: fixed, withdrawn on verification (with the reason), carried (with where), asked (the founder's).

| # | Class | Where | What | Found by | Status |
|---|---|---|---|---|---|
| T1 | Structure and text against the grey | 38 of 44 pages | words in one copy and not the other | Claude (word diff); Codex reported the class clean | withdrawn on verification, every one: founder decisions `D-236` (the case screen's blocks), `D-238` (step 2 of Deposit drops the bonus strip, the code and the country, "все это на втором шаге уже не надо"), `D-239` (what stands behind the cash out layer), `D-245` (the ruler on Provably fair, the reference as a Copyable value), `D-246` and `D-247` (the Daily ladder's words, Emberforge), `D-248` (Responsible play's guest and account as one page), `D-251` (Sign in's card); or the comparison itself: a native select's options counted as text, the word coins drawn as the coin glyph |
| T2 | Structure and text against the grey | `account-empty.html` | Codex's one defect: the withdrawal and peg note missing | Codex | withdrawn on verification: the note is on the page (`Withdrawals need a public Steam inventory with trades unlocked. 1 coin = $1.00`); the differing word is the figures' coins, drawn as the glyph |
| T3 | Microcopy | 44 pages | a string apart from `microcopy.md` | Codex | 0 findings |
| T4 | Wireframes changed | `wireframes/` | any change in stage 07 | Claude | 0 findings |
| T5 | A page with its own styles | `design/overview.html` | a `<style>` block, no `kit.css` | Codex | withdrawn on verification: the hub is a process page, styled as the wireframes hub by its own comment and `D-225`, not a product screen; all 44 screens link `kit.css` |
| T6 | Style written from a script | `stage.js` | `run.style.animation = 'none'`; a leaving case's `position` and `margin` inline | Codex | fixed: `.case-stage__run.is-driven` and `.case-stage__case.is-leaving` in the kit; the script keeps only measured geometry |
| T7 | Style written from a script | `motion.js:144` | a favourite burst's stroke `2px` | Codex | carried to stage 11: particle geometry, with the motion literals (N15) |
| T8 | Same component, other markup; navigation; images and icons | 44 pages | | Codex | 0 findings |
| T9 | Contrast | `case-degraded.html`, What this case pays | Not available in `--color-text-muted` on the pink plate, 2.3:1 | Claude | fixed: `--color-text-hi`, 6.2:1 |
| T10 | Contrast | Home, Ways to play, Upgrade | Not launched yet, white on `--color-mode-later` over gold, 4.47:1 | Claude | fixed: the plate's alpha .6 to .7, 5.2:1 |
| T11 | Contrast | Home, Ways to play | white names and lines over the mode art: Case battles 1.32:1 at 1440, Cases 1.31:1 at 360, Open a case, see every chance. 1.4:1 at 1440, at the lightest pixel | Claude | fixed, `D-255`: the founder took (a), a soft dark shade under each name and line, over the art (`--color-mode-scrim`, `--blur-mode-scrim`); the halo of `D-254` taken back out; every name and line passes at its lightest pixel at 1440 and 360 (16 of 16) |
| T12 | Contrast | Home, an FAQ answer's link | 4.35:1 | Claude | withdrawn on verification: measured inside a closed answer, against the question under it; with each answer opened by its question, 218 runs, 0 under |
| T13 | Contrast | I2's other small text, I3 (step 6) | | Imp-B at step 6 | withdrawn on verification: no run under its threshold in the full measurement |
| T14 | Breaks at 360 | 47 loads | | Claude | 0 sideways scroll, 0 text cut by its box, the bottom bar never covers the last content; images past the column are all scrollers or art clipped by their card (withdrawn) |
| T15 | Breaks at 360 | Deposit's routes | the main act below the fold: Pay at 1209 to 1470px, Create my address at 601 | Claude | carried to stage 10: the act ends the form in the grey (frozen); a pinned act is a responsive decision |
| T16 | Breaks at 360 | the case catalogue | 76px between a tile's price and the next tile's art | Claude | carried to stage 10: the tile keeps room for its favourite at the top |
| N1 | Focus | the ticker, every page with the shell | tiles past the strip's clip take focus where no ring shows (WCAG 2.4.11) | Imp-audit | fixed: `kit.js` takes a clipped tile out of the tab order, recounted after each arrival and on a resize; 0 clipped tab stops at 1440 and 360 |
| N2 | Focus | My items, cash out | the sticky Selection bar covers the card buttons Tab lands on (WCAG 2.4.11) | Imp-audit | fixed: the page keeps the bar's height clear (`scroll-padding-bottom`, `--selbar-room` from `items.js`); 0 of 12 tabbed buttons under the bar, 10 before |
| N3 | Motion | Home | a looping video and 33 infinite animations, no pause control (WCAG 2.2.2) | Imp-audit | carried to stage 11: reduced motion stops all of them (0 running in 100 loads); the control is a motion decision |
| N4 | Navigation | 44 pages | no skip link (WCAG 2.4.1) | Imp-audit | carried to stage 08: a shell element the grey does not draw, added when the shell becomes a component |
| N5 | Target size | the header's two figures at 360, signed in | the hit areas overlap, Balance keeps 16px | Imp-audit | carried to stage 10 |
| N6 | Performance | Home | the banner video downloads under reduced motion, where it never shows | Imp-audit | carried to stage 11 |
| N7 | Performance | 44 pages | one 774 KB stylesheet, a quarter to a third used per page | Imp-audit | carried to stage 08: the split into a file per component (with K10) |
| N8 | Forms | Sign in | a declaration named as missing is not tied to its checkbox (WCAG 3.3.1) | Imp-audit | fixed: `aria-invalid` and `aria-describedby` on the missing declaration, cleared when it is made |
| N9 | Performance | item art, avatars | 512px PNGs drawn at 54 to 151px | Imp-audit | carried to production: image sizes are the build's |
| N10 | Performance | `stage.js` `bake()` | the baked shadow drawn at the image's natural size | Imp-audit | carried to stage 11 |
| N11 | Performance | the case pages | about 3 900 elements | Imp-audit | carried to stage 08 |
| N12 | Forms | every form | no field marked required (advisory) | Imp-audit | carried to stage 08, with the form components |
| N13 | Names | the ticker's pause | the name changes and `aria-pressed` flips as well | Imp-audit | fixed: the name says what a press does, no pressed state (`kit.js`, `shell.html`) |
| N14 | Text spacing | three boxes at 360 | text clips under WCAG 1.4.12 spacing | Imp-audit | carried to stage 10 |
| N15 | Literals | 120 transitions and animations | durations and curves beside the motion tokens | Imp-audit | carried to stage 11 |
| N16 | Typography | footer, Sign in | a word alone on the last line | Imp-audit | fixed: `text-wrap: pretty` and `balance` |

**Where the fixes went.** Step 7: sixteen changes, all in the kit (`kit.css` three variables and seven rules, the halo of T11 taken back, `kit.js` three, `items.js`, `stage.js`, `shell.html`), none on a screen; the pages changed only by being rebuilt from `shell.html`. Step 6: eighteen in the kit (fourteen declared forms, two variables, the proof line, `catalogue.js`) and seven builders naming the declared forms in markup, no style on a screen.

**The second pass, after the fixes.** The pixel measurement, the FAQ pass, the 360 sweep, the smoke check and the walks were run again over the rebuilt pages (results in `D-254`). An accessibility test (`a11y.js`) was proven on the build before step 6, where it fails eight checks, and passes on this one.

### The stage contract, as a checklist

Read against "Вхід і вихід" and "Готово, коли" of the stage pack, line by line. Kept apart from the defect table above: a step that never happened is in no file.

| Line of the pack | Status | Why |
|---|---|---|
| Gate before extract: no `/* INLINE */` blocks, literals or duplicate rules in `wireframes/` | done | 0 INLINE blocks; the one `<style>` is `wireframes/overview.html`, the hub |
| `DESIGN.md` formed by `/impeccable document`, checked against `concept.md`, with Sources | done | `D-226`; its section Sources |
| `concept.md` brought to the screens, conflicts as a table with the persona row | done | `D-226`, the attribute table with its `personas.md` rows |
| Every token in `DESIGN.md` with its origin; those without listed | done | "Tokens with their origin"; the kit generator counts 553 with none missing |
| `inventory.md` for the whole product, levels, one-offs apart | done | `D-227`, made whole at step 6 (R1 to R8) |
| Every inventory row one level, same anatomy merged | done | `D-227`, `D-232` |
| `kit.css` flat, every value a variable, names by the convention, the `.wf-*` frame not pulled in | not done | the `.wf-*` layer (about 117 KB) and the literals beside variables are still in it; carried to stage 08 step 1 by `D-252` |
| `shell.html` and `kit.html`, every component live in its states | done | `D-232`, 22 organisms and 21 molecules |
| The stage's md visible in the browser: Tokens and Inventory on `kit.html`, the kit in the panel, a Kit and tokens block on the hub | done at this step | the hub had no Kit and tokens block; added with Before to after |
| `design/visuals/` one colouring, its README with the prompt | done | `D-233` |
| The sample agreed and justified by coverage | done, with a named difference | eight screens, one over the pack's five to seven, by the founder's "all" (`D-234`); 64 of 67 components covered |
| Copies assembled from the kit, `wireframes/` unchanged, no style on a screen | done | T4; K1 at step 6: the only `style` attributes carry data |
| Each screen accepted in the browser before the next | done | the gates of step 5, `D-234` to `D-251` |
| The two seed screens moved to the kit with before and after pairs at two widths in `design/screens/` | not done as written | the move was proven by computed style and byte-equal values (`D-224`, `D-229`) and both screens were accepted at their gates; no pairs were filed in `design/screens/`, which did not exist until this step |
| The hub's coverage map honest about the grey | done | `D-225`, Coverage |
| `_theme.css` moved by `git mv` | done | commit `d1a84a4` |
| New values listed and approved | done | `D-228` to `D-232`, `DESIGN-artifacts.md` 30 to 37 |
| No structural desync | done | T1, T2 |
| One navigation, `index.html` the real home | done | T8 |
| One component, one markup and value; every new pair at WCAG AA | done | T11 fixed by `D-255`; 0 text runs under their threshold in the last measurement |
| Every screen checked at 360 | done, with two carried | T14; T15 and T16 to stage 10 |
| Critique and audit run, verified, fixed, the taxonomy run again on what the fixes touched | done | this section |
| Before to after on the hub | done at this step | `design/overview.html#critique` |
| The strategy check on the whole sample | done | step 6, S1 and C2 |
| The stage closed by the ritual | waiting | the `CLAUDE.md` table is shown to the founder; nothing is written before the go |
| This checklist | done | |

**After the close, `D-257`.** Row A1 once more: the strip's cards are drawn by the case's published chances, not evenly. Measured over 1 260 cards of the fast part, each item's share sits within about a point of its chance; before, the code drew each of the nine evenly, one in nine. The no near miss check still finds 0 violations.

## Stage 08, step 9: the check, first pass, 1 Dec 2026

**What was read.** `design/system/` (tokens, base, layout, art, index, the 71 component files, the seven screens' blocks, the scripts), the 80 pages of `design/kit/` with their registry and docs, the 44 coloured screens (51 states) and, for structure, their grey originals in `wireframes/`. The theme switch had left the screens before the pass (`D-277`), so every screen was read in the product's one theme.

**Instruments, each taken in full before any merge.**

| Instrument | How it ran | Coverage it reported |
|---|---|---|
| Codex, read only | gpt-5.6-terra, effort medium, no `--write`, three tasks by method: tokens and sources (10 classes), structure, registry and coverage (12), states, theme, pixel proof and the grey (7) | 131 roles in each theme, 537 primitives, 78 CSS files, 44 screens, 80 stand pages, 71 imports, 30 rename rows, 156 rows of the three named lists, 8 grey pairs, 30 contrast pairs recomputed |
| Reader, a clean-context subagent | Sonnet; the repository only, the logs, `decisions.md` and `tokens-audit.md` forbidden; the next stage's question on one component a level: Segmented control, Item card, Payment panel | 3 pages, 3 CSS files, `architecture.md` |
| Claude, page against screen | the same class string on the stand page and on every state, computed style compared (15 properties, dark, 1440; `scratchpad/s9/pvs.js`) | 757 class strings, 51 states |
| Claude, page format | the order of the page's sections, Anatomy pointing at classes, a rule naming another component, States in both themes or saying there are none | 71 pages |
| Claude, state snapshots | `design/kit/tools/shoot-states.js --check` on every page that declares `KIT_SHOTS` | 41 pages, 252 snapshots |
| Claude, single-reader colours | every primitive step 3 left "read in one block only, for step 9", its readers counted again in `design/system/` | 167 names |
| `/impeccable audit` | a subagent, read only: the 51 states at 1440 and at 360 with touch, 106 loads; the detector on eight main pages at both widths | 106 loads, 16 detector runs |
| Claude, press areas | from the centre of each control the impeccable pass named, how far out a press still lands on it, at 360 with touch (`hit.js`) | 14 selectors on three screens |
| Dry run on the grey, a subagent | Sonnet; the four densest grey-only pages against the inventory, the census, the component pages and `microcopy.md` | 4 pages of 83 grey-only, 38 component uses |

**Dedup.** Two rows are one when they name the same declaration or the same element for the same reason; a row found by two instruments says so in "Found by".

### Findings, merged, before the founder's review

Status: proposed (a fix is put to the founder), asked (a decision is the founder's), withdrawn on verification (with the reason).

| # | Class | Where | What | Found by | Status |
|---|---|---|---|---|---|
| C1 | Usage counts | `tokens.css`, the semantic comments | figures of readers out of date since step 8 moved 121 reads onto roles: of 21 roles counted, 15 differ (`--text-hi` says 117 rules, 115 read it; `--bg-act` 9, 13; `--line-edge` 61, 57) | Codex; recounted by Claude on five | proposed: recount all 131 roles by script and write the figures |
| C2 | Primitive read by a page | `account.html`, `account-degraded.html`, `cashout-dialog.html` (`--item-tier: var(--color-rarity-N)`), `index.html` (`--r1`, `--r2` from `--color-plate-r*`) | a screen sets a colour from the primitive level; the Item card page says the tier is `var(--bg-rarity-N)` | Codex | proposed: the tier from its role; the Money strip's two plate colours named on its page as data a page may pass |
| C3 | Primitive with no reader | `tokens.css`, `--color-refuse` | read by no rule of the product since the Note line took `--text-fail` (`D-271` Q3); only the stand lists it | Claude (Codex counted the stand's listing as a reader) | proposed: delete it, with its line in `tokens-audit.md` |
| C4 | A single-reader colour that repeated | `--color-price-plate`, read by `case-tile.css` and `dialog.css` | two blocks read it, both headers still say "read in this block only" | Claude | proposed: a role, `--bg-price-plate`, the same value in both themes (a plate under money) |
| C5 | Single-reader colours, the verdict | 167 names step 3 left for step 9 | 145 read by one block each are the block's own picture (the banner, the ladder, the ruler, the footer's plates, the rare marks): unique, kept as primitives; 17 already read through a role or a component token; one repeated (C4); one orphan (C3). About 30 stand pages and 28 component headers still say "waits for step 9" | Claude | proposed: the verdict recorded in `tokens-audit.md`, the notes made past tense |
| C6 | Page says something the file does not | `item-card.html`, In the code | "No component token" while the card reads `--item-card-wash` (`D-272`, Q9) | reader, verified by Claude | proposed: the note corrected |
| C7 | Page says something the file does not | `payment-panel.html` (twice), `dialog.html`, `limits-panel.html`, `verify-form.html` | "joins the system at step 6 / step 8", future tense for steps that are done; the reader could not tell whether `pay.js` is in the system | reader | proposed: present tense, with where each now lives |
| C8 | Level | `design/kit/inventory.md`, "Level 2, molecules" and "Level 3, organisms" | Breadcrumb, Hero and Popover menu (level 1) listed under level 2; Field and Account head (level 2) under level 3; their own rows, `_nav.js` and `index.css` are right | Codex | proposed: the rows moved to their level's group |
| C9 | Rules that contradict | `AGENTS.md`, hard rule 4 | "Component tokens wait for stage 09", against `architecture.md` and `D-263` | Codex | proposed: the line brought to `D-263` |
| C10 | Numbers in a rule | `design/system/screens/*.css`: case 37, home 23, fair 9, account 9, catalogue 3, responsible 2, deposit 1 | 84 pixel values written as numbers in the screens' own blocks, carried rule for rule from `kit.css` (`D-269`) | Codex (case), counted by Claude | asked: Q1 |
| C11 | Structure against the grey | the Cash out dialog on `account.html`, `account-degraded.html`, `cashout-dialog.html` | "What goes out" is an `h4` under the dialog's `h2`; the grey draws it `h3` (`wireframes/_nav.js`) | impeccable | proposed: `h3`, as the grey |
| C12 | Press area at 360 | the Item card's tick (20 by 20), arrow links (16 to 20 high), the Drop card's market link (14), the header's figures (16), the money strip's link (30), the ticker's Pause (35 by 40) | under the grey's rule that a text link takes its 44 as a hit area and a small button inside content keeps at least 32 (`D-144`, "Kept under 44, and why") | impeccable, measured by Claude | proposed: the hit area the grey gave them, nothing visible moving |
| C13 | Press area at 360, the shell | the burger and the header's icon buttons (42), the header's Deposit (40), the footer's links (40), the Favourite (40) | under 44, which the same record calls the shell's floor; the sizes are the baseline's | impeccable, measured by Claude | asked: Q2 |
| C14 | Small type on money and odds | the Drop card's Chance and Tickets (10px, 9px at 360), the Item card's Starting at and On sale (9px), the limit rules' keys (9px), the No fee and Instant badges (10px), the proof's version badge (10px) | `--size-micro` 9px is the baseline's, `--size-badge-text` 10px a founder pick (`D-209`); principle 3 asks odds and cost to be legible | impeccable | asked: Q3 |
| C15 | Reader could not understand | `segmented-control.html` | how to choose M or S outside the two named places; whether a group may start with nothing chosen | reader | proposed: one rule of choice and the empty start named on the page |
| C16 | Reader could not understand | `item-card.html` | how the acts open on a screen with no hover (the tick and focus open them, `item-card.css`); whether a card on its way to Steam can be ticked | reader | proposed: both written on the page |
| C17 | Reader could not understand | `payment-panel.html` | where Pay's refusal is drawn (the Deposit dock's) | reader | proposed: one line naming the dock |
| W1 | Count missing | `tokens.css`, `--bg-rarity-1` and `--bg-rarity-7` | no figure of readers | Codex | withdrawn on verification: "no state draws it yet" is the figure, zero |
| W2 | A state that moves the layout | `case-tile.css`, the price under the pointer | padding grows on hover | Codex | withdrawn on verification: measured, the tile keeps 322px, the price's words do not move, only its plate widens around them |
| W3 | A state that moves the layout | `account-menu.css` `.is-fail`, `case-tile.css` `.is-missing`, `rail.css` `.is-closed`, `ticker.css` the Pause at rest | geometry changes with the class | Codex | withdrawn on verification: an answer, a data state and the rail's own toggle are not pointer states; the Pause shows on hover by `D-176` ("Pause shows on hover, on keyboard focus and while the strip is held") and measured, nothing in the ticker's head moves |
| W4 | Contrast | `deposit.html`, the Payment panel's offer | 4.0:1, white on the pink gradient | impeccable | withdrawn on verification: against the lightest pixel under the words, 5.14:1 (`one.js`); the detector took one stop of the gradient |
| W5 | Contrast | `account.html`, `.account-head__word` | 1.0:1 | impeccable | withdrawn on verification: the skin's name drawn as a watermark, `aria-hidden="true"` |
| W6 | Contrast | `account.html`, an Item card's name on its tier wash | grey on a moving hue | impeccable | withdrawn on verification: step 8's pixel walk, 0 runs under threshold there |
| W7 | Look | every page: palette, glow, the font, the pulsing dot, the marquee, the side stripe, nested cards | detector rules | impeccable | withdrawn on verification: the inherited visual language (`D-18`, `D-181`) and the founder's motion (`D-235`); every loop stops under reduced motion |
| W8 | Words | Provably fair, Home's FAQ, Sign in | a single word on the last line | impeccable | withdrawn on verification: a string that breaks a layout is shortened, never re-laid (`CLAUDE.md`, Voice); none breaks a layout |
| W9 | Page against screen | the 71 components | 259 differences of a component's own properties between the stand and a screen | Claude | withdrawn on verification, all: a state the class does not carry (`aria-pressed`, `aria-selected`), the holder's modifier (`.seg--s`), a gap the container sets on what it holds, or `kit.html`; no value a page states differs from the screen |
| W10 | Reader could not understand | `item-card.html`, `segmented-control.html` | the card's width; which rarity is which grade | reader | withdrawn on verification: the width is the Item grid's, as the page says; the ladder is in `tokens.css` and `baseline.md` 13.4, which the reader was not given |

**Clean, with what was counted.** Pairs in the two themes: 131 roles in each, none missing (Codex). Two roles merging in one theme: none (Codex). A component reading a primitive past the six left by `D-275` and `D-276`: none (Codex). Faked states, `:focus` for `:focus-visible`: none (Codex). The registry, the pages, the files and the inventory: 71 each, no mismatch (Codex). The `@import` order against the levels: holds, lines 14 to 39, 43 to 64, 67 to 89 (Codex). Old paths: only historical mentions (Codex). `wireframes/`: no commit since 20 Nov (Codex). Contrast figures in the files: 30 recomputed, none off by more than 0.1 (Codex). Page format: 71 pages in the fixed order, every Anatomy pointing at classes, every rule naming another component, every interactive page's States in both themes (Claude). State snapshots: 252 of 252 byte-equal (Claude). The impeccable pass: no console error, no failed request, no sideways scroll at 360, one `h1` and one `main` a page, no image without alt and no unnamed control in 106 loads.

**The reader's "understood as", checked against what was meant.** Every decision it wrote down for the three components matches the files, but one: it took the Item card page's "No component token" at its word and then listed `--item-card-wash` from the CSS, which is C6. Its "could not understand" list was not empty: C15 to C17.

### The dry run on the grey

Four grey-only pages, the densest of 83: Settings (5.11), Send to Steam (5.3), History (5.9), the batch outcome of two (3.6); 38 component uses, about 22 components. Known holes: 1 (the Account head's plain form at 360, backlog row 5, hit on two pages). New holes, proposed for `backlog.md` at the go:

1. The copy picker on Send to Steam: Offer list and Selected skin, one-off rows of the inventory with no file or page.
2. A ledger filter on History: a button stepping through values (All cases, Any date) and a lone pressed toggle (Still held); the Segmented control presses only inside a group and the Button has no pressed face.
3. The string "Language" as a Settings row: no row in `microcopy.md` 5.11 (only the rail's accessible names, G8 and G9).
4. The provider "X" on Settings: the grey draws it, `microcopy.md` 5.11 has Discord and Google only.
5. Borderline: the linked-account row (provider, status, act) has no form of its own; the Field's row form can carry it, untested.

The batch outcome holds nothing new: the grey's send act there was removed by `D-219` and is stale in the grey, not a hole.

### Carried out after the founder's review (D-278)

The founder answered "как рекомендуешь" (as you recommend) to the table and to Q1 to Q3, 1 December 2026. Each row was verified in the file before it was fixed; the statuses below replace "proposed" and "asked" above, which stay as they were written.

| # | Status | What was done | How it was checked |
|---|---|---|---|
| C1 | fixed | 132 role comments carry a counted figure: 57 corrected, 32 added, 43 unchanged | the counting script run twice, the second run finding 0 to change; Codex recount on the touched files |
| C2 | fixed | the tier on the three My items states reads `--bg-rarity-N`; the Money strip's `--r1`/`--r2` named on its page as data a page passes | computed style unchanged on the three states |
| C3 | fixed | `--color-refuse` deleted, its tile left `kit.html` | no reader outside the frozen `design/v4/kit.css` and prose |
| C4 | fixed | `--bg-price-plate` in both themes, read by the Case tile and the Dialog | the Dialog's proof lines keep `rgba(11, 10, 34, .82)` on the six sign in states |
| C5 | fixed | the verdict in `tokens-audit.md`, "Step 9: the verdict on the single-reader colours"; 61 notes made past tense | a grep for "waits for step 9" over the stand and the components finds none |
| C6, C7, C15, C16, C17 | fixed | the pages' text, by a subagent on text only, its diff read by Claude | every CSS line it changed is a comment; the paths it names exist |
| C8 | fixed | five rows moved to their level's group, headings 27, 22, 23 | rows counted under each heading |
| C9 | fixed | `AGENTS.md` on three token levels | read against `D-263` |
| C10 (Q1) | fixed | 2 numbers read a primitive of the same job, 36 named in the file heads; the first pass's 84 corrected to 39 in rules | computed style unchanged on the case and Home states |
| C11 | fixed | `h3` on three states | the outline h1, h2, h3 on My items |
| C12 | fixed, but the Pause | press areas drawn by nothing on the standing links, the market link, the money strip's link and the tick (32); the Pause, 35 by 40, is above the 32 floor and is withdrawn on verification | the press measured at 360 with touch (`s9f/hit2.js`) |
| C13 (Q2) | fixed, but the header figures | 44 by 44 on the burger, Deposit, the footer's links, the Favourite and the language trigger; the two stacked figures 37 and 27, named as not met | the same |
| C14 (Q3) | fixed | the Key-value line's key at 11px in every form, the Drop card's key snug so its line keeps one row | before and after shots on the hub; computed style: no case page grew |
| Dry run | fixed | rows 6 to 10 of `backlog.md` | |

### The second pass, after the fixes (1 Dec 2026)

The taxonomy again on the touched files, Codex read only on the diff (`D-278`), and the living documents brought to the system at the close.

| # | Class | What | Found by | Status |
|---|---|---|---|---|
| R1 | Usage against reality | 40 places where a component's screens or counts disagreed with the 51 states measured: 12 records of `design/kit/_nav.js`, 7 pages' "Stands on", 14 cells of `inventory.md` (the Checkbox on Sign in, the Recent drops on 9 states, not 4; counts given "of 45 pages" now "of 51 states"; three components that wait for stage 12 now say so with their grey pages) | a subagent on the computed snapshot, its diff read by Claude | fixed |
| R2 | Page says what the file does not | 61 component pages said "Until step 8 those screens still read `kit.css`"; nine of the first rewrites cut a sentence inside a code span and were repaired; one comment in `design/system/js/kit.js` | the subagent, verified by Claude | fixed |
| R3 | Primitive with no reader | 21 primitives that no product file reads (no rule, no screen, no script): ten were step 1's orphans, kept; the rest lost their reader at step 6 or 7; only `kit.html`, the foundation pages and `design/archive/` name them | Claude, by script | asked: Q4 of the close |
| R4 | Coverage | every name of `tokens.css` shown on a stand page: 715 of 715 (674 by their name, the 41 icons by theirs on `icons.html`) | Claude | clean |

## Stage 08: the stage contract, as a checklist

The third instrument, separate from the defect tables: every line of the pack's "Input and output", its gates and its "Done when" (`AI Design Workflow/08 - Tokens Components.md`), answered done, not done, or skipped on purpose with the reason. Read on 1 December 2026, at the close.

| # | Line of the contract | Answer | Where it stands, or why not |
|---|---|---|---|
| 1 | Input gate: the root `/_nav.js` holds the Design System group with its four children and their pages | done | step 1, `D-258`; the group carries `wip`, which stage 11 takes off |
| 2 | Output: `design/system/` two levels with state tokens in both themes, read by stage 09 with nothing to move | done, with a named difference | three levels since `D-263`: 536 primitives, 132 roles, 47 component tokens, each role and token in both themes. The pack's "two, not three" lost to the Button's eight tokens, a founder decision |
| 3 | Output: component pages with five blocks | done | 71 pages in the fixed order (step 9, page format) |
| 4 | Output: `census.md` with both measures | done | step 1 and step 6 |
| 5 | Output: `inventory.md` with the rename map | done | 30 rows, executed at `D-274`, marked so at step 9 |
| 6 | Output: `backlog.md` | done | 10 rows; 6 to 10 from the dry run |
| 7 | Output: the stand, foundations, a page per component, the hub | done | 79 pages in the registry, plus `kit.html` and `shell.html` |
| 8 | Output: the theme switch in `design/_nav.js` and `design/kit/_nav.js` | skipped on purpose | the founder's "no" to a light product (`D-276` Q7) removed the screens' switch (`D-277`), as the pack says a "no" does; the stand's switch stays |
| 9 | `tokens-audit.md`: usage, four kinds of finding, candidates, the split, the three named lists | done | the numbers' "after" are on `pixel-proof.html`, "Token audit in numbers" |
| 10 | `census.md`: both measures from computed style, drift, one job several forms, controls without a form closed or deferred | done | 11 controls: 1 withdrawn, 6 closed, 4 in the backlog |
| 11 | Consolidation: a row per component, the variants as axes, the rename map, the counts before and after | done | 67 to 71, 72 on paper |
| 12 | `tokens.css`: primitive and semantic, every role and state token paired, the pair not a mirror, no new value, names from the audit | done, with named differences | the pair is `[data-theme="light"]`, since the second theme is light (`D-258`); new values exist for the light theme, each named in `tokens-audit.md`, "The light theme's values" |
| 13 | Components in files with `base.css` and `index.css`; colour only through roles, geometry from primitives; no hex, pixel or font name in a class | done, with a named exception | no hex and no such pixel in a component; a colour read by one block stays that block's primitive (`D-278`); the screens' blocks keep 36 named numbers of their own geometry |
| 14 | Order by level in four places, the same | done | `@import`, the registry's groups, the inventory's groups (C8 fixed), the rounds |
| 15 | Clean folders: no stand file or html in `design/system/`, no product CSS in `design/kit/` | done | 0 html under `design/system/` |
| 16 | Foundations accepted before the components, every founder edit a row in "Review of the foundations" | done | step 4, `D-262` |
| 17 | Every component page: five blocks in order, read from the render | done | step 9, page format, 71 of 71 |
| 18 | No state added or faked, `:focus-visible`, snapshots re-shot after the last change | done | 252 of 252 match after step 9's re-shoot |
| 19 | Every component has its five things | done | 71 each (Codex, step 9) |
| 20 | Reconciliation with the product by three lists, two counts per unworn class | done | step 6, `D-269` |
| 21 | `backlog.md` started | done | step 6 |
| 22 | Coverage: no token and no class of `base.css` unseen on a page; no icon outside `icons.html` | done | R4 above, 715 of 715 |
| 23 | The component list not cut: everything in the inventory has a file and a page | done, with one deferral | 71 built; the File picker in the backlog with its anatomy |
| 24 | The hub: panel, cards with live minis, Inventory; no stand page renders the roadmap | done | `design/kit/overview.html` |
| 25 | The second theme stress-tested twice, escapees named with why step 5 missed them, every pair AA in `tokens.css`, `DESIGN.md` and `color.html` | done, with a named exception | steps 7 and 8; the two dark rarity steps the founder kept (`D-262` Q3) stay under 3:1 |
| 26 | The decision on the second theme, and what a "no" does | done | `D-276` Q7, `D-277` |
| 27 | The pixel proof of step 8, whole and explained | done | `D-274`; `pixel-proof.html` |
| 28 | `kit.css` deleted, no link left | skipped on purpose | frozen at `design/v4/kit.css` (`D-275` Q12): the three v4 labs still link it; no screen does |
| 29 | `kit.html` frozen, `shell.html` the same as the header and bottom bar pages | done | `D-268`; `kit.html` lost one tile at step 9 with `--color-refuse` |
| 30 | `@import` chain checked locally, stand isolated | done | every load of step 9 on the local server, no failed request |
| 31 | The coverage map on `design/overview.html` shows the grey screens | done | the hub's "Coverage": the screens with a coloured copy lit, every other one marked "grey, waits for stage 12" |
| 32 | The dry run | done | 4 pages, 38 uses, 5 new holes |
| 33 | `wireframes/` unchanged | done | its last commit is `b737419`, before stage 08 |
| 34 | `pixel-proof.html` built and registered as its own group | done | group "Check" after the levels |
| 35 | `/impeccable audit` run, verified, fixed, the taxonomy run again on touched files | done | step 9 and the second pass above |
| 36 | The close by the ritual: `architecture.md` and `DESIGN.md` updated, `CLAUDE.md` "Tokens" replaced, budget counted, status Done | not done yet | `architecture.md`, its page and `DESIGN.md` updated; the `CLAUDE.md` table and the status wait for the founder's go |
| 37 | `design/system/CLAUDE.md`, ten lines or fewer | not done yet | drafted, waits for the same go |
| 38 | This checklist, separate from the defect tables | done | this table |

**Not all green, on purpose.** 38 lines: 29 done; 5 done with a named difference, exception or deferral (2, 12, 13, 23, 25); 2 skipped by a founder decision (8, 28); 2 waiting for the close's go (36, 37).

**After the close's report, the stand's own type (1 Dec 2026).** The impeccable hook flagged the stand's panel and table heads under 11px on `pixel-proof.html`; they come from `design/kit/_page.css` and stand on every page of the stand. The founder: "да я би убирал значение 0.5px точно" (yes, and I would certainly drop the half-pixel values). Every size under 11px in `_page.css` (9.5, 10 and 10.5px: the panel's badge, group heads, counts and subheads, the table heads, the tag, the theme label) is 11px; the two 11.5px are 12px, and `color.html`'s one 11.5px is 12px. No product file changed. Measured: the 79 stand pages at 375 and 1440, no sideways scroll, no error, no stand text under 11px or at a half pixel (what is left under 11px is the product's own components drawn as minis on the hub, the Badge at its 10px); 162 state snapshots re-shot because the stand's captions above them moved by a fraction of a pixel, the components unchanged by eye, then 252 checked with one intermittent drift on the Switch that does not repeat.

**The close, 2 December 2026 (`D-279`).** Lines 36 and 37 of the contract are done: the rule on tokens in `CLAUDE.md` replaced (131 lines before and after), `design/system/CLAUDE.md` written, Tokens + Components Done in `README.md`. R3 is closed by deletion: the 21 primitives no product file read left `tokens.css`, `kit.html`, the foundation pages and `DESIGN.md`; 515 primitives remain, so line 2's 536 reads 515 from here. Tally after the close: 31 done, 5 with a named difference, 2 skipped by the founder's decisions.

## Stage 09, step 6: the check, 3 and 4 Dec 2026

Four sets, each taken in full and apart before any merge: **Codex** (three read-only tasks on `gpt-5.6-terra`, the taxonomy of the pack less the three browser classes), **the reader** (a clean-context subagent given the next stage's real question, "build History, node 5.9, from this system", barred from this log, the decision record and the chat), **Claude** in the browser (desync, a state that moves the layout, the press areas, the rings), and **impeccable** (`/impeccable audit`, its detector over the 53 coloured screens). The table went to the founder before any fix; the answer was "все как рекомендуешь и гоу делать править улучшать" (all as you recommend, go fix and improve). Every row was verified in the current file first. Decision record: `D-286`.

| # | Class | Found by | Where | What | Status | How it closed |
|---|---|---|---|---|---|---|
| 1 | Rule of use wider than its source | Codex | C1, `architecture.md` and `.html`; Header and Ticker Constraints | C1 said no Ticker "on a boundary and on a failure"; five failure states of Send to Steam show it, as their grey does: none is among the 13 grey pages with `feed: false` that are C1's own count | fixed | the rule's text narrowed to its named set and says a stop elsewhere keeps the Ticker; the screens unchanged |
| 2 | State overridden from above | Codex | `category-bar.css` | the Category bar wrote the Segmented control's `:focus-visible` offset | fixed | the atom's own form `.seg__opt--inset`, on its page; the bar's 46 options wear it; the bar's focus snapshots did not drift |
| 3 | Skipped heading | impeccable | the Payment panel, 87 group heads across the screens, its page, `kit.html`, `dialog.html` | `h4` straight under the panel's `h1` | fixed | `h2`; the computed style of every head identical before and after |
| 4 | Press under the floor | Claude | the Radio in Send to Steam's copy ledger | 20 by 20 at 360 against 32; the Radio's page says it sits inside the tile that is its label | deferred, by the founder's choice A | written into backlog row 11: the copy card is that tile |
| 5 | Press under the floor | Claude | "Change what is selected", Send to Steam | a standing link pressed 20 high against 44 | fixed | `link--tap` on the screen; then 35, because the Section head's positioned title covered its top; `.link--tap` positioned in `text-link.css`; now 48 |
| 6 | Focus ring under 3:1 | Claude (step 4) | `--line-focus-on-plate` on the Ticker, the Money strip, the Feed tile | 1.28, 2.90 / 1.11 and 1.43 / 1.05 at the lightest pixel | fixed | measured first with one colour per block (the white, `--line-focus`, the navy): all failed, each ring crosses a light and a dark ground; now white between two navy bands, the new role `--line-focus-on-plate-pair` in both themes, at least 4.4:1 at every point |
| 7 | Could not understand | reader | `data-table.html`, `item-card.html` | both claimed History, 5.9 | fixed | the split written on both pages: Rounds and the money tabs on the ledger, the Items tab on the Item card |
| 8 | Could not understand | reader | the Data table's ledger | the grey's "item lost" and "proof unreadable" rows have no state | deferred | backlog row 23 |
| 9 | Could not understand | reader | backlog row 7 | two routes for the ledger filter, none chosen | fixed | the default written: the Popover menu's select form, no Filter chip; a pressed face on the Button, made in the system first |
| 10 | Could not understand | reader | `why.html`, "Contribution" | where a new coloured screen registers was written nowhere | fixed | `architecture.md` item 5, `architecture.html`'s table, `why.html`'s order of choice |
| 11 | Understood wrong | reader | "Checking the system" | the reader would hold a screen to 11px with `snap-screens.js` | fixed | "Which pages each tool reads": the 11px floor is the stand's own text, no tool holds a screen to it; `snap-screens.js` reads the registry, so Send to Steam is in it, while `proof-pairs.js` and `press-areas.js` keep their own lists without it |
| 12 | Documentation lies (second pass) | Codex | `tokens-audit.md` | the new `.seg__opt--inset` had no row | fixed | its row, "no change of look" |
| 13 | Backlog out of step (second pass) | Codex | `why.html`, row 7 | the visible row dropped two clauses of the source | fixed | the two clauses carried |

**Withdrawn on verification, with the reason.** Codex: 32 hover rules in `icon.css` and `rail.css` writing `transform-origin` in px (pivot points in the icon's 24-unit viewBox, the drawing's geometry, not a state's value); the File picker's inventory row with no css or page (declared in backlog row 1, `D-269`, `D-270`). impeccable: "flat type hierarchy" on 49 pages (a static read; rendered H1 26px, H2 20px, the note 14px); "colour outside DESIGN.md" 110 times (the design-only sidebar; the rail label renders white); font and radius on `design/overview.html` (the stage hub, not a screen); "aphoristic cadence" on Responsible play (separate strings joined; the words are `microcopy.md`'s). Reader: "may this screen close a backlog row" (on purpose: the founder's call, said on `why.html`); "a numbering for backlog rows" (the brief barred critique files and it skipped `backlog.md`); "does History need `screens/history.css`, and how do its peer views share a tab strip" (answered by "Contribution", item 5, and by the Tabs page, "sibling views of one subject"). The reader's nine questions: five closed by rows 7, 9 and 10, one deferred by row 8, three withdrawn here.

**Clean, and what was read.** A state without its theme pair: 179 against 179 at the first pass, the new role paired at the second. Focus: 72 css files, every interactive component on `:focus-visible`. Pattern classes, cascade order, mixed folders: 1 pattern, 71 imports. Documentation and page format: 71 pages. Snapshots: 97 groups, every difference named. A state that moves the layout: every interactive signature on 53 screens, two themes, 1440 and 360, sizes and neighbours unchanged (the lifts are `translate`). Desync: every stand page loads `../system/index.css`; 13 classes compared on Send to Steam and their pages. Rules of use on the eight new pages: 88 checks.

**Holes found in the dark theme: none.** The pair rule held: no role or state token was declared in one theme only, at either pass. The one theme defect, the plate ring, failed in both themes and on both grounds.

**The second pass.** Codex reread the 62 changed files (two findings, rows 12 and 13, closed). `shoot-states.js --check` over the 41 pages with snapshots: the drifts are the six intended focus shots (Ticker, Money strip, Feed tile, two themes), and the shots of four pages a line of text above them moved by a fraction of a pixel (Segmented control, Payment panel, Item card: the same faces, at most a 1px shift of a part, re-shot), plus the Money strip's hover once, which a repeat passed. `snap-screens.js` over 120 loads, two records of the last commit for the noise and one after, the server's port normalised: 5 071 165 cells, the only structure change the 87 heads of row 3, and the only differences the link of row 5.

## Stage 09: the stage contract, as a checklist

The third instrument, separate from the defect table above: every line of the pack's "Input and output", its gates and its "Done when" (`AI Design Workflow/09 - Design System.md`), answered done, not done, or skipped on purpose, with where it stands.

| # | Line of the contract | Answer | Where it stands, or why not |
|---|---|---|---|
| 1 | Input gate: `design/system/` arrived from stage 08 whole, two levels of tokens, states in both themes, five blocks on every page; nothing of it redone | done | step 1, `D-281`; the second pass found no role or state alone in one theme |
| 2 | The counter of patterns and rules ran on the grey corpus, the proof on the coloured sample, both numbers named apart | done | step 1: Page head on 9 grey screens, its proof on 27 coloured pages |
| 3 | `patterns/` holds only patterns with three or more named screens; the two-screen candidates listed on `patterns.html` | done | one pattern, `page-head.css`; the candidates section on `patterns.html` |
| 4 | No pattern file carries a colour or a visual decision; its `@import` after the components | done | Codex, both passes: 0 findings; `index.css` line of the pattern after the 71 components |
| 5 | "Rules of use" in `architecture.md`, every rule with its source, rebuilt on `architecture.html`, Constraints on every component page it names; the one primary act rule taken in, in the system's classes | done | 11 rules, 20 pages with Constraints; R1 |
| 6 | The step 5 screen passed against the rules by name, violations closed on the screen, a wrong rule returned to `architecture.md` with its reason | done | R1's exception (c) widened (`D-285`), C1 narrowed (`D-286`); the screens did not need a change for either |
| 7 | Every pattern used where it can be: coloured screens on its classes, no pixel moved, pairs at two widths, the unproven named | done | `pixel-proof.html`, "Stage 09, the Page head", 1440 and 360 |
| 8 | `patterns.html` with the rule of choice from this product, the patterns as cards and the candidates; a page per pattern | done | step 2, `D-282` |
| 9 | `why.html` built, with the stand's panel, registered in the root as the System guide; why, the line of origin, four doors with the fourth "what may I not do" apart, the rule of growth, the backlog | done | step 3, `D-283`; the backlog section filled at step 5 |
| 10 | `references.md` read and used | done | cited on `why.html`, "Origin" |
| 11 | The rule of contribution in four places: `architecture.md` and `.html`, the root `CLAUDE.md` with the old "залишаємо" replaced and the budget counted, `design/system/CLAUDE.md` within 10 lines, `DESIGN.md` | done | step 4, `D-284`: 131 to 137 lines; the system's file 10 lines |
| 12 | The next product page built from the system: a grey page with no coloured copy, the candidates shown, the founder's choice, the product one screen larger | done | Send to Steam, nodes 5.3 to 5.8, eight pages (`D-285`) |
| 13 | The IA on three surfaces if the screen came from a reserve branch | skipped on purpose | the standard branch: node 5.3 has its spec and its chip since stage 03b; `ia/` unchanged since `05c7a3f` |
| 14 | The screen flat in `design/`, on `system/index.css`, with the design-only panel, in `design/_nav.js` and on the coverage map; no `examples/` | done | Codex, new-screen class: 0 findings |
| 15 | From the standard branch its grey pair exists, and nothing was added to `wireframes/` | done | `wireframes/` unchanged since `05c7a3f` |
| 16 | Built purely from the system: no style on the screen, no component added on the way; accepted in both themes, at 360, by Tab; `/impeccable critique` run | done | step 5; what was missing went to the backlog |
| 17 | `ia/docs/sitemap.md` updated, the LATER mark off the node | skipped on purpose | the node carried no LATER mark: the standard branch |
| 18 | `backlog.md` filled with what the system lacked, a level and a priority on every row | done | 13 rows from stage 09 (11 to 23) |
| 19 | Every md of the stage visible: `architecture.html`, the inventory on `overview.html`, the backlog on `why.html` | done | `overview.html`'s backlog section now points to `why.html` |
| 20 | The stage 09 section on `pixel-proof.html`: pairs by pattern, the critique by class with a status on every row, the dark theme's holes, the numbers | done | "Stage 09, the Page head" and "Stage 09, the check" |
| 21 | `/impeccable audit` run, findings verified before a fix, the unconfirmed kept as withdrawn, the fixes made, the taxonomy run a second time on the touched files | done | this log, above |
| 22 | No moves: no `design-system/`, the screens' link to `system/index.css` unchanged, no `git mv` | done | checked: no such folder, no rename since `05c7a3f` |
| 23 | `wireframes/` unchanged by a character | done | `git diff 05c7a3f -- wireframes`: empty |
| 24 | The five blocks of stage 08 on every component page untouched but for Constraints | not done as written | five pages took a line beyond Constraints by fixes of step 6 the founder approved (`D-286`): Segmented control (its inset form, Variants), Payment panel (the head's level, Anatomy), Text link (positioned, Anatomy), Data table and Item card (the History split, When to use). Each is one line appended to a block, nothing rewritten; the alternative was to leave a defect standing on the page that documents it |
| 25 | The close by the ritual; Design System = Done in the README table with a section linking the showcase; `done: true` on System guide, the group `2/4`, `wip` kept; the route from the root to a component page in two or three clicks | done | the route: root, System guide, a component page, two clicks; the README written; `CLAUDE.md` written on the founder's go, 137 lines before and after (`D-286`) |
| 26 | The stage contract run as a checklist, apart from the defect table | done | this table |

**Not all green.** 26 lines: 23 done, 2 skipped on purpose (13 and 17: the standard branch), 1 not done as written (24, named with its reason); line 25 done on the founder's go.

## Stage 10, step 6: the check, first pass, 21 Dec 2026

Five sets, each taken in full and apart before any merge: **the width sweep** (Playwright, Chromium: every one of the 59 coloured states and 85 stand pages at 58 windows, 320 to 1600 by 40 and by 10 within 80 of 600 and 900, the roadmap panel closed; 8 352 rows, the measured width equal to the set one in every row), then a second sweep over the 59 states for a child cut by a clipping parent, which the first could not see; **Codex** (three read-only tasks on `gpt-5.6-terra`: the points and the queries, containers and duplication, the idle controls and the records); **the reader** (a clean-context subagent given stage 12's real question for Sign in, the Case catalogue and Responsible play, the critique files and the decision log closed to it; it grepped `architecture.md` once, outside its list, and said so); **Claude** (a Tab walk of ten states at 360 and 1440, the text at 200%); **impeccable** (`audit`, its layout detector on nine screens at 360 and 1440). Status: **awaiting the founder's priorities**; nothing is fixed yet.

| # | Class | Found by | Where | What | Verified | Status |
|---|---|---|---|---|---|---|
| 1 | Breaks between points | reader + sweep (clip pass) | Sign in, its six states; `dialog.css`, `layout.css` | windows 900 to 1010: the page form is 100% of the column plus the column's side margins, so up to 38px of it (the X button, the checkboxes' right edge) is cut by the column's clip; from 1010 it stands at the column's left with 174 to 574px empty on its right. Older than this stage: 32px at `11e161c`, the fluid gutter added 6 | yes, screenshot at 950 | fixed, D-295 (Q1): centred in the column, `layout.css`; measured 900 to 1440, nothing cut |
| 2 | Point outside the registry | Codex + reader | `dialog.css` `@media (37.5rem <= width < 50.5rem)` | a third viewport point, 808, kept silently since step 1 called it a stray | yes | fixed, D-295 (Q2): `@container layer` or `page`; the layer keeps 808, the page form moves 16px sooner, named |
| 3 | Type switches at a threshold | Codex + reader | `chosen-method.css`, `account-head.css`, `dialog.css` (2), `money-strip.css` (2), `daily-ladder.css`, `screens/catalogue.css`, `screens/home.css` (2), `screens/responsible.css` | eleven `font-size` or `line-height` inside `@container` | yes, grep | fixed for the eleven, D-295 (Q3); the full scan found 32 more small sizes in compact components, open, the founder's question |
| 4 | Token without a reader | reader | `--size-page-title`, `--size-block-title` | made at step 2 for the two heads of row 3 and read by no file, while `responsive.md` says they are read | yes, grep | fixed, D-295: on `cqi`, read by the five heads |
| 5 | Type that does not zoom | Codex | `case-head.css` `clamp(30px, 4vw, 46px)`; `case-stage.css` `clamp(12px, 13cqw, 20px)`; `screens/home.css` `font-size: 15px` | no rem addend, px ends, a px size in a screen file (D-293 item 3 is the first) | yes | fixed, D-295 |
| 6 | Name by device | Codex | `--banner-phone-max`, `--banner-title-tablet`, `--pay-offer-art-phone`, `--footer-stats-row-phone`, `--color-banner-clock-phone`; stand classes `.cp-phone`, `.sc-phone` | named by a device, not by the change | yes, grep | fixed, D-295: `-narrow`, `-mid`; stand classes `cp-frame-narrow`, `sc-narrow` |
| 7 | Point in px | Codex | `design/index.html`, the event video's `<source media="(max-width: 599px)">` | Q4's exception, but its number is to be the registry's | yes | fixed, D-295 |
| 8 | `@media` in `design/*.html` | Codex | `design/overview.html`, two `@media` in px and an H1 on `clamp(30px, 5vw, 48px)` | the stage hub, not a screen, but the gate's grep is literal | yes | fixed, D-295: `design/overview.css` |
| 9 | Rule wider than its intent | Codex | six `@media` in `screens/account.css`, `catalogue.css`, `deposit.css` (reduced motion, hover) | rule 8 of `design/system/CLAUDE.md` forbids any `@media` in a screen file and `D-293` says none is left; these six are not width | yes | fixed, D-295 (Q4): rule 8 says a width `@media` |
| 10 | Contradiction between files | Codex | `responsive.md` part C, "The estimate" and four rows | levels 2 and 3 count 16/1 and 2/15/4 where the page and `inventory.md` count 15/2 and 0/15/6; Footer, Item grid, Recent drops, Ticker still carry step 1's way | yes | fixed, D-295: the current count beside step 1's |
| 11 | Contradiction between files | reader | `responsive.md` part B, rows 2.4 and 3.1 | 2.4 says the dialog widens to 700px, the product's is 900; 3.1 says "fluid, auto-fit", the Case grid has container steps since Q2 | yes | fixed, D-295 |
| 12 | Line past the measure | sweep | the case screen's "Skin prices" note (`.before__p`); the Note line on Send to Steam | 79ch at windows 680 to 720; the Note line to about 116ch at 1200, from 530 up | yes, measured | fixed, D-295: `--size-measure` on both |
| 13 | Breaks between points, the stand | sweep | `kit.html` 320 to 890 (D-293 item 4), `data-table.html` 600 to 970, `depth.html` 440 to 670, `mode-row.html` 480 to 720, `case-grid.html` 540 to 590, `account-head.html` 320, `mode-card.html` 400 | the page scrolls sideways | yes | fixed, D-295: the scene frames scroll inside themselves; stand sweep after, no page sideways |
| 14 | Line past the measure, the stand | sweep | `kit.html` captions, `shell.html` notes | to 176 and 210ch | yes | fixed, D-295: `--size-measure` on both captions |
| 15 | Focus on a hidden element | Claude | the roadmap panel when hidden (root `_nav.css`), every page | about 70 Tab stops off the window's left edge before the product's first | yes, Tab walk | fixed, D-295 (Q5): `visibility: hidden` once the slide ends; Tab walk after: the product's first stop is first |
| 16 | Point outside the registry, the stand | Codex | `_page.css` 899, 900, 699; `kit.html` 600; `why.html` 1099 | stand layout points in px | yes | fixed, D-295: every stand `<style>` point in rem, 30 more found and written the same; two stand folds kept as rem points (`43.75rem`, `68.75rem`) |
| 17 | px where rem is due | Codex | 22 rows in `@container` blocks of `account-head`, `case-stage`, `feed-tile`, `footer`, `money-strip`, `screens/case.css`, `screens/home.css` | art and stage sizes, a few paddings, in px | yes | deferred, D-295 (Q6): backlog row 24 |
| 18 | Could not understand | reader | `responsive.md` | six questions stage 12 would meet with no answer: the Breadcrumb on a Page head screen, the Daily ladder at a 1018 place, building with the panel open or closed, `--size-measure` beside `--limits-measure`, how a new container threshold enters, which file is "the screen's own" | yes, absent | fixed, D-295: "For stage 12" in `responsive.md` and on `responsive.html` |
| 19 | Breaks between points | sweep (clip pass) | Home, How it works, windows 320 to 480 | the rifle over the case is cut 10 to 17px by its stage's edge | yes, screenshot at 400 | withdrawn on verification: the art's 6.8% offset is v4's, founder-approved (`D-209`), unchanged at 360 by this stage; the stock bleeds at the stage's edge by design |

**Withdrawn on verification, with the reason.** Codex: seven `@container page` rows in `design/system/screens/*.css` (legal by `D-293`, answer 2). Sweep: clipped text on 40 and more pages (each is a visually hidden label, `clip-path: inset(50%)`); the Ticker's run past its clip (the running strip); the "Without it" line on `responsive.html` at 128ch (the demo of a line with no measure). Claude: the Favourite toggle read hidden when focused (the check read it during its 0.2s fade; `case-tile.css` sets `opacity: 1` on `:focus-visible`). impeccable: nested cards on ten blocks, identical at 360 and 1440, not a width class; the composition was accepted at stage 07.

**Understood wrong: none.** The reader's "understood as" was checked against the product: column 1130 and content 1018 at 1200, the rail closed over the page, the shelf four across, the Limits panel 720 and centred from 830. Each matches. Its open questions are rows 1, 2, 3, 4, 11 and 18.

**Clean, and what was read.** No screen scrolls sideways at any of the 58 windows (3 422 rows); one carrier of navigation in every row, the hidden rail never takes focus (sweep and Tab walk: at 360 the bar and no rail, at 1440 the rail and no bar); text at 200% grows and scrolls no screen; `var()` in a query: 0; `@container` without a container: 0; a container threshold outside the registry: 0; a component without a width verdict: 0 on every level; an audit row without its implementation: 0; broken links on `responsive.html` and `architecture.html`: 0; `wireframes/` changed since `a67459e`: 0.

**Not checked.** Firefox: no build on this machine (D-293 item 5 stays named).

**Second pass, 21 Dec 2026.** Codex (read only, `gpt-5.6-terra`) on the fix batch: rows 1 to 5, 7 to 12 and 15 FIXED with file and line; row 6 NOT FIXED on `kit.html`, which still read six old token names, fixed after and grepped to zero; row 17 deferred as named; no new defect in its classes (a width `@media` outside the registry, a renamed property read under its old name, a container queried and never declared, a doc against the css, a value in `tokens-audit.md` against the css, an em dash), and the 32 remaining small sizes counted exactly. Claude: computed style of the 120 loads before (two records) and after, at 360 nothing differs but the roadmap panel's `visibility`, at 1440 only the rows named in `tokens-audit.md`, "Stage 10 step 6"; Sign in measured at 600 to 1440; the Tab walk with the panel hidden and shown. The stand: a Sonnet subagent, writing to the stand pages only, fixed rows 13, 14, 16 and the stand classes of row 6 in `design/kit/*.html` and `_page.css`, its diff reviewed here.

## Stage 10: the stage contract as a checklist (the third instrument), 21 Dec 2026

The pack's "Вхід і вихід", its gates and every item of "Готово, коли", one row each: done, not done, or skipped on purpose, with the reason. Kept apart from the defect tables above: a step that never happened is in no file and on no page, so neither instrument could have found it.

| # | Item | Answer | Evidence or reason |
|---|---|---|---|
| 1 | Input gate run before step 1: every file of "Вхід і вихід" checked, `/_nav.js` group state checked | done | `D-287`; `design/kit/docs/responsive.md`, opening |
| 2 | Census before the audit, the main number named: widths at entry and now | done | `responsive.md`, part A (7 viewport widths, 22 thresholds) and "The stage in numbers" (2 points, 37 thresholds in rem) |
| 3 | Audit covers the whole product from the grey, one category a screen, every NEW BEHAVIOUR row traced | done | part B, 42 nodes: SAME 19, WIDER GRID 11, WIDER AIR 12, NEW BEHAVIOUR 0 |
| 4 | Two points in rem, each with its origin row and what broke there; no third point quietly | done | `tokens.css` "Width"; `responsive.md`, "The registry of points"; the 808 point removed at step 6 (`D-295`) |
| 5 | Column count not a token; grids count by `auto-fit` and `--grid-col-min` | done, with a named divergence | the Item grid and the stand read `--grid-col-min`; the Case grid keeps container steps because the counts are the founder's (`D-198`, `D-246`), named in part B row 3.1 |
| 6 | No phone, tablet or desktop version; one layout looks intended at 412, 900 and 1440 | done | sweep at 58 windows; Home and the case screen looked at 412 and 900 at the close, 1440 in the pixel pairs |
| 7 | No name by device: tokens, classes, files | done, one named exception | the last stand names renamed at the close; `design/v4/art/story/coldfront-story-phone.mp4` keeps its name, a file of the frozen v4 read by its own script (`D-275`) |
| 8 | Type fluid: `clamp()` in rem with both ends and a rem addend; no type inside a width query; 360 equal to stage 08; every change in `tokens-audit.md`; `typography.html` rebuilt | done, with a named divergence | 45 declarations still switch with their component's form, the founder's named exceptions (`D-296`), listed in `responsive.md` "Type that still switches"; `typography.html` "Fluid type" rebuilt on `cqi` |
| 9 | Zoom to 200% scales text; no pure `vw`, no `font-size` in px | done, corrected | step 6 sweep at 200% text, no sideways scroll; `--case-head-name` and the Home icon fixed (`D-295`). Marked done at the close while 30 component size variables a `font-size` reads still stood in px, found by the consistency audit (K1); moved to rem with a 0-difference proof (`D-297`) |
| 10 | No adaptive value in px: points, containers, measure, type, vertical spacing | done, one deferred | 22 art and stage sizes inside container queries stay px, backlog row 24 with the reason (`D-295`, Q6) |
| 11 | Width tokens have no theme pair, said out loud | done | `responsive.md`, "Other values of width"; `DESIGN.md`, "Adaptive" |
| 12 | Registry works as an instrument: every `@media` gives a registry number; no `var()` in a query | done | 26 width `@media`, all at `37.5rem` or `56.25rem` (comments stripped); Codex: `var()` in a query 0 |
| 13 | Every container threshold listed; every `@container` has a `container-type` above it, checked in the browser | done in source, partly in the browser | Codex, two passes: `@container` without a container 0; in the browser the sweep shows every component in its narrow form where expected, but no script walked every query to its container |
| 14 | No `@media`, `@container` or inline width rule in `design/*.html` | done | grep 0 at the close; the hub's styles moved to `overview.css` (`D-295`) |
| 15 | Shell form derived from the 03a model, three answers written, the model not revised | done | `responsive.md`, "The shell" (`D-289`) |
| 16 | One carrier of navigation at any width, by computed style and Tab; the hidden one gone from the accessibility tree | done | sweep: one carrier in 3 422 screen rows, the hidden rail focusable in 0; Tab walk at 360 and 1440 |
| 17 | Patterns adapt in their own files, one query a pattern; said by number | done, with a named move | one pattern, the Page head; its one width rule is the shell's band in `layout.css` (`D-293`) |
| 18 | Asymmetric comparison: 360 zero by number, desktop differences each tied to an audit row; pairs in `design/kit/screens/` | done | 9 screens at 360, 0 bands; at 1440 three differ, each by a row of `tokens-audit.md`; `design/kit/screens/proof/s10/` |
| 19 | Width sweep 320 to 1600, finer near the points, gaps named and closed, no horizontal scroll | done | 8 352 rows before and after; three gaps closed with frames on `pixel-proof.html` |
| 20 | Measure holds, in `ch` | done | the Note line and the case's note at 68ch (`D-295`); the one stand paragraph past it is the page's "Without it" demo |
| 21 | `responsive.html` built, registered, ten sections filled, live examples, no placeholder | done | eleven sections since step 6 added "For stage 12"; grep for a placeholder 0 |
| 22 | "Behaviour at width" subsection only on adapting components | done | 49 component pages carry one; none of them describes a component that does not adapt |
| 23 | Width column on every row of `inventory.md`, every "does not adapt" with its reason | done | 67 table rows plus the paragraph for the seven added after the census |
| 24 | Part C covers the whole inventory; the estimate per level | done | 73 rows; the current count beside step 1's (`D-295`) |
| 25 | Roll call before every round, N = M + K | done | `D-290` to `D-293` |
| 26 | Idle control both ways: no width token without a reader, no audit row without implementation or a reason, no component without a verdict | done, one named, corrected | the two `--bp-*` tokens have no `var()` reader because `@media` cannot read one; the query carries their number, said in the registry. `--grid-gap` had no reader either (audit B-02); the Case grid reads it since `D-297` |
| 27 | Wide widths checked in the dark theme; desktop-only surfaces on semantic roles | done | the pixel pairs are dark; this stage added no desktop-only surface |
| 28 | Rule for stage 12 in two places: `architecture.md` "Contribution to the system" with its page, and `design/system/CLAUDE.md` | done | rule 8 and the "A width rule" row (`D-293`, `D-295`, `D-296`) |
| 29 | Split view cancels no screen; or no new behaviour written with its reason | done | `D-294`, a line with six pairs weighed |
| 30 | Critique on two instruments, verified before fixing, second pass after | done | "Stage 10, step 6" above and its second pass |
| 31 | Stage 10 section on `pixel-proof.html`: pairs, sweep frames, critique by class, numbers | done | `design/kit/pixel-proof.html#stage10` |
| 32 | No rollout: no new product screen, `design/_nav.js` unchanged | done | `git diff a67459e -- design/_nav.js` empty |
| 33 | `wireframes/` unchanged | done | `git diff a67459e -- wireframes` empty |
| 34 | `DESIGN.md` "Adaptive": two points with origin, the ladder, the shell | done | added at the close |
| 35 | Close ritual for `CLAUDE.md`; README Done; `/_nav.js` `done` on Responsive with the group's `wip` kept | done | on the founder's "go" of 21 Dec 2026: two `CLAUDE.md` edits, 137 lines before and after; README row 10 Done; `_nav.js` untouched, Responsive already `done` (`D-296`, commit `5f54a26`) |
| 36 | Firefox | skipped on purpose | no build on this machine; Chromium and WebKit checked |

**Not all green, said out loud:** items 13 and 35 are not done in full, 36 is skipped, and 5, 7, 8, 10, 17 and 26 carry a named divergence. What was compared: each row against the file or the measurement named beside it, read at the close, not from memory.

## Consistency audit before stage 11, 21 Dec 2026

Asked by the founder after the close of stage 10: "давай сделаем аудит критику консистентность всего что ми сделали" (an audit of the consistency of everything done so far). Two instruments, taken apart and merged after: Codex (read only, `gpt-5.6-terra`, three tasks: A documents, B the code against its rules, C links and visible places) and Claude with the browser and the committed tools (`unread-tokens.py`, `recount-roles.py`, `screen-numbers.py`, `stand-walk.js`, `press-areas.js`, a crawl of the 241 pages outside the stand at 360 and 1440). Every row was verified at its place before it entered this table. Nothing is fixed yet: the founder picks first.

| # | Class | Found by | Where | Finding | Sev | Status |
|---|---|---|---|---|---|---|
| K1 | Type that does not zoom | Claude (script over the system) | 10 component files | 20 text sizes are component tokens in px (`--account-head-title`, `--daily-heading`, `--footer-link`, `--money-strip-fig`, `--outcome-name`, `--feed-name` and 14 more), and 11 glyph sizes too. The pack asks for no `font-size` in px; stage 10's contract row 9 says "done", which is wrong: the scale tokens are rem, these are not. | P1 | fixed, `D-297`: 30 variables, 40 declarations in rem (the audit counted 31; two footer counter sizes were missed and the raise took three), 0 computed differences in 120 loads |
| K2 | Half-pixel size | Claude | `footer.css`, `--footer-legal` | 12.5px on the footer's age and market lines, against the founder's rule of 1 Dec 2026 (no half-pixel sizes). Codex's class B said none: missed. | P2 | fixed, `D-297`: `var(--size-xs)`, 13px |
| K3 | Text under 11px | Codex B-03, Claude (stand walk) | `data-table.css` ledger key 9px (`--size-micro`); `rail.css` `--rail-chip-sub` 10px; `event-banner.css` `--banner-end-narrow` 10px; `case-stage.css` `.case-stage__card-w` 10px | Under the 11px floor, and none is a named exception (the Badge's 10px is, `D-209`, `D-278`). The case card's weapon line reads `--size-badge-text`, a badge's words, for another job; the banner's line says in its comment it does not, for the same reason. | P2 | fixed, `D-297`: all four on `--size-unit` 11px; the re-measure of every state found four more under 11px (the ledger head, the observed keys, the ruler's figures, the odds) and the token's readers a fifth with no drawn state (the batch weapon line), raised too. The ▼ ▲ delta mark stays 9px: a glyph, `aria-hidden` |
| C-05 | Founder's words in a page | Codex C | 7 pages, 65 lines: `docs/decisions.html` 46, `design/kit/overview.html` 6, `ia/history.html` 5, `design/concept/concept.html` 4, `rare-mark.html` 2, `ia/navigation.html` 1, `design/v4/buttons-lab.html` 1 | Russian and Ukrainian in rendered text; html pages are English and founder quotes are translated. | P2 | fixed, `D-297`: 66 lines translated on 7 pages; two CSS comments in the frozen `design/v4/buttons-lab.html` keep the original, they do not render. Re-reading the stand as rendered found about 400 more on the Colour, Depth and Typography pages, printed at run time from the comments of `tokens.css`: `_tokens.js` renders them in English |
| A-01 | Status out of date | Codex A | `critique.md`, stage 10 contract, row 35 | Says the ritual waits for "go"; it was done (`D-296`). Rows 9 (see K1) and 26 (see B-02) are also wrong as written. | P2 | fixed, `D-297`: rows 9, 26 and 35 corrected in place |
| K4 | The tool's rule against fluid type | Claude (stand walk) | `stand-walk.js` | Fluid sizes compute to fractions (`case-head__name` 39.6px, `hero__title` 24.875px) and the walk reports them as half pixels. The founder's rule is about a declared size; a fluid one cannot be whole at every width. | P3 | fixed, `D-297`: a half pixel is exactly .5 |
| K5 | False report of a tool | Claude | `stand-walk.js` | Reports `--size-page-title` and `--size-block-title` as written on no stand page: they are, in uppercase labels, and the walk reads `innerText`, which applies the case. | P3 | fixed, `D-297`: the names are read from text nodes as written |
| B-02 | Token without a reader | Codex B, Claude (`unread-tokens.py`) | `tokens.css`, `--grid-gap` | Defined as the Case grid's gap; the Case grid reads `--space-4`. | P3 | fixed, `D-297`: the Case grid reads it |
| K6 | Stale figure | Claude (`recount-roles.py`) | `tokens.css`, `--text-hi` | Its comment says 114 rules, it is read by 115. | P3 | fixed, `D-297`: `recount-roles.py --write`, 115 |
| B-01 | Literal beside its token | Codex B | 52 of 53 `design/*.html`, the footer's payment icons | `fill="#0B0A22"` written in the markup; `--color-tile` holds it. Dark only today, so nothing looks wrong. | P3 | fixed, `D-297`: `class="footer__pay-ink"` on 112 glyphs in 55 pages, `fill: var(--footer-pay-bg)`; the frozen `design/v4/` keeps its own |
| C-04 | Image cited by stem only | Codex C | `design/kit/screens/s10-r*` | The 24 round pairs of stage 10 are cited in `responsive.md` by stem, without `-before.png` / `-after.png`, and shown on no page. | P3 | fixed, `D-297`: the 24 file names written whole in `responsive.md` |
| K7 | Dead anchor | Claude (crawl) | `design/concept/concept.html`, a mock screen | `#s-how`, `#s-pays` inside a static picture of a screen. | P3 | deferred: the concept page is stage 06's record |
| C-01 | Registry entry to a missing page | Codex C | `_nav.js`, Animation | `design/kit/motion.html` does not exist. | | withdrawn on verification: a child not done renders as SOON with no link, checked on the roadmap and a stand page; stage 11 makes the page |
| C-02 | Dead anchor | Codex C | 28 IA pages to `ia/structure.html#5.1` and others | No static `id`. | | withdrawn on verification: the page builds the ids at load; in the browser `#5.1`, `#0.1`, `#3.3`, `#7.3` exist and the page scrolls to them |
| C-03 | Dead link | Codex C | `design/concept/assets/logo/web/head-snippet.html` | `/favicon.ico` and three more at a web root. | | withdrawn on verification: a snippet for the product's web root, its comment says it is not used by this site |
| C-04b | Image cited by nobody | Codex C | `design/kit/screens/states/*`, 76 files | | | withdrawn on verification: the byte baselines of `shoot-states.js`, cited by folder in `architecture.md` "Checking the system" |
| W1 | Page with no sidebar | Claude (crawl) | 133 `wireframes/*.html` | | | withdrawn on verification: the grey carries its own panel, `wireframes/CLAUDE.md` rule 4 |

**Clean, with the count:** 482 loads of the 241 pages outside the stand, 0 failed requests, 0 script errors, 0 sideways scroll; the stand, 83 pages at 375 and 1440, 0 errors and 0 sideways scroll; press areas, 42 controls on the screens at 360, none under 32; width `@media` 26, all at the two points, 0 in screen files and in `design/*.html`; 133 roles with both themes; 71 components with all five things, 284 links; 201 registry entries and 857 section ids; 76 markdown files each with a visible place; 0 em dashes in 613 files.

## Stage 11, step 6: the check, first pass, 22 Dec 2026

Five sets, each taken whole before they were put together. **Computed style:** 580 loads of 145 pages, at a measured 360 and 1440, with and without less motion; no page scrolls sideways. **In use:** 12 acts in Chromium and WebKit; no frame scrolls sideways. **Codex** read the source in two tasks: 353 motion declarations, 72 components, 128 states. **A reader** with no knowledge of the project planned the motion of three grey screens. **Impeccable**, its detector. The reader understood nothing wrongly.

| # | Class | Found by | Where | What | Verified | Proposed |
|---|---|---|---|---|---|---|
| 1 | Motion that less motion does not stop | Codex | Favourite toggle, `motion.js` line 133 | the heart swells for 420ms when it is kept, before the script asks for the setting; step 5 missed it, since its check never pressed a heart | yes, in both browsers; the tool now presses one and fails on it | fix |
| 2 | One role, two lengths: the light under the pointer | computed style | Mode card, `mode-card.css`; the trust badge, `hero.css` | their light takes 300ms, on 35 other elements 200 | yes | fix: `--dur-fast` |
| 3 | One role, two lengths: the lift under the pointer | computed style | the trust badge, `hero.css` | it rises in 300ms, every other tile that lifts in 200; its five stars rise in turn, a small scene of their own | yes | fix the badge; the stars stay |
| 4 | One role, two curves: the lift | computed style | Daily ladder, `daily-ladder.css` | the tier lifts on `--ease-enter`, the other tiles that lift on `--ease-standard` | yes | fix: `--ease-standard` |
| 5 | Tone against the words | Claude | Field, a missed declaration, `field.css` | the row nudges 4px to each side when a tick is missing, while step 4 says a refusal does not shake | yes | **the founder's: question 1** |
| 6 | A spring with no row | Codex, impeccable | Feed tile, `feed-tile.css` line 182 | the bump of a rare drop overshoots; the founder kept that landing at round 2 (`D-302`), the list of exceptions does not name its curve | yes | write the row, keep the motion |
| 7 | Could not understand | reader | `motion.md`, `architecture.md` | whether a screen's own file may hold motion: the reader took it that it may, on tokens; the stage wants it only in a token, a component or a pattern | yes | write the rule; the four blocks of `D-304` stay as named exceptions |
| 8 | Could not understand | reader | Settings, Roll history | no row for a saved Trade URL or country, nor for the filters of the rolls; the reader guessed right from the rows beside them | yes | the table "screen to moments", which this step writes |
| 9 | Old pictures on the stand | Claude | `design/kit/screens/states/` | 185 of 278 state pictures no longer match by the byte; the eight largest were looked at: the same states moved by a pixel, and the banner's frame. They were shot by 3 December, before stage 10 | yes for the eight | shoot all again after the fixes |
| 10 | Costly property | Codex | Case tile, `case-tile.css` lines 44 and 81 | `left` and `right` in a transition | no: their length is 0s, the tip changes side at once and no frame is laid out | withdrawn |
| 11 | Bouncing curves | impeccable | `tokens.css`, `case-tile.css`, `case-stage.css`, `stage.js` | the detector advises against any bounce | no: each is the founder's, `D-302` and `D-305` | withdrawn |
| 12 | Could not understand | reader | Public result, Roll history, Settings | which component draws the result, the Copy control, the filters and the ledger | no: not motion; stage 12 chooses them from the kit | withdrawn, passed to stage 12 |

**Nothing found in:** motion without a job, a moment without its motion, a length past its token, a state that does not exist, `transition: all`, a `will-change` left on, a token no one reads, a loop that turns into a flicker, a state lost with less motion, a component without a verdict, a focus ring slower than 200ms, motion in `design/*.html`.

**Not checked:** a real iPhone; Firefox, not installed here.

**Status.** Closed, `D-310`. Every row is settled: 8 fixed or written, the nudge kept by the founder, 3 withdrawn. **Added on the second reading:** focus enters a dialog while it still fades in, measured in the first pass and left out of its table; withdrawn, on purpose. **Second pass:** Codex over the changed files and all of the motion, two findings, both withdrawn; computed style over 145 pages at two widths and 12 acts in two browsers, clean.

### By class

| Class | Found by | Found | Fixed | Withdrawn on verification | Status |
|---|---|---|---|---|---|
| Motion that less motion does not stop | Codex | 1: the heart of a favourite swelled for 420ms | 1; the tool now presses it | 0 | closed |
| One role, two lengths or two curves | computed style | 3: the light of the Mode cards and the trust badge, the badge's lift, the Daily ladder's lift | 3 | 0 | closed |
| Tone against the words | Claude | 1: a missed tick nudges its row | kept by the founder, a named exception | 0 | closed |
| A spring with no row | Codex, impeccable | 1: a rare drop landing | 1, its row written | 0 | closed |
| Could not understand | reader | 3 | 2: the rule for a screen's file, "Screens to moments" | 1: which component draws a result or a filter is stage 12's choice, not motion | closed |
| Old pictures on the stand | Claude | 185 of 278 no longer matched | all 278 shot again | 0 | closed |
| Costly property | Codex | 1: `left` and `right` of the case tile's tip | 0 | 1: their length is 0s, no frame is laid out | closed |
| Bouncing curves | impeccable | 4 files | 0 | 4: each is the founder's, `D-303`, `D-305` | closed |
| Focus behind motion | Claude | 1: focus enters a dialog within 22ms, while it still fades in | 0 | 1: on purpose. A key pressed at once must land in the dialog, not on the page it covers; the dialog is nine tenths there by 0.2s | closed |
| A literal past the token, second pass | Codex | 1: the favourite's pieces, in `motion.js` | 0 | 1: emotion, on the list of exceptions, and still with less motion | closed |
| A loop with no stop, second pass | Codex | 1: the banner's countdown | 0 | 1: figures that change once a second, nothing moves | closed |

### The stage's contract

A list of what the stage promised, not of defects.

| Contract of the stage | Answer |
|---|---|
| Census before the inventory, from the browser, not the source alone | done, step 1 |
| Moments of the whole product, one job each | done, with a fourth job, emotion, by the founder (`D-298`) |
| A moment without a state is ordered or in the backlog | done: eight component states drawn at step 3, seven rows in the backlog |
| Screens to moments, every screen, the grey ones too | done, 19 of 19 |
| Three durations, three curves; a spring only where the founder allowed it | done, the exceptions are one list of eight |
| References for at most three moments, none of them a source of a number | done; the course's own language source was not available, the founder took another (`D-298`) |
| Tokens of motion have no theme pair | done, said on the page |
| No literal in a component's file | **not done in full:** the named exceptions keep theirs, by the founder |
| Only `transform` and `opacity` move | **skipped on purpose:** 43 shadows and filters and the colours stay, by the founder |
| No motion in `design/*.html` | done, 0 |
| No motion in a screen's css | **not done in full:** four blocks keep theirs, on tokens (`D-304`), a closed list |
| One role, one length, by a grouped table | done, after this check's three fixes |
| Two widths, 360 measured; no scroll sideways in the middle of a movement | done, 12 acts read frame by frame in two browsers |
| Less motion: tokens redefined, nothing over 1ms, loops stand, no state lost | done, after the heart was fixed |
| A safety net on `*` last, if at all | skipped on purpose, a tool instead (`D-309`) |
| Tone checked against the words, state by state | done, step 4 |
| Patterns move in their own files | no such case: one pattern, and it does not move |
| Between screens, and at a breakpoint: decided aloud | done: nothing moves (`D-307`) |
| A roll call before every round, N = M + K | done: 27, 22 and 23; 41 move, 31 do not, each with a reason |
| The motion column on every row of the inventory | done; its page is Motion, "Components": the hub's table has no such column |
| The rule for stage 12 in two places | done: `architecture.md` and `design/system/CLAUDE.md`, still ten lines |
| Two instruments, a reader, a second pass | done; the reader was not asked again after the fixes |
| No new screen, `wireframes/` untouched | done, both by `git diff` |
| A real iPhone, Firefox | **not done:** never opened in this stage |
| The stage closed by the ritual | done, `D-311` |

## Stage 12, step 7: the check, first pass, 22 Dec 2026

Four sets, each taken whole before they were put together: Codex over the source in two tasks, an impeccable design review and an impeccable audit by two subagents that did not see each other, and Claude's walk of the rules of use over 132 states at two widths. The founder's page is `design/kit/critique-12.html`.

### Yours to decide

| # | Question | What was seen | Recommended | Answer |
|---|---|---|---|---|
| 1 | The odds of Nightfall and Warsteel | In Nightfall the dearest item, AK-47 Redline at 47.30, comes 56.45 % of the time and a cheap MP9 7.3 %. Eight more cases are Ironbound scaled down, so a Redline is worth 3.05 beside "Steam 50.43". The same skin is dearer in a worse wear. All of it came with the grey samples. | Rework the samples: one price list by skin and wear, common items often and Covert under 1 % (untrue, corrected by `D-327`: up to 4 %), expected value and return counted again. The grey keeps its old figures. | accepted, done, `D-326` |
| 2 | Withdrawal in progress has nothing to press | "Waiting for you in Steam", and no way to the offer. | A filled Open the offer in Steam, and a quiet Back to My items. | accepted, done, `D-326` |
| 3 | After a reveal on a phone, Sell and Open again are under the bar | They start at 693 to 783px of 740; the lines on price, float and pattern stand above them. | Acts right under the card, the details below them. | accepted, done, `D-326` |
| 4 | The fire of a rare drop covers Menu on a phone | You chose the fire; the button under it was not looked at. | The header stands above the fire. The fire itself does not change. | accepted, done, `D-326` |
| 5 | Pink buttons under the pointer and on focus | White on the lit pink is 4.08; the norm is 4.5. At rest 4.53. | The lit face a shade deeper, until it passes. One token, every filled button. | accepted, done, `D-326` |
| 6 | Pay on a phone | Pay stands 1 200px down on Deposit. Send to Steam keeps its act at the bottom of the screen. | The same fixed bar: the total and Pay. | accepted, done, `D-326` |
| 7 | The head of the account pages on a phone | On My items the first section starts at 778px of 740, on History at 672. | On every page but My items the head is the picture, the name and the tabs. My items stays as you chose it. | accepted, done, `D-326` |
| 8 | A guest who asks how it works | "How a withdrawal settles" and "Check your settings" open somebody's signed-in account. | A guest gets Sign in, as on Home's other links. | accepted, done, `D-326` |
| 9 | Coldfront week has ended | The banner counts 00 00 00 00 since 30 November. | The countdown always ends some days ahead in the prototype, and an ended state for the build goes to the backlog. | accepted, done, `D-326` |
| 10 | A closed country | The reason names a commission of one American state, and "You can still browse" has no act. | "This region" in place of "this country", and a Keep browsing act. | accepted, done, `D-326` |

### To correct

| # | Class | Found by | Where | What | Verified | Correction | Status |
|---|---|---|---|---|---|---|---|
| 1 | Links | impeccable | Home, Catalogue, 16 pages | 43 case tiles open Ironbound: Warsteel, Coldfront, Nightfall and Emberforge lead to case.html with no case named. All cases on Home leads there too. Missed at step 6: that check asked whether a link opens, not whether it opens the case it names | yes, counted | name the case in each tile; add Emberforge to the samples; the check compares the name on the tile with the page | done, `D-326` |
| 2 | Numbers | impeccable | Provably fair, Public result, every round | the SHA-256 of the printed seed is not the printed hash, while the page says "Your recomputation and ours agree" | yes, 4 of 4 rounds | real seeds and hashes, made once by script; the ticket follows the recipe the page prints | done, `D-326` |
| 3 | Numbers | impeccable | Case screen, the outcome | the float is drawn from 0.01 to 0.39 whatever the wear: a Battle-Scarred item gets 0.19 | yes, stage.js | draw it inside the wear it is printed with | done, `D-326` |
| 4 | Numbers | Claude | The feed | the chance that sets the rare mark differs from the case table on 10 of 12 drops: AWP Asiimov 1.8 against 0.11 | yes | read it from the round | done, `D-326` |
| 5 | Numbers | impeccable | Profile against its message | 0 daily cases available, 0.00 of 5.00 wagered, and a message "Your daily case is waiting"; Home says 87.50 wagered | yes | one declaration: 87.50 wagered, two tiers open | done, `D-326` |
| 6 | Numbers | impeccable | Deposit, crediting | shows $40.00 and leaves out the 42.00 coins with the bonus that the step before promised | yes | add the line with coins and bonus | done, `D-326` |
| 7 | Numbers | impeccable | Case screen, Best drops | "By value" leaves out dearer items that are on record; a case with no round on record stands over 75 000 observed rounds | yes | fill from the same table; the empty line only where the count is zero | done, `D-326` |
| 8 | Way out | impeccable | History, With Steam | the row does not lead to the withdrawal it names | yes | link the row | done, `D-326` |
| 9 | Way out | impeccable | Provably fair from a result | Recompute it yourself opens the top of the page; the form's act is 2 957px down at 360 | yes, measured | open at the form | done, `D-326` |
| 10 | Way out | impeccable | System pages | "Quote this to support", and no Support beside it | yes | a link to Support | done, `D-326` |
| 11 | Keyboard | impeccable | Every page with the bottom bar, 360 | focus lands wholly behind the bar: 6 controls on History | yes, in Chromium; the same under the header was reported on Home and History and did not repeat on Settings | scroll padding for the bar and the header, once in the system | done, `D-326` |
| 12 | Keyboard | impeccable | Every page, 1440 | about 40 stops before the content and no way past them | yes, counted by the audit | a Skip to content link | done, `D-326` |
| 13 | Large text | impeccable | Case screen, Responsible play, Deposit | with the browser's text at 200 %, ticket ranges, limits and badges are cut | by the audit's pictures | let the grid drop a column and the values wrap; badge height in rem | done, `D-326` |
| 14 | Large text | impeccable | Home, the hero | two pins overlap with wide text spacing | by the audit's picture | one wrapping row | done, `D-326` |
| 15 | Press area | impeccable | Breadcrumb, text links, checkboxes, 360 | 14 to 21px high; the system asks for 44, 32 at the least | by the audit | the centred press area other small controls have | done, `D-326` |
| 16 | Hierarchy | impeccable | Send to Steam, 360; Catalogue, 1440 | the page's title is 21px over a 20px section title; in the catalogue 30px over 36px | yes, measured | the title a step above its sections | done, `D-326` |
| 17 | Words | Codex | Responsible play | the search description differs from its node and uses Withdrawal where the glossary says Send to Steam | yes | the node's line | done, `D-326` |
| 18 | Words | impeccable | Withdrawal in progress | "0:04, within 0:15", "48:00" with no units, and an empty dash | yes | minutes and hours in words, no dash | done, `D-326` |
| 19 | Words | impeccable | Whole product | two date forms, "7.30%" beside "94.2 %", "favourite" beside "favorite" | yes for the spelling | one form each | done, `D-326` |
| 20 | Words | impeccable | Send to Steam | "Three things can stop a withdrawal" directly over "What can stop it" | by the picture | keep one | done, `D-326` |
| 21 | Look | impeccable | Provably fair | a match is a plain white line; Home shows the same fact with a green tick | by the picture | Home's tick | done, `D-326` |
| 22 | Look | impeccable | Responsible play, 1440 | its own narrower column, and 32px under a section title where others have 16 | by the audit's measure | the neighbours' grid and gap | done, `D-326` |
| 23 | Look | impeccable | Provably fair | hash and seed fields are about 120px tall for one line | by the picture | height by content | done, `D-326` |
| 24 | Theme | impeccable | Every page | the browser is not told the page is dark, so its own bars may be light | yes | one line in base.css | done, `D-326` |
| 25 | Records | Codex | README | 73 components in the row of stage 08, 80 today | yes | say it is the count at that stage | done, `D-326` |

### Left, and why

| What | Why |
|---|---|
| Weight of Home, 8.7 MB on a phone and 10.2 on a desktop; 104 css requests; pictures larger than drawn | the build: bundling, sizes and formats are its work. Written into the handoff |
| 88 movements at rest on the case screen | the build measures it on a real phone; less motion stops them all |
| The banner's film has no pause of its own | handoff, the accessibility list |
| Page titles in several looks, the two heads of the account pages at 1440, green on "-11% vs Steam" | each is a look you chose; left as they are |
| The catalogue's rows and the empty column on Settings and Support at 1440 | looked at again after the fixes, on one page |
| A picture for a shared result, "This document has changed N times" | no artwork and no words yet: stage 13 |

### Withdrawn on verification

| What | Found by | Where | Why |
|---|---|---|---|
| The detector: 249 marks | impeccable | black text, one flat size, two empty phrases | the text is white in the browser, the titles are 28 to 40px, the phrases say a fact |
| A heading level skipped, 10 pages | Codex, impeccable | H1, then H3 Sign in | the H3 is in a closed dialog |
| Pixel values and a font name | Codex | five block sizes; Arial in the payment marks | each is a named size of one block (D-278); the marks are drawings |
| 128 grey pages in one record, 133 in another | Codex | census.md, README | five grey pages play inside another address |
| Badges at 10px, arrows at 9px | Claude | the whole product | the badge is a decision (D-209); the arrows are drawings, not text |
| See it as a stranger does opens the owner's page | impeccable | Profile | the page shows what a stranger sees and says so |

### Stage 12, step 7: the second look, after the corrections

| Found by | Where | What | Status |
|---|---|---|---|
| Codex | samples.js | the Steam price of one AK-47 Redline read 50.43 and 50.42 | corrected |
| Codex | gate-notlaunched, gate-unavailable | "You can still browse." with no act | corrected: Keep browsing on all three refusals |
| Codex | gate-notlaunched | "this country" where the log says "this region" | withdrawn on verification: the region wording answers a reason given by one state; here the whole country is not open, and the word is right |
| Claude | Case screen, 360 | links under the outcome lay over each other and took each other's press | corrected |
| Claude | Home, 9 pages | the short hash ended in figures the full one does not have | corrected |
| Claude | Deposit, crediting, 360 | the wait stood in a column one word wide | corrected in Status steps |
| Claude | every page, text at 200 % | 3px of sideways scroll from the footer's figures | corrected |

## Stage 12, before the close: the audit of everything, 22 Dec 2026

Asked for by the founder before the commit of `D-326`. Three subagents that did not see each other (the look, the behaviour, the product against its research) and Codex in two tasks (the system, the words and data). The page is `design/kit/audit-12.html`.

### Yours to decide

| # | Question | What was seen | Recommended | Answer |
|---|---|---|---|---|
| 1 | Which cases are called low risk | The page says the risk is read from the drop table. It is typed by hand and follows the price. Warsteel is Low, and 63 % of its opens give an item worth 0.31 for a price of 4.90. Coldfront is the same: 64 %, for 2.10. | Count the label from the table, by the chance to get the price back, and print the rule. Some cheap cases become High. | accepted, done, `D-327` |
| 2 | Settings says every sale asks first | Settings: "Selling, sending to Steam and cashing out always ask you first." After an open, Sell sells on the first press, as you chose. My items does ask. | Keep the one press and correct the sentence: My items asks, the outcome does not. | accepted, done, `D-327` |
| 3 | The daily case on Profile | "87.50 of 100.00 coins, wagered toward the next tier" is the climb you took off Home (D-220). The message says "It costs nothing", and the case is earned by wagering. The ring around 1 measures nothing. | Home's words: wagered since 00:00 UTC. The message says what opens it. The ring goes, the chest takes its place. | accepted, done, `D-327` |
| 4 | Live drops shows more rare wins than the odds give | 5 of 12 tiles are Covert; the tables give 2 to 7 %. The same Vulcan win came twice within half a minute. | Draw the strip from the tables' own mix, with one rare arrival kept for the show. | accepted, done, `D-327` |
| 5 | Large numbers in the footer and Trustpilot | 367 013 504 cases opened, 3 349 339 upgrades while Upgrade is not launched, 4.1 from 1 870 reviews. Nothing on the page says they are samples. | Take Upgrades out now. The rest stay as samples in the prototype and go on the handoff list: live source or not shown. | accepted, done, `D-327` |
| 6 | Item cards on a phone | On My items and Public profile one item takes 355px and half of it is air. Seven items are 5 300px. The Case screen shows the same item as a compact row. | The row of the Case screen on both pages. | accepted, done, `D-327` |
| 7 | Deposits and Withdrawals in History | Rounds has pictures and gold values. The next two tabs look like an admin table: machine dates, white sums, no picture. | Keep the table; add the item's or method's picture, gold sums and one date form. | accepted, done, `D-327` |
| 8 | Daily cases is louder than the page | On Home its title is 36px, the page's own is 28, other sections 26. | The size of the other sections. The chests and colour already carry it. | accepted, done, `D-327` |
| 9 | Emberforge stands alone | In the catalogue at 1440 Featured has five cases in rows of four: one case and three empty places. | Five in a row for Featured, as on Home. | accepted, done, `D-327` |
| 10 | One look for the same thing | Money is written four ways, a skin's picture has four frames, text links have five looks, wear is written four ways. | A price is gold with the coin; the skin stands in the lit hexagon; two link sizes with one arrow; one line for wear. | accepted, done, `D-327` |
| 11 | The edge of a field | The edge of an empty field stands at 1.1 to 1.2 to 1 against its ground; the norm is 3. On a phone, fields outside Support have 14px text, and an iPhone zooms in on that. | A clearer edge on every field, and 16px text in fields on a phone. | accepted, done, `D-327` |

### To correct

| # | Weight | Class | Where | What | Found by | Correction | Status |
|---|---|---|---|---|---|---|---|
| 1 | high | Money | Case screen, signed in | The RTP figure is gone from the line at Open. Broken by the last batch of corrections | all three | read it from the case's data, and a check that it is there | done, `D-327` |
| 2 | high | Trust | Case screen, signed in | The hash shown before an open is a random string; the check afterwards shows another | research | choose the round first and print its own hash | done, `D-327` |
| 3 | high | Limits | Case screen, Deposit | Self exclusion, a cool down and a deposit limit close nothing outside Responsible play | research | Open, Pay and Add funds read the limits and refuse with the reason and the end date | done, `D-327` |
| 4 | high | Widths | History: Deposits, Withdrawals, Cash out | At 600 to 1024px the last column runs off the page, by up to 140px, and cannot be reached | behaviour | cards until the table truly fits | done, `D-327` |
| 5 | medium | Money | Case screen after an open | Value of items held stays 140.95 after a win and after a sale | behaviour | both header figures move together | done, `D-327` |
| 6 | medium | Words | Case screen after a sale | "Saved to My items" still stands under "Sold" | behaviour | the line goes with the item | done, `D-327` |
| 7 | medium | Trust | History, Public result against Home | "Every round has a proof", and rounds of August 2026 have none | research | date the exceptions before 12 Jan 2026, when the ledger began | done, `D-327` |
| 8 | medium | Trust | Best drops | A bot stands among winners with no word "bot" | research | leave bots out of winners | done, `D-327` |
| 9 | medium | Limits | Responsible play | A session limit leaves "In force now" once a cool down starts; its answer does not say which case happened | behaviour | show every limit in force; answer exactly | done, `D-327` |
| 10 | medium | Limits | Responsible play, Deposit | That a deposit limit cannot stop a crypto transfer is told only on the crypto page | research | say it beside the limit, before Save | done, `D-327` |
| 11 | medium | Words | Withdrawal, restriction | The paused page says one reason four times; the upheld page still says "while we check" | look, research | one title, one reason; the upheld page says the check is over | done, `D-327` |
| 12 | medium | Widths | Header, 900 to 1155px beside the project's side list | The logo lies over the balance and Add funds | behaviour | the logo keeps clear of the figures | done, `D-327` |
| 13 | medium | Widths | Profile, 390 to 430px | The chest lies over "00:00 UTC" | behaviour | the picture waits for room | done, `D-327` |
| 14 | medium | Act | Profile, Delete all messages | One press deletes all, and the page says "Nothing has been sent to you" | behaviour | a second press, and true words after | done, `D-327` |
| 15 | medium | Press area | Footer and text links, 390px | 20px and 15px high. The last log said done; it was done for the breadcrumb and checkbox only | behaviour | the 44px press other links have | done, `D-327` |
| 16 | medium | Records | D-326 and the last log | "Covert under 1 %" is untrue: 1.15 in Ironbound, up to 4.0 in Riftwork | research, behaviour | correct the record: one very rare under 1 %, as you asked in D-217 | done, `D-327` |
| 17 | medium | Dates | History, Withdrawal, Best drops, the outcome | Three date forms, some with no year; one round is dated 22 Dec and 21 Aug | all | one form, and the time comes from the round | done, `D-327` |
| 18 | medium | Search | Home | The title is "Home, CS2 Clutch in colour", with no description | research, Codex | the lines of the Home node | done, `D-327` |
| 19 | medium | Spacing | Case and Send to Steam on a phone; page heads and Crediting at 1440; case tiles on a phone | Plates 12px off the edge, a 120px hole over Support, head text 16px left of the content, half the page empty, a price far from its case | look | one edge, one rhythm | done, `D-327` |
| 20 | low | Numbers | Home, History | 87.50 coins wagered today, and no round of today in History | research | today's rounds in the samples | done, `D-327` |
| 21 | low | Look | Sign in on a phone; Provably fair; Sold | Square corners on a card; the tick is not Home's; the label sits against the edge | look, behaviour | the system's own forms | done, `D-327` |
| 22 | low | Words | Deposits; Settings; case pages | "Credited" over a declined payment; Save country gives no answer; "favour" beside "favor" | behaviour, research | Amount; Saved; one spelling | done, `D-327` |
| 23 | low | Look | Empty states | Some with an act, some with none, some with no icon | look | one form: icon, title, one act | done, `D-327` |
| 24 | low | System | legal.css; four colours | The contents list moves outside the four named exceptions; four raw colours are read by several components with no role | Claude, Codex | move the motion to the system; give the colours roles | done, `D-327` |
| 25 | low | Records | IA nodes; the stand | The nodes stopped following decisions after D-208; one dead link on the stand | research, behaviour | a dated line in each changed node; the link | done, `D-327` |

### Left, and why

| What | Why |
|---|---|
| What happens to money and items when a restriction is upheld | open since stage 03: a founder and a lawyer decide it. The false sentence goes, the question goes to the handoff |
| Social links lead nowhere | the addresses do not exist yet: handoff |
| At 1920 nine drops stand eight and one, and the ticker ends early | a wide-screen matter, for the handoff list |
| Rounds and coins do not travel between pages | known, backlog row 32: real data |

### Withdrawn on verification

| What | Found by | Why |
|---|---|---|
| motion.md counts 59 states and 71 components | Codex | a dated record of stage 11, true on its day |
| Text over artwork below the norm in several places | behaviour | closed accordions and a few pixels of a picture |
| A filled Add funds beside another filled act | look | a named exception (R1) |

## After the close of stage 12: the last audit, 23 Dec 2026

The page: `design/kit/audit-close.html`. Two Codex passes over the source, a design look, a behaviour walk, a reader with a clean context; each row below was confirmed on the page or in the file, or rests on the reporter's measurement and is re-read before its correction.

### Yours to decide

| # | Question | What was seen | Recommended | Status |
|---|---|---|---|---|
| 1 | Consent to a policy that does not exist | Sign in asks for consent to the Privacy policy, and Cookie settings says "Under: Cookie policy v3". Both links open a page that says the document does not exist. | Give both documents a page with placeholder clauses for counsel, as the Refund policy has (it changes D-141). | done, `D-329`: legal-privacy.html, legal-cookie.html |
| 2 | Sending to Steam with too few coins | A dearer copy can cost coins. Nothing says what happens when the balance does not cover it; the sample balance is too large to show it. | Send refuses beside itself with both sums and two ways out: a cheaper copy, or selling the item. | done, `D-329`: withdraw.html?balance=1, with a dearer copy picked |
| 3 | The rule about another person's payment method | Withdrawals can be paused because deposits came from methods in different names. The player learns it only after paying. | One line at Pay and one row in "What can stop it". | done, `D-329`: under Pay and on Send to Steam |
| 4 | The daily case shows no contents | Home says every case shows its chances. A daily case has none, and what was won is never shown. | Not now: ten new tables. A high row for the handoff, and the sentence on Home speaks of the paid cases. | done, `D-329`: backlog row 38 |
| 5 | "Tested RTP" with no test named | The figure is counted from the table. No tester and no date stand beside it. The founder kept the words earlier. | Keep the words in the prototype. The handoff says: no release until the test has a name and a date. | done, `D-329`: backlog row 39 |
| 6 | The session limit does nothing | It saves and says "It applies now", but no page shows what happens when the time is up. | Draw the state from the refusal that exists: the session has ended, what still works, when opening returns. | done, `D-329`: responsible-session.html |
| 7 | Fields of four heights | 40px in Settings, Responsible play and Provably fair, 48px in Support, 52px for the amount beside a 40px email. | 48px for every field of a form, 52px for the amount alone, 40px only for filters. | done, `D-329`: measured on eight pages: 48, 52, 40 |

### To correct

| # | Weight | Class | Where | What is wrong | Found by | Correction | Status |
|---|---|---|---|---|---|---|---|
| 1 | high | Limits | Responsible play | after a reload, or by changing week to day, a deposit limit is loosened at once; the page promises 24 hours | behaviour | compare with the stored limit, per day | done, `D-329`: 40 a week saved, page reloaded: 500 a week and 39 a day wait 24 hours, 30 a week applies at once |
| 2 | high | Limits | Home, Catalogue | the daily case opens under a self exclusion and a cool down; D-327 says the limits hold everywhere | behaviour, reader | refuse beside the button with the end date | done, `D-329`: refused with 21 Aug 2031 and a link, Home and Catalogue |
| 3 | high | Limits | Deposit by skins and crypto | skins are never counted toward the limit; a new crypto address is given under a self exclusion | behaviour, reader | count them; ask the limits before an address | done, `D-329`: 3 skins count 13.40, 26.60 left of 40; no address under a self exclusion; the crypto sentence stands on all three pages in force |
| 4 | high | Spacing | Send to Steam, 360 | 120px of nothing above Support, marked done in the last log | look | the bar at the foot leaves the flow | withdrawn on verification: the bar rests there when it is not floating, 24px under the card above; no empty place is seen on the screen |
| 5 | high | Money | Send to Steam, My items, the outcome | prices are white with no coin; the last log says gold everywhere | look | the Figure's money form | done, `D-329`: the three places read the money colour |
| 6 | high | Money | Nightfall, Riftwork | 1940.00 instead of 1 940.00, the project's own rule | look | one formatter and a check | done, `D-329`: 0 values without the space on 132 states; samples-check.js looks for them now |
| 7 | medium | Limits | Responsible play | a longer session is accepted under a self exclusion | behaviour | the refusal the deposit row has | done, `D-329`: refused, 1 hour stays |
| 8 | medium | Limits | Profile | a player under a limit still gets the daily case and a promotion | reader | neither while a limit holds, as node 5.10 says | done, `D-329`: 0 daily cases and 0 promotions under a limit |
| 9 | medium | Keyboard | Case screen, My items, Cookie | focus falls to the top of the page after Open, Sell and Save; two sales are not announced | behaviour | focus to the outcome and to the answer; both are announced | done, `D-329`: focus on Sell after an open, on the next item after a sale, on the page after Save; both sales are said |
| 10 | medium | Forms | Deposit | a wrong email is refused and the focus goes to the amount; reasons are not tied to their fields | behaviour | as Settings does | done, `D-329`: focus on the email, its reason tied to it |
| 11 | medium | Act | Case screen, 2 to 5 opens | "Check each of the rounds" opens an empty form | behaviour | it opens Round details, where each round has its link | done, `D-329`: Round details open, focus on the first Check this round |
| 12 | medium | Numbers | Public result | one skin in one wear has two values at the same minute | behaviour | one value, and a check | done, `D-329`: one value; samples-check.js compares every round with its case |
| 13 | medium | Trust | History | one round cannot be read on one tab and can on the next | behaviour | one state on both | done, `D-329`: the same round has its two links on both tabs |
| 14 | medium | Trust | Provably fair | "the table's version is printed with the round": no round prints it; the observed rate stands by tier, not by item | reader | print the version; say by tier | done, `D-329`: version v3 on six pages; "of every tier" |
| 15 | medium | Look | Case screen, five opens, 360 | the skin is off centre in its card and long guns are cut | look | centre it, equal sides | done, `D-329`: 8px left and right, on all five |
| 16 | medium | Width | History, 768 | a phone card stretched over a tablet, more than half of it empty | look | a middle form by its container | done, `D-329`: 768: 160px a round, two columns |
| 17 | medium | Spacing | Section heads, 360 and 768 | 0px between the title row and the line under it | look | 8px, in the system | done, `D-329`: 8px at 360 and 768 |
| 18 | medium | Spacing | Case screen, 360; Home, Before you spend | two plates stand 12px inside the edge; blocks of one group are 12 and 48px apart | look | one edge, one gap | done, `D-329`: one edge, 16px; 12px between the blocks |
| 19 | medium | Look | Wear, arrows, the tick on Provably fair | several looks of one thing, marked done in the last log | look | one form for each | done, `D-329`: one arrow, one tick, one separator; the whole word on a single prize |
| 20 | medium | Look | Deposit by skins, 360 | prices do not stand in a column | look | to the right edge | done, `D-329`: all four end at 344 |
| 21 | low | Words | Case screen | favour and favor two lines apart; a value called current and also fixed | all | one word each | done, `D-329`: favor; "value" |
| 22 | low | Dates | Best drops, Public result, cookie pages | dates without a year or a comma | behaviour, Codex | one form, from one place | done, `D-329`: day, month, year, comma |
| 23 | low | Numbers | case-interrupted, Profile messages | a sale leaves a total it was never in; a round's name and two facts match nothing | behaviour | the header, the hash, the dates | done, `D-329`: 153.85 in the header; round 7d6af3b3; Saltmarsh and Deadbolt |
| 24 | low | Look | Public profile, empty Catalogue, Footer | one card's button lower than its row; an empty bar; social tiles 2px from the plate | look | align, fill, space | done, `D-329`: buttons on one line; Search and Filters fill the bar; 24px under the tiles |
| 25 | low | Names | Cash out, Live drops | a choice a screen reader ignores; twelve marks with a name that is not allowed | behaviour | the right roles | done, `D-329`: a pressed choice in a named group; the marks are images with a name |
| 26 | low | Search | Home, Case screen, Catalogue | no robots line, which their nodes ask for | Codex | index, follow | done, `D-329`: index, follow on Home and the case screen |
| 27 | medium | Records | README, AGENTS.md, flows.md, microcopy.md, backlog.md | no word on how to run the product; AGENTS.md describes an earlier project; flows.md stops at D-158; the newest strings have no key; three rows stand twice | reader | corrected before stage 13 | done, `D-329`: README, AGENTS.md, flows.md, microcopy.md, backlog.md |

### Left, and why

| What | Why |
|---|---|
| The canonical address of every page | it needs the real domain: handoff |
| History's IA node is 85 KB of layered decisions | the behaviour spec of stage 13 is where it is told short |
| Contents and chances of the daily tiers | question 4 |

### Withdrawn on verification

| What | Found by | Why |
|---|---|---|
| The support column is shorter than the questions beside it | look | accepted with D-321 |
| Classes with no rule in the markup | Codex, reader | allowed by the contract, question 7 of the builders |
| Two filled acts, heads in several looks | look | named exceptions, R1 |
| The home cards at 1920 | look | already in the backlog, row 37 |

### The second look at the corrections

Codex had reached its account limit, so a read-only Claude subagent took its classes, the founder's rule of 29 September 2026. Five rows, each reproduced or re-read, all corrected.

| # | Weight | What was wrong | Found by | Status |
|---|---|---|---|---|
| 1 | high | saving a session limit again started its clock again | substitute for Codex | done: one clock for the visit |
| 2 | high | responsible-session.html showed its sample in place of the player's own limits, and a Save there could store the sample | substitute for Codex | done: it reads the stored limits |
| 3 | low | after a send the header counted from 74.20 whatever the balance was | substitute for Codex | done |
| 4 | low | the log said the refusal of Send is seen on arrival | substitute for Codex | done: once a dearer copy is picked |
| 5 | low | the commission link on Home led to a heading that is not there | substitute for Codex | done: it leads to the settlement |
