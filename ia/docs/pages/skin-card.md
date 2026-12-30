# Node 0.6. Canonical skin item card

## As it is now

30 December 2026. One skin, as the product shows it to compare, win, hold and take out (node `0.6`). Parents: the Main Job, Related Job 5, barriers `B7-1`, `B7-2`, design principle 3.

### Where it stands

It is not one component but a family of forms.

- **Case screen, `3.3`:** the drop table (`design/kit/drop-card.html`), best drops (`design/kit/recent-drop-card.html`), the moving run, and the outcome (`design/kit/outcome-card.html`).
- **My items `5.1`, History's Items `5.9`, public profile `7.3`:** the item card (`design/kit/item-card.html`).
- **Send to Steam, `5.3` to `5.8`:** the item on its way (`design/kit/withdraw-item.html`) and the copy on sale (`design/kit/copy-card.html`).
- **Public result, `7.1`:** its own layout of the won item.

The tiles of the live drops belong to `ticker.md`.

### What stands on the screen

Every form names the weapon and the skin. What else it carries:

| Form | Value | Besides |
|---|---|---|
| Drop table | Value now | Wear, grade, chance, ticket range; a dated Steam price on the first item of the table |
| Best drops | Value | The round's time, who won it |
| Outcome | Value when won | Chance, wear, the multiple of the price (none on a daily case) |
| Item card, My items | Value now | Wear; cheapest copy, copies on sale and what sending adds or takes |
| Item card, History and public profile | Value when won | Wear, the case, the date, a band such as Sold |
| Item on its way out | Value now, dated | Wear, the Steam account, the float of the copy |
| Home, Before you spend | None | Two won items: grade in words, ticket, time |
| My items, the head | Value now | The best item held |
| Public result | When won and now | Wear, StatTrak, grade, the case, the round's proof |

Rarity is a colour on the cards; the drop table and the public result also say the grade in words. All figures are samples.

### Acts

| Act | What it does | When it refuses |
|---|---|---|
| Sell, on the outcome | Sells in one press; with several items each has its own and Sell all carries the sum | Not offered when the value cannot be read |
| Tick (or press the card), Sell for coins, Send to Steam, on My items | As on `5.1` | As on `5.1` |
| Share this round, on My items | The owner's page of that round | Never |
| Check this round, on History and public profile | That round | Never |
| Press a best drop | That round's public page | Never |
| Remove, on Send to Steam | Takes the item out of the send | Never |
| Exchange, on My items | Nothing | Always: Exchange is not here yet |
| Choose a copy | Changes the sum of the send | As on `5.3` |

### States

| Form or state | What is particular | Page |
|---|---|---|
| Drop table | Cards; rows in a narrow place; where four or more fit a line, no card stands alone in the last (`D-359`) | `case.html` |
| Value not available | Words, never a zero | `case-degraded.html`, `account-degraded.html` |
| Held, ticked or not | Acts and market figures | `account.html` |
| On its way to Steam | The card stays in My items with a dated band (`D-364`) | `account.html` |
| Held while withdrawals are paused | A band says so | `account-restricted.html` |
| Sold or gone | On My items a band with the sum; in History and on a profile, with the date | `history-items.html`, `player.html` |
| Won, after Open | Chance over the skin, value and multiple under it | `case.html?account&land=8` |
| On its way out | The same card in the steps of a send | `withdraw-checks.html` |

### Ways in and out

- **In:** it is part of the screen that holds it.
- **Out:** the public result, the owner's page of a round, Send to Steam.

### Rules it keeps

- **Never a zero for a value nobody read.**
- **Which moment a value is:** My items says Value now, History and the public profile Value when won, the public result both. Best drops, the run and the drop table name no moment.
- **The drop table and the outcome print chance beside value.** Best drops, the moving run, held and sent items and the public result print a value with no chance; for the run that is `D-220`.
- **No repeat or upgrade act sits on a card,** and none has a key.

### Open

- **Rarity by colour alone** on best drops, outcome and item cards: the node asks for it in words. To be repaired or decided.
- **The Steam price and our price for a copy** share one field name in the node (`D-92`): the founder.

---

**Below is the record, to 30 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** component. **Group:** `global`. **Scope:** MVP. **Cluster:** 0, global shell.

**Purpose.** One rendering of one thing, the skin, at five sites, so that the item a person compares, wins, holds and takes out is recognisably the same object every time and never gains or loses a field on the way.

**Amended 23 August 2026 by `D-91`, and the amendment has two halves.** **Field 15, float and pattern, stops being an orphan**, section 1.1: withdrawal became a purchase, the platform buys a real copy on the market, and choosing between several copies at one price is the job the field never had. **And the density table in section 3 is corrected on two rows that had drifted from what is drawn**, section 3.1, one of them `D-90`'s and one of them `D-84`'s.

