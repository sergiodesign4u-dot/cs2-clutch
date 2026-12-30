# Node 0.7. Canonical case tile

## As it is now

30 December 2026. One case on a shelf, enough to decide whether to open its screen (node `0.7`). Parents: the Main Job, Related Job 1, barrier `B7-1`, design principle 3.

### Where it stands

Home, Featured cases (`1.0`, `1.1`), and the three sections of the catalogue (`3.1`), with every page that is a copy of these two. The daily tiers are not case tiles. The case screen has its own head. On the stand: `design/kit/case-tile.html`.

### What stands on the screen

Seen, from the picture down, with the heart over it:

1. **The case's picture,** the largest thing, lit in the case's colour.
2. **The name.**
3. **The risk band** as bolts: one lit for Low, two for Medium, three for High. The band's words are for a screen reader and show beside the bolts under a pointer.
4. **The price of one open,** in coins.
5. **The heart with its count,** in the top right corner, above the picture.

Spoken, the tile is its name, price and risk band. Prices and counts are samples.

### Acts

| Act | What it does | When it refuses |
|---|---|---|
| Press the tile | Opens that case's screen, `3.3` | Never |
| Press the heart | Marks or unmarks a favorite; the count moves by one. One list for the shelf, Home and the case screen, kept for the visit | A guest gets sign in |

With a mouse the heart appears on hover or keyboard focus of the tile (`D-173`); a marked one stays. On touch it always shows.

### States

| State | What is particular | Page |
|---|---|---|
| Resting | Picture, name, bolts, price | `catalogue.html` |
| Under a pointer or keyboard focus | A plate in the case's colour rises; under a pointer the picture grows too | `catalogue.html` |
| Favorite on | The heart and its count turn pink and stay | `catalogue-account.html` |
| Favorite counts being read | The heart is busy and takes no press | `catalogue-loading.html` |
| Risk and price not available | Words stand in their places, never a zero or a default band | `catalogue-degraded.html` |
| Favorite count not available | The heart is gone and a line says so | `catalogue-degraded.html` |

For less motion nothing grows or strikes. In a very narrow place, such as a phone with large text, one tile takes the row.

### Ways in and out

- **In:** it is part of the page that holds it.
- **Out:** the case screen; sign in from a guest's heart.

### Rules it keeps

- **The risk band is counted from the case's own list of items** (`D-327`); the thresholds are on the catalogue, `3.1`.
- **The cost is on the tile,** not one screen later (design principle 3).
- **No chance, value, RTP, stock marker or daily marker** is on a tile, and no peg beside it.
- **The heart is a person's own mark,** never a ranking or a sort.

### Open

- **A favorite that cannot be saved:** no page draws the heart going back; for the build.

---

**Below is the record, to 30 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** component. **Group:** `global`. **Scope:** MVP. **Cluster:** 0, global shell.

**Purpose.** One rendering of one Case, at two sites, carrying enough for a person to decide whether to open the case screen at all. It is the first object of the main job and it is tap one of three.

**Jobs served.** Main Job, `jtbd.md` Section 1, and Related Job 1, arrive with enough confidence to try. **Parent class:** job, plus barrier `B7-1` carried by rows `C1` and `D2`. **`B8-1` reached this tile through `D1` and `A2` and left on 21 August 2026 with `D-60`**, taking field 5 and two states with it. Design principle 3 in `CLAUDE.md` is what fixes its element list: **cost never hides inside excitement**, so the entry cost is on the tile and not a number a person meets one screen later.

**Used by:** `1.0` Home, and `1.1`, which is the same page in a different account state. `3.1` Case catalogue.

**Not a page.** It has no URL of its own. It opens one, `3.3`.

---

## Amended 17 October 2026 by `D-173`. The favorite shows on hover

