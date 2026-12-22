---
name: CS2 Clutch
description: A CS2 skin case-opening platform, dark and electric, where the case is the hero on a lit stage and every price sits beside its chance.
colors:
  ground: "#060A1E"
  ticker: "#020C17"
  card: "#0F0E2B"
  card-2: "#090827"
  card-hover: "#17144B"
  raised: "#223660"
  tile: "#0B0A22"
  mode: "#100F2C"
  pink: "#FB3F8A"
  button: "#DF055C"
  button-hover: "#E8156A"
  blue: "#65A3FF"
  gold: "#FADA62"
  money: "#FFC44D"
  green: "#33CC66"
  fair: "#0B6A8C"
  mode-light: "#7E2DC8"
  text-hi: "#FFFFFF"
  text-soft: "#CECED4"
  text: "#9F9F9F"
  text-muted: "#9E9DB1"
  line-soft: "#262950"
  line: "#353446"
  skull-off: "#272D3F"
  rarity-1: "#F6C915"
  rarity-2: "#D1273E"
  rarity-3: "#D22BCE"
  rarity-4: "#6B42B9"
  rarity-5: "#3955E8"
  rarity-6: "#305F8D"
  risk-low: "#33CC66"
  risk-mid: "#65A3FF"
  risk-high: "#D22BCE"
typography:
  display:
    fontFamily: "Roboto, sans-serif"
    fontSize: "46px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.01em"
  figure:
    fontFamily: "Roboto, sans-serif"
    fontSize: "44.44px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Roboto, sans-serif"
    fontSize: "20px"
    fontWeight: 900
    lineHeight: 1.4
  title:
    fontFamily: "Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 900
    lineHeight: 1.15
  price:
    fontFamily: "Roboto, sans-serif"
    fontSize: "20px"
    fontWeight: 900
    lineHeight: 1.2
  body:
    fontFamily: "Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Roboto, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  s: "8px"
  card: "12px"
  button: "12px"
  m: "16px"
  l: "24px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "56px"
components:
  button-primary-l:
    backgroundColor: "{colors.button}"
    textColor: "{colors.text-hi}"
    rounded: "{rounded.button}"
    height: "52px"
    padding: "0 28px"
  button-primary-m:
    backgroundColor: "{colors.button}"
    textColor: "{colors.text-hi}"
    rounded: "{rounded.button}"
    height: "40px"
    padding: "0 20px"
  button-primary-s:
    backgroundColor: "{colors.button}"
    textColor: "{colors.text-hi}"
    rounded: "{rounded.button}"
    height: "32px"
    padding: "0 14px"
  button-primary-hover:
    backgroundColor: "{colors.button-hover}"
  button-ghost:
    backgroundColor: "rgba(11, 10, 34, .55)"
    textColor: "{colors.text-hi}"
    rounded: "{rounded.button}"
    height: "40px"
  rail-tile:
    backgroundColor: "{colors.tile}"
    rounded: "{rounded.card}"
    height: "42px"
  case-card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.card}"
---

# Design System: CS2 Clutch

**What this file is.** The product `DESIGN.md`, formed at stage 07 step 1 on 18 November 2026 by `/impeccable document` from the code of the two coloured screens that close stage 06, [Home v4](design/v4/index.html) and the [case screen v4](design/v4/case.html), with their states, read together with `design/_theme.css` (since step 3 `design/kit/kit.css`) and `DESIGN-artifacts.md`. It describes what the screens render, not what earlier drafts proposed. Brand decisions are not rewritten here: they are in `DESIGN-artifacts.md`, which stays the source, and every origin below is carried from it or from the comment beside the value in `design/_theme.css` as written.

**How it was read.** Twelve loads, measured on 18 November 2026 in Chromium: Home as a guest and signed in (`?account`), the case screen as a guest and signed in, and the outcome after an open with a big gain (`?account&land=k`) and with a loss (`?account&land=8`), each at 1440 and 375. On each load every stylesheet rule that matched an element was read for the variables it names, and every visible element outside the project sidebar was read for its computed type, colour, radius and shadow. The frontmatter holds the values the screens render; where that value is a literal in a block sheet rather than a variable, the prose says so.

**What the frontmatter is not.** The colour keys are the variable names of `design/kit/kit.css` without their `--color-` prefix, today the primitives of `design/system/tokens.css` (the file stands frozen in `design/v4/kit.css` since `D-275`). A colour written as a mix of two others (`--color-rail-icon-*`, the rarity plates) is not a primitive and is left to the tables. The typography roles are measured off the screens; only `--font-family` among them is a variable today, see "Typography".

**Visible place.** The section "Tokens" of `design/kit/kit.html`, built at step 3: the `:root` block live with the origin of each value beside it. Until then this file is read in the repository.

## Overview

**Creative North Star: "The Stage"**

The name is carried from direction 2, picked on 20 October 2026 (`D-187`), and confirmed for v4 by the founder on 18 November 2026 (`D-226`): the case is the hero, lit from above, and the open is the event the whole screen is built around. Everything else on a screen is either the stage, the act that starts the show, or the house lights that let a person read the numbers before they spend. Home is the lobby of that stage: an event banner that moves, the ways to play, the cases, the live drops passing overhead.

The register is inherited from the baseline (`D-18`, `D-181`): navy and near-black grounds, a hot pink for the act, gold for money, the seven-step rarity ladder. What is ours is the finish the founder asked for on 19 October 2026: rounded instead of sharp, depth instead of flat, things that move instead of static, and the rule that a glow or gradient earns its place by lighting the action or a rarity (`design/concept/docs/concept.md`, section 1). Density is high, the category's own: many figures, many small uppercase labels, cards in rows. Type is one family, Roboto, carried by weight 900 at scale rather than by a display face (`D-182` point 5, `D-183`).

**Key Characteristics:**
- Dark grounds in three steps of navy, `#060A1E` page, `#0F0E2B` card, `#0B0A22` tile, never a light surface.
- One family, Roboto, with 900 doing the work a display face would; most labels uppercase.
- The act is a deep pink, `#DF055C`, filled, with faint diagonal stripes and a sweep of light under the pointer.
- Money is a warm gold, `#FFC44D`, everywhere a price, a balance or a stake appears.
- Rarity is light: a ring, a hexagon, a plate in the rarity's colour, never a side stripe.
- Cards and buttons round at 12px; circles, pills and small chips take their own radii.

## Colors

A dark navy register with three loud accents, each owning one job: pink acts, gold counts money, blue informs; rarity owns its own ladder.

