# Node 0.8. Live drop ticker

## As it is now

30 December 2026. The live drops: a strip of wins, each a link to a round that can be checked (node `0.8`). Parents: Social Job 2 and Related Job 1, row `A3`; design principle 2 for the rare drop.

### Where it stands

Under the header, across the page's column. Under 900 px the case screen, and the layers drawn over it, put it after the content instead. Pages without it: Responsible play, the sign in pages other than the dialog, the system pages, `deposit-ceiling-reached.html`. On the stand: `design/kit/ticker.html`.

### What stands on the screen

1. **A label, Live drops,** with its Pause control.
2. **One row of tiles,** newest first: weapon, skin, picture, rarity colour, a mode mark.
3. **The back of a tile:** the case and the winner. A bot is marked as one; a bot or a hidden profile is text, not a link.

No value, multiplier or crowd figure. A drop with a chance of 5 % or less in its case carries a mark, stronger from 2.5 % down and again from 1 % down. A rare drop arrives with an effect, its chance printed large. The drops are samples; a new one arrives at the front at an uneven pace, and the row moves only then.

### Acts

| Act | What it does | When it refuses |
|---|---|---|
| Pause, Resume | Stops and restarts arrivals | Never |
| Press a tile | The round's public page | Never |
| Press the case on the back | That case's screen | Never |
| Press a winner's name | Their public profile | A bot or a hidden profile has no link |

The back turns under a pointer or when the keyboard reaches its links (`D-177`). A turned tile covers the round's link, so a mouse reaches the case and the player; a touch always reaches the round. Spoken, a tile is its case, item, rarity and winner, a rare one too (`D-364`).

### States

| State | What is particular | Page |
|---|---|---|
| Running | New drops arrive | `index.html` |
| Paused by the control | Says Resume; tiles stay linked | `index.html` |
| Less motion | Starts paused; nothing slides or flashes | `index.html` |
| Pointed at, holding focus, or in a hidden tab | No arrival | `index.html` |
| A case is being opened | Stands still from the press on Open until the outcome is left (`D-364`) | `case.html?account` |

Tiles cut off by the strip's end are not keyboard stops. With a pointer, the Pause control shows on hover and focus; on touch and while paused it is always there.

### Ways in and out

- **In:** it is part of the page.
- **Out:** public result `7.1`, case screen `3.3`, public profile `7.3`.

### Rules it keeps

- **A strip, never a table:** no sorting, no tabs, no ranking.
- **Every tile opens its own round** (`D-140`).
- **It never stands on a limits page.**
- **In the product an event is never repeated to fill the row.** The prototype repeats its samples to reach the strip's end (`D-359`).

### Open

- **No page draws an empty feed, a feed that stopped updating, or too few drops to move.** The node asks for all three, with a minimum of eight tiles; for the build.
- **How long a silent feed waits before it is called stale:** with the feed.
- **Make me anonymous on the strip:** `behaviour.md` has the name leave the live drops. The sample strip never names the account, so no page shows it; for the build.

---

**Below is the record, to 30 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** component. **Group:** `global`. **Scope:** MVP. **Cluster:** 0, global shell.

**Purpose.** A continuous strip of real wins, ~~on two surfaces only~~ **on every page that does not refuse it on its own parent, `D-59` and `D-77`, section 3.3**, where every tile is a link to a checkable object. It is the product's evidence that drops actually happen, and it is the one component whose whole value dies the moment anything in it is invented.

**Jobs served.** Social Job 2, `jtbd.md` Section 3, be part of a platform that feels alive. Also Related Job 1 before login, arrive with enough confidence to try. **Parent class:** job, by row `A3`, which `cjm-to-be.md` marks **job only, no barrier** in its own priority cell and whose success signal is `[?]` because no isolated measurement of it exists.

**Used by: every page, since `D-59` of 21 August 2026.** It was `1.0` and `3.3`, then `1.0` alone after `D-31` cut it from the case screen, and it is now global.

**`D-59` also answers the question this node has carried open since 19 August**, which was: **a component with one consumer is a component, or it is that screen's block.** It has every consumer. It is a component, and it belongs to the shell rather than to any screen.

**Not a page.** It renders inside the shell and has no destination of its own. **The tile body lands on `7.1`**, and since `D-59` two elements inside it have destinations of their own, section 0.5.

---

**Baseline row, `0.8`, written on 29 September 2026 in the second pass of round 13, `D-131`.** The node had none, and the rule in `CLAUDE.md` asks every node for one.

| What the live product does | What we keep | What we change, and why |
|---|---|---|
| A strip under the header, full bleed, **no label**, about 14 tiles at 1440, moving on its own | The strip, its place under the header on every page, a tile per real win | **A label, "Live drops", and a Pause control with a text name**, section 2: content that moves on its own needs a way to stop it, and the pause is also the reduced motion answer. **The tile count follows the width**: the strip starts at the rail's edge, so at 1440 it holds about ~~six~~ **eight, full bleed since `D-176`**, and it scrolls rather than shrinking tiles to fit fourteen |

---

## Amended 4 November 2026 by `D-209`. A rare drop, drawn on v4's Home

**Why.** The founder, 1 November 2026: "хочу сделать, чтобы иногда падала типа дорогой дроп, что-то очень крутое с крутой анимацией", then the tiers by the chance the skin dropped with, "для дропов скинов которые падают с вероятностью 1-5% показывать с молнией, а очень редкие ... ниже чем 0.1 процент ... плазму", then "да отлично давай их на хоум пейдж". The rare drop has been live on `design/v4/index.html` since that day, explored on `design/v4/rare-drops.html`, and this node did not describe it. **This amendment writes down what the strip already does on v4. The screen does not change.**