**Why.** The founder read the featured tiles on Home: the favorite chip sat tight against its count, and it should appear only on hover.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A heart with a count on each case tile | **The mark, its count, and its press** | **Where a pointer can hover, the favorite appears on hover of the tile**, and on keyboard focus inside it. **On touch it always shows**, because touch has no hover. **A favorite the person has set stays visible**, because it is their own mark. The chip gained four pixels of room around the mark and the count |

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** Section 5.7 says the visual order and the spoken order differ on purpose: name, cost, risk band, then markers, now rendered.

---

## Amended 29 September 2026 by `D-138`. The baseline row in the rule's shape

**Why.** Round 14's source audit found this node's source table naming the baseline without the keep, change and why columns.

**Baseline row for this amendment.**

| The live product, `walk4_cases_1440_26sep.png` | What we keep | What we change, and why |
|---|---|---|
| Tile: artwork, name, price, a like count, risk skulls | **Artwork, name, price, and the heart with its count** | **The risk band is a word**, never skulls, rule 5.5; the favourite answers, `D-133`; the shelf runs four across, `D-133` |

---

## 0.5 Amended 21 August 2026 by `D-60` and `D-61`. Both markers leave the tile

**Founder decision, and the tile is four fields and one control now.** Artwork, name, entry cost, risk band, plus the favourite. **The two markers are gone and they went for two different reasons.**

### 0.5.1 The stock marker went because stock left the product, `D-60`

**Every item is current and available.** The drop table is not backed by a shelf that can run short, so there is no shortfall to mark. Marker 5 has no subject, field 5's whole paragraph below has no subject, and **node `3.4` is dissolved**, `case.md` section 6.

**What went with it is a row this node was proud of, and the loss is named rather than skipped.** Variant V2's rule read: **zero-stock items stay visible and marked rather than disappearing, `blocks.md` section 3, which is the one row in that table no competitor matches.** That distinction is gone because the condition it distinguished us in is gone. **We do not get the credit for handling a case that cannot occur.**

**Where the guarantee moved.** It is at the payout end now instead of the shelf end: if a win cannot go to Steam, there is an exchange for a real skin, or a sale back to the site. **That is a requirement handed to `5.3`, and it is new**, section 7.

### 0.5.2 The daily marker went because the daily case became a case, `D-61`

**Daily and bonus cases are their own cases now**, not a marker on a case that is otherwise normal. So marker 6 has nowhere to sit on this tile: a case that is a daily case is named as one, the same way any case is named.

**`I2` still has no parent in any of the three legal classes** and still sits in MVP by founder decision of 11 August 2026, `D-15`. **That is unchanged and is not quietly cleared by the marker leaving.** What changed is which object carries it. ~~**Rule 5.3 below is unchanged and still binds**: a daily case is a label and never a mechanic, no tier, no wager figure, no progress on the tile.~~ **Rule 5.3 has no subject since `D-68` took the daily case's tile off every surface**; what survives of it is that no tile ever carries a tier, a wager figure or progress.

### 0.5.3 What did not leave, and why, because "maximally simplified" has a floor

**The entry cost stays.** Design principle 3 in `CLAUDE.md`, quoted: **where money is about to be spent, odds, cost and expected value are visible and legible. Cost never hides inside excitement.** A tile with artwork and no price is that principle inverted. **All three competitor captures the founder brought carry a price on the tile**, and two of them make it the second largest element after the artwork.

**The favourite stays and stays orphaned.** It is the one element left on this tile with no parent in the three legal classes, `D-24`, and none of the three captures carries one. **It is the next candidate if this tile has to get simpler again**, and it is named here rather than cut without a decision.

**Rewritten on 18 August 2026 by founder decision `D-24`.** The tile the first version specified was six always-on fields. It is now **four fields, ~~two conditional markers~~ and one control**, **the markers having left with `D-60` and `D-61`, section 0.5**, and the reasoning of every surviving rule is unchanged. What changed, why, and what it costs is in `docs/decisions.md` D-24. The paragraphs below are the specification, not the diff.