**Amended again the same day by `D-92`, and this one costs the card something rather than closing a hole.** The market the settlement is struck against is named and the answer is us, **so field 12 now holds the Steam price on `3.3` phase 1 and our own price for a copy on `5.1` and `5.3`.** One field name, two numbers, two owners, section 3.3. **It is printed as a contradiction with an owner rather than fixed here**, because both available fixes are moves section 0 forbids: adding a sixteenth field, or renaming a field mid-project.

**Jobs served.** Main Job, `jtbd.md` Section 1, a chance at a rare skin I actually want. Related Job 5, withdraw and get what I earned. **Parent class:** job, through the Main Job and Related Job 5, plus barriers `B7-1` and `B7-2` carried by rows `D2`, `F1` and `F2`. **`B8-1` reached this card through `D1` and left on 21 August 2026 with `D-60`**, together with field 10 and one of the eight states. Design principle 3 in `CLAUDE.md` is what makes it canonical rather than five implementations: **where money is about to be spent, odds, cost and expected value are visible and legible**, and a field that appears on one surface and quietly leaves on another is a field that hides.

**Used by:** ~~`3.1` Case catalogue,~~ `3.3` Case screen at phase 1 and at phase 3, `5.1` Account and inventory, `5.3` Withdrawal, `7.1` Public result, **`7.3` Public profile since `D-90`, and `5.9` History on its Items tab; `3.1` renders none, `catalogue.md` section 5. Struck in round 16 by `D-158`.** The list is the `used by` line of node `0.6` in `ia/docs/sitemap.md`, cluster 0, **~~which since round 15 reads `3.3`, `5.1`, `5.3`, `7.1` and `7.3` and does not yet hold `5.9`, a finding returned to the map rather than fixed here.~~ which holds `5.9` since `D-158`, struck in round 17 by `D-164`.**

**Not a page.** It has no URL of its own. It renders inside nodes that do.

---

## Amended 4 October 2026 by `D-164`. A stale line struck

**Why.** Round 17 re-read twelve lower rows round 16 carried, against the render; seven still held, and Codex found six stale IA lines.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| As in the node's own baseline row | Everything the node decided | The used-by sentence that said the map did not hold 5.9 is struck: it does since `D-158` |

---

## Amended 4 October 2026 by `D-158`. The receipt is the round's, and the card's users are recounted

**Why.** Round 16's audit found this node and `7.1` disagreeing on whether the receipt is part of this card, six places still placing it on the `5.1` card that `D-90` emptied, and a `used by` line holding `3.1`, which renders no card, while missing `7.3`, which does.

**Baseline row for this amendment.**

| The live product, `acct_inventory_cards.png` | What we keep | What we change, and why |
|---|---|---|
| The inventory card prints the price, `Starting at` and Offers, and no value at the moment of the win | **Field 13 stays in the field set under its number**, section 0 forbids a renumbering | **The rule `D-91` set is stated here, where the field lives: one fact, stored once, on the round.** Field 13 renders on a surface about a round, `3.3` phase 3, `7.1`, and in the render `7.3` and `5.9`'s Items tab as `Worth when won`; it never renders on `5.1` or `5.3`, which are about the item held now. **The `used by` line loses `3.1` and gains `7.3` and `5.9`**, read off `wireframes/_nav.js`, whose one item card renderer draws the public profile's shelf and the Items tab |

**What it costs, named.** The density table in section 3 keeps its five columns: the `3.1` column has no surface since `catalogue.md` section 5, and `7.3` and `5.9` render a density the table has no column for: image, weapon, skin, wear, field 13 and the item's state, with no tick, no actions and no market foot, and a route to the item's round.

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** Field 12 on the case screen's top item is Steam in coins since `D-132`; at phase 3 the chance stays and the value sits on the sell control; rule 5.5 is partly superseded by `D-38` and `D-143`.

---

## Amended 29 September 2026 by `D-138`. The baseline row this node never had

**Why.** Round 14's source audit found no baseline row on this node, which `CLAUDE.md` asks of every node.

**Baseline row for this amendment.**

| The live product, `acct_inventory_cards.png`, `acct_inventory_item_actions.png` | What we keep | What we change, and why |
|---|---|---|
| Item card: image, weapon, skin, wear, price, "Starting at", Offers; actions on selection | **The fields and their order** | **Chance beside value wherever a value prints**, `D2`, and the float where a copy is named, `F1`. The acts' dim covers the artwork only, `D-135` |

---

## 0. Three objects, one card, and this is the thing to settle first

The entity inventory in `sitemap.md` holds three separate objects, and this one card renders all three:

| Where | Object it renders | What that object is |
|---|---|---|
| `3.3` phase 1 | **Drop table entry** | This skin, at this chance, at this value, in this ticket range. **The free units left this object on 21 August 2026, `D-60`** |
| `3.3` phase 3, `5.1`, `5.3`, `7.1` | **Skin instance** | The specific unit somebody owns, ~~carrying the receipt that says what it was worth when it was won~~. **What it was worth when it was won is the round's fact since `D-91`, field 13, printed only where the surface is about a round; struck in round 16 by `D-158`** |
| `3.1`, and inside both of the above | **Skin** | The item type as the market knows it: weapon, finish, wear, rarity |