**Baseline row for this amendment**, against `walk8_home_1440_4nov.png`.

| The live product | What we keep | What we change, and why |
|---|---|---|
| Every tile on the strip has the same plate in the capture of 4 November 2026. Whether a rare drop is drawn differently when it arrives is in no dated capture, `[?]` | **The tile, its size, its arrival at the front and its one destination, `7.1`** | **A drop from a low chance arrives with an effect, by tier**, below. It keeps its neighbours' height and every rule of section 5 |

**What a rare drop is.** The tier is read from **the item's published chance in the case it came from**, the figure the case screen already prints, `0.11`. Above 5 % a drop is ordinary.

| Tier | Chance | What the tile does |
|---|---|---|
| **Lightning** | 1 % to 5 % | Discharges crawl along the frame and fork, about one in five a strong strike that throws light into the card |
| **Golden orbit** | 0.1 % to 1 % | A gold comet with a fading tail rides the card's own frame line, a fainter one opposite, rays turning behind the skin. **The founder's pick for this tier on Home; the ice rift stays on the exploration page only** |
| **Plasma** | under 0.1 % | Plasma burns inside the card, sparks rise and fade, the frame lights from the foot like an equalizer, and a crown sits cut by the lower right corner |

**How it arrives.** As every drop does, at the front, `D-178`. When the arrival ends it lands with a hit, a flash and a wave, the two tiles after it are shoved aside for 650 ms, and it stays lit while the strip carries it. **One rare tile burns at a time**: when the next lands, the one before calms to its lit frame and its effects are removed. **The chance is printed on the card**, large in its upper left corner behind the hexagon. **No effect reaches more than 8 px off its card.** While the page is at its top a live rare card stands over the sticky header, and goes back under it once the page scrolls.

**Parent.** The node's own, Social Job 2 by row `A3`, plus **design principle 2**, `CLAUDE.md`, "Animation amplifies the reveal, signals outcomes, keeps the platform alive": the effect signals how rare the outcome was. **Class:** job, plus a design principle.

**Four rules of this node the rare drop has to keep, printed so the next stage cannot read the demonstration as the product.**

1. **The pace on v4 is a demonstration, not the product.** `design/v4/rare.js` runs ordinary drops in runs, holds a breath of 2.6 to 3.5 s, then lets a rare one keep the strip for 4.2 to 5.4 s, and the same three rare ones take turns, all samples, `D-124`. **In the product a drop arrives when its round settles. Nothing is held back, delayed, spaced or repeated to make a rare one land harder**: that would be a manufactured moment, the thing section 2 refuses for a backlog and rule 5.2 refuses for a loop.
2. **The chance is not a value, rule 5.3.** It is the item's published chance, read from the same declaration as the case's drop table, so one figure is never printed twice in two wordings. **No price, no multiplier, no crowd figure joins it on the tile.**
3. **The pause and reduced motion, section 2.** Held, hovered or focused, nothing arrives, rare or not. With `prefers-reduced-motion` the strip starts held, `rare.css` stops every animation on a rare tile and `rare-fx.js` draws its effects still. **Measured on v4's Home on 4 November 2026 with reduced motion set: the strip starts held, `is-held`, and in 12 s no tile arrived, rare or not, 12 tiles before and after.** That a rare tile already on screen stays still was read from the code, not measured.
4. **Rarity in words, rule 5.5, and a checkable object, rule 5.4. Both broken on v4's rare tiles, measured on 4 November 2026.** The chance and the crown are `aria-hidden`, and the rare tile's accessible name reads "Warsteel, AK-47 Gold Arabesque, won by a player": **no tier word, no winner**, where an ordinary tile beside it reads "Coldfront, USP-S Kill Confirmed, Restricted, won by mira_cs". The three rare rows in `rare.js` carry no round, so `wireframes/_nav.js` finds no tier and no winner for them, and the tile links to `result.html` with no round at all. **A finding, not fixed here**: the rows need rounds of their own, and the wireframe's `ROUNDS` is frozen. Whether a rare drop also says it was rare in words is open, section 7.

**Not in the frozen wireframe.** `wireframes/_nav.js` gained two optional hooks on the strip and nothing else: `WF_FEED_PACE` says what arrives next and when, `WF_FEED_ARRIVED` is told of each tile placed. A grey page declares neither and keeps a sample arrival every 3 s.

**Costs, printed.** **Rule 5.1 calls a top drops tab survivorship by construction**, and a rare drop made louder than the common ones leans the same way: the strip still shows every drop, but it shouts only the lucky ones. Measured on 1 November 2026 in headless Chrome after three rare drops, 245 ms of main thread work a second against 198 with them off, `D-209`; a real browser's figures are not measured. The thresholds, 5 %, 1 % and 0.1 %, are the founder's and have no source in research.

---

## Amended 19 October 2026 by `D-178`. A new drop arrives at the front

**Why.** The founder, on the strip: it does not scroll, it grows; a new drop comes in from above at the front and moves everything along by one, so the motion carries over to the visual stage as it is meant.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| New drops arrive at the front and push the row along, by the founder's account; the motion is in no dated capture, `[?]` | **The strip, its direction to the right since 21 August 2026, a tile per win** | **No drift: a tile opens its slot at the front, the row moves one place and the tile drops in from above.** Nothing arrives while held, hovered or focused, section 2. Each event is drawn once, rule 5.2, where the loop drew it twice. The 3s between arrivals and the 700ms motion are samples, `D-124`, for stage 11 |