---

## 0. What the category ships, what the baseline ships, and what we ship

`blocks.md` section 3 opened Hellcase and Key-Drop live on 12 August 2026 and recorded the tile:

> Case tile fields: **name, price, image**, and on Hellcase a TOP badge and one bare number.

`baseline.md` section 4 records the baseline's own tile: **item count, case name, a risk label of High-risk, Medium-risk or Low-risk, and the price in coins.**

| Source | Tile carries | What we take |
|---|---|---|
| Hellcase, Key-Drop | Name, price, image | The shape. **Not the TOP badge**, `0.11` rule 7 |
| Baseline, the baseline | Name, image, risk label, price **in coins**, item count, a favourite control with a public count | Name, image, **risk band**, price, favourite. **In coins as well, since `D-28` of 19 August 2026 reversed `C1`.** What does not cross is a coin with no published rate: `0.11` rule 10 puts the peg wherever money is spent |
| **This node** | **Artwork, name, entry cost, risk band, plus the favourite control.** Both markers left on 21 August 2026, `D-60` and `D-61`, section 0.5 | Four things a person reads before deciding, and nothing that reads as a statistic |

**The one thing the first version had that this one drops is the item count**, and it is dropped because the risk band answers the same question better. "Forty items" says how long the table is. **The risk band says what the table is shaped like**, it is computed from the same table, and it is the version of that fact a person can act on. **Since `D-92` the band is an input set when a case is built rather than a figure computed from its table**, `case.md` section 1, so "computed from the same table" reads as the reasoning of `D-24` and not as the method. The count still renders on `3.3`, where the table itself is, so no fact is lost, only an early and weaker rendering of it.

---

## 1. Four fields, ~~two markers,~~ one control

| # | Element | Kind | Object | Parent | Class |
|---|---|---|---|---|---|
| 1 | **Case artwork** | Field, always | Case | Main Job, `jtbd.md` Section 1. Entity 1 in `sitemap.md` lists name and artwork together. **By `D-24` it is the largest element on the tile** | job |
| 2 | **Case name** | Field, always | Case | Main Job. It is also the accessible name of the whole tile | job |
| 3 | **Entry cost**, in coins | Field, always | Case | Row `C1` as `D-28` rewrote it, still standing on `B7-1`, pattern of 7. **The barrier is now answered by the peg rather than by the denomination**, `0.11` rule 10 | barrier |
| 4 | **Risk band**, three values in words | Field, always | Case, over its drop table | **Design principle 3 in `CLAUDE.md`, quoted:** where money is about to be spent, odds, cost and expected value are visible and legible. **No backlog row yet**, section 7 | principle |
| ~~5~~ | ~~**Stock shortfall marker**~~ | **Removed 21 August 2026, `D-60`.** Stock left the product, so the marker has no subject | | | |
| ~~6~~ | ~~**Daily marker**~~ | **Removed 21 August 2026, `D-61`.** Daily and bonus cases are their own cases now. **Row `I2` still has no parent and is still in MVP by founder decision**, `D-15`, on a different object | **none, printed, moved** |
| 7 | **Favourite control**, a toggle and its public count | Control | Case, plus the account that pressed it | **None in the three legal classes.** In MVP by founder decision of 18 August 2026, `D-24`, which also amends `0.11` rule 7 to let it exist | **none, printed** |

**Two elements carry an empty parent cell and neither of them borrows one.** `I2` and the favourite ~~are the only two things on this tile~~ **were the two things on this tile** that no barrier, job or named constraint asks for. **Since `D-61` the daily marker has left and the favourite is the only one on the tile**; `I2` keeps its empty parent on the daily case and the ladder `0.15`. `cjm-to-be.md` prints `I2` that way already. `D-24` prints the favourite the same way rather than inventing a job for it after the fact, because a parent written to justify a decision already taken is the thing the three legal classes exist to stop.