**A card that changed shape between the three would be three components with one name.** The rule this node exists to hold is the rule `0.14` holds for the proof: **one field set, several densities. No site adds a field the others do not have, names a field differently, or orders them differently.**

**Why that rule is not cosmetic here.** `B7-1` is the gap between what a win appears to be worth and what it is worth, pattern of 7. It is a barrier about a number changing between two screens. A component whose fields change between two screens is the same defect one level down.

---

## 1. The field set

Fifteen fields. ~~Fourteen ship and one is carried with its orphan status printed, which is the treatment `CLAUDE.md` requires rather than a quiet deletion.~~ **Fourteen ship and one is withdrawn: field 10 left with `D-60` and keeps its number. Field 15, the orphan this line used to count, gained a parent by `D-91`, section 1.1.**

| # | Field | Object | Parent | Class |
|---|---|---|---|---|
| 1 | **Image** | Skin | Main Job, `jtbd.md` Section 1, a rare skin I actually want | job |
| 2 | **Weapon name** | Skin | Main Job | job |
| 3 | **Skin name** | Skin | Main Job | job |
| 4 | **Wear grade** | Skin | Row `F1`, which stands on `B7-1`. Wear is most of what a unit is worth, so a value with no wear beside it is a value with no subject | barrier |
| 5 | **StatTrak flag** | Skin | Row `F1`, `B7-1`. Recorded as a separate axis by `blocks.md` section 10 | barrier |
| 6 | **Rarity treatment** | Skin | Row `E3`, rarity-differentiated reveal, which stands on the Main Job and on Emotional Job 2 | job |
| 7 | **Published drop chance** | Drop table entry | Row `D2`, which stands on `B7-2`, the belief that the numbers shown are not the numbers used | barrier |
| 8 | **Current value** | Drop table entry | Row `D2`, same parent. Paired with field 7 by rule 2 below | barrier |
| 9 | **Ticket range** | Drop table entry | Rows `E4` and `F3`, both standing on Related Job 3. The proof has to resolve against something, and `0.14` lists the ticket range as a proof field | job |
| ~~10~~ | ~~**Live free-unit count**~~ | Drop table entry | Row `A2`, which stood on `B8-1`, the stock question. **Withdrawn 21 August 2026, `D-60`**, and the row is kept rather than renumbered so that the field list of this card can still be read against every document that cites a field by its number | ~~barrier~~ |
| 11 | **Observed rate** | Read from `0.11` | Row `D3`, which stands on `B7-2` and `B6-2`. **Conditional on `D-B`** | barrier |
| 12 | **Market price, its as-of and its outbound link** | Skin | Row `A1`, which stands on `B1-2` and `B2-1`. `A1` puts it **on the top item**, and that wording is carried rather than generalised. **Amended 23 August 2026 by `D-92`, and the field now holds two different numbers at two densities**, section 3.3: **on `3.3` phase 1 it is the Steam price ~~in EUR~~ in coins since `D-132` with a Steam link**, and **on `5.1` and `5.3` it is our own price for a copy, in coins, with no link**. Both are right where they sit and one field name covers both | barrier |
| 13 | **Instance value receipt** | ~~Skin instance~~ **The round, read through the card, since `D-91`** | Rows `F1` and `F2`, both on `B7-1`. What this unit was worth at the moment it was won, with that moment attached. **Stored once, on the round, `D-91`: printed on a surface about a round, `3.3` phase 3, `7.1`, `7.3` and `5.9`'s Items tab, and never on `5.1` or `5.3`, `D-158`** | barrier |
| 14 | **Instance state**, held, withdrawing, withdrawn | Skin instance | Row `G1`, named states, which stands on `B8-2` | barrier |
| 15 | **Float and pattern** | Skin instance | ~~**None. `[ORPHAN]`**~~ **Closed 23 August 2026 by `D-91`.** Related Job 5, `jtbd.md`, by way of `5.3` block `1b`: **the platform buys a real copy on the market and several copies of one skin sit at one price, so the float is the only thing between them.** Also barrier `B7-1` through `F1`, whose whole argument is that a name is not an instance | ~~none~~ **job, with a barrier behind it** |

~~**Field 15 is carried and not shipped.** Entity 4 in `sitemap.md` already marks float and pattern specifics `[?]` and says no job in the current list requires them. They are the most requested thing in the category that our own map has no parent for, so the row exists here with an empty parent cell rather than being discovered later as an omission.~~

### 1.1 The orphan closes, 23 August 2026, and what closed it

**`D-91` made withdrawal a purchase.** The platform buys a real copy on the market, **and `research/docs/baseline-account.md` section 5 point 3 records that the live product shows float at the only moment it decides anything: choosing between several copies of one skin at one price.** All six offers the founder walked were priced identically and differed only by float.