**Measured.** Measured on Home at 1440: before an arrival the first three tiles stand at x 284, 420 and 556; after it the same three places hold the new tile, then the two that were first, so the row moved one place, 136px. Mid arrival the new tile is 91px wide, transparent and 83px above its place. Arrivals in 3.3s while hovered: 0. In 6.5s while held: 0. In 3.3s with focus inside: 0. After resume: 1. With reduced motion the strip starts held and nothing arrives. At 360 the strip reaches 24 tiles and stays there. 134 pages at 375 and 1440: 0 errors, no horizontal scroll, 12 tiles on every load that has the strip.

Found while measuring and fixed: since D-177 the tiles' mode icons sat at z-index 2, the same as the corner tab, so at 360 a tile's icon covered the Pause control. The tab is raised to 3.

**Fixed the same day, D-179, on the founder's look at it:** the first tile sat flush at the rail's seam, under the rail toggle, and now stands 24px off the edge at 900 and up, 16px below; and while an arriving tile opened its slot its names wrapped in the narrow box, the tile grew 14px, the row stretched with it and the page under the strip jumped, measured 100.5 to 114.3px on the case screen. The arriving tile now keeps its full width inside, and a tile's names hold one line each, cut with an ellipsis. Measured after: the band stays 100.5px and the content under it does not move through two arrivals at 1440, 1024 and 360; the first tile starts 9px clear of the toggle.

**The cost.** On a touch screen nothing holds the strip before the first touch, so a tap in the 700ms of an arrival can land on the tile that just moved into that place. The drift had the same exposure all the time; this has it for 700ms every 3s.

---

## Amended 18 October 2026 by `D-177`. The back opens the case and the player

**Why.** The founder, on the turned tile: the click goes to the case, and the small row with the player goes to that player's profile.

**Baseline row for this amendment**, against `founder_ticker_hover_18oct.png`.

| The live product | What we keep | What we change, and why |
|---|---|---|
| A turned tile showing the source and the winner's avatar; where a click on it lands is not in the capture, `[?]` | **The back of `D-176`** | **Two links cover it: the case to `3.3`, the player row to `7.3`**, 24px tall because it sits flush against the case target. A bot or a hidden profile is text, `A3`, `D-93` |

**Measured on Home at 1440:** a pointer on the turned tile's art lands on the case link, at its foot on the player link; the tile is 84px and the back does not overflow; Tab runs tile, case, player, and the back turns over on the second.

**The cost.** Section 1 field 7 says the tile lands on `7.1`. **With a mouse that is no longer true from the strip**, because the turned tile covers itself; it stays true by keyboard and by touch. The round is one click further, from the player's card.

---

## Amended 18 October 2026 by `D-176`. Full width, a corner tab, and a tile that turns over

**Why.** The founder, on the strip: run it the screen's whole width, put "Live drops" in the right corner over it on a backing, and show the pause only on hover; on the tile, show on hover where it dropped from, the case or later the mode, and the player, as the baseline does.

**Baseline row for this amendment**, against `research/screens/baseline/founder_ticker_hover_18oct.png`, the founder's capture of 18 October 2026, and `baseline.md` section 3.

| The live product | What we keep | What we change, and why |
|---|---|---|
| A full bleed strip with no label. On hover a tile turns over: the source's art with the skin over it, the source named under it, CASE BATTLE, and the winner's avatar in the corner | **The full bleed and the turn over in place**: the case art, the case name, the winner's avatar and name, a bot labelled, `A3` | **The label stays, as a tab over the top right corner**, and the pause sits in it, shown on hover, on focus and while held, and always on a screen with no hover, section 2. ~~**The back of the tile holds no target**: the tile lands on `7.1` on every input~~ **Two targets since `D-177`** |

**Measured on Home before and after:**

| Window | Strip before | Strip after | Band height |
|---|---|---|---|
| 360 | 328px, 2.4 tiles | 360px, 2.6 tiles | **143 to 101px**, one row |
| 1024 | 738px, 5.4 tiles | 945px, 6.9 tiles | 101px |
| 1440 | 934px, 6.9 tiles | 1141px, 8.4 tiles | 101px |
| 1920 | 1061px, 7.8 tiles | 1465px, 10.8 tiles | 101px |

**What it reverses.** `D-59`'s hover layer sat under the tile, and the strip's clip ends where the tile does: measured, the layer opened at 156px under a clip ending at 153px. **It was never seen, and a keyboard focused its two links invisibly.** Section 0.5.4's two inner targets go with it, and the route section 0.5.4 already gave for touch becomes the route for every input: the case and the winner are links on `7.1`. `D-156`'s one linked name is reached from `7.1` block 6.

**Swept:** 134 pages at a 375 and a 1440 window, 0 script errors, no horizontal scroll, the tab flush with the band's corner on all 120 pages that carry the strip.

---

## Amended 4 October 2026 by `D-162`. The feed's rounds carry their winners' seeds

**Why.** Round 17 found every feed round on the account's client seed, with nonces above the account's own.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Live drops with a public round each | Twelve sample rounds | **Each feed round has its own client seed and nonce**, and a feed round from a case with a table lands in that case's row |

---

## Amended 4 October 2026 by `D-156`. A winner's name links only where a profile is drawn

**Why.** Round 16 found every winner's name opening nightjar_cs's public profile, and the feed's AWP sharing its key with the account's own AWP roll.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Winner names in the ticker | Names, the bot label, a hidden profile as text | **Only the account's own name is a link**, because one public profile is drawn; another winner's name is text until their page exists, the treatment a hidden profile already gets. **The feed's AWP is its own round**, `fawp` |

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** The strip is on every page that does not refuse it on its own parent; the opt-out register is recounted, 0.3 has seven pages and the total is thirteen.

---

## Amended 30 September 2026 by `D-140`. Every tile opens its own round