**Field 4 is a label over a number, and the number is not on the tile.** ~~The band is derived from the drop table~~ **The band is an input set when a case is built, `D-92`**, register `0.11` owns the definition, and the figure it is derived from is published on `3.3` beside RTP and expected value. The tile says High, Medium or Low. **The case screen says what that meant.** A band with no published number behind it is an adjective, and an adjective about risk on a page that sells risk is marketing.

**Field 5 is removed, `D-60`, and the paragraph is kept because it is the reasoning that a later stage would otherwise redo.** Field 5 counted entries at zero, not units. `A2` is a live free-unit count **per item**, and that number belongs on `0.6` at `3.3` where a person is looking at one item. Summing free units across items of different value into one tile figure would be summing across kinds, which `0.11` rule 7 forbids in as many words. So the marker says "3 items out of stock" or "every item out of stock", and it says nothing at all when everything is available. **Silence is the available state**, which is what makes the marker readable when it appears.

---

## 2. Two densities, one element set

| Variant | Where | Shows | Must not |
|---|---|---|---|
| **V1, the featured tile** | `1.0` Home, in the case grid that sits **directly on the page** rather than behind a mode hub, `D-20` | All four fields, ~~the markers that apply,~~ the control. **No markers since `D-60` and `D-61`.** Largest size the grid allows | **Carry urgency.** `blocks.md` section 2 leaves the Key-Drop and Hellcase event banner with its countdown: no parent in round 1, and a countdown is urgency attached to spending. **And no TOP badge**, `0.11` rule 7 |
| **V2, the catalogue tile** | `3.1` Case catalogue, in the full shelf with the category bar, search and filters | The same set, denser, in a grid that has to survive `3.2` | **The must-not was the out-of-stock rule and it is void since `D-60`**, section 0.5.1. Nothing replaces it: the condition it protected against cannot occur |

**One element set, two densities, and no third.** `1.1` is the same page as `1.0` in a different account state.

**The tile still has no signed-in variant, and the favourite does not create one.** The control renders in both states. Signed out it renders unpressed and its press routes to `2.4`, sign in ~~with Steam~~ **through any of its four providers, `D-55`**, and returns to the tile it was pressed from. **What differs by account is the pressed state of one control, not the composition of the tile**, and that distinction is what keeps `1.1` a state-dependent strip on one page rather than a second page.

**The two densities differ in size and in neighbours, never in elements.** On `1.0` the tile is the first spend-shaped object a pre-suspected visitor meets, `B1-1`, and it is doing trust work. On `3.1` it is one of many and it is doing comparison work. **A tile that dropped its entry cost or its risk band in the denser grid would be hiding the two decision fields exactly where comparison happens.**

---

## 3. Eight states

| State | What the tile shows | Route out |
|---|---|---|
| **Available** | Four fields, no markers. The normal case, and the quiet one | `3.3` |
| ~~**Free units exhausted on some items**~~ | **Void since `D-60`.** Stock left the product and node `3.4` is dissolved | |
| ~~**Sold out**, every entry at zero~~ | **Void since `D-60`, and it was still live in this table after the first pass.** It read: the marker says so and the tile stays in the grid, not removed, not filtered out and not faded past reading. A case cannot be sold out when every item is current and available | |
| ~~**Daily case, available today**~~ | **Void since `D-68`, 21 August 2026.** `D-61` had made a daily case its own case rather than a marker; `D-68` took its tile off the shelf entirely, and the ladder `0.15` carries its availability. **No surface renders a daily case as a tile**, so this state has nothing to render on | |
| ~~**Daily case, taken today**~~ | **Void since `D-68`, and the open question it carried is answered rather than dropped.** It asked which field could hold "taken today" once the marker left. **The answer is that no field does, because there is no tile:** the ladder's control states what is available and when. **The reset moment stays `[?]`**, entity 13 in `sitemap.md`, and it is the ladder's now | |
| **Entry cost or risk band unavailable** | An explicit "not available" in the element's place. **Never a zero, never a blank and never a default band**, `0.11` rule 3. A case whose table cannot be read does not get called Low-risk | `3.3`, which is where the authoritative figures live |
| **Favourite off or on**, signed in | The control states which it is **in text as well as in shape**, and the count moves by one when it is pressed. Optimistic, and it reverts visibly if the write fails | Stays on the page. The favourite never navigates |
| **Favourite pressed while signed out** | The press routes to `2.4` and **the intent survives the round trip**: on return the case is marked. A control that silently does nothing is the failure this state exists to name | `2.4`, then back to the tile |