**That is the job, and it is the job this repository did not have when field 15 was written.** The parent is Related Job 5, withdraw and get what I earned, read at `5.3`. **Nothing was invented to close it:** the field was already in the set, the walk supplied the job, and the founder's decision supplied the surface.

| What changed | What did not |
|---|---|
| **The parent cell stops being empty.** Class job, with `B7-1` behind it | **The field itself.** It is the same field 15, in the same position, with the same two parts |
| **One density renders it**, `5.3`, section 3 | **The other four still do not**, and each of them is a deliberate no rather than an omission |
| **Entity 4 in `sitemap.md` gains a parent for the same pair**, its own `D-91` debt row | **`cjm-to-be.md` is untouched.** No backlog row asks for float, and `D-91` leaves open whether one is added |

**And one thing this closure is not.** It is not a claim that the category's demand for float is now served. **The job is narrow: pick which of several identical-priced copies is bought for you.** `5.3` section `1b.2` prints what that narrowness costs, and it names the case it does not cover, which is copies at different prices.

### 1.2 A contradiction this node reports rather than edits, and it predates `D-91`

**`F1` requires float and phase on the instance value receipt**, `0.11` group B and `case.md` section 8.1. **Field 13 is that receipt and it renders at ~~four densities~~ two of the table's five since `D-90` and `D-91`, `3.3` phase 3 and `7.1`, plus `7.3` and `5.9` outside it, `D-158`. Field 15 rendered at none.** So the same two values were owed by field 13 and refused by field 15, and the density table in section 3 recorded the second without recording the first.

**`case.md` section 17 already carries this as an open item**, phrased from the entity's side: the Skin instance entity marks float and pattern "not required by any job in the current list" while `F1` requires them on the receipt. **The same contradiction is inside this file.** `D-91` narrows it, because field 15 now has a parent, and **it does not resolve which of the two fields carries float at `3.3` phase 3, ~~at `5.1`~~ and at `7.1`.** **`5.1` left the question with field 13, `D-90`, struck in round 16 by `D-158`.** Owner: this node and `sitemap.md`, at the pass that reconciles them. Section 7.

**Field 11 is conditional and stays conditional.** `D3` does not do its job until N is large enough, and `0.11` rule 4 says that below the sample floor the counter prints N and no percentage. The card reserves the slot; the register owns the behaviour.

---

## 2. Three axes, and the block bank settled it

`blocks.md` section 10 walked the ladder live on 12 August 2026 on two Hellcase case pages by reading the computed background colour of every rarity chip.

| Observed value | Chips counted on the two pages |
|---|---|
| `#b0c3d9` | 2 |
| `#5e98d9` | 5 |
| `#4b69ff` | 20 and 17 |
| `#8847ff` | 5 and 4 |
| `#d32ce6` | 16 and 3 |
| `#eb4b4b` | 10 and 11 |
| `#f7b62d` | 16, **only on the case that contains knives and gloves** |

**Seven distinct tiers, and the seventh is conditional on what the case holds.** So the card needs a rarity slot with seven values, one of which does not appear on most cases.

**One claim is deliberately not made, and it is the `[?]` this node inherits.** Six of the seven look like the CS2 client's own rarity palette, which would mean the ladder belongs to the game rather than to any platform, and that we may not restyle it freely because a player already reads it without a legend. **That reading is model memory and is `[?]` until a Valve or Steam page is opened and the values are compared.** The check is one page. It is not this node's to run and it is not stage 06's to skip.

**And the three axes are three.** `blocks.md` section 10 records wear printed as Factory New, Minimal Wear, Field-Tested and Battle-Scarred on skin.club and as FN, MW, FT and BS on Hellcase, with StatTrak as a further flag on top of both. Rarity, wear and StatTrak vary independently, so they are fields 4, 5 and 6 and not one badge. **Collapsing them loses the two that move the value**, which is exactly the money `F1` exists to be honest about.

---

## 3. Five densities, one field set

`x` means the field renders. `p1` and `p3` are the two phases of `3.3`, which is one page.

| Field | `3.1` | `3.3` | `5.1` | `5.3` | `7.1` |
|---|---|---|---|---|---|
| Image | x | x | x | x | x |
| Weapon name | x | x | x | x | x |
| Skin name | x | x | x | x | x |
| Wear grade | x | x | x | x | x |
| StatTrak flag | x | x | x | x | x |
| Rarity treatment | x | x | x | x | x |
| Published drop chance | | p1, ~~and not p3~~ **and p3 since `D-34`**, printed above the won item | | | x, the entry that was hit |
| Current value | | p1 | | | |
| Ticket range | | p1 | | | x |
| ~~Live free-unit count~~ | | | | | **Withdrawn, `D-60`** |
| Observed rate | | p1 | | | |
| Market price with as-of and link | | p1, top item only | **x, the market foot since `D-84`**, `Starting at` and `Offers`, **without the outbound link**, which `A1` puts on the top item of a drop table and not on every card | **x, as the market skin price of the settlement**, `5.3` block `1b` | |
| Instance value receipt | | p3 | ~~x~~ **Not rendered since 23 August 2026, `D-90`.** The founder removed the per-item stored value; ~~**`F2`'s home is `[?]`** and `account.md` section 0.7 owns the question~~ **`F2`'s home is the round since `D-91`, struck in round 16 by `D-158`** | ~~x~~ **Not rendered since `D-91`**: the withdrawal is about the item held now, and beside the settlement's two operands the win value was a third number doing no work | x |
| Instance state | | | x | x | |
| Float and pattern | | | | **x, and this is the density that closed the orphan.** The float on each copy on offer, so the person picks which one is bought. Section 1.1 | |