**Why.** Round 15 of the critique found all twelve tiles linking to one round, the AK's, and the tile's accessible name carrying weapon and skin only, against section 5's source, weapon, skin, rarity, winner.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A tile per win, opening that win | Target 1 lands on `7.1` | **Each tile opens the round it shows.** A tile from Ironbound reads its wear, rarity, value and ticket range from that case's drop table on `3.3`; the others carry their own. **The accessible name is source, weapon, skin, rarity and winner**, and a bot says so. The Vulcan was listed from Ironbound, whose table does not hold it, and is now a Warsteel drop |

**Samples, `D-124`, marked here:** the eleven feed rounds other than the AK, their wear, rarity, value, ticket and the minutes before now they are dated; for the four other cases, values 15.10, 23.90, 1.90, 6.80, 38.20, 52.40, 3.60 and 1.40 coins; and the winners' names, kestrel, quill and ghostline (the two bots), mira_cs and duskrunner (the two hidden profiles), vandal88, frostbyte, okapi, lynx_cs, saltyfox and emberjay, with the AK carrying the account's own sample name, nightjar_cs.

---

## Amended 29 September 2026 by `D-136`. The pause keeps its word

**Why.** Round 14 of the critique found section 2's persistence and section 6's still target unimplemented, and the control reading Pause over a strip reduced motion had already stopped.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A strip that moves, with no pause | The strip | **The pause lasts the session**, **starts paused under reduced motion and says Resume**, and **the strip holds while the pointer or focus is on it**, so the hover layer's two links are not a moving target. On legal and support the strip sits under the header, `D-126` |

---

## 0.5 Amended 21 August 2026 by `D-59`. Every page, and two more destinations inside the tile

**Founder decision.** The live feed goes on every page, the item image leads the tile, the source becomes an icon, and a hover layer carries the case and the winner with a destination each.

### 0.5.1 It was not a new element and it is worth saying so first

**The founder asked for it as something to add to the IA. It has been in the IA since the detail layer**, as this node, with eight fields and a tile that already leads with the image, `D-31`. **What is new is the placement and two destinations**, and everything below is written as an amendment to a node rather than as a node.

### 0.5.2 Placement: this reverses `D-31` item 6, and it settles more than it reverses

| | Before | Now |
|---|---|---|
| Where | `1.0` only, after `D-31` cut it from `3.3` | **Every page** |
| What carries Social Job 2 on `3.3` | The `Last drops` row, "a narrower answer and it is recorded as narrower", `D-31` | **The feed carries it again**, and `Last drops` stays: one is about this case, the other about the platform |
| The open question | A component with one consumer | **Closed. It is a component of the shell** |

**`D-31`'s reason for cutting it was that the case screen carried too much**, and that reason is still true about the case screen. **What changes it is the surface the feed now sits on:** a shell strip that is the same on every page is read once and then becomes furniture, while a block inside a screen competes with that screen every time. **This node does not get to declare that for free.** Stage 04 draws it and measures what it costs the first screen at 360, and if it costs the case screen its commit block above the fold, that measurement outranks this paragraph.

### 0.5.3 The tile, amended

**Always visible, in this order:**

1. **The item image**, largest. Field 8, unchanged, and the founder's own ordering: a skin is recognised by its finish before it is recognised by its name.
2. **Weapon and skin name**, under it. Fields 2 and 3, unchanged.
3. **The source, as an icon.** Field 1, and section 0 of this node fixed what that field carries: **the case in round 1, because a label reading the same word on every tile is the dead item defect.** `D-59` splits it: **the icon carries the mode and the case moves into the hover layer.**

**And the cost of that split is printed rather than absorbed: round 1 ships one mode, so the mode icon is a constant.** It is the same glyph on every tile, on every page, forever, until a second mode arrives. **A constant is not information.** It is drawn because the founder wants the carrier standing before the second mode arrives, which is a legitimate reason and is not the same as the carrier earning its space. **Stage 04 measures it against the tile's own height and reports.**

**On hover, in this order:**

4. **The case**, image first and its name under it. This is where field 1's round 1 content went.
5. **The winner's avatar.** Field 5, "the winner, as the account chooses to appear", and an avatar is a way of appearing. **Row `A3` is unchanged and binds it: no invented names, and any bot present labelled as one.** An avatar does not exempt a tile from that, and a stock avatar over an invented account is `A3` broken with a picture on top.

### 0.5.4 Three destinations in one tile, and only one of them survives a finger

**Field 7 said every tile lands on `7.1`**, `D-20`. It still does, and two elements inside it now have their own:

| Target | Goes to | Why it is not the tile's own destination |
|---|---|---|
| **The tile body** | `7.1`, the shared result | Unchanged. **It is the checkable object**, which is the whole reason this component exists |
| **The case**, ~~in the hover layer~~ **on the back of the tile, `D-176`** | ~~`3.3`~~ ~~no target in the strip~~ **`3.3`, from the back, `D-177`** | The feed is evidence that drops happen; the case is how a person acts on it |
| **The avatar and the name**, ~~in the hover layer~~ **on the back of the tile, `D-176`** | ~~**`7.3`, the public profile**, since `D-90`, 23 August 2026.~~ ~~No target in the strip~~ **`7.3`, from the player row on the back, `D-177`; a bot or a hidden profile is text** **Only where there is an account behind the name:** a bot is labelled and never linked | Section 0.5.5 |

**Hover does not exist on a touch screen, and this node does not pretend otherwise.** On touch the tile has **exactly one destination, `7.1`**, and both other objects are on `7.1`, one tap further. **Nothing in this component is reachable only by hover**, which is the rule that keeps the two input models from being two products.

**A nested target inside a link is not a link inside a link.** The tile is a container with three targets, not an anchor wrapping two more, and stage 04 builds it that way or the markup is invalid before it is inaccessible.

