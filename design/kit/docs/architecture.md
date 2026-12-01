# Architecture of the system

The rules of `design/system/`, the code the product loads, and of `design/kit/`, the stand that shows it. Written at stage 08 step 4, 26 November 2026; brought to the system as it stands at the stage's close, step 9, 1 December 2026 (`D-278`). Its visible place is `design/kit/architecture.html`, the first page of Foundations, and a change here rebuilds that page in the same step.

## Two ladders, both called levels

They are different axes, and mixing them is the commonest mistake (`CLAUDE.md`, "Two ladders").

**The ladder of tokens: where a value comes from.** Two levels a theme can see, in one file, `design/system/tokens.css`, and a third a component owns. At the close: 515 primitives, 132 roles and 47 component tokens, every role and component token in both themes.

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

`index.css` loads `tokens.css`, `base.css` and `art.css` first, then the atoms, then the molecules, then the organisms, then `layout.css`, then the screens' own blocks. `layout.css` comes after every component because the column sets a block's margins at the same weight a component may set its own: loaded first, from `base.css`, it lost to the Note line's `margin: 0`, the Dialog's `margin: auto` and the Limits panel (found at step 6, `D-269`). Inside a level, a component that contains another loads after it. The cascade then lets a container adjust what it holds, and never the other way round. Alphabetical order would let a Button load after the Dialog that styles it.

## Adding a component: five things at once

1. `design/system/components/<name>.css`, with its states in both themes.
2. `design/kit/<name>.html`, its page with five blocks.
3. A record in `design/kit/_nav.js` (`KIT_NAV`), in the group of its level.
4. A row in `design/kit/inventory.md` with its level.
5. An `@import` in its level's group in `index.css`, not at the end of the file.

A card on the hub is not a sixth: the registry draws it.

## Where a change goes

- **A value** (a colour, a size, a duration): one line in `tokens.css` and a row in `tokens-audit.md`, "variable, was, becomes, why". It reaches every component through `var()`.
- **A form** (a variant, a part, a state): the component's file and its page.
- **A screen's markup:** the screen, wearing the system's classes. A screen never holds a value of its own.
- **A value a page hands the system:** only as data a component's page names (the Item card's tier from a rarity role, the Money strip's two plate colours, `D-278`), never a look of the screen's own.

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
| `stand-walk.js` | the stand's 79 pages at 375 and 1440: errors, sideways scroll, text under 11px or at a half pixel, every token named on a page | before a stand change is published |

**What the instruments taught, so it is not learnt twice.** A snapshot is compared by its bytes, so a PNG optimiser run over `screens/states/` makes every one drift; optimise only the images a page cites. A change to the stand's own type moves the captions above a snapshot by a fraction of a pixel and re-shoots it with nothing in the component changed; look at it before accepting. A hover snapshot can drift once and not again (the Money strip, the Switch): repeat the check before believing it. A value equal to a primitive is not the same value unless the job is the same. A text rewrite done by pattern can cut a sentence inside a `<code>` span: count the tags before and after.