**Sold out was a state of the tile and not a reason to delete it, and the whole argument is void since `D-60`.** It ran: deleting the tile is what the category does, and it produces a shelf that looks full while being short, so the count of what is missing is the honest form of the same fact. **It is kept here rather than deleted** because it is the shortest statement of why a shelf reports its own gaps, and whoever reintroduces stock inherits it.

**The market verdict is not a tile state.** Under `D-23` the allowlist is closed by default and a market with no row is `not launched`, but that verdict is met by node `2.1` at the first case interaction and it is owned by register `0.12`. A tile that changed by market would put a legal fact into a grid, where it would be read as availability of the case rather than of the product.

---

## 4. The tile and the screen it opens

**One tile, one case, one destination.** Every tile opens `3.3` and nothing else. There is no quick open and no open from the grid.

**The rule that used to say "no second control" now says what it always meant.** `D-24` restates it: **no control on the tile may start a spend or shorten the path to one.** The favourite does neither. It costs no tap on the main path, it moves no money, and it changes nothing about what the open costs.

**Why there is still no open control on the tile.** The numbers that make an open a decision live on `3.3` and nowhere else: published chance and current value per item `D2`, published tested RTP and the expected value at this entry cost `D4`, the observed rate counter `D3`, and now the figure the risk band is derived from. An open control on a tile puts the spend before all of them, which is design principle 3 read backwards. `blocks.md` section 4 leaves Hellcase's multi-open selector for the same reason: a spend multiplier next to the trigger, before any ceiling is visible.

**Tap one of three.** The main flow is home, case screen, ~~age gate~~ **sign in with its consent gate, `D-26`**, open, `CLAUDE.md`. The tile is tap one, `2.1` is tap two and the open is tap three. **Anything added to the tile that costs a tap costs the whole depth budget**, which is why `3.1` is off the main path by `D-20` and reached as "all cases" rather than as a compulsory hop.

**The tile is a strict subset of the screen it opens, from one source.** Same rule as `0.14` and `0.6`: nothing on the tile that the case screen does not have, nothing named differently, nothing ordered against it. ~~**The risk band and the stock marker are read from the drop table at read time**, not stored beside the case.~~ **The stock marker left with `D-60`, and since `D-92` the risk band is an input set when the case is built, so tile and screen read it from one field of the case rather than from the table.** A tile that says Low-risk over a ~~table that computes~~ **case screen that says** High is the defect this rule exists to prevent, and it is the same class of defect as `B7-2`: the numbers shown are not the numbers used.

**What the tile does not carry, and why each one was considered.**