### 0.5.5 The public profile had no node, and the debt closed on 23 August 2026

**`D-59` gave the avatar a destination the map did not hold.** `5.10` Profile is the account's own view of itself, `D-36`, and a public profile of another player is a different surface with different rules: what it shows, what an account can hide, and whether it exists at all before `A3`'s labelling requirement is enforceable. **It was carried as debt rather than invented here**, which is the same treatment `sitemap.md` gives the out-of-product notification channel, and until it existed the destination was `[?]` and stage 04 drew the target without a route, marked.

**Closed by `D-90`, 23 August 2026. The destination is `7.3`.** The founder built the page, over `7.1` block 6's refusal, which is kept with its reason on that node rather than amended into agreement. **So the mark comes off every tile of every page**, because a mark left standing after its subject is fixed is the next false statement.

**One of the three questions above is still not answered and it is not answered here either:** whether an account can hide the page. `7.3` renders that absence as a sentence and the owner is the founder. The tile does not read it and does not need to: **if the page is ever hideable, the link resolves into `7.3`'s own no-page-to-show state, `player-gone.html`**, which is drawn.

**A bot does not get a link, and that is row `A3` rather than a convenience.** `A3` requires any bot present to be labelled as one, and **a bot has nothing this page could hold**: no account behind it, no record of what it won, no round anyone can recompute. So the avatar and the name are a link **only where there is an account behind them**, and on a labelled bot tile they are text. **A link to an empty page is the dead item defect with a person's name on it**, and `7.3`'s own section on this leaves open whether a labelled bot is the final answer.

---

## 0.6 Amended 24 August 2026 by `D-93`. Target 3 has a third rendering, and it carries no badge

**Founder decision, 24 August 2026.** A person can hide their public profile, so **the winner's name in a tile has three renderings and not two.**

| The winner | Renders as |
|---|---|
| An account with a visible profile | Name, linked to `7.3` |
| An account that has hidden it | **Name, not linked** |
| A bot | Name, **labelled `bot`**, not linked, row `A3` |

**Hiding changes the link and nothing else.** Field 5 of row `A3` is the winner as the account chooses to appear, and choosing not to have a public page is one of the ways of appearing. The name stays, because taking it out is `5.11`'s other row and that one is still open.

**It carries no badge, and that is the whole point.** A `hidden` mark in the strip would publish the very fact the setting exists to withhold, and it would tell a stranger which accounts have something worth looking at. **The bot label is required by `A3` and is a different obligation:** a bot has to be disclosed, a person's choice does not.

**So two of the three renderings look identical in the strip** and only the link differs. That is deliberate: the tile is not the place a person learns anything about another account's settings.

---

## 0. What this node adds to its own row in the map, and why

`sitemap.md` describes `0.8` as a continuous tile strip with a source mode label, weapon and skin, a rarity tint, and a destination on every tile. **Three things are added here, and they are listed before the specification rather than discovered inside it**, which is the treatment `blocks.md` section 11 uses for the same class of change.

| Addition | Where it comes from | Why it is not a quiet edit |
|---|---|---|
| **A pause control** | `blocks.md` section 2, taken from Key-Drop's ticker. Parents: row `A3`, and design principle 2, motion serves emotion, since a strip that cannot be stopped serves neither | It is also the `prefers-reduced-motion` answer, so **one control carries two parents** rather than the product shipping two mechanisms for one state. Section 2 |
| **The winner, as the account chooses to appear** | Entity 14 in `sitemap.md` lists the winning account as a part, and row `A3` regulates it directly: no invented names, and any bot present labelled as one | The map's INCLUDES line names the item and not the person. **A feed of items with no people is a stock ticker**, and Social Job 2 is about people. The rejected alternative is kept in section 1 with its real merit |
| **The source field carries the case name in round 1** | The baseline's tile carries a source mode label such as "Case Battle", `baseline.md` section 3. **Round 1 ships one mode** | A label reading the same word on every tile is the dead item defect `CLAUDE.md` names. The carrier is inherited and filled with a live item: the case. When a second mode arrives the same field carries the mode. **Split by `D-59`, section 0.5.3: the icon carries the mode, a constant in round 1 with its cost printed, and the case moves into the hover layer** |

---

## 1. The tile

| # | Field | Object | Parent | Class |
|---|---|---|---|---|
| 1 | **Source**, ~~the case in round 1~~ **a mode icon on the tile and the case in the hover layer, `D-59`** | Live drop event | Social Job 2, and Related Job 1: "drops actually happen" is not a claim until a person can see which case produced one | job |
| 2 | **Weapon name** | Skin | Main Job, `jtbd.md` Section 1 | job |
| 3 | **Skin name** | Skin | Main Job | job |
| 4 | **Rarity treatment** | Skin | Row `E3`, and `blocks.md` section 10, the seven tier ladder walked live. The same slot as `0.6`, carrying the same `[?]` | job |
| 5 | **The winner, as they choose to appear** | Live drop event | Row `A3`, **no invented names**, carried from `aarrr.md` Referral | job |
| 6 | **Bot label, where a bot is present** | Live drop event | Row `A3` verbatim: any bot present in it labelled as one | job |
| 7 | **The destination** | Shared result | `D-20`, which approved `7.1`, and `sitemap.md`: every tile lands on `7.1` | constraint, founder decision |
| 8 | **The item image** | Skin | Main Job, `jtbd.md` Section 1, the same parent fields 2 and 3 carry: a skin is recognised by its finish before it is recognised by its name, and the strip is looked at rather than read. **Added 18 August 2026 by stage 04**, which section 7 named as this question's owner | job |