**V1, the preview at `3.1`.** Identification only, and no number that is part of a spend decision. **This variant is the answer to the bank's sharpest finding about the category:** competitor tiles carry name plus price plus image, so a person has to open the case to learn what is in it, `blocks.md` section 3. Node `0.7` answers half of that with ~~an item count~~ **a risk band, since `D-24` replaced the item count**. This variant answers the other half by naming the items. **Must not** carry a chance or a value, because `3.1` does not show the entry cost of each case beside each item and a chance without its cost is not a decision.

**V2, the drop table row at `3.3` phase 1.** The fullest density and the only one that carries the decision numbers. **Must not** hide the chance behind a control. skin.club puts its odds behind a `[ CHECK ODDS RANGE ]` door, `blocks.md` section 4, and this is the one place in the product where the number a person came for is the number that must be on the surface.

**V2 again, the won item at `3.3` phase 3.** The same card at the moment `F1` mints the receipt. ~~The chance, the value and the market price leave, because the decision is over;~~ **Caught up with the render: the chance stays, printed above the item, `D-34`, read off the same drop table so it is checkable; the value is printed on the sell control, `Sell 9.60` on a batch card, `D-38` and `D-39`; and the market price leaves as a figure and stays as a link, `See it on the Steam Market`.** The receipt arrives and never leaves the item again. **Must not** carry ~~a sell control,~~ a repeat control or an upgrade control, see rule 5. **The sell control arrived by `D-38`, a founder decision with no parent, and it asks before it acts, `D-143`.**

**V3, the inventory item at `5.1`.** ~~The receipt with its moment, and the instance state. This is where `F2` proves itself: the same receipt is retrievable a week later. **Must not** replace the receipt with anything else, and must not restate the value without saying which moment it belongs to.~~ **Since `D-90` and `D-91`: the instance state, the current value with its as-of, the market foot and the settlement line, and no receipt; what the item was worth when won is read on its round, `5.9` and `7.1`. Must not restate a value without saying which moment it belongs to. Struck in round 16 by `D-158`.**

**V4, the withdrawal line at `5.3`.** ~~The same card carrying the receipt into the exit record.~~ **The same card, without the receipt since `D-91`, struck in round 16 by `D-158`.** The card holds the instance state; **the page holds the clock**, because `G1`'s per-state timer with its attribution to us, to Steam or to the person is a property of the withdrawal and not of the item. **And since `D-91` the page holds the settlement too**, in its own block, for the same reason: what a copy costs on the market today is a property of the exit and not of the unit somebody owns.

**V5, the public item at `7.1`.** The card a stranger sees, with the receipt, the ticket range it landed in, and `0.14` beside it. **Must not** require an account, and **must not** carry a route into another case. `blocks.md` section 4 refuses MWM's "similar items" for this exact node: a shared result that recommends another case is an advertisement wearing a receipt.

### 3.1 Two rows of that table moved on 23 August 2026, and neither move is `D-91`'s alone

| Row | What moved | Which decision |
|---|---|---|
| **Instance value receipt at `5.1`** | **It stopped rendering.** The founder removed the per-item stored value from the product, so the card has one dated figure and not two. **This is a capability leaving, not a density declining to render**, and `F2` is still an MVP row of `cjm-to-be.md` ~~with its home open~~ **whose home `D-91` settled the same day: the round, `D-158`** | **`D-90`**, and `account.md` section 0.7 owns the open question. **Recorded here because this file is the component's field set and it had not been told** |
| **Market price at `5.1`** | **It started rendering**, as the market foot the live card carries. **This table said the figure was `3.3` phase 1 only and the drawn card has carried it since the same day the table stopped being true** | **`D-84`**, and this row is the correction. **It matters to `D-91`** because the settlement on `5.1` is a relation between this figure and the current value, and a relation cannot be drawn between one field the card has and one the field set says it does not |

### 3.2 The settlement line, and whether it breaks the rule this node exists to hold

**The rule, section 0:** no site adds a field the others do not have, names a field differently, or orders them differently. **The settlement renders in three of the five contexts and it renders differently in each:** on `5.1` it is the last row of the card itself, on `5.3` it is a four column table in the page's own block, on `3.6` it is a sentence under the receipt. **Only the first of those three is inside the card at all.**

**The verdict, and it is two answers rather than one.**