| Not on the tile | Why it was considered | Verdict |
|---|---|---|
| **Item count** | It was field 3 of the first version, it is parented on `D1` and `B8-1`, and the baseline prints it | **Dropped by `D-24`.** The risk band answers the same question from the same table and answers it better. The count renders on `3.3`, on the table it describes |
| **Published tested RTP and EV**, `D4` | The strongest trust numbers the product owns, and design principle 3 wants them where money is decided | **Not on the tile.** `D4`'s own row places them on the case page and before login. The tile carries the band, the case page carries the figures, and `0.11` exists so that one number has one definition |
| **The percentage behind the risk band** | It is the number that makes the band honest | **Not on the tile, and this is deliberate.** Four fields is the whole point of `D-24`. The band on the tile, the figure and its method on `3.3`, one definition in `0.11` |
| **Category or collection** | The baseline groups 239 cases into thirteen categories, `baseline.md` section 4 | **Not on the tile.** A `[?]` part of the Case entity whose scale rides on `D-D`, and the category bar on `3.1` is where grouping renders |
| **A "best drops" strip** | Hellcase and the baseline both put recent wins on the case surface | **Refused.** Survivorship by construction, `blocks.md` section 4. The top drops of the week are not what happens |
| **A TOP badge, an opened counter, a "most popular" rank** | All three exist in the category, and the favourite count makes them look adjacent | **Still refused, and `D-24` draws the line explicitly.** A favourite count is a count of people who marked this case. A TOP badge, a rank and an opened counter are the platform telling a person which case is better. **The first is data about others, the second is a recommendation to spend** |

---

## 5. Seven rules that are not styling

### 5.1 The price is in coins, and the peg is never further away than the spend

**Rewritten on 19 August 2026 by `D-28`, which reversed `C1` and printed its cost in full.** The rule used to delete the coin denomination entirely. It no longer does: the product denominates in coins, as the live product and the whole category do, Clash.gg in Gems, Key-Drop in local currency, Hellcase in a bare number, `blocks.md` section 5.

**What survives is the reason the old rule existed.** `B7-1` is a pattern of 7 and it is not about the word on the price, it is about a price a person cannot convert. So the rule this node now enforces is narrower and harder to satisfy: **the entry cost renders in coins, and the peg is never further from it than the spend it precedes.** On a tile the peg is not on every card, because a grid of twenty pegs is noise rather than disclosure. **It is on the grid once, and on `3.3` beside the commit block, which is the last surface before money moves.** `0.11` rule 10 owns the anatomy and this node obeys it.

**A tile is where the price is first read, so it is where an unconvertible price would first hide.** That risk did not go away with `D-28`, it moved onto the peg.

### 5.2 The stock marker is text, never a colour. **Void since `D-60`**, kept because the rule generalises to any marker this tile ever carries

Same rule as `0.6` rule 5.3 and for the same reason. A dimmed tile does not say "the entry cost could not be read", it says "something is wrong with this tile", and it says nothing at all to a person who cannot separate the two treatments.

### 5.3 The daily marker is a label, not a mechanic. **No subject since `D-61` removed the marker and `D-68` the daily tile**, kept for the narrowing it records

~~It says the case is free today, or that it is taken and when it returns.~~ **The marker itself never becomes a streak, a ladder, a counter or a status**, at either density, on either page that renders this tile.

**Narrowed on 18 August 2026 by `D-25`, and the narrowing is named rather than stepped over.** This rule used to read "a boundary or an entitlement", which generalised `CLAUDE.md`'s limits rule from limits to entitlements. **That generalisation was this repository's own extension and it is withdrawn.** `CLAUDE.md` binds limits, deposit, session, self exclusion and cool down, and that rule is untouched and absolute. The daily case is an entitlement. The founder chose the baseline's five tier ladder with its wager remaining figure, and **it lives in block B6 of node `1.0` under three rules of its own, and since `D-67` in the Daily section of `3.1` as well, as component `0.15`. Never on this tile.** ~~The tile still carries a marker and nothing more~~ **The tile carries no daily marker since `D-61`, and nothing in its place**: no tier, no wager figure, no progress.

### 5.4 The artwork is the largest element and still carries no fact

`D-24` makes the image the visual weight of the tile, which is what the baseline and the whole category do and what makes a shelf of cases readable at a glance. **The rule underneath it does not move:** every load-bearing element is text, `0.11` rule 8, and that is now name, entry cost~~, risk band and the markers~~ **and risk band, the markers having left with `D-60` and `D-61`**. A tile whose image fails is plainer and still a complete offer, and the pre-login case grid is a large part of the product's argument to search and to a screen reader.