**Field 5 was the one real fork on this node, and the loser is kept.** The alternative was a feed with **no names at all**, and its merit is genuine: a feed that carries no names cannot carry invented ones, so the pain `A3` exists to prevent becomes structurally impossible rather than policed. It was not taken because Social Job 2 is "real activity from real players", and a nameless strip answers a narrower question than the job asks. **It is the fallback if the labelling requirement in `A3` cannot be enforced at the data layer**, and that is a real risk rather than a rhetorical one: `baseline.md` section 3 records that the bot name problem was not visible in the tiles sampled during the baseline walk, and marks that `[?]` because one sample proves nothing about a live feed's distribution.

**No timestamp on the tile, and the reason is not space.** `0.11` rule 2 requires an as-of on anything that moves, and the strip satisfies it at the strip level: it is a real-time figure in `0.11` section 6, so lag is a wrong answer and staleness is a degraded state rather than an old number. **The moment travels with the event to `7.1`**, where it is printed beside the round proof. A clock on a 92px tile would be an as-of on the tile rather than on the claim.

---

## 2. The pause control, which is also the reduced-motion answer

**One control, one state, one behaviour, two parents.** This is the whole point of the section: the product does not ship a pause button and a separate accessibility path that happen to do the same thing.

| Question | Answer |
|---|---|
| **Where** | ~~On the strip, always visible,~~ **In the tab over the strip's top right corner, shown on hover, on focus and while held, and always on a screen with no hover, `D-176`;** reachable by keyboard, with a text label rather than an icon alone |
| **Initial state** | **The system preference decides it.** Where `prefers-reduced-motion` is set, the strip starts paused, every time, and nothing on the site silently overrides that |
| **What paused means** | The strip stops moving. It stays **fully readable and fully linked**: every visible tile keeps its destination. New events do not shove the strip while it is paused |
| **What resuming means** | It resumes from the current feed. **It never replays a backlog**, because a burst of old wins arriving at once is a manufactured moment and `E2` is the rule against those |
| **Touching it pauses it** | A person cannot tap a target that is moving away from them, and the destination on every tile is the entire point of the component. Manual scroll pauses the motion and it resumes after |
| **Persistence** | For the session at minimum. Beyond the session is `[?]` and belongs to production |

**Pause is not a speed control, and the distinction is load bearing.** `blocks.md` section 4 refuses Hellcase's "fast mode" toggle, which shortens the reveal: same mechanism, opposite reason. **This control makes reading possible. It never makes anything faster, and it never touches the reveal.**

**And the strip is not a live region.** `0.11` section 9 states the rule with its reason: a live region that fires on every round is a denial of service to a screen reader. The strip is a list that updates silently, whose current contents are available on demand.

---

## 3. Placement, amended twice, and this section had recorded neither

**Every page, in the global shell, since `D-59` of 21 August 2026.** Section 0.5 is the amendment; this section is where the placement lives and it is written out here so that the two halves of this file give one answer.

### 3.0 What was found on 22 August 2026, `D-79`

**One placement, three readings, across two files that are the same node.**

| Where | What it said | How old |
|---|---|---|
| This section, in the markdown | "`1.0` Home and `3.3` Case screen. Nowhere else" | The placement from **before `D-31`**, two decisions behind |
| The same section on `ia/ticker.html` | "1.0 Home. Nowhere else since `D-31`" | **After `D-31`, before `D-59`**, one decision behind |
| Section 0.5 in both | Every page | Current |

**The page's own contents list carried both answers**, a section labelled "`D-59` every page" directly above a section labelled "Two surfaces", and neither reader of this node could tell which one bound them. **An amendment appended to the top of a file does not amend the file.** It adds a second answer, and from then on the file is a place where the reader picks.

### 3.1 The argument that was overruled, kept rather than deleted

`sitemap.md` gave the reason in cluster 0 and in the reconciliation with the chosen UX pattern: **a feed on every screen is wallpaper rather than context**, `ux-patterns.md` section 3, Pattern Selection. `D-31` applied the same reason to the case screen specifically, that it carried too much.

**Both are still true about a block inside a screen, and `D-59` answered them with a different object.** A shell strip identical on every page is read once and becomes furniture; a block inside a screen competes with that screen every time. **That argument was not allowed to win on its own:** stage 04 measured it at 360px and moved the strip below the content on the case screen, `sitemap.md` cluster 0, which is the measurement outranking the paragraph exactly as section 0.5 required.

**What is untouched by any of this:** Pattern E has **no screen of its own anywhere in the map**, which is the correct implementation of the pattern rather than an omission. A screen for the live feed would turn a layer into a place.

### 3.2 The baseline sentence is no longer a divergence, and that is the point of saying so

This section used to read: **the baseline puts it on every page walked**, 120px tall, directly under the header and above the hero, `baseline.md` section 3, **and that is the divergence**.

**There is no divergence left in the placement.** `D-59` converged on the baseline. What diverges now is one thing and it is smaller and it is named: **the strip sits after the content at 360px rather than under the header**, because under the header it pushed the case screen's act through the fold. **Narrowed since: Home, the shelf, legal and support declare `feedTop` and keep it under the header at every width, `D-126`, `D-127` and `D-136`, because none of them has an act on its first screen.** `CLAUDE.md` requires a divergence to be named out loud; it does not require one to be preserved after it has been decided away, and a sentence claiming a divergence that no longer exists is the same defect as an unnamed one.

### 3.3 Every page, and the register of what refuses it

**"Every page" is true of the shell and it is not true of every page, and until `D-79` this node said the first and never wrote the second.** Six pages already opted out in the built product and the component's own specification named none of them.

`D-77` fixed the rule after I took the strip off nine pages that had no reason to lose it: **a surface takes the feed off itself only on a parent written in that surface's own file, and the removal is registered here.** A wireframe cannot borrow another node's parent, and neither can this register.