1. **On the letter of the rule, no, it does not break it, because the rule governs fields and this is not one.** The settlement is a **relation between two fields the card already holds**, field 8 current value and field 12 market price. **No sixteenth field appears anywhere**, nothing is renamed, and nothing is reordered. Section 7's own open row about "a live current value beside the receipt in inventory" is the shape of what a genuine sixteenth field would look like, and this is not that.
2. **But the rule was already broken, and by `D-84` rather than by `D-91`.** Until the row above was corrected, **the field set said field 12 renders only at `3.3` phase 1 while the drawn `5.1` card carried it.** The settlement cannot be a rendering of two fields the card has if the field set says the card does not have one of them. **The subtraction did not break the rule; it made a break that was already there impossible to keep ignoring.** That is why section 3.1 records the `D-84` row as a correction with its own date rather than folding it into this decision.

**And a third thing, said out loud because the rule does not cover it.** The rule names fields. **It says nothing about a derived rendering that appears at one density and not at the others**, which is exactly what the settlement is. **On the letter this passes; on the spirit it is a new thing on the face of one card and not on the others.** What makes it survive the spirit is that the two fields it derives from are on every card that has an exit, and **the three surfaces that draw it are the three surfaces where an exit exists.** `3.1` and `7.1` do not draw it because neither has one: a catalogue preview is not somebody's item and a stranger cannot withdraw what they are looking at. **If a fourth surface ever draws a settlement without owning an exit, that is the moment this passes from a rendering to a field, and this paragraph is the test.**

### 3.3 Field 12 holds two different numbers, and `D-92` is what made them different

**Opened here 23 August 2026, read off the drawn screens rather than reasoned from the field set.** Field 12 is "market price, its as-of and its outbound link", one field, one name, five densities.

| Where | What the number is | What the route is |
|---|---|---|
| `3.3` phase 1, the drop table's top item | ~~**Steam, in EUR**, with its own as-of, marked not comparable to the coin value until the peg is published~~ **Steam, in coins since `D-132`**, `Steam 50.43 coins, 18 Aug 14:02`, a sample, with its own as-of | **A live outbound link to Steam's market** |
| `5.1` the market foot, `5.3` the market column | **Ours, in coins**, the price we charge for a real copy, since `D-92` | **None**, and none is possible: a link to our own listing confirms nothing |

**Before `D-92` those were one number read at two moments.** After it they are two numbers with two owners, **and the field set calls them one field.** `0.11` section 2c.2 records the same split from the register's side and calls it the failure that register exists to prevent, arriving on the one backlog row with a pattern of 14 behind it.

**This node does not resolve it, and the reason is the rule in section 0.** Splitting field 12 into two fields would add a sixteenth to the card, which is exactly the move section 3.2 spent its argument refusing for the settlement. **Renaming it would rename a field mid-project**, which section 0 forbids by name. **So it is printed as a contradiction with an owner rather than fixed by a component file**, and the owner is whoever settles what `A1` means on this product.

**And one thing follows immediately for stage 04 and after.** A density that renders field 12 **must say which of the two it is showing**, because "market price" alone is now ambiguous on the face of the card. `5.1` and `5.3` already do it in words; `3.3` says "on Steam" in its own line and that is the pattern.

---

## 4. Seven states, and every site inherits all seven. **It was eight until 21 August 2026**

| State | What the card shows | Route out |
|---|---|---|
| **Available** | The density's full field set | Its own destination |
| ~~**Zero free units**, node `3.4`~~ | **Dissolved 21 August 2026, `D-60`.** Every item is current and available, so the state has no subject. It read: the card stays visible and is marked, never filtered out of the list, `D1` makes the roll unable to select it, so the state is a fact about the shelf rather than a warning about a risk | **Gone.** Node `3.4` is dissolved and `case.md` section 6 keeps its record |
| **Value unavailable** | An explicit "not available" and what would produce it. **Never a zero, never a dash.** `0.11` rule 3: a dash that reads as zero and a zero that means we do not know are the same lie in two typefaces | The route that would produce the figure |
| **Value stale** | The value with its real as-of, marked as older than its refresh promise. Value is a per-read figure in `0.11` section 6, so its as-of is not optional | Refresh, and the market link on the top item where `A1` applies |
| **Observed rate below the sample floor** | N and the published chance. **No observed percentage.** `0.11` rule 4 | The explanation on `1.2` |
| **Won, receipt minted** | The item plus `F1`, its value and its moment. ~~The chance and the market price are gone, because they were inputs to a decision that has been taken~~ **The chance stays, printed above the item, `D-34`; the value sits on the sell control, `D-38` and `D-39`; the market price leaves as a figure and stays as a link**, section 3 | `5.1`, `7.1`, and the proof through `0.14` |
| **Withdrawing or withdrawn** | The instance state, ~~and the receipt still attached. **A withdrawn item does not lose its receipt**, which is the whole of `F2`~~. **The receipt is not on this card since `D-90` and `D-91`; it stays on the round, where a withdrawn item's roll still prints it, `5.9`. Struck in round 16 by `D-158`** | `5.3` |
| **Image unavailable** | Every load-bearing field is text and the card is still complete: weapon, skin, wear, rarity in words, value. `0.11` rule 8 is the reason the identity was never in the picture in the first place | None needed. The card is not broken, it is plainer |