### 5.5 The risk band is three named values, and never an icon alone

Same rule as the rarity slot on `0.6`: **the tier has a name and the name is in the tile or in its accessible name.** The baseline draws three skulls, two filled and one empty, `baseline.md` section 4. A meter may render, but it never carries the band by itself, because a person who cannot separate a filled skull from an empty one has been told nothing. **Three values, in words, from one computation.**

### 5.6 The favourite is a mark, never a leaderboard, and never the largest thing on the tile

The count is the number of accounts that have marked this case, it is text, and it obeys the register: missing is a state and not a zero, a failed read is marked degraded rather than frozen, `0.11` rules 3 and 6. **What it may never become:** a rank, a default sort, a "most popular" strip, a badge on the top tile, or a number that sits next to the open control on `3.3`. `D-24` allows one public count on the tile and allows nothing that turns it into a recommendation to spend.

**And a size, added by stage 04 on 19 August 2026 after the founder read the drawn tile beside the live one.** It is **a count and a mark in the corner of the artwork**. Stage 04 first drew it as a full width control under the fields, which made a tile whose job is four fields look like a tile whose job is one button: **the one element with no parent in the three legal classes was the largest thing on the card.** `D-24` admitted it with its orphan status printed, and the weight it is drawn at has to match that status. The baseline puts a count and a thumb in the corner and nothing else. **It keeps everything `D-24` gave it:** its own focus stop, its own accessible name carrying the count in words, and it never swallows the tile's own tap.

### 5.7 The four fields run in the baseline's visual order, artwork, name, risk, cost

**Section 1 lists the fields. It does not order them on screen**, and stage 04 owns that. The order is the baseline's: name, risk, price. **The visual order is not the spoken order, and round 15 found the two confused**: the tile's accessible name reads name, then cost, then risk band~~, then the markers~~, section 6, while the eye reads cost last. Each order serves its reader and neither is derived from the other. **The price last is what makes it the thing the eye lands on**, because the cost is the last fact before the decision rather than one of four facts in a column, and design principle 3 says cost never hides inside excitement.

**The entry cost also takes the slack at the foot of the tile**, so ~~a tile carrying a stock marker and a tile carrying none~~ **a tile with a one line name and a tile with a two line name** still line their prices up across a row. **The stock marker this sentence named left with `D-60`.** A price that floats to a different height in every cell is a price the eye has to hunt for.

---

## 6. The tile at 360px

Four fields and a control in a grid cell, and the grid is the densest surface in the product.

- **Two across at 360px becomes possible, and that is what `D-24` bought.** The first version needed one column because six fields in 160px killed the price. Four fields and a bigger image survive a two-column grid, and the decision is node `1.0`'s and `3.1`'s to take at their own steps.
- **The case name truncates on the second line, never mid-word, and the full name is the accessible name.** The baseline truncates to "ESPORTS WO..." and "THE 100 CS2 ...", `baseline.md` section 4 walked on 11 August 2026, and a truncated identity in a grid of similar artwork is the defect we are not inheriting.
- **The entry cost never truncates and never shrinks below the name.** Money is the field the tile exists to state. Design principle 3.
- **The risk band is words, and it holds its size beside the price.** If a width cannot hold both, the width is wrong, not the band.
- **The tile is the whole target and the favourite is the one exception.** The card is a link, the link is the tile, and the favourite is a nested button with its own name, its own focus stop and a target no smaller than 44px that does not overlap the link's own tap area at any width. **A control that steals the tile's tap on a phone is worse than no control.**
- **The accessible name is name, then cost, then risk band~~, then the markers~~.** **No markers since `D-60` and `D-61`.** The order is the decision order, and a screen reader that opens with a number has announced a statistic rather than a case. The favourite announces separately, as a toggle with a pressed state and its own count.

---

## 7. What this node does not decide