| Surface | Its own parent for refusing | Pages |
|---|---|---|
| **`4.2` Ceiling reached** | Its forbidden list, written before this question arose: "no offer of any kind: no alternative funding route, no reminder when the period resets, no invitation to raise the ceiling". Twenty four other people's wins beside a deposit control that will not fire this period is an offer with a scroll on it. `D-74` | 1 |
| **`6.1` Responsible play**, all states | Its own refusal, which survived losing its citation: this is the page where a run of other people's wins would do harm rather than merely be noise. `D-75` | 5 |
| **`0.3` System pages**, all states | Its own sentence in section 2 of that node: a live feed of other people's wins beside our own failure is the tone this product does not have. `D-79` | ~~8~~ **7**, the seven pages the registry holds for `0.3` |
| **`0.10` Support and appeals** | **None, and that is why the strip is on it.** I removed it there with no parent and put it back the same day, `D-77`. The argument for removing it went to the founder as an open item rather than into the file | 0 |

~~**Fourteen pages of the built product refuse it and the rest carry it.**~~ **Thirteen pages of the built product refuse it and the rest carry it**, recounted in round 15 against the pages that declare the opt-out: one, five and seven. The exception is not a hole in `D-59`: the founder's decision was that the strip is furniture, and a page whose whole job is a boundary holding, a failure, or a refusal is the one place furniture reads as indifference. **What `D-79` fixes is that the count was invisible.** A component whose specification says "every page" while its renderer carries an opt-out flag is a component nobody can audit.

**On `3.3` the strip pauses itself for phases 2 and 3.** The reveal is the moment the whole product is built around, `E3`, and a second moving strip beside it competes for the same attention and can be read as a second outcome. Design principle 2: motion without an emotional or informational job gets cut, and during a reveal the strip has neither. It resumes when the person leaves the outcome. **Node `3.3` confirms the placement at step 6; this node states the behaviour.**

---

## 4. Five states

| State | What the strip shows | Route out |
|---|---|---|
| **Running** | ~~Tiles moving continuously~~ **Standing still; a new drop arrives at the front and pushes the row one place, `D-178`**, each tile a link. The normal case | `7.1`, from any tile |
| **Paused** | The same tiles, stopped, fully readable and fully linked. By the control, by the system preference, by a touch, or by phase 2 on `3.3` | `7.1`, and the control back to running |
| **Empty** | **The strip holds its space and says, in text, that no drops have landed yet**, with the route into the case grid on the same page. It does not collapse and it does not invent a tile | `3.1` from `1.0`, the drop table from `3.3` |
| **Degraded**, the feed is not updating | It **stops** and says the feed is not updating. The tiles already on screen stay readable and stay linked, because they are real settled events. `0.11` rule 6: a failed source is marked degraded, **never frozen at its last good value**, and a strip that keeps scrolling stale events is precisely a frozen value pretending to be live | `7.1` from the tiles that are there. The staleness threshold is `[?]` |
| **Too few to move** | Below the minimum tile count the strip is **a static row, not a loop**. See rule 5.2. The minimum is `[?]` | `7.1` from any tile |

**The empty state is taken from a competitor and the table around it is refused.** `blocks.md` section 2 records Clash.gg rendering its live feed as a sortable table with tabs, All, High Rollers and Lucky Wins, with columns Game, User, Amount, Multi and Payout, **and an explicit "NO BETS YET" empty state.** We take the empty state, section 5.1 refuses the rest.

---

## 5. Five rules that are not styling

### 5.1 It is a strip, never a table, and never sortable

`blocks.md` section 2: **a sortable ledger of other people's payouts is a leaderboard with a different name**, and `CLAUDE.md` puts leaderboards in `LATER` with a parent that is itself a hypothesis marked `[?]`. So no columns, no sort, no tabs, no "high rollers", no "lucky wins".

**The refusal is structural rather than aesthetic.** A tab called High Rollers is a claim about what is normal, made by selection. It is the same defect as Hellcase's "last 7 days top drop", which `blocks.md` section 4 calls survivorship by construction: the top drops of the week are not what happens.

### 5.2 The strip never repeats an event to fill space

A continuous loop built from four events looks like forty. **Below the minimum count the strip is a static row and says nothing about volume**, because a loop is a quantity claim made silently. This is the same proposition `A3` protects at the level of names, applied to counts. **Since `D-178` the strip draws each event once; the loop it replaced drew every event twice.**

### 5.3 No values, no multipliers, no crowd figures

**No price on a tile.** A moving strip of money figures is a payout board whether or not it has columns, and `0.11` rule 7 is explicit that a number is never a score. The value lives on `7.1`, on the `0.6` card, with its `F1` receipt and its moment, beside a round proof that makes it checkable.

**No multiplier.** Hellcase prints x38.8 on its top drop, `blocks.md` section 4. A multiplier is a ratio between two numbers neither of which is on the tile.

**No concurrency counter.** `blocks.md` section 2 leaves Key-Drop's and skin.club's "6,537 ONLINE": no parent, and a crowd figure is not a checkable number. It answers "are other people here", which is not the doubt `B1-1` records.

### 5.4 Every tile is a link to a checkable object, and that is the only route it offers

~~**One destination, `7.1`, and no second action anywhere on the tile.** No route into the case, no open control, no share control.~~ ~~**Since `D-59` the tile body goes to `7.1` and the hover layer adds two targets, the case to `3.3` and the winner to `7.3`, section 0.5.4; on touch the tile keeps exactly one destination, `7.1`.**~~ ~~**Since `D-176` the tile has one destination on every input, `7.1`; its back shows the case and the winner and holds no target.**~~ **Since `D-177` the back opens the case and the player; the tile lands on `7.1` by keyboard and by touch.** No open control and no share control. A ticker tile that opens a case turns social proof into a spend prompt, and the tile is not a place where cost is visible: **the case target lands on the case screen, where the cost is, rather than opening anything.**