~~**The zero-stock state is the one that earns the node.** No competitor in the bank does it: `blocks.md` section 3 records that skin.club and Hellcase drop unavailable items rather than mark them, so their shelf is silently short instead of legibly empty. `D1` is an architecture row, and this state is the only place a person ever sees that architecture working.~~ **Void since `D-60`, with the state it praised: what earns the node now is section 0's rule, one field set across five densities.**

---

## 5. Five rules that are not styling

### 5.1 Three axes, never one chip

Rarity, wear and StatTrak vary independently. A single "covert" badge tells a person nothing about whether this unit is Factory New or Battle-Scarred, and those are different amounts of money. `F1` exists because they are.

### 5.2 A chance and a value never travel alone

`blocks.md` section 4 records the finding plainly: **neither Hellcase nor skin.club shows chance and current value on the same item.** Hellcase gives the chance in the table and the value only in a "last 7 days top drop" strip; skin.club gives the value in "last top skins" and hides the odds behind a control. `D2` requires both, on the card, at the same moment.

**A chance without a value is a lottery ticket with no prize printed on it. A value without a chance is a shop window.** Where one of the two is missing, the state is "value unavailable" and the card says so, rather than the pair silently becoming a single number.

### 5.3 The rarity slot has seven values and no colour decision

Seven tiers are established. The treatment is stage 06's, and it is constrained by a `[?]` that stage 06 has to close first: whether this ladder is the game's rather than any platform's. **And rarity is never carried by colour alone, in any density.** Seven hues with no text is a ladder only a player who already knows it can read, and it disappears entirely for anyone who cannot separate the hues. The rarity has a name, and the name is in the card or in its accessible name.

### 5.4 The card renders, it never computes

Same rule as `0.14` rule 2, for the same reason. The chance is published configuration, the value is fetched, the receipt is a settled fact, the ticket range comes with the entry. **No field on this card is derived in the browser.** `E1` makes divergence between what is animated and what is credited impossible by construction, and a card that recomputes a value reintroduces exactly that class of divergence one screen later.

### 5.5 ~~No sell,~~ no repeat, no upgrade, and no key bound to any of them. **Sell arrived by `D-38`**

`blocks.md` section 12 calls Hellcase's keyboard row the single most telling block in the whole bank: **GET on ENTER, QUICK STOP on SPACE, SELL on S, REPEAT on R.** One key liquidates what you won and one key spends again.

~~None of the three is a capability in round 1. There is no sell row, no repeat row and no upgrade row in the MVP backlog, and upgrades are `LATER` on Related Job 4.~~ **Superseded in part by `D-38`: selling back for coins is in round 1 with no backlog row and no parent, and it sits on the phase 3 card of a batch with a confirmation, `D-143`.** There is still no repeat row and no upgrade row, and upgrades are `LATER` on Related Job 4. **If one arrives it arrives with a parent and with a confirmation, not with a keystroke.** This rule is on the card rather than on `3.6` because the card is where such a control would naturally be added by someone who had not read this.

---

## 6. The three-part name, and it is a real layout problem at 360px

A skin's identity is three fields and sometimes four: **AK-47, Redline, Field-Tested, StatTrak.** Beside it sit a value, a chance and a ticket range. At 360px that is a paragraph pretending to be a label.

- **Weapon and skin are two fields, never one string.** A person scans for the weapon and wants the finish, and a single concatenated line makes both unscannable. This also survives the day a filter needs to sort on one of them.
- **Wear abbreviates and its accessible name does not.** FN, MW, FT, BS on the card, per `blocks.md` section 10 which found both conventions live; the full form in the accessible name, because "FT" read aloud is not a wear grade.
- **The value never truncates, never wraps and never shrinks below the name.** It is the one field that must be legible at every density. Truncated money is not a smaller truth, it is a different number.
- **The drop table is a table and reads as rows at 360px**, not as a two-across grid that halves every field. `blocks.md` section 4 takes Ableton's wide comparison table for exactly this reason: the drop table **is** a comparison table and should be built as one.
- **Chance precision is `[?]` and the card reserves room for the widest observed form.** Hellcase publishes to three decimals, 0.207 percent to 13.386 percent, `blocks.md` section 4. The baseline publishes to two and in one observed case to three, `baseline.md` section 4. Ours is not chosen, and a layout that fits 0.21 percent and breaks on 0.207 percent has been drawn against a guess.
- **The card never scrolls the page sideways.** Any density that overflows scrolls inside its own container, which at 360px is the drop table and nothing else.
- **The accessible name is the item, not the row.** Weapon, skin, wear, rarity in words, then the numbers. A screen reader that opens with a percentage has announced a statistic rather than an object.

---

## 7. What this node does not decide