### Primary
- **Act Pink** (`button`): the fill of every filled button, the act that spends or starts. A deeper cut of the brand pink, picked by the founder on 4 November 2026 so a white 13px label holds 4.5:1 on its stripes.
- **Brand Pink** (`pink`): the brand's own pink, `D-185`. On v4 it is the colour of a text link, the counters in the footer, a selected state and the logo, not of a filled button.

### Secondary
- **Coin Gold** (`money`): every price, balance and stake, `D-209` update of 2 November 2026. The brand gold (`gold`) keeps the coin itself, a rail mark and the Daily tiers.
- **Signal Blue** (`blue`): secondary accent, links on blue grounds, a medium-risk mark, the lightning of a rare drop.
- **Fair Teal** (`fair`): the light end of the provably fair plate, "Every round", on Home and in the footer.

### Tertiary
- **Rarity ladder** (`rarity-1` to `rarity-6`, rarest first): the colour of an item's rarity, on its ring, its hexagon, its plate. `rarity-7`, the commonest, is declared and not rendered on these two screens.
- **Risk** (`risk-low`, `risk-mid`, `risk-high`): the bolts under a case. `risk-high` is rarity step 3, because the baseline's own violet fails 3:1.

### Neutral
- **Ground** (`ground`): the page. **Card** (`card`), **Card 2** (`card-2`), **Tile** (`tile`), **Mode** (`mode`): the surfaces, darkest under the most important. **Card hover** (`card-hover`) and **Raised** (`raised`) answer the pointer.
- **White** (`text-hi`): figures, names, headings, every label on a filled surface.
- **Mist** (`text-soft`, `#CECED4`): the body text of v4 and most secondary lines, 752 of the measured text runs against 140 for `text`; the body colour since `D-226`.
- **Grey** (`text`, `#9F9F9F`) and **Lavender Grey** (`text-muted`): body and meta in the rules carried from the grey screens; on v4 they are the minority.
- **Lines** (`line-soft`, `line`): a divider and the edge of a control at rest.

### Named Rules
**The One Job Rule.** Pink acts, gold counts, blue informs, rarity ranks. A colour does not take another's job: a price is never pink, an act is never gold.

**The Money Is Calm Rule.** Money is set in gold at weight 900 and never glows, pulses or animates; the energy belongs to the item and the act (attribute A3).

**The Rarity Is Light Rule.** Rarity reaches a card as a ring, a hexagon or a lit plate in its colour (`D-188`, `D-213`, `D-214`), and the coloured side border stays out (`D-189`).

### Tokens with their origin

Parent is one word: `атрибут A<n>` where `DESIGN-artifacts.md` names the attribute pair, `смак` for a founder pick recorded with the founder's words, `технічне рішення` for a value set by a rule (WCAG, performance, structure), and `наявний бренд` for a value inherited as it is from the baseline (`CLAUDE.md`, "Baseline"). The origin column is carried from `DESIGN-artifacts.md` or from the comment beside the value in `design/_theme.css`, shortened to its first clause and its decisions; the full text stays there.

**Grounds and surfaces.**

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--color-ground` | `#060A1E` | атрибут A3 | наявний бренд, baseline.md 5 |
| `--color-ticker` | `#020C17` | атрибут A1 | наявний бренд, baseline.md 5 |
| `--color-card` | `#0F0E2B` | атрибут A2 | наявний бренд, baseline.md 5 |
| `--color-card-2` | `#090827` | атрибут A2 | наявний бренд, baseline.md 5 |
| `--color-raised` | `#223660` | атрибут A1 | наявний бренд, baseline.md 5 |
| `--color-card-hover` | `#17144B` | наявний бренд | наявний бренд, deep walk of the baseline site on 20 Oct 2026, computed style, case-card:hover |
| `--color-tile` | `#0B0A22` | смак | рішення користувача, D-209, the side menu's tile marked OK by the founder on 4 Nov 2026 (origin read from the sheet header) |

**Accents and money.**

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--color-pink` | `#FB3F8A` | атрибут A3 | рішення користувача, D-185 |
| `--color-blue` | `#65A3FF` | атрибут A1 | наявний бренд, baseline.md 5 |
| `--color-gold` | `#FADA62` | атрибут A5 | наявний бренд, baseline.md 5 |
| `--color-money` | `#FFC44D` | смак | рішення користувача, D-209 update of 2 Nov 2026 |
| `--color-green` | `#33CC66` | атрибут A5 | наявний бренд, baseline.md 5 |
| `--color-mode-light` | `#7E2DC8` | наявний бренд | наявний бренд, deep walk of the baseline site on 20 Oct 2026, computed style |
| `--color-button` | `#DF055C` | технічне рішення | founder pick A of 4 Nov 2026 |
| `--color-button-hover` | `#E8156A` | смак | founder of 4 Nov 2026 |
| `--color-fair` | `#0B6A8C` | смак | рішення користувача, D-209 (Every round, footer I of 3 Nov 2026), D-215 |
| `--color-rail-icon-red` | `color-mix(in srgb, var(--color-rarity-2) 72%, var(--color-text-hi))` | смак | підібрано під характер, D-209, the side menu's icons |
| `--color-rail-icon-cyan` | `color-mix(in srgb, var(--color-blue) 70%, var(--color-text-hi))` | смак | підібрано під характер, D-209, the side menu's icons |

**Text and lines.**

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--color-text-hi` | `#FFFFFF` | атрибут A5 | наявний бренд, baseline.md 5 |
| `--color-text` | `#9F9F9F` | атрибут A5 | наявний бренд, D-186 |
| `--color-text-muted` | `#9E9DB1` | атрибут A3 | наявний бренд, D-186 |
| `--color-line-soft` | `#262950` | атрибут A2 | наявний бренд, baseline.md 13.2, the welcome dialog edge, D-191 |
| `--color-line` | `#353446` | атрибут A2 | наявний бренд, baseline.md 13.2, the rail toggle edge, D-191 |
| `--color-text-soft` | `#CECED4` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style, game-preview__description |
| `--color-skull-off` | `#272D3F` | наявний бренд | наявний бренд, founder screenshots of 20 Oct 2026, pixel, the dark skulls under a case |