**The destination changed and the change is the point.** The baseline links every tile to the winner's public profile at `/en/profile/<id>`, `baseline.md` section 3, and ~~no job in this repository requires a profile object at all~~ **a public profile now exists, `7.3`, by `D-90`, ~~and the winner's name in the hover layer reaches it, section 0.5.5~~ and `7.1` block 6 reaches it, `D-176`; the tile body does not**. `D-20` approved `7.1`, so the social proof surface now points at something a stranger can check rather than at a stranger's trophy shelf.

**And no proof inline.** `0.14` renders on `7.1`, which is where the tile lands. A truncated hash in a 92px tile is not evidence, it is a decoration shaped like evidence, and `0.14` section 0 is the rule against exactly that.

### 5.5 Rarity is a tint on the tile and a word in its accessible name

The tile is too small for a rarity label and too important to carry the tier in colour alone. **So the tint is the visible carrier and the accessible name carries the tier in words**, along with the weapon, the skin and the source. Colour alone never carries a state anywhere in this product, and here the resolution is the accessible name rather than an extra field.

The seven tier ladder and its unresolved `[?]` are in `0.6` section 2 and in `blocks.md` section 10. This node reads them and adds nothing.

---

## 6. The strip at 360px

The baseline runs 26 tiles of 92px at 1440px, `baseline.md` section 3. At 360px that is fewer than four tiles carrying four text fields each.

- **The strip scrolls inside its own container and never scrolls the page sideways.** It is the widest thing in the product and it is the first candidate for the defect the project bans outright.
- **The order of sacrifice is fixed here rather than left to a breakpoint.** Weapon and skin stay at every width, because the item is what makes the drop real. **Source and winner truncate first**, and both keep their full value in the accessible name.
- **The tile is the whole target and the target does not move while it is being aimed at.** Touch pauses the motion, section 2.
- **No horizontal scrollbar chrome is required to discover it.** A strip that only reveals itself on drag is a strip most people never read, and it already has a pause control that makes reading deliberate.
- **The accessible name is source, weapon, skin, rarity, winner.** In that order, because it is a sentence about an event: this case produced this item, at this tier, for this person.
- **Where a bot is labelled, the label is in the accessible name too.** `A3` is not satisfied by a visual marker alone.

---

## 7. What this node does not decide

| Open item | What is missing | Owner |
|---|---|---|
| **Whether the winner appears at all** | Section 1 converges on yes and keeps the no. **The decision reverses if `A3`'s bot labelling cannot be enforced at the data layer**, and `baseline.md` section 3 marks the current state of that question `[?]` | Founder, plus whoever owns the feed data |
| **The staleness threshold** | How long a silent feed stays running before it is degraded. `0.11` puts the strip in the real-time class, where any lag is a wrong answer, and gives no number | Production, with the feed |
| **Volume and rate** | How many events per minute a real feed produces at launch, which decides whether the empty state or the running state is the common one on day one | Founder, open question of fact |
| **Pause persistence beyond the session** | Section 2. A remembered preference is a setting. **This row used to read "this product has one settings surface, `6.1`" and that stopped being true on 20 August 2026**, when `D-36` put `5.11` Settings on the map: `6.1` is a boundary surface and never was the settings one. `5.11`'s round 1 contents are `[?]` by that decision's own words, **and this is one of the few concrete candidates for them** | Founder, with `5.11`. Then production |
| **The rarity treatment** | Seven tiers exist, one is conditional on the case, and whether the ladder is the game's own palette is `[?]`, `0.6` section 2 | Stage 06 |
| **Whether a rare drop says so in words**, `D-209` | The effect and the printed chance are visual only and `aria-hidden`; the accessible name carries the tier word, rule 5.5, but not that this drop was rare or its chance | Stage 07, with `0.11` for the chance |

### Answered by stage 04, 18 August 2026

**Two rows left the table above rather than being deleted from it**, because both were handed to a named owner and that owner has now drawn them. Both answers are measured on the etalon at 360px and 1440px, and both are recorded with their working in `wireframes/docs/screens.md` section 7.

| Open item | The answer | What measured it |
|---|---|---|
| **The minimum tile count**, rule 5.2 | **Eight.** Below eight the strip is a static row and says so | One row at 360px holds 3.9 tiles of 92px, so a loop needs two screenfuls of tiles before it can run without a visible gap. The etalon draws twelve, the first count that still reads as a feed at 1440px |
| **Whether the tile carries the item image** | **It does.** Field 8 above | The strip is read at a glance rather than read, and `baseline.md` section 3 runs artwork at exactly the 92 by 120 this component inherits, so legibility at that size is walked rather than assumed. Four text fields alone at 92px read as a list |

**Neither answer touches rule 5.4 or rule 5.5.** The tile still offers ~~exactly one destination and no second action~~ **one destination for its body, `7.1`, and two hover targets since `D-59`, with no second action**, and rarity is still a tint plus a word in the accessible name. **An image is not a route and it is not a rarity label.**

**And what belongs elsewhere.** The words in the empty and degraded states: stage 05. Where the strip sits ~~on each of the two surfaces~~ **on a page, at the top or after the content, `feedTop`,** and how tall it is: ~~nodes `1.0` and `3.3` at steps 5 and 6~~ **each page's own node, since `D-59` made the strip global**. The object every tile lands on: node `7.1`. The proof that object carries: node `0.14`. The item as it appears there: node `0.6`.

**Updated 23 December 2026, `D-327`:** one Covert in twelve, near the tables' mix.