| Open item | What is missing | Owner |
|---|---|---|
| **Is the seven-tier ladder the game's palette** | Six of the seven values look like the CS2 client's own, which would decide whether the ladder may be restyled at all. **Model memory, `[?]`**, and the check is one Valve or Steam page compared against the seven values in `blocks.md` section 10 | Stage 06, before it derives any rarity treatment |
| **Chance precision** | Two decimals or three. The card's widest field depends on it, and so does whether 0.025 percent is expressible at all | Production, with the weight table, before stage 04 treats the row as final |
| ~~**A live current value beside the receipt in inventory**~~ **No subject since `D-90`, struck in round 16 by `D-158`** | ~~Entity 4 lists the receipt and no second value, so `5.1` carries one number and not two. A person deciding whether to withdraw today plausibly wants today's figure, **and no row in `cjm-to-be.md` covers it.** Adding it here would be a capability with no parent~~ **`5.1` carries today's figure, the current value with its as-of, and no receipt; the two never sit side by side** | ~~Founder, one backlog row, or it does not ship~~ **Closed** |
| ~~**Float and pattern**~~ **Closed 23 August 2026 by `D-91`, section 1.1** | ~~Field 15. `[ORPHAN]`, no parent in any of the three classes, carried rather than cut.~~ **The job appeared: `5.3` buys a real copy on the market and several copies of one skin sit at one price, so the float is the only thing between them.** Parent Related Job 5, with `B7-1` behind it. **What stayed open is narrower than the row was:** no backlog row asks for float, and `D-91` leaves open whether `cjm-to-be.md` gains one | Closed. **The remaining half is the backlog row**, owner the stage that reopens it |
| **Which field carries float at `3.3` phase 3, `5.1` and `7.1`** | **Opened here 23 August 2026, and the contradiction predates the decision that exposed it.** `F1` requires float and phase on the receipt, field 13, and the density table showed field 15 rendering nowhere. **`case.md` section 17 carries the same contradiction from the entity's side.** `D-91` gave field 15 a parent and did not decide which of the two fields owns those values on the three densities where both would apply | This node and `sitemap.md`, at the pass that reconciles them |
| ~~**Where the instance value receipt lives, or whether it lives at all**~~ **Closed 23 August 2026 by `D-91`, recorded in round 16 by `D-158`** | **Not opened here and recorded here for the first time: `D-90` deleted the receipt from the `5.1` card on 23 August 2026**, and this file went on listing field 13 as rendering there. Section 3.1 corrects the density table. **The capability question is `account.md` section 0.7's and this node may not answer it**, because it decides whether field 13 has any density left besides `3.3` phase 3. **`D-91` answered it: one fact, stored once, on the round, printed on `5.9`'s roll row and `7.1` and not on `5.1` or `5.3`** | ~~**Founder**, through `account.md` section 0.7~~ **Closed** |
| **Which number field 12 is, on the density that is rendering it** | **Opened here 23 August 2026 by `D-92`, section 3.3.** The field is one field and it now carries the Steam price on `3.3` phase 1 and our own price for a copy on `5.1` and `5.3`. **Neither a sixteenth field nor a rename is available to this node**, section 0, so the contradiction is printed. **What this node does decide is the mitigation**: a density that renders field 12 must say in words which of the two it is showing, and all three that render it already do | Whoever settles what `A1` means on this product, `numbers.md` section 2c |
| **Where the preview density sits on `3.1`** | The map's `used by` line names `3.1`, and `3.1`'s own INCLUDES names case tiles and not item cards. Inside the tile, on expansion, or in a search result is a placement question rather than a field question. **Node `3.1` answered at its step: `catalogue.md` section 5 says no `0.6` renders on the shelf, because `D-24`'s risk band summarises the contents. So V1 and the `3.1` column above have no surface, and the `used by` line still lists one** | ~~Node `3.1` at step 6~~ ~~**`sitemap.md`, to strike `3.1` from the `used by` line, or the founder if V1 should come back**~~ **The map struck `3.1` in round 15, step 8b, `D-149`, and this node's `used by` line follows in round 16, `D-158`. V1 coming back is the founder's** |
| **A holding deadline on an unwithdrawn item** | Hellcase converts an unwithdrawn drop to balance after thirty days, stated only in its public FAQ, `blocks.md` section 5. Whether we carry any such rule is `[?]`. **If we do, `G5` puts it on this card before it runs**, which makes it a sixteenth field | Founder, product decision |
| **The rarity treatment itself** | Colour, shape, weight. Seven values exist; what they look like is not IA | Stages 06 and 07 |

**And what belongs elsewhere.** The words on the card: stage 05. Where the card sits on each screen and how many render at once: nodes `3.1`, `3.3`, `5.1`, `5.3` and `7.1` at steps 5 and 6. The definition, refresh class and failure behaviour of every number it shows: node `0.11`. Indexation of the pages that render it: node `0.13`. The proof that sits beside it on `7.1`: node `0.14`.