**Rarity and risk.**

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--color-rarity-1` | `#F6C915` | атрибут A4 | наявний бренд, baseline.md 13.4 |
| `--color-rarity-2` | `#D1273E` | атрибут A4 | наявний бренд, baseline.md 13.4 |
| `--color-rarity-3` | `#D22BCE` | атрибут A4 | наявний бренд, baseline.md 13.4 |
| `--color-rarity-4` | `#6B42B9` | атрибут A4 | наявний бренд, baseline.md 13.4 |
| `--color-rarity-5` | `#3955E8` | атрибут A4 | наявний бренд, baseline.md 13.4 |
| `--color-rarity-6` | `#305F8D` | атрибут A4 | наявний бренд, baseline.md 13.4 |
| `--color-risk-low` | `#33CC66` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style, risk-level__skull |
| `--color-risk-mid` | `#65A3FF` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style, risk-level__skull |
| `--color-risk-high` | `#D22BCE` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style drew #7E2DC8, 2.89:1 |
| `--color-plate-r2-a` | `var(--color-rarity-2)` | **none** | stage 06 critique of 10 Nov 2026, row 15, D-215 |
| `--color-plate-r2-b` | `#7A0F22` | **none** | stage 06 critique of 10 Nov 2026, row 15, D-215 |
| `--color-plate-r4-a` | `var(--color-rarity-4)` | **none** | stage 06 critique of 10 Nov 2026, row 15, D-215 |
| `--color-plate-r4-b` | `#2E1A63` | **none** | stage 06 critique of 10 Nov 2026, row 15, D-215 |