| Open item | What is missing | Owner |
|---|---|---|
| **The backlog rows for the risk band and the favourite** | Both are on the tile with a parent named, and **neither has a row in `cjm-to-be.md`**, which is the single owner of the MVP capability list. Adding two rows moves that file's count and the line in `CLAUDE.md` that quotes it, **and that is a named decision rather than a side effect of a component edit** | Founder, and the go is explicit |
| **The thresholds of the risk band** | The method is owned by `0.11`. **Where High stops and Medium begins is `[?]`**, and it is a treasury question rather than a design one. ~~The band cannot render until it is answered~~ **Since `D-124` and `D-127` the tile draws a sample band by price, High from 20 coins, Medium from 5, Low under, and the real thresholds stay open** | Founder, with `0.11` |
| ~~**Where the favourite list renders**~~ | ~~The mark exists; the list of marked cases has no home. A filter on `3.1` and a section on `5.1` are the two candidates and neither is decided here~~ **Closed by `D-66`: the Liked filter in the Additional group of `3.1`'s drawer finds the marked cases**, `catalogue.md` section 4 | ~~Nodes `3.1` and `5.1` at their own steps~~ **Closed** |
| **The parent of the daily free case** | `I2` sits in MVP with no parent in any of the three legal classes, by founder decision. ~~Marker 6 exists because of that decision and carries its cost in the open~~ **Marker 6 left with `D-61`; the cost now rides on the daily case and the ladder `0.15`**, `D-15` | Founder |
| **Reset and availability of the daily case** | Entity 13 marks both `[?]`. ~~The taken state cannot say when the case returns until this is answered~~ **The taken state is void since `D-68`; the reset moment is the ladder's, drawn as a sample, `00:00 UTC`, since `D-124`, and open in `home.md` section 9** | Founder, product decision, **on `0.15` rather than this node** |
| **Whether the daily case is gated the way the baseline gates it** | **Answered on 18 August 2026 by `D-25`: yes, as the baseline gates it**, and it became component `0.15` on 21 August 2026 when `3.1` gained it too, `D-67`. **What is still open is the trade it makes**, that a free entry is now earned by wagering. ~~**And one thing that was not open until it was checked:** `D-25` shipped the ladder onto Home "as the baseline does it", and the baseline has no ladder on Home~~ **That check was itself withdrawn by `D-126`: the full walk of 26 September shows the ladder on the baseline's Home, so `D-25`'s premise stands** | Founder |
| **How many tiles a grid holds~~, and the sort order~~** | **The shelf's sort is answered by `D-65`, date newest first, and both grids run four across at 1440 by `D-133`.** Featured on `1.0` and the full shelf on `3.1` are different problems. skin.club runs 248 case links on one page with no pagination and no result count, `blocks.md` section 3, which `3.2` already refuses | Nodes `1.0` and `3.1` at steps 5 and 6 |
| **The catalogue's scale** | `D-D`. **The question changed shape on 21 August 2026:** it was how large a stock-backed catalogue can be, and without a shelf it is a different and possibly smaller question, `D-60`. ~~It still decides whether category grouping is required at all~~ **It no longer decides whether category grouping exists, `D-65`: the sections are inherited and `D-D` decides how many** | Founder |

**And what belongs elsewhere.** The words on the tile: stage 05. The grid, the filters and the empty result: nodes `1.0`, `3.1` and `3.2`. The definition and failure behaviour of the risk band and of the favourite count: node `0.11`. **The free-unit figure was the third and it is withdrawn there**, `D-60`. The items inside the case: node `0.6`. Indexation and the collection schema of the pages that render the tile: node `0.13`.

**Updated 23 December 2026, `D-327`:** the risk band is counted from the case's table, the chance that one open gives back its price or more: under 15 in 100 High, 15 to under 30 Medium, 30 and over Low. The sample by price of `D-127` and the open row on thresholds above are closed.