**Gradients.**

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--gradient-mode-cases` | `linear-gradient(120deg, var(--color-pink), #8E2BC9)` | смак | comp A, founder pick |
| `--gradient-mode-battles` | `linear-gradient(120deg, var(--color-rarity-5), #1B2A8F)` | смак | comp A, founder pick |
| `--gradient-mode-showdowns` | `linear-gradient(120deg, var(--color-rarity-2), #7A0F22)` | смак | comp A, founder pick |
| `--gradient-mode-upgrade` | `linear-gradient(120deg, #9E6905, #B4400F)` | технічне рішення | stage 06 critique of 10 Nov 2026, row 6 |
| `--gradient-panel` | `linear-gradient(180deg, #120F33, #0B0A22 60%, #08071C)` | смак | founder, D-209 |
| `--gradient-stripes` | `repeating-linear-gradient(135deg, rgba(255, 255, 255, .09) 0 8px,  ...` | смак | comp A and C, founder pick |
| `--gradient-button-stripes` | `repeating-linear-gradient(135deg, rgba(255, 255, 255, .1) 0 14px,  ...` | смак | рішення користувача, D-209 update of 2 Nov 2026, buttons.css (origin read from the sheet header) |
| `--gradient-button-sheen` | `linear-gradient(105deg, transparent 42%, rgba(255, 255, 255, .26)  ...` | смак | рішення користувача, D-209 update of 4 Nov 2026, buttons-lab.html (origin read from the sheet header) |


The four plate rows marked **none** take their origin from a critique row that moved them into variables, not from a pair or a pick that chose their hue; they are on the candidate list in "Open". The plates for tiers 1, 3 and 5 are built by name in `case-blocks.js` and were not drawn on the twelve loads; they are under "Not on these two screens".

### The levels, the roles and the state tokens

Stage 08 split the one flat list into levels in `design/system/tokens.css`, the source; the tables above are the colour part of its first level, each value with its origin carried as it was recorded.

- **Primitive, 515.** Every raw value with its origin: colour 157, shadow 96, gradient 68, size 57, icon 42, motion 28, space 15, tracking 14, blur 12, radius 8, shape 8, filter 8, font 2. The 21 that no product file read left at the close (`D-279`); their values stay recorded in `DESIGN-artifacts.md`. The pictures live beside it in `design/system/art.css`.
- **Semantic, 132 roles**, each a `var()` of a primitive with its readers counted, its parent and its contrast, in both themes: ink `--text-*` 29, fill `--bg-*` 66, line `--line-*` 18, depth `--depth-*` 19. A role is named by the surface it paints; `-on-plate` marks the same job on a plate that keeps its colour.
- **State tokens**, made with the first component that wears the state, in both themes: `--bg-hover`, `--bg-active`, `--line-focus` (`D-263`), then `--line-act`, `--line-lit`, `--line-control`, `--bg-toggle-hover`, `--line-focus-on-plate` and its pair `--line-focus-on-plate-pair` (`D-286`). The ring is drawn on `:focus-visible` only.
- **Component tokens, 47**, where a component needs a value no role holds, each in both themes (the Button's eight since `D-263`, `--item-card-wash` since `D-272`, the drops of `D-273`).
- **What a component reads:** colour only through a role or its own token, geometry, type and motion straight from the primitives. A colour read by one block only stays a primitive that block reads, its own picture (`D-278`); one read by two blocks becomes a role (`--bg-price-plate`, the price's plate and the sign in dialog's proof lines).

### Two themes: the contrast of every role

The product is dark and ships dark only (`D-276`, Q7): the light theme is the system's stress test, kept in `tokens.css` so that a role doing two jobs shows, not a theme a person picks. It overrides the semantic level only (`D-258`), and since stage 08 step 7 (`D-271`) every role with a contrast job holds its threshold in both, but the two dark rarity steps the founder kept at `D-262` (Q3). Measured as `design/kit/color.html` computes it live from `design/system/tokens.css`: each role against the grounds it can stand on (page, card, tile in each theme), its worst case shown; read on 28 November 2026. Roles on a plate that keeps its colour, depth and grounds have no row: their ink is measured on them, at their component.

| Role | Paints | Dark | Light | Threshold |
|---|---|---|---|---|
| `--text-hi` | ink | 18.78:1 on the card | 16.36:1 on the tile | 4.5:1 |
| `--text-body` | ink | 11.99:1 on the card | 9.15:1 on the tile | 4.5:1 |
| `--text-base` | ink | 7.10:1 on the card | 5.28:1 on the tile | 4.5:1 |
| `--text-meta` | ink | 7.08:1 on the card | 5.62:1 on the tile | 4.5:1 |
| `--text-lead` | ink | 15.21:1 on the card | 11.92:1 on the tile | 4.5:1 |
| `--text-link` | ink | 5.53:1 on the card | 4.91:1 on the tile | 4.5:1 |
| `--text-money` | ink | 11.86:1 on the card | 5.58:1 on the tile | 4.5:1 |
| `--text-up` | ink | 10.89:1 on the card | 5.51:1 on the tile | 4.5:1 |
| `--text-match` | ink | 8.92:1 on the card | 5.51:1 on the tile | 4.5:1 |
| `--text-error` | ink | 5.83:1 on the card | 5.68:1 on the tile | 4.5:1 |
| `--text-risk-low` | ink | 8.92:1 on the card | 5.51:1 on the tile | 3:1 |
| `--text-risk-mid` | ink | 7.37:1 on the card | 4.81:1 on the tile | 3:1 |
| `--text-risk-high` | ink | 4.45:1 on the card | 3.52:1 on the tile | 3:1 |
| `--text-risk-off` | ink | 1.37:1 on the card | 1.37:1 on the tile |  |
| `--bg-act` | fill | 3.99:1 on the tile | 4.06:1 on the tile | 3:1 |
| `--bg-lit` | fill | 5.72:1 on the tile | 4.06:1 on the tile | 3:1 |
| `--bg-match` | fill | 9.22:1 on the tile | 3.24:1 on the tile | 3:1 |
| `--bg-mark` | fill | 19.43:1 on the tile | 16.36:1 on the tile | 3:1 |
| `--bg-rarity-1` | fill | 12.29:1 on the tile | 3.91:1 on the tile | 3:1 |
| `--bg-rarity-2` | fill | 3.77:1 on the tile | 4.30:1 on the tile | 3:1 |
| `--bg-rarity-3` | fill | 4.61:1 on the tile | 3.52:1 on the tile | 3:1 |
| `--bg-rarity-4` | fill | 2.87:1 on the tile | 5.64:1 on the tile | 3:1 |
| `--bg-rarity-4-lit` | fill | 4.71:1 on the tile | 3.44:1 on the tile | 3:1 |
| `--bg-rarity-5` | fill | 3.37:1 on the tile | 4.81:1 on the tile | 3:1 |
| `--bg-rarity-5-lit` | fill | 4.51:1 on the tile | 3.59:1 on the tile | 3:1 |
| `--bg-rarity-6` | fill | 2.91:1 on the tile | 5.56:1 on the tile | 3:1 |
| `--bg-rarity-7` | fill | 14.31:1 on the tile | 3.52:1 on the tile | 3:1 |
| `--line-soft` | line | 1.40:1 on the tile | 1.18:1 on the tile |  |
| `--line-error` | line | 6.03:1 on the tile | 5.68:1 on the tile | 3:1 |
| `--line-focus` | line | 19.43:1 on the tile | 16.36:1 on the tile | 3:1 |
| `--line-act` | line | 3.99:1 on the tile | 4.06:1 on the tile | 3:1 |
| `--line-lit` | line | 5.72:1 on the tile | 4.91:1 on the tile | 3:1 |
| `--line-control` | line | 7.32:1 on the tile | 5.62:1 on the tile | 3:1 |


## Typography

**Display Font:** Roboto (with sans-serif)
**Body Font:** Roboto (with sans-serif)
**Label/Mono Font:** Roboto for labels; a monospace stack only for the server seed hash, a technical string.

**Character:** One family in four weights, 400, 500, 700 and 900, with 900 carrying the game feel at scale the way a display face would (`D-182` point 5, `D-183` point 4). Most labels and every heading are uppercase with a little air between the letters.

### Hierarchy

Measured on the screens at 1440, with the 375 value after the slash where it changes.

- **Display** (900, 46px / 30px, line 1, uppercase, +0.01em): the case's name on the case screen. Home's own h1, the SEO line, runs 28px / 24.9px.
- **Figure** (900, 44.44px / 38px, line 1, -0.01em): the published figures before spending, tested RTP, median time to Steam, the round's figures; white, or gold where the figure is money.
- **Headline** (900, 20px, line 1.4, uppercase): a section heading, "Ways to play", "Best drops", "What is in this case". Three other heading sizes stand beside it today: 26px / 21px for the prose sections and the FAQ, 22.2px / 20px for "Before you spend", 36px / 28px for "Daily cases".
- **Title** (900, 15px to 16px, line 1.15 to 1.2): a skin's name, a case's name on its tile (16px, uppercase, +0.04em), a mode's name (20px, uppercase).
- **Price** (900, gold): 20px on a case tile, 18px and 16.4px in the tables, 12px in a row.
- **Body** (400, 15px to 16px, line 1.55 to 1.6, `text-soft`): prose, answers, the line under a block.
- **Label** (700 or 900, 10px to 13px, uppercase, +0.06em to +0.1em): a weapon's name over its skin, a counter's caption, a small button.

### Named Rules
**The Weight Carries It Rule.** Hierarchy is made by weight 900 and by uppercase, not by a second family. No display face enters (`D-182` point 5).

**The type is not yet a scale.** Read as it is: the two screens render 35 distinct font sizes, from 9px to 46px, several of them fluid. In the 24 block sheets of v4, 342 `font-size` declarations are literal pixels and 12 name a variable; the five steps of direction 2, `--size-xs` to `--size-xl`, 13, 15, 18, 24 and 40 (`D-187`), and the baseline's sizes of `D-192` reach these screens only through the rules carried from the grey screens. So the hierarchy above is a reading of the code, not a set of tokens. Bringing it to a scale changes values, which is a founder decision per value (`CLAUDE.md`, "Values migrate"), and it is named in "Open". Weight 800 appeared too, 208 measured runs on the chance and change figures in the case tables; `D-226` moved them to 900, so the screens now render the four weights of `DESIGN-artifacts.md` section 4 and no other.

**Type.**

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--size-xl` | `40px` | атрибут A3 A4 | рішення користувача, D-187 |
| `--size-l` | `24px` | атрибут A2 | рішення користувача, D-187 |
| `--size-m` | `18px` | атрибут A4 | рішення користувача, D-187 |
| `--size-s` | `15px` | атрибут A5 | рішення користувача, D-187 |
| `--size-xs` | `13px` | атрибут A3 | рішення користувача, D-187 |
| `--font-family` | `Roboto, sans-serif` | атрибут A2 | наявний бренд, baseline.md 5, D-182 |
| `--size-unit` | `11px` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style, banner-timer__countdown-unit |
| `--size-chip` | `12px` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style, small-button |
| `--size-label` | `14px` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style, case-card__name |
| `--size-text` | `16px` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style, game-preview__name |
| `--size-title` | `20px` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style, header__title, case-card__price |
| `--size-stat` | `30px` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style, statistic-score |
| `--size-micro` | `9px` | наявний бренд | наявний бренд, deep walk of the baseline site on 20 Oct 2026, computed style |

**The key beside a chance, a price or a limit is 11px**, `--size-unit`, in every form of the Key-value line (`D-278`, Q3): odds and cost must read where money is spent (principle 3). It was 9px and 10px until stage 08 step 9; badges stay at 10px.


## Layout

A full height left rail and a header that starts at its edge, the baseline's two carriers (`CLAUDE.md`, "Information architecture"); a bottom bar on a phone. The rail is 250px open and 70px closed, the header 64px, the content column 1298px at 1440, prose no wider than 68ch, no target smaller than 44px. The event banner stands 440px high from 900px up (`--size-banner-v4`); a live drop tile is 104px wide, 86px under 600px (`--size-drop-v4`). Each of those two jobs also has direction 2's value declared, 340px and 92px, which the v4 rule overrides on screen; one of each pair goes at step 3 (`D-224`).

**Breakpoints.** Two points since stage 10, named by what changes, not by a device; the whole of it is in "Adaptive" below. Before stage 10 the sheets wrote three bands, under 600px, 600 to 899px and 900px up, with single rules at 760, 1100, 1200 and 1360px (the census of `design/kit/docs/responsive.md`, part A).

**Rhythm.** The seven steps of `--space-1` to `--space-7`, 4, 8, 12, 16, 24, 32 and 56px, reach the screens through the carried rules; the v4 block sheets mostly write their padding and gaps as literals.

**Space.**

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--space-1` | `4px` | смак | підібрано під характер, from the gaps The stage drew, D-187 |
| `--space-2` | `8px` | смак | підібрано під характер, from the gaps The stage drew, D-187 |
| `--space-3` | `12px` | смак | підібрано під характер, from the gaps The stage drew, D-187 |
| `--space-4` | `16px` | смак | підібрано під характер, from the gaps The stage drew, D-187 |
| `--space-5` | `24px` | смак | підібрано під характер, from the gaps The stage drew, D-187 |
| `--space-6` | `32px` | смак | підібрано під характер, from the gaps The stage drew, D-187 |
| `--space-7` | `56px` | смак | підібрано під характер, from the gaps The stage drew, D-187 |

**Sizes of things.**

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--size-ticker` | `120px` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style, drops-live-feed |
| `--size-banner` | `340px` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style, banner-content |
| `--size-drop` | `92px` | наявний бренд | наявний бренд, deep walk of the baseline site on 20 Oct 2026, computed style |
| `--size-rail` | `250px` | наявний бренд | наявний бренд, baseline.md 13, the rail measured above 1440 |
| `--size-rail-collapsed` | `70px` | наявний бренд | наявний бренд, baseline.md 13, the rail measured at 1440 and below |
| `--size-header` | `64px` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, main-header, D-192, D-191 |
| `--size-content` | `1298px` | наявний бренд | наявний бренд, deep walk of the baseline site on 20 Oct 2026, D-194 |
| `--size-bar` | `64px` | смак | рішення користувача, D-191, an icon over a 13px label |
| `--size-measure` | `68ch` | технічне рішення | структура, wireframes/_wf.css, stage 04 |
| `--size-tap` | `44px` | технічне рішення | структура, wireframes/_wf.css, stage 04 |
| `--size-banner-v4` | `440px` | смак | рішення користувача, D-209, D-224 |
| `--size-drop-v4` | `104px` | смак | рішення користувача, D-209, D-224 |
| `--size-tile` | `42px` | смак | рішення користувача, D-209, the side menu's tile marked OK by the founder on 4 Nov 2026 (origin read from the sheet header) |
| `--size-button-l` | `52px` | смак | рішення користувача, D-209 update of 2 Nov 2026, buttons.css (origin read from the sheet header) |
| `--size-button-m` | `40px` | смак | рішення користувача, D-209 update of 2 Nov 2026, buttons.css, the medium button (origin read from the sheet header) |
| `--size-button-s` | `32px` | смак | рішення користувача, D-209 update of 2 Nov 2026, buttons.css, the small button (origin read from the sheet header) |


## Adaptive

One layout that breathes, not a phone, a tablet and a desktop version. Stage 10 (`D-287` to `D-296`); the source is `design/kit/docs/responsive.md`, the stand `design/kit/responsive.html`.

**Two points, in rem, each named by what changes there.** `@media` cannot read `var()`, so each query writes the token's number; the token is the registry.

| Point | Value | What changes there | The audit row that gave it |
|---|---|---|---|
| `--bp-layer-float` | `37.5rem`, 600px | a layer (the Dialog) stops being a sheet from the bottom edge and floats as a card; the touch floors of the controls lift | part A: 61 of the 120 width conditions stood at 600; part B: the layer screens `2.1`, `2.2`, `2.4`, `6.2` and the layers of `4.1` and `5.1` |
| `--bp-shell-wide` | `56.25rem`, 900px | the rail stands beside the page instead of a drawer, the bottom bar goes, the header's menus stop being sheets | part A: 45 conditions, the shell switching there already; the navigation model of node `0.1` |

Rejected: 1200 (its 9 conditions became a fluid gutter and container thresholds), 760, 808, 1100 and 360 (strays, now containers). A third point is a founder decision.

**The ladder of three ways, in this order.** Fluid first: percentages, `minmax()`, `auto-fit`, `flex-wrap`, `clamp()`, needing no rule. Then a container: a component measures its place with `@container`, at a threshold in rem listed in `responsive.md`, "Container thresholds", never a token. A point last, only for the shell and the layers, which measure the window. A screen's own file holds no width `@media`.

**Type.** The scale is in rem, and since `D-297` so is every size a `font-size` reads, the components' own included. No text of ours is under 11px or at a half pixel; the Badge's 10px is the one named exception (`D-209`, `D-278`). Two steps are fluid on their place, `--size-page-title` (26 to 40px) and `--size-block-title` (20 to 26px), `clamp()` on `cqi` with a rem addend so zoom reaches them; at 360 the scale is the one of stage 08. Small sizes that switch with a compact component's form are the founder's named exceptions, 45 declarations listed in `responsive.md` (`D-296`).

**Measure.** `--size-measure: 68ch` holds prose; the Note line and the case's notes carry it since `D-295`. The product column stops at `--container-page`, 97.5rem.

**The shell: form B, a vertical rail on the left,** derived from the navigation model, not chosen for looks: nine rows is past what a header holds, the header carries no destination (`D-19`, `D-21`), and the carrier really changes at 900. Under 900 the rail is a closed drawer and a bottom bar holds Home and Cases; from 900 the rail is a column with its own toggle; the page's side gutter is fluid, 32 to 56px. One carrier of navigation at any width, the hidden one out of the Tab order.

**No new behaviour at width** (`D-294`): no split view; a screen that seems to want one is an IA change.

**Width tokens have no theme pair:** geometry does not change with the theme.

## Elevation & Depth

A hybrid: depth comes first from three dark surfaces stepped against the page, then from one soft drop shadow under a card, and light appears on demand. At rest a filled button has no glow; under the pointer or on keyboard focus a band of light sweeps across it once and its pink glow comes up (founder, 4 November 2026). A rarity lights its own ring or hexagon. The stage under the case is lit from above.

### Shadow Vocabulary
- **Card lift** (`box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .05), 0 10px 22px rgba(3, 3, 16, .45)`): the most common shadow on the screens, 366 measured runs; written as a literal in `case-body.css` and `case-stage.css`, its hairline half is `--shadow-tile-edge`.
- **Tile hairline** (`--shadow-tile-edge`): the rail tile's edge, white at 5 %.
- **Button glow** (`--shadow-button`): the filled button under the pointer, in the act pink.
- **Panel** (`--shadow-panel`): a dialog, a menu, the drawer.

59 distinct shadows render in all; the four above are the ones with a job named. The rest are literals in the block sheets, many of them a rarity's own light.

In the light theme the eight drops under a surface (the depth roles of a card, its hover, the shell, the fair plate, a money plate, a mode card, a large avatar and a menu) keep their colour, offsets and blur at about a third of the dark alpha, since a navy drop at its dark alpha draws a grey halo on paper; the drops under art and the glows keep their value (`D-272`). The Outcome card's and the Case head's drops follow the same rule through a component token each (`D-273`).

### Named Rules
**The Glow On Demand Rule.** Nothing glows at rest except a rarity. A button glows under the pointer or on focus, and stops.

**Depth and light.**

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--shadow-panel` | `0 24px 48px -24px rgba(0, 0, 0, .7)` | атрибут A1 | рішення користувача, D-191 |
| `--blur-mode` | `40px` | наявний бренд | наявний бренд, deep walk of the baseline site on 20 Oct 2026, computed style |
| `--shadow-button` | `0 4px 14px rgba(223, 5, 92, .32)` | смак | рішення користувача, D-209 update of 4 Nov 2026, buttons-lab.html (origin read from the sheet header) |
| `--shadow-tile-edge` | `inset 0 0 0 1px rgba(255, 255, 255, .05)` | смак | рішення користувача, D-209, the side menu's tile marked OK by the founder on 4 Nov 2026 (origin read from the sheet header) |


## Shapes

Rounded and soft at the corner, sharp nowhere. Cards, banners, tiles and buttons take one corner, 12px (`--radius-card`, `--radius-button`, `D-209`, `D-218`); a circle is a control or an avatar; a pill is a chip. The silhouettes that are ours: the dashed hexagon behind a live drop, after the baseline's (`--shape-hex-*`), and the ring a rare mark's current runs round (`--shape-ring-mask`).

**Read as it is, the corners are not yet one family.** 17 distinct radii render: 12px (566 runs), 16px (456), 14px (395), 6px (308), 50 % (236), 18px (136), then 8, 2, 4, 10, 999, 3, 5, 20, 9, 1 and 7px. In the block sheets 199 `border-radius` declarations are literal pixels against about 30 that name a variable; 16px reaches the screens through the carried rules on `--radius-m`. Named in "Open".

**Shape.**

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--radius-s` | `8px` | атрибут A2 | наявний бренд, baseline.md 13.2 |
| `--radius-m` | `16px` | атрибут A2 | наявний бренд, baseline.md 13.2 |
| `--radius-l` | `24px` | атрибут A2 | рішення користувача, D-186 |
| `--radius-pill` | `999px` | атрибут A2 A3 | наявний бренд, baseline.md 13.2 |
| `--size-edge` | `2px` | наявний бренд | наявний бренд, baseline walk of 20 Oct 2026, computed style, rose-button border |
| `--radius-card` | `12px` | смак | рішення користувача, D-209 |
| `--radius-tile` | `var(--radius-card)` | смак | рішення користувача, D-209 |
| `--radius-button` | `12px` | смак | рішення користувача, D-209 update of 2 Nov 2026, D-218 (origin read from the sheet header) |


## Motion

Every movement has a job: response (a press is heard), connection (where a thing came from), status (a wait runs), or emotion (the reveal). Motion with none is cut.

- **Three durations.** `--dur-fast` 200ms, an answer to the pointer or a press; `--dur-base` 300ms, a change inside a component; `--dur-slow` 400ms, a surface arriving. Their origins are in `design/kit/docs/motion.md`, "The registry of durations".
- **Three curves.** `--ease-standard` for a change in place, `--ease-enter` for what arrives, `--ease-exit` for what leaves. A small bounce, `--motion-ease-pop`, belongs to pictures under the pointer only.
- **Named exceptions keep their own lengths:** the case's opening, How this case works, the event banner, a rare drop landing and the loops. The whole list: `motion.md`, "Named exceptions".
- **A refusal does not shake,** save a missed tick, which nudges its row once.
- **Move only `transform`, `translate`, `scale`, `rotate` and `opacity`.** Never `width`, `height`, `top`, `left`, `margin` or `padding`: they lay out the page on every frame. A shadow or a filter only on the one element under the pointer. No `transition: all`, no `will-change` left on.
- **Less motion is a duty.** One block in `tokens.css` puts the durations at 1ms and the distances at 0, so a component that reads the tokens obeys by itself. A loop or a length of its own needs its own rule, `animation: none`. The state still appears.
- **Between screens nothing moves.** A state a press brings fades in where it stands.

## Components

### Buttons
- **Shape:** one corner for the family, 12px (`--radius-button`).
- **Sizes:** large 52px, medium 40px, small 32px (`--size-button-l`, `-m`, `-s`), labels 16, 13 and 12px, weight 900, uppercase.
- **Primary:** one per state, the act pink `#DF055C` filled, faint diagonal stripes over it (`--gradient-button-stripes`), white label.
- **Hover / Focus:** the fill lightens to `#E8156A`, a band of light crosses it once (`--gradient-button-sheen`) and the glow comes up (`--shadow-button`); nothing moves. Keyboard focus adds a 2px white outline 2px out.
- **Ghost:** the dark tile at 55 % with a 2px pink edge inside; under the pointer the pink fills at 20 %.
- **Disabled:** soft text on a pale wash at 14 % with a 1px hairline.
- **The 44px press:** an S button carries a 44px press area it does not draw; where a row is a toolbar for the thumb the floor is declared, `.button--tap` at every width (the catalogue's bar) and `.button--s-tap` on a phone (chips, a drawer's head). Declared at stage 07 step 6 (`D-252`), where they had been rules written from the row.
- **Measured exceptions:** the case screen's act renders 56px high at 1440 and 52px at 375, and on a phone the Daily panel's Open button renders 36px and its guest Sign in 44px; all three are set by a stronger selector on the block, not by a size of the family. They are carried to step 6.

### Cards and tiles
- **Case card:** the cover art floats with no plate, the case name 16px 900 uppercase, the price in gold 20px 900, the risk bolts under it.
- **Skin card:** the skin on a ring in its rarity colour (`D-213`, the W7 card), name and weapon, the price in gold.
- **Rail tile:** 42px, `--color-tile`, 12px corner, a white hairline; the current row carries a gold edge.
- **Live drop:** the skin on the dashed hexagon, lit by its rarity ring (`--shape-feed-ring`), 104px wide.

### Navigation
- **Rail:** the logo, the destinations, the eight later ways to play as rows marked Not launched yet, the sound and language controls, the social row; icons animate their own short story on hover.
- **Header:** money as two gold figures in a plate, balance and value of items held, and Add funds beside them, a ghost button with a green 5 % badge since `D-226`, so the money stays calm; then the account.
- **Bottom bar on a phone:** Home and Cases, an icon over a 12px label.

### Signature: the stage and the open
The case on its lit stage, the reel that runs under a pointer (row M of `D-213`), the count and the act in the stage's foot, and the outcome that lands the prize and prints the net on a gain only (`D-221`).

### Icons and art
Icons are masks in the colour of the text around them, Solar Bold plus drawn marks (`DESIGN-artifacts.md` section 7 and section 10, `D-193`); the style is chosen in step 2's control census (`D-222`). 36 of the 40 declared icons render on the twelve loads, and 16 of the 24 `--art-*` pictures. Skins are the real Steam images, never generated (`D-183`); banner, case and mode art is ours, generated by Codex.

**Motion.**

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--motion-drift` | `26s` | смак | підібрано під характер, D-194 |
| `--motion-sway` | `9s` | смак | підібрано під характер, D-194 |
| `--motion-snow` | `14s` | смак | підібрано під характер, D-194 |
| `--motion-ease-pop` | `cubic-bezier(.34, 1.56, .64, 1)` | смак | підібрано під характер, design principle 2 |

**Masks and outlines.**

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--shape-hex-fill` | `SVG mask, data URI` | наявний бренд | наявний бренд, deep walk of the baseline site on 20 Oct 2026, computed style |
| `--shape-hex-inner` | `SVG mask, data URI` | смак | рішення користувача, D-209, founder of 31 Oct 2026 |
| `--shape-feed-ring` | `SVG mask, data URI` | технічне рішення | технічне рішення, the performance pass of 10 Nov 2026, D-214 (origin read from the sheet header) |
| `--shape-ring-mask` | `SVG mask, data URI` | смак | рішення користувача, D-214, rare-mark.css, founder of 10 Nov 2026 (origin read from the sheet header) |
| `--shape-hex-glow` | `SVG mask, data URI` | технічне рішення | технічне рішення, the performance pass of 10 Nov 2026, D-214 (origin read from the sheet header) |

## Do's and Don'ts

### Do:
- **Do** fill an act with `--color-button`, and only one per state: Sign in for a guest, Open on a case, Sell on the outcome (`D-226`). Every other button is the ghost.
- **Do** set every price, balance and stake in `--color-money`, weight 900.
- **Do** carry rarity as light in the rarity's own colour: a ring, a hexagon, a lit plate.
- **Do** round cards, tiles and buttons at 12px.
- **Do** keep one family, Roboto, and make hierarchy with weight 900 and uppercase.
- **Do** let a glow appear on demand, under the pointer or on focus, except a rarity's.
- **Do** keep the diagonal stripes to the act and the tile beside a section heading (`D-226`).

### Don't:
- **Don't** draw a coloured side border on a card (`D-189`).
- **Don't** generate a skin (`D-183`); a skin is the real item.
- **Don't** put the logo in the header (`CLAUDE.md`, "Baseline").
- **Don't** give a limit, a balance or a visit a streak, a status or a score (`CLAUDE.md`, "Product substance", the compliance paragraph).
- **Don't** add a glow or a gradient with no job: it lights the act or a rarity, or it goes (`concept.md` section 1, the slop test).
- **Don't** make a card or a panel glass (`concept.md` section 1, point 1). The one exception is a small plate that carries text over moving art, which may blur what is behind it: the Live drops pill, the event countdown, the Not launched yet plate (`D-226`).

## Contribution to the system

New enters the system before any screen wears it. A component arrives as its file, its page, its record in the stand's registry, its row in the inventory and its import in its level's group; a composition that stands on three grey screens arrives as a pattern; a value arrives as a token at its level; a rule of use arrives as a row with its source and a constraint on each component's page. A screen draws nothing the system does not hold. The addresses are in `design/kit/docs/architecture.md`, "Contribution to the system" (`D-284`).

**A state is a token, with its value in both themes at once.** It is made with the first component that wears it (`D-263`) and measured where it is drawn.

| Token | What it paints | Dark | Light | Measured, dark / light | Threshold |
|---|---|---|---|---|---|
| `--bg-hover` | the ground of a row or tile under the pointer | `#0F0E2B` | `#E8EAF4` | the label on it, `--text-hi`: 18.78:1 / 16.36:1 | 4.5:1 |
| `--bg-active` | the ground while pressed | `#17144B` | `#E2E5F1` | the label on it: 16.96:1 / 15.62:1 | 4.5:1 |
| `--bg-toggle-hover` | the burger tile under the pointer | `#241F58` | `#D5D8E8` | the label on it: 14.87:1 / 13.85:1 | 4.5:1 |
| `--line-focus` | the keyboard ring, on `:focus-visible` only | `#FFFFFF` | `#060A1E` | on the tile: 19.43:1 / 16.36:1 | 3:1 |
| `--line-focus-on-plate` | the ring on a plate that keeps its colour in both themes | `#FFFFFF` | `#FFFFFF` | at the lightest pixel under the ring: Proof block 5.22:1, Bottom bar 19.67:1, Footer 18.50:1 in both; Money strip 2.90:1 / 1.11:1, Feed tile 1.43:1 / 1.05:1, Ticker 19.63:1 / 1.28:1, so on those three it is two-tone since `D-286`, row below | 3:1 |
| `--line-focus-on-plate-pair` | the navy band either side of the plate ring where the ring crosses grounds both light and dark: the Ticker, the Money strip, the Feed tile's back face | `#060A1E` | `#060A1E` | against the white ring it bands: 19.6:1 in both; so at every point one band holds at least 4.4:1 (the square root of 19.6) against any ground | 3:1 |
| `--line-act` | a ghost act's edge, a box or radio under the pointer | `#DF055C` | `#DF055C` | on the tile: 3.99:1 / 4.06:1 | 3:1 |
| `--line-lit` | a lit edge: the pressed Favourite, the ring inside a field | `#FB3F8A` | `#C8004F` | on the tile: 5.72:1 / 4.91:1 | 3:1 |
| `--line-control` | a choice at rest: an unticked box, an unchosen radio | `#9E9DB1` | `#5A5974` | on the tile: 7.32:1 / 5.62:1 | 3:1 |

A hover or pressed ground differs from the ground it stands on by only 1.0 to 1.4:1. The state does not rely on that difference: the pointer is already on the element, and the keyboard's state is the ring. The plate ring's three blocks under 3:1 were closed at stage 09 step 6 (`D-286`): no single colour held, because each ring crosses a light and a dark ground at once (the Ticker's chip and the paper around it, the Feed tile's gold face and the page), so the ring became white between two navy bands.

## Not on these two screens

**Updated after publication, 19 November 2026, `D-229`.** This list was read from twelve loads and missed what a rarity, a hover or a risk draws: 21 of its rows are reached by v4's own sheets and scripts and stay in the kit; the other 12 left it with direction 2's art for `design/archive/theme-d2.css`. `DESIGN-artifacts.md` section 16 names each.

Declared in `design/kit/kit.css` (moved from `design/_theme.css` at step 3) and not reached by any rule or inline style on the twelve loads. They move to `design/kit/kit.css` byte for byte at step 3 like every other value; this file does not describe them as the language of the screens. Most are direction 2's language that v4 replaced: the 56px button and its glow, the 2px rarity line, the blue light mixes of the lit stage. Some wait for a screen that has their job: `--color-field-edge` for a field, `--color-risk-extreme` for a case that carries it, the tier 1, 3 and 5 plates for a round of those tiers.

| Token | Value | Parent | Origin, as recorded |
|---|---|---|---|
| `--color-scrim` | `rgba(6, 10, 30, .72)` | атрибут A3 | структура, wireframes/_wf.css, stage 04 drew it black at 66 % |
| `--color-rare-fire` | `#FF5A2E` | смак | підібрано під характер, D-209 rare drops of 1 Nov 2026 |
| `--color-rare-zap` | `#8FD3FF` | смак | підібрано під характер, D-209 rare drops of 1 Nov 2026 |
| `--color-rarity-7` | `#DDDDDD` | атрибут A4 | наявний бренд, baseline.md 13.4 |
| `--color-risk-extreme` | `#FF4D3D` | смак | founder of 2 Nov 2026 in case-tiles.css, D-209 |
| `--color-plate-r1-a` | `#9E6905` | **none** | stage 06 critique of 10 Nov 2026, row 15, D-215 |
| `--color-plate-r1-b` | `#B4400F` | **none** | stage 06 critique of 10 Nov 2026, row 15, D-215 |
| `--color-plate-r5-b` | `#1B2A8F` | **none** | stage 06 critique of 10 Nov 2026, row 15, D-215 |
| `--size-action-label` | `20px` | атрибут A3 | рішення користувача, D-187 |
| `--size-rarity-line` | `2px` | атрибут A4 | рішення користувача, D-190, D-59 |
| `--size-action` | `56px` | атрибут A2 A3 | рішення користувача, D-187 |
| `--shadow-action` | `0 8px 36px rgba(251, 63, 138, .45)` | атрибут A3 | рішення користувача, D-187 |
| `--shadow-glow` | `0 0 12px` | атрибут A4 | рішення користувача, D-187 |
| `--mix-rarity-tint` | `18%` | атрибут A4 | рішення користувача, D-188 |
| `--mix-rarity-pad` | `42%` | атрибут A4 | рішення користувача, D-188 |
| `--shadow-item` | `0 4px 12px rgba(0, 0, 0, .5)` | атрибут A1 | наявний бренд, baseline.md 13.2, the support button, D-191 |
| `--mix-light-beam` | `24%` | атрибут A3 | рішення користувача, D-188 |
| `--mix-light-soft` | `12%` | атрибут A1 | рішення користувача, D-188 |
| `--mix-light-pad` | `55%` | атрибут A3 | рішення користувача, D-188 |
| `--motion-rail-icon` | `.95s` | смак | підібрано під характер, design principle 2, D-209 |
| `--motion-ease-rail-icon` | `cubic-bezier(.3, .7, .3, 1)` | смак | підібрано під характер, D-209 |
| `--shape-hex` | `SVG mask, data URI` | наявний бренд | наявний бренд, founder screenshots of 20 Oct 2026, pixel, the ticker drop |

Four icons, `--icon-close`, `--icon-mute`, `--icon-google` and `--icon-crown`, and eight pictures, `--art-banner` and the seven of the Daily panel's earlier build, `--art-daily-bg`, `--art-daily-rings`, `--art-daily-1` to `-5`, are not drawn either. The first three icons sit in a dialog and a toggle that the loads did not open.

## Open

Named here, decided elsewhere. Each is a value or a pair a later step settles with the founder; nothing in this file pretends it is settled.

1. **The type scale.** 35 rendered sizes, 342 literal declarations; brought to a scale at step 3 by a founder decision per value.
2. **The corner family and the buttons.** 17 rendered radii, and three buttons off the family's heights; brought onto one ladder at step 3, value by value with the founder (`D-226`, row A1).
3. **Two pairs.** `--size-banner` / `-v4` and `--size-drop` / `-v4`, one of each goes at step 3 (`D-224`).
4. **Values with no token.** The block sheets hold 970 colour literals and 371 local variables. Two colours stand out because they carry a meaning: the up green `#35E08A` and the down red `#FF5C7A` of the change figures and the net. They keep their values and become `--color-up` and `--color-down` at step 3 (`D-226`). Step 3's extract lists every new variable it needs for a decision and changes no value.
5. **Origins to check.** The 19 values whose origin was read from a sheet's header rather than from the value (`DESIGN-artifacts.md` section 11): 13 are marked in the tables above, the other six are icons and masks this file does not tabulate, listed in that section. And the four plate rows with no parent.
6. **Where the screens part from the concept.** Decided on 18 November 2026, `D-226`: every attribute stands and the screens move to it, the blur on a text plate stays as a named exception, the stripes have a rule. `concept.md` section 3.2 holds the attribute by attribute reading.

## Sources

- `design/concept/docs/concept.md`: the founder's taste, the attributes A1 to A5, the logo, the plate, the layout record.
- `design/concept/docs/references.md`: the techniques S1 to S4, C1, C2, R1, R2.
- `DESIGN-artifacts.md`: the brand decisions and the origin of every value, the source this file carries from.
- `design/system/tokens.css`: the values, each with its origin beside it, primitive and semantic since stage 08; it was `design/_theme.css` until stage 07 step 3 and `design/kit/kit.css` until stage 08 step 8, frozen since in `design/v4/kit.css` for three labs (`D-275`).
- `design/v4/index.html` and `design/v4/case.html` with their block sheets: the code this file was read from.
