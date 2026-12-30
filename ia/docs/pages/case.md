# Node 3.3. Case screen

## As it is now

29 December 2026. The page where a person reads a case, opens it and sees what came out. It holds `3.5` the open, `3.6` the outcome, `3.7` the interrupted reveal, and the daily case, which is this screen with no price. It serves the Main Job. Selling (`D-38`), the daily case (`D-15`) and the heart (`D-24`) have no parent: founder decisions.

### Address and search

| What | Value |
|---|---|
| Address | `/cases/<case-slug>`, read without an account. The three states have none |
| Index | `index, follow`; the state pages `noindex` |
| Title | <Case name>: drop chances, values and RTP |
| Description | Every item in <Case name> with its chance, its value and its ticket range, plus the RTP and the expected value at this price. |
| H1 | The case's name |
| Daily title | <Tier> daily case: items, chances and values |
| Daily description | Every item in the <Tier> daily case with its chance, its value and its ticket range, and the wager that opens it once a day. |
| Breadcrumb and schema | Home, Cases, the case. For the build: `BreadcrumbList`, `Product` with one `Offer`, the case. A skin is never an offer |

### What stands on the screen

In this order at every width. The live drops stand under the header; under 900 px, after the content.

1. **The head:** breadcrumb, How it works, name, number of items, heart.
2. **The Case stage:** the case over a strip of its items, each with its value and no chance (`D-220`). Two to five cases stand side by side.
3. **The Commit block.** A guest: price, Sign in, risk, 1 coin = $1.00, RTP, expected value. Signed in: the count from 1 to 5, Open with the total, risk, the balance after, the same three figures, and a server seed hash for each case, with Copy and the line on what it proves.
4. **Before you open:** how values settle against a real copy, and what Steam must have set.
5. **Best drops:** up to six of its dearest items, each leading to its round. Winner and time show on hover or focus; on touch, the time.
6. **What is in this case:** every item by rarity, with value, chance, wear and tickets, and the date of the values. The dearest links to the Steam Market.
7. **What this case pays:** RTP, expected value, the chance to get back the price, our values against a real copy.
8. **Published against observed:** both rates and the rounds counted, by rarity. The color says whom a change favors.
9. **How this case works.**

**A daily case** has no risk, RTP, count or heart. A chance of a round sum replaces the chance to get back the price. The wager that opens it replaces the price, and the page says reaching it costs more than it returns (`D-344`).

Every price, chance, value, rate and winner is a sample (`D-124`).

### Acts

Steps: `handoff/docs/behaviour.md`, Flow 1.

| Act | What it does | When it refuses |
|---|---|---|
| Sign in | Checks the country, opens Sign in, returns to this case | The country is closed, not launched or not checked |
| Heart | Adds to favorites or removes | A guest is asked to sign in |
| Choose the count | Moves the stage, the total, the balance after and the expected value. A hash already printed stays | While a case rolls |
| Open | One press takes the total and starts the reveal. Coins, round and item are on the account from the press (`D-345`) | A limit in force, named with its end; then a short balance, with both sums and Add funds. Nothing is spent |
| Open, a daily case | Costs nothing, once a day | A limit in force. A tier not reached or already opened has no Open |
| Sell, Sell all | One press sells for coins; the page says it cannot be undone | No Sell while values cannot be read |
| Open again | Spends nothing: the case returns to rest at the same count. Escape does the same | A daily case has See daily cases instead |
| Check this round | Opens the verifier with the round filled in. Several cases: a check for each, in Round details | Never |
| Share this round | Opens the owner's page of the round. Several cases: the dearest item's (`D-364`) | Never |

Keeping needs no press: the item is in My items, where sending to Steam starts (`D-219`).

Where the content is narrower than 830 px, a bar at the foot holds the act and its sum while the act is off the screen (`D-357`).

### States

| State | What is particular | Page |
|---|---|---|
| Guest | Every figure is readable | `case.html` |
| Signed in; another case | Open is ready; each case has its own items | `case.html?account`, `case.html?case=warsteel` |
| Several cases | One total, a hash for each | `case.html?account&count=2`, `case.html?account&count=5` |
| Short of the price | Open stays live and refuses | `case.html?case=nightfall&account&count=3` |
| Limit in force | Press Open: the refusal leads to what is in force | `case.html?account&session=over` |
| Daily, guest | The wager and Sign in | `case.html?case=nova` |
| Daily, ready | Open, and what was wagered since 00:00 UTC | `case.html?account&case=nova` |
| Daily, not reached; opened today | The wager, with no count of what is left; when it opens again | `case.html?account&case=guardian`, `case.html?account&case=silver` |
| The open, `3.5` | The act says Rolling. One case runs sideways; more run down and stop one by one | `case.html?account&count=5`, press Open |
| A gain, `3.6` | The gain with a plus, then what was spent and what the items are worth | `case.html?case=nightfall&account&land=k`, press Open |
| A loss, `3.6` | The same two sums: no minus, no red (`D-221`) | `case.html?account&land=8`, press Open |
| Daily, the outcome | Nothing spent, what the item is worth, Sell, See daily cases; no gain and no multiple | `case.html?account&case=nova`, press Open |
| Interrupted, `3.7` | One line on why, then the outcome in full; no replay | `case-interrupted.html` |
| Values cannot be read | When they were last read; no value, expected value, RTP, risk or Sell (`D-343`, `D-364`). Best drops keep what each item was worth when it was won. Opening stays possible | `case-degraded.html` |
| No observed rate | One line and Provably fair in place of the table | `case-nocounter.html` |

**An outcome prints** each item's chance and value, and in a paid case the value as a multiple of the price. One case adds float, pattern, Inspect in game and the price of a copy on sale. Several cases print the same for each round, except the price of a copy.

### Ways in and out

- **In:** case tiles, the event banner on Home, the daily ladder, the live drops, History, a shared result, a return from Sign in.
- **Out:** Sign in, Add funds, My items, Provably fair, a round's page, Send to Steam, Settings, the Steam Market, Responsible play from a refusal.

### Rules it keeps

- **The result is fixed before the press.** The hash under Open belongs to the round that opens; the reveal only shows it (`D-327`).
- **No near miss.** Once the run slows, nothing rarer and nothing dearer than the result may pass the line or stand on the next card (`D-253`, `D-364`).
- **Live drops stand still** from the press on Open until the outcome is left (`D-364`).
- **No fast mode, no skip, no automatic opening.** The count starts at one on each visit.
- **Less motion** in the system settings stills the run and changes no result.
- **The risk is counted from the table:** the chance that one open gives back its price or more. Under 15 in 100 High, under 30 Medium, 30 and over Low (`D-327`).
- **RTP is counted** from the published chances and values; no page claims a test (`D-355`).
- **A daily case is not a way to win:** a tier and those under it give back less, on average, than the wager costs. With any limit set, the page does not say what was wagered (`D-344`).
- **Make me anonymous** takes a winner's name off Best drops (`D-343`).

### Open

- **How an interrupted reveal is noticed:** the engineer. `handoff/docs/behaviour.md`, Not decided, row 11.
- **Opening from a frozen balance during a review:** the founder and a lawyer, row 1.
- **For the build:** the server checks the country at Open; daily cases publish their real tables. Decided for the build, rows 10 and 4.

---

**Below is the record, to 29 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** page. **Group:** `pages`. **Scope:** MVP. **Cluster:** 3, choose what to open and open it. **Alias:** `S-C2`. **Page type:** T3, object detail with a live event.

**URL:** `/cases/<case-slug>`. Inherited from `0.13`, section 2, not re-decided here.

**Breadcrumb:** Home > Cases > case name. With categories on, Home > Cases > category > case name.

**Purpose.** Let a person read what a case actually costs, actually contains and actually pays, then open it, watch it resolve, and understand the result well enough to check it or to tell someone about it.

**Jobs served.** The **Main Job** in full, quoted from `jtbd.md` because this is the node where it completes: "When I am embedded in the CS2 ecosystem and want excitement beyond the game itself, I want a chance at a rare skin I actually want, with a reveal that feels real and unpredictable, so that I get the rush of a genuine drop and potentially end up with something worth having." Also **Emotional Job 1**, genuine suspense rather than manufactured tension; **Emotional Job 2**, a win worth talking about; **Related Job 3**, verify the outcome after I open; **Related Job 1** and **Social Job 2** in the pre-login reading of the page. **Parent class:** job and barrier together, by rows `D1` to `D4`, `E1` to `E4` and `F1` to `F4`.

**States held in this file:** `3.5` phase 2 the open, `3.6` phase 3 the outcome, `3.7` interrupted reveal. Each under its own anchor, none as a separate file. **`3.4` item at zero free units was dissolved on 21 August 2026 by `D-60`** and its section is kept as a record, section 6.

**Transitions:** `2.1`, `3.5`, then `3.6` and `3.7`, then `1.2`, `5.1`, `7.1`, **and `5.9` from `3.6`, the map's row for the outcome: where the roll goes once the screen closes. An open made in the session lands first in that history since `D-155`; the outcome draws no direct link to it and the render reaches it through the account menu, `0.1`. Added in round 16 by `D-158`.** Entered from `1.0`, from `3.1`, from search, and from any shared link. **`3.4` left this list on 21 August 2026, `D-60`.**

**Amended 23 August 2026 by `D-92`, in three places and no figure moved.** The market the settlement is struck against is named and the answer is us, so **the per-case gap in block 7 stops waiting on anybody and starts being a number we decline to publish**, section 5.3. **The outbound link on the top item keeps its target and loses its reason**, section 3: it points at Steam, Steam is the dearer place, and a control offered as the cheaper alternative can no longer be labelled that way. **And the risk band's hole is half answered**, section 1: the three bands are an input when a case is built rather than a label derived from its drop table, which is a different object from the one `D-24` specified, and the thresholds are still `[?]`.


## Amended 24 December 2026 by `D-355`. The return is counted, and no longer called tested

**Why.** Nobody outside has tested the return, and the pages said somebody had.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Not seen: no return on its public case page | The figure, the expected value beside it, the chances and values both are counted from | **The word "tested" goes: RTP in a figure and in the SEO lines, "average return" in a sentence.** This reverses the label `D-93` kept. The word may come back with a tester and a date beside it |

---

## Amended 24 December 2026 by `D-344`. A daily case is a case screen with no price

**Why.** A daily case could be opened with no word on what is inside it or how likely each item is. SEO: title "{tier} daily case: items, chances and values"; description "Every item in the {tier} daily case with its chance, its value and its ticket range, and the wager that opens it once a day."; H1 the tier's name.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Five daily tiers gated by a wager, `baseline.md` section 4; what a tier's own page shows was not walked, [?] | The case screen, its table, the open and the outcome | **No price, risk band, RTP, count or heart: the wager that opens it stands in their place.** One open a day. The page says that wagering to reach it costs more than it returns, design principle 3. The capability is `I2`, whose parent is empty, `D-15` |

---

## Amended 24 December 2026 by `D-343`. Values unread, and no figure made of them

**Why.** Signed in, the page printed a zero for the expected value, and an open valued the prize at zero and offered to sell it for zero.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Not seen in this state | Opening stays possible | **No expected value, no worth and no Sell until values can be read.** The best drops read Make me anonymous |

---

## Amended 4 October 2026 by `D-164`. The receipt carries the inspect link

**Why.** Round 17 re-read twelve lower rows round 16 carried, against the render; seven still held, and Codex found six stale IA lines.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| An outcome's receipt | Block 2 | **Each receipt line and each roll carries Inspect in game**, Steam's own preview; its asset id is a sample, `D-124` |

---

## Amended 4 October 2026 by `D-163`. Three and four rolls fill their row

**Why.** Round 17 found three cards on the five roll page using three fifths of the row at 360, names hidden.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A row of won items | One row, `D-35` | **Three or four rolls lay out in three or four columns.** A Sell control on a five roll card below 110px stacks its verb over its figure, the one named exception to the no-wrap rule, `conventions.md` |

---

## Amended 4 October 2026 by `D-162`. Each case its own table, and an open reveals its own items

**Why.** Round 17 found Warsteel's table, Ironbound's scaled, holding none of Warsteel's recorded items while their rounds landed in other items' ranges; one Glock with one float and pattern at three values across three cases; Steam's price changing with the case; Open again and Add funds chosen against the balance the wrong way; and a negative balance printed after an open that could not happen. The founder answered `D-160` answer 2.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| One table per case | Ironbound's table as drawn; chances, values and ticket ranges in one table | **A case with rounds on record holds those items** at their recorded chance and their value now, and fills the rest from skins the prototype already prices, never rescaled, with chances solved so the expected value meets the tested RTP of the entry cost; its rounds' tickets land in their own rows. **A case with none keeps Ironbound's rows scaled**, `D-155`. **Steam's price is never scaled.** What this case pays and Published against observed read the case's table. **An open in another case reveals rows of that case's table**, each with its own float and pattern, and an open's value when won and now are one figure. **The outcome's first act follows the balance**: Open again where it covers the next open, Add funds where it does not. **Where the balance cannot cover an open the line says so** instead of printing a negative |

**Samples, `D-124`, marked here:** every table but Ironbound's, its chances and its observed rates; the Steam price of a top item with no shelf, 8 % over our value; with only the prototype's priced skins, an expensive case such as Nightfall puts a high chance on its dearest row to meet the RTP

---

## Amended 4 October 2026 by `D-161`. The outcome remembers what was sold or sent

**Why.** Round 17 found an outcome reopened after a send offering Sell and Send again, and after a partial sale its batch control counting the sold items.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| An outcome after acts | The outcome's acts, `D-38` | **Reopened, the outcome shows each item as sold, cashed out or on its way to Steam**, the batch control counts only what is held, and the no-copy line leaves with its item |

---

## Amended 4 October 2026 by `D-158`. Stale lines struck in place

**Why.** Round 16 of the critique, step 6, found lines in this node that later decisions had reversed and nobody had struck, read by a Claude subagent in Codex's place. They are struck in place, each followed by the line that replaces it and the decision behind it.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| As in the node's own baseline row | Everything the node decided | The receipt no longer stays on 5.1 or 5.3, D-90 and D-91; 3.6 lists 5.9 among its transitions, reached through the account menu |

---

## Amended 4 October 2026 by `D-157`. The five roll outcome prints what was spent

**Why.** Round 16 found the five roll outcome printing no spent figure, while `3.6` block 3 keeps the cost legible and the one and two roll outcomes carry it on their act.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| An outcome after a spend | The figure on the act, `D-38` | **Add funds to open N again for X coins**, at three, four and five rolls |

---

## Amended 4 October 2026 by `D-156`. Best drops are read from their rounds and name their winners

**Why.** Round 16 found Best drops typing its rounds' figures a second time, and the result pages of four of them saying the account won rounds its history does not hold.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Best drops of a case | Six by value | **The rows read `ROUNDS`.** **The USP-S, Nova, MP9, P250 and the Factory New M4A1-S were won by other people**, each with its own client seed and nonce; the account's AK and Glock keep theirs |

**Samples, `D-124`, marked here:** the winners' names, tallowcs, brisk, oriole_cs, harrow and vandal88, and their seeds

---

## Amended 4 October 2026 by `D-155`. One case page for every case, and an open that reaches its outcome

**Why.** Round 16 walked the open journey: eleven of twelve tiles opened Ironbound, the open screen had no way to its outcome, the outcome was dated 18 Aug while pressed now, Send to Steam opened the AK, a sale left the Send label and the Sending line naming the sold item, Share opened the stranger's view and Check all opened an empty verifier. The founder answered `D-152` answers 2 and 3.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| One case page per case, an open that reveals and lands on what was won | The three phases of one page and their states | **`?case=` names the case** from one declaration, `WF_CASES`: name, entry cost and risk band are the tiles'; Ironbound is the drawn case and the others render scaled to their entry cost, chances, tickets and RTP unchanged, Best drops from their own records. **An Open pressed in the session takes its cost, runs the reveal for 2.4 seconds and lands on the outcome**, a new round dated 21 Aug 2026 09:31 with its own seed, nonce and hash, credited to the value held once; history lists it first and My items holds it. An Open the balance cannot cover refuses beside itself with both figures. **After a sale** the Send control, its figure and the Sending line name only what is still held, and the saved line says what is left. **The Send figure is the change on the balance, signed, on every count**; its wording is stage 05's. **Share opens the owner's view**, `5.10`. **Check all N opens the list of rolls**, each with its own check |

**Samples, `D-124`, marked here:** every case other than Ironbound, its table and its open, scaled from Ironbound's; the 2.4 second reveal; the session's rounds' seeds and nonces

---

## Amended 3 October 2026 by `D-146`. Three things the render did without a decision, now decided

**Why.** Step 6 of round 15 found three behaviours with no decision behind them; the founder decided them on 3 October 2026.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A case screen | The proof link, the phase 2 pages, the account Open | **V2 opens the verifier prefilled** rather than in place, so the check happens on the page that explains it. **Phase 2 prints no settlement rule**, because there is no result yet to settle. **The Open control on account states passes no gate**, because the gate was passed at sign in |

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** The feed is on the page by `D-59`; the proof link opens the verifier prefilled; the guest Sign in passes 2.1 first by `D-136`; the no counter state drops the ladder and not the table; sold and the count above the balance are drawn; triggers print totals, and three and four open under `?n=` by `D-144`; the SEO copy follows `D-125`; the CLAUDE.md parent is quoted as it reads now; every unmarked sample is marked.

---

## Amended 3 October 2026 by `D-144`. Three and four open honestly

**Why.** Round 15 of the critique found the count switch offering 1 to 5, as the baseline does, while three and four opened the one roll page and spent 12.40; the founder chose on 2 October 2026 to make them work.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A count from one to five | The switch, the total on the trigger | **Three and four render the five roll pages with the first three or four rolls**: what was spent, the hashes, the lanes, the balance after, Sell all, Send to Steam and the settlement line are computed for the count. **Send to Steam on the outcome is signed** like every other settlement figure |

---

## Amended 30 September 2026 by `D-142`. Each roll of a multi-roll open has its own round

**Why.** Round 15 of the critique found "2 round hashes" and "5 round hashes" printing one value, the one-roll Glock's, and four rolls of the five with no record to check.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| One hash per open | The hash chip, variant V1 of `0.14` | **A multi-roll open lists one hash per roll, each with its own copy**, and every roll on the outcome opens its own verifier. The five-roll share opens the M4 of that open, not a stranger's best drop |

**Samples, `D-124`, marked here:** the six rounds of the two and five roll opens, struck at 18 Aug 14:58 from the Ironbound table; **added by round 15 step 6:** the tested RTP, `94.2 %`; the observed rates in block 8, `1.75 %`, `5.08 %`, `8.21 %` and `84.96 %` (since `D-217`), and their roll count, `41 208`; the stamp on the drop table, `Last updated 18 Aug 2026 14:02`, and the degraded stamp, `Last read 18 Aug 2026 09:41`; the outcome Glock's float `0.1174` and pattern `418`, and the price of a copy from us, `19.60`, read 18 Aug 2026 14:58; and the floats and patterns on every batch receipt line.

---

## Amended 29 September 2026 by `D-132`. Every figure on the case screen proves the same round

**Why.** Round 14 of the critique, `wireframes/docs/critique.md` section 14, walked the case family in a browser and pressed every control. Samples are drawn by `D-124` and every sample below is marked as one.

**Baseline row for this amendment.**

| The live product, `walk4_case_1440_26sep.png` and `walk4_case_390_26sep.png` | What we keep | What we change, and why |
|---|---|---|
| Flanks: CASES TO OPEN, five slots, on the left, shown to guests; the like count and the risk skulls on the right | **Two flanks around the title** | **Risk band as a word on the left, Favourite on the right, and the count switch under the stage for an account only.** The like count is refused in section 16; the count sits beside the act it multiplies; a guest has no balance to multiply. Named here, it had no verdict |
| At 390 the title comes first, then the flanks | **The title first** | Below 900 the flanks drop to the row under the title. They stood above it |
| CASE CONTAINS: one uniform grid | The grid | **Three across in the content column, four only above 1100px.** Four in 952px wrapped every figure onto two lines. The D-125 row said four |
| Nothing | | **One line under block 7:** buying an item outright is cheaper on average than opening for it, `B1-2`'s cost, kept and shortened |
| Item actions after the open | **Three exits** | The multi-roll outcomes net their settlement on the Steam control, "Send to Steam, 5.25 coins" and "Send 4 to Steam, 4.10 coins", and say the per item signs in one line. Five rolls leave 12.20 coins, so the repeat control is **Add funds to open 5 again** rather than a price the balance cannot pay |

**The proof chain.** Best drops, the outcome's "Check this round" and "Share it", the result page and the verifier read one record per round in `_nav.js`. The Glock won on the outcome opens the Glock's result and the Glock's seeds. The market link on the top item reads `Steam 50.43 coins`, a sample in coins, where it read 22.15 EUR.

---

## Amended 27 September 2026 by `D-125`. The screen takes the baseline's order back, and every explanation under a figure moves here

**Why.** The baseline distance round, `wireframes/docs/critique.md` section 13, measured this screen at 2193 words against the live case page's 1089, most of those being skin names. The case family was also thirteen hand copies of one body, and seven host pages for the gate, sign in and deposit layers carried a fourteenth to twentieth. **Everything under the stage is now one renderer, `caseBody()` in `wireframes/_nav.js`**, with four states: default, degraded, no counter and outcome.

**Baseline row for this amendment.**

| The live product, `walk4_case_1440_26sep.png` | What we keep | What we change, and why |
|---|---|---|
| "HOW TO VIDEO" over the stage's left edge | The place and the job | **A link to block 10, "How it works",** because we have no video and the section answers the same question. Named, not dropped |
| Title, subtitle, artwork, flanks | All of it | The risk flank draws a sample word, **Medium**, `D-124`, instead of "Not available" |
| Nothing under the artwork | | **The showcase strip keeps names and loses its figures.** `D-47` put chance and value on it; the stage comment already refused a lane that prints numbers, and every figure is one block down |
| Sign in wall with no price | | **The price stays, principle 3.** The caption under the act is one line: the peg and a route carrying RTP 94.2 % and the expected value |
| SKIN PRICES box: prices are fixed, the market may differ | **The box and its place** | **It says the settlement rule, `D-91`:** values are fixed when the case is priced, sending to Steam buys a real copy, the difference settles either way. It replaces the long paragraph block 7 carried. Omitted on the outcome, which prints the same rule with its figures |
| "Before Opening Case": check your trade settings | **The line and its place** | Worded as `G5`'s limits: public inventory and a trade URL, with a route to settings. **It was lost with no verdict until this round** |
| BEST DROPS, one row | The row | Heading plus one route to block 8, the cost `D-32` kept. The explanatory note goes |
| CASE CONTAINS: one uniform grid, high to low, stamp "Last updated" at the end | **The grid shape and the stamp's place** | **One grid over the whole table, ~~four across on a wide column~~ three across in the content column and four only above 1100px, `D-132`.** Tiers stay in the markup and the order, section 3, and travel on the card; the per-tier visual break goes, since it left empty cells and doubled the height. The market price moved onto the top item's card, `A1` |
| Nothing | | **Block 7 is figures only:** tested RTP, expected value, chance to get the entry cost back, and the settlement figure drawn as a sample, `-6.2 %`, `D-124`. Section 5's derivations and the denomination argument stay here and leave the screen. "100 000 tickets" goes |
| Nothing | | **Block 8 keeps its table and one line.** `D-B`, `D-C`, the fork rule and "not the round proof" stay in section 4 |
| Nothing | | **Block 10 is two paragraphs.** The delivery failure answer belongs to support's questions, and "a row never disappears" is a rule for us |

**Phase 2 and 3.** The open keeps one line and the hash; the reduced motion sentence is section 7.3's rule and not copy. The outcome drops "Phase not applicable", the sell-back explanation and the float band hole, and **gains the third exit as a control carrying its number: Send to Steam, 6.70 coins,** beside Open again and Sell, which is the baseline's item actions. The header balance now agrees with what was spent on every phase 2 and 3 page, and the value held rises by the win.

**What this does not decide.** The real risk band thresholds~~, the settlement figure's value and the reset moment stay open items in section 17 and in `0.11`~~ and the settlement figure's value stay open items in section 17 and in `0.11`. **Corrected in the step 8 pass: the reset moment is not this node's.** It belongs to the daily ladder `0.15`, which the case screen does not carry, and it is open in `home.md` section 9 and entity 13 of `sitemap.md`.

---

## 0. Three phases, one page, and the phases are states rather than routes

`cjm-to-be.md` states it and both IA layers carried it: choosing, opening and the outcome are one address. **The person never navigates during the main job.** The URL does not change between reading the drop table and holding the item.

| Phase | Node | What is on the stage | What the person is deciding |
|---|---|---|---|
| **1, choosing** | `3.3`, this section set | Cost, chances, values, tested RTP, expected value, the whole drop table | Whether this case, at this cost, is worth it |
| **2, the open** | `3.5` | The reveal, the hash chip, nothing else | Nothing. `cjm-to-be.md` T6: "Triggers the reveal and watches. Nothing else happens in this phase" |
| **3, the outcome** | `3.6` | The item, its receipt, the route to the proof, the route out | What this is worth, and what to do next |

**The stage is one box and it is the same size in every phase, `D-48`.** If the phases are states of one page rather than three pages, then **the region they happen in is one region**, and a region that changes height when a state changes is three layouts wearing one URL. It ranged from 128px to 501px across the fourteen drawn pages before this rule, so the commit block, the Best drops row and the whole drop table moved up and down under a person walking one flow.

**The content is centred in the box rather than stretched to fill it.** A phase with less to show shows less, **in the same place**. What does stretch is the thing the phase is actually about: the case artwork in phase 1, the reels in phase 2, the item cards in phase 3, each taking whatever the box has left after the labels around it.

**And the batch receipt left the page's flow entirely, `D-48` then `D-51`.** One line per roll made the five-roll outcome the tallest stage on the page and the one-roll outcome the shortest, so it came out of the frame. **Then it came out of the flow**, because at five rolls it was five lines of float and pattern **standing between the results and the two acts**, and the last thing read before a person spends again was machine detail.

**It is a disclosure and not a deletion.** A control beside the two acts opens it, on hover, on click, on Enter and on Space. **`F1` and `F3` are both still satisfied on this screen:** the route to every roll is in the link row, in the open, and the per-roll float, pattern, phase and proof link are one control away.

**What is never in a drawer:** the cost, the odds and the sell prices. **Design principle 3 binds those and none of them moved.** The distinction the drawer draws is between **the result and the paperwork**: the cards are what happened, the buttons are what to do next, and the instance fields are how to check it later.

**The single outcome keeps its line in the open, and that is deliberate rather than an oversight.** One item has one line and it sits directly under the thing it describes. **A drawer for one line would be a control that hides less than it costs.**

**One consequence that belongs in the SEO block and is written here because it is structural.** Phase 1 is the document. Phases 2 and 3 exist only after an interaction, so **a crawler and a first-time reader see exactly the same thing, and that thing is the full drop table with every number on it.** `0.13` section 4.3 makes this the product's position against the category: a login wall in front of the numbers is also an indexation wall, and ours does not exist.

---

## 1. Phase 1. Content blocks, in mobile order, each with its parent

Composition from `blocks.md` section 4, T3 object detail with a live event. Order reasoned at 360px.

| # | Block | What it holds | Parent | Source |
|---|---|---|---|---|
| 1 | **Breadcrumb and H1** | Home > Cases > case name. **The H1 is the case name**, `0.13` section 5, because that is what the person came for and what the query matches | `0.13` | Bank T2 **LEAVE** on Hellcase's buried H1 |
| 2 | **The case** | The case artwork, large, on a framed stage. **The lane renders from the moment a person can open, `D-32`: a guest sees the artwork alone**, item count, the one line that says what kind of case this is, **the risk band in a zone of its own on one flank and the favourite control on the other**. **Since `D-46` the lane at rest carries this case's items and drifts**, and **it carries one lane per chosen roll** | Main Job, `jtbd.md`. The Case entity in `sitemap.md`. The lane by section 0, phases as states of one page. The band by `D-24`, the favourite by `D-24` with **no parent in the three legal classes**, printed | Bank T3, Refero MWM hero card, plus **six founder captures of 19 August 2026**, three of the live product and three of two competitors |
| 3 | **The commit block** | **One row of exactly two things, and the second is always the trigger, `D-33`.** Beside it stands the entry cost for a guest and the count switch, one to five, for a person with an account. **The trigger's label is the act actually available: `Open` with the total for a person who can open, `Sign in` for a guest, `D-32` as `D-105` narrowed it on 1 September 2026: the act, never the provider, because the layer behind it offers four and a trigger naming one of them names the one a person may not have.** **The press opens `2.4` on this page rather than turning to it**, `D-54`. Plus the peg, `C1` as `D-28` rewrote it and `0.11` rule 10 which names this block as the last surface before money moves. **No frame around it.** **Nothing else.** **Persistent: the cost is on screen while the choice is made, never only after it** | Design principle 3 in `CLAUDE.md`, "where money is about to be spent, odds, cost and expected value are visible and legible". **The switch is founder decision `D-31` and it rides on `C2`**, which does not exist yet and is printed as the condition | Bank T3 **TAKE**, Refero Fresha's persistent summary with a full width continue. The switch from all three case-page captures of 19 August 2026 |
| 4 | **Best drops** | This case's biggest outcomes, **ranked by value**, each carrying its value in coins and its moment, each landing on `7.1`. **No multiplier and no person** | Related Job 1 read at this node, drops actually happen and they happen in **this** case, plus `A3` for the no-invented-content rule it inherits. **Founder decision `D-32`**, which reversed the rest of a refusal in section 16 | The baseline's "Best drops" row, Hellcase's "Last 7 days top drop", skin.club's "Last top skins". **The carrier and the ranking both taken, the multiplier and the tuned window refused** |
| 5 | **The drop table** | Item cards `0.6`, grouped by tier, in ticket order. **Published chance and current value on the same card**, plus wear, StatTrak, ticket range, and the outbound market link on the top item. **The free-unit count left this block on 21 August 2026, `D-60`** | `D2` with `A1`. `B7-2`. **`D1`, `A2` and `B8-1` left the same day** | Bank T3 **TAKE** Hellcase's full pre-login drop table, **DIFFERENT** on the pairing, section 2. The card grid form from four live pages, section 3 |
| 6 | **The freshness stamp** | When the values on this table were last read | `0.11` rule 2, an as-of on anything that moves | Bank T3 **DIFFERENT**: skin.club's "UPDATED 11 MINUTES AGO". **We take the stamp and refuse the door** |
| 7 | **The case numbers** | **Published tested RTP for this case** and **expected value at this entry cost**, each with its unit, its as-of, its route and its derivation. **Nothing else on this page prints these two figures, `D-31` having reversed `D-30` on that point the same day; the commit block carries the cost and the peg and nothing else, and owes a route to here.** **Since `D-91`, 23 August 2026, it also carries the settlement**: a fifth figure for how our values across this case stand against the market, whose value is unpublished, **the denomination of the expected value stated in words**, and **the rule sentence itself**, section 5.1 | `D4`, on design principle 3 and `B1-2`. **The settlement additions on row `A1` applied rather than invented, plus barrier `B7-1` and design principle 1 quoted by its `D-14` limit** | Bank T3 **TAKE the absence as the opportunity**: neither Hellcase nor skin.club prints RTP, EV or an observed rate anywhere on a case page |
| 8 | **The tier ladder** | One row per rarity tier: **published percentage, observed percentage, N**. **Conditional on `D-B`** | `D3`, on `B7-2` pattern of 11 and `B6-2` pattern of 9 | Bank T3 **DIFFERENT** against Hellcase's "last 7 days top drop" |
| 9 | **SEO text** | The H2 and H3 block `0.13` places | `0.13` | Bank T1 **TAKE**, four of four competitors |
| 10 | **Footer `0.2`** | Global, unchanged | Node `0.2` | Global shell |

**Ten blocks, reordered on 19 August 2026 after the founder put six live captures beside the drawn screen.** Three things moved and each is argued below rather than listed: the contents came up onto the stage, the two case numbers came forward onto the commit block, and a row the node had refused came back as a carrier with its ranking removed. `docs/decisions.md` `D-30`.

**The stage is the reveal lane standing still, and it carries the case artwork large.** The paragraph below says the frame in phase 1 is the reveal's frame in phase 2. **In phase 2 the lane is the thing that moves. In phase 1 it is at rest under the artwork**, which is the same region holding the same object in two states rather than two layouts trading places. Drawn as an empty frame it was 150px of dashed box above the entry cost at 360, and phase 2 would still have had to build the lane from nothing.

**The lane prints no figures at all, and that is the correction of 19 August 2026 rather than the first draft.** It was first drawn as nine tiles carrying a value and a chance each, on the reasoning that a strip of values alone is the shop window section 2 names. **The founder read the result as too much information on the stage and the reading is right:** the rule against a value with no chance beside it binds any surface that prints a value, and **the honest way to satisfy it here is to print no value, not to print two.** The lane is the reveal's track, not a second listing, so it makes no claim and needs no pairing. **Every figure about this case lives in block 5**, where it sits beside the ticket range, the tier grouping and the market link that make it checkable.

**The cost that refusal printed has now been paid, and `D-47` is what pays it.** The paragraph that stood here said it in advance: "the stage now shows what the reveal will look like rather than what is in the case, so a person who reads only the first screen learns the case's name, its cost, its tested RTP and its expected value, and nothing about its contents."

**The stage is two objects, and until `D-47` it was one.** That is the whole of it, and separating them dissolves the conflict the 19 August cut was about.

| Object | What it is | What it prints |
|---|---|---|
| **The reveal boxes** | **One per chosen roll.** Each is where one roll's artwork lands, so choosing two draws two and choosing five draws five | **Nothing.** A track is not a listing, and there is no pointer on any of them |
| **The showcase** | **One horizontal strip, and it never multiplies.** It is what is in this case, and what is in the case does not change because a person asked for two of them | ~~**Artwork, name, current value and published chance.** Nothing else~~ **Artwork and name, since `D-125`**, which reversed the half of `D-47` that put figures on the stage. Every figure is one block down |

**The cut of 19 August removed figures from an object that was the reveal's track. The showcase is not that object.** `D2` requires a published chance beside a current value, and the cut was enforcing exactly that rule in the only way available at the time: "the rule against a value with no chance beside it binds any surface that **prints** a value, and the honest way to satisfy it here is to print no value, not to print two." **Once the strip is a listing rather than a track, printing both is not the compromise, it is the requirement.**

**Superseded by `D-125` on the two figures: the strip keeps names and loses its value and chance, so the argument below reads as the record of `D-47` rather than as the render.** ~~**Four fields and no fifth, and the limit is the point.** The ticket range, the wear axes and the outbound market link stay in block 5, which is the surface that makes those figures checkable. **The strip is a sample of that table and routes to it** rather than trying to be a second one. **Two surfaces printing one pair is a real cost:** they render from one source, and if they ever disagree the page is broken rather than merely untidy.~~

**It carries `aria-hidden` and the table below it does not.** Nine items read twice is nine items read twice, and a moving region is a poor thing to make a screen reader walk. **The complete, grouped, checkable listing is one block down and is not hidden.**

**The drift has a job, which is the test `CLAUDE.md` sets for motion.** Design principle 2 cuts motion without an emotional or informational job. **Its informational job is that a strip which moves is legibly longer than the frame**, so a person reads it as a sample of a set rather than as the set. **Its emotional job is principle 4**, the platform being alive rather than a page at rest. **It is not a spin.** A spin is a settled roll being revealed, it has a pointer and it ends; this has neither and never resolves on anything.

**Three limits on it, and each closes a way it could lie.**

| Limit | Why |
|---|---|
| **No pointer, ever, in phase 1**, on the boxes or on the strip | A marker over an item before a roll exists points at a result that has not been decided, which is `E2`'s near-miss objection arriving one phase early |
| **It stops under `prefers-reduced-motion`** and renders the same items still | Section 7.3. **A drift a person cannot switch off is decoration with a job description**, and the setting is an accessibility setting rather than a speed control |
| **It is not the reveal's speed and never accelerates into one** | The reveal starts from the settled roll, `E1`. A stage that speeds up on the trigger would be the interface pretending the roll is happening now |

**The guest gets the showcase too, `D-47`.** `D-32` kept the **lane** off the guest screen because a lane is the reveal's track and a guest is two steps from a reveal. **The showcase is not that object.** A guest is the person most deciding whether this case is worth it, which is principle 1 and principle 3 pointing the same way. **Nothing in `D-32` required the contents to be hidden from a guest; it required the track to be.** The guest still sees one box rather than a lane, because a guest has no count to choose.

**No pointer on the lane in phase 1.** All three competitor captures draw a marker over the centre of the strip. Before a roll exists, a marker over an item points at a result that has not been decided, which is the near-miss objection of `E2` arriving one phase early.

**The risk band gets a zone rather than a line of text.** `D-24` made it computable from this screen's own drop table and `0.11` owns the method; neither the method nor the thresholds is set, so it ~~renders as a hole~~ **draws a sample word, `Medium`, since `D-125` by `D-124`**, and the real band stays open. **A hole drawn as a sentence in the corner is a hole that has no size**, and the block that lands there later has to find its own room. Marked as a reserved zone, the layout is already the layout, and what arrives is a value in a place rather than a new element in a full head.

**Half of that hole was answered on 23 August 2026, `D-92`, and the half that was answered is the half nobody had asked about.** The founder named it in passing: **cases are formed at low, medium and high risk.** The band is therefore **an input at the moment a case is built, not a label computed from the finished drop table**, which is a different object from the one `D-24` assumed and the one this node has been specifying against. **What follows from that, and it is a real change rather than a note.** A derived label has a method a reader can rerun on figures printed on the same page, which is the property `0.11` claims for this row and the property that made it recomputable without leaving the screen. **A declared input has no such route**: it is a setting, and a setting is checked by publishing the rule behind it or not at all.

**The thresholds are still `[?]` and ~~the zone still renders as a hole~~ the zone draws a sample, `Medium`, since `D-125`**, so nothing on the screen waits on them. **What changed is what the missing thing is.** It was a formula and a set of cut points; it is now a set of cut points and **the rule by which a case is assigned a band when it is built**. `0.11` owns both, and this node records the half rather than closing the row.

**The commit block holds the act and the cost of the act, and nothing else, `D-31`.** Earlier the same day `D-30` moved the tested RTP and the expected value onto it, reasoning that design principle 3 asks for odds, cost and expected value **where money is about to be spent**. The founder read the result and the reading is the correction: **three figures, two explanatory paragraphs and a trigger in one box is not a place where money is about to be spent, it is a page arguing.** `D-31` reverses that half of `D-30`.

**What the block keeps and why each thing is not negotiable.** The count switch, because it is now part of the act. **The total cost on the trigger**, which is the one figure the principle actually protects and the one thing that may never be dropped for height. **The peg**, `0.11` rule 10, because a coin whose rate is not published is the abstraction `B7-1` describes and the rule puts it wherever money is spent. **The state**, because a person who is not signed in must learn that here rather than after tapping. **Everything else is one block down**, and the two figures go back to block 7 where they have their derivation, their as-of, their route and the named hole beside them.

**The cost of that reversal, stated rather than smoothed.** Design principle 3 names three things, and only one of them, the cost, is now at the trigger. The odds and the expected value are one screen below on a page that is one document. **`D-30`'s argument against that position still stands and is not answered here:** a summary under a list is read after the list. What changed is which risk the founder ranks higher, and this file records the trade rather than pretending the earlier argument evaporated.

**The row after the trigger is recent, not best, and it is half of a refusal reversed.** Section 16 refused Hellcase's "last 7 days top drop" and the baseline's "Best drops" row as survivorship by construction: the top drops of a week are not what happens. **The founder put all three references back in front of this node on 19 August 2026 and the carrier came back with them, `D-30`.** `CLAUDE.md` states the rule that makes it coherent: a carrier is inherited and filled with live items, and only a dead item is deferred, never the carrier that would have held it. **The dead item here is the ranking, not the row.** ~~So the row ships holding this case's outcomes in the order they happened, each with the value it paid, and no multiplier anywhere on it.~~ **Superseded by `D-32` the same day, next paragraph: the row is ranked by value and called Best drops.**

**The row is ranked by value and it is called Best drops, `D-32`, and this is the third pass on one block.** `D-30` took the carrier and refused the ranking. `D-31` refused the label because a heading claiming a rank over a list in time order lies about the list. **The founder asked for the ranked row a third time, and a request repeated three times is a decision, not a misunderstanding.** So the ranking arrives with the label, and **the two now agree**: a row called Best drops is sorted by value, which is the one thing `D-31` said had to be true before that word could be used.

**The cost is not argued away and it is not reduced by having been predicted.** This is **survivorship by construction**, in the node's own words from section 16: the biggest drops of a period are not what happens. **The block that says what does happen is the tier ladder, block 8**, and this row's caption routes to it in one tap. **`D-B` is the condition that matters now rather than later:** if the roll history cannot be published the ladder does not render, and then a ranked row of the biggest wins stands on this page with nothing beside it. **That is the state to reconsider the row in**, and it is written here so the question gets asked rather than discovered.

**What stays refused inside the row.** The multiplier, x38.8 on one capture and x536.2 on another, because a multiplier is the survivorship claim compressed into one number. **The window chosen to flatter**, because a parameter that can be tuned upward is a claim. **And any person's name**, which is the clean line between this row and the ticker: the ticker carries people and no values, this row carries values and no people.

**The stage in phase 1 is the reveal's stage in phase 2, and that is structural rather than visual.** Section 0 says the phases are states of one page and that the person never navigates during the main job. **A frame that holds the case artwork while the choice is made, and the reveal once it is made, is what makes that true in the layout** rather than only in the routing: nothing is unmounted and nothing moves, one region changes what it holds. Drawn as artwork in one column with the trigger in another, phase 2 would have to build a stage that phase 1 never showed, and the person would watch the page rearrange itself at the exact moment they have just spent.

**So the commit block sits under the stage and centred rather than beside the artwork.** Section 14 allows either, "the commit block **may** sit beside the case artwork rather than under it". **Both founder captures of 19 August 2026 centre it**, and the argument above is why that reading is taken: the trigger belongs directly under the thing it acts on, and the reveal replaces the thing rather than the trigger.

~~**The ticker `0.8` is not on this page at all, founder decision `D-31`, 19 August 2026.** It rendered here and on `1.0` and nowhere else, and this node used to argue only about its position, keeping it at the foot on the reasoning that a strip of other people's wins beside this product's own spend trigger is the ambient layer competing with the thing it is ambient to. **The founder cut it from this screen rather than moved it.**~~ **Superseded by `D-59`, 21 August 2026: the live feed `0.8` renders on every page as a shell strip, this one included, and on all thirteen case pages.** `D-59` reverses item 6 of `D-31` and keeps `D-31`'s reason as true about the screen; what changed is the surface, a strip identical on every page rather than a block inside this one. **Since `D-140` every feed tile opens its own round.**

~~**Two costs, and stage 04 argued against this change a few hours earlier before the founder took it.** `0.8` is now a component with **one consumer**, against its own node's sentence that it is used by two surfaces "and that is a decision rather than an oversight". And **Social Job 2 was carried on this page by the ticker**, section 13. What carries it here now is block 4, which lands every tile on the same public result `7.1` that the ticker landed on, and which is about this case rather than about the platform. **That is a narrower answer than the ticker gave and it is recorded as narrower.**~~ **Superseded by `D-59`:** the feed carries Social Job 2 on this page again, and block 4 stays beside it, one about this case and the other about the platform.

~~**The claim "renders on `1.0` and `3.3` only" was written in five other files** and every one is corrected in the same step: `0.8` itself, `sitemap.md` cluster 0, `3.1`, `0.1` and `0.3`. A rule that survives in four files is the rule a later stage will follow.~~ **Superseded by `D-59`:** the placement rule now lives in `0.8` alone, "every page".

---

## 2. The two numbers no competitor prints together

**Row `D2`, and the bank proved the gap on live pages on 12 August 2026.**

| Product | Chance | Value | Together |
|---|---|---|---|
| **Hellcase** | Yes, per item, pre-login, to three decimals, 0.207% to 13.386% | Only in a "last 7 days top drop" strip | **No** |
| **skin.club** | Behind a **[ CHECK ODDS RANGE ]** control | In a "last top skins" strip | **No** |
| **The baseline** | Yes, per item, pre-login, down to 0.01 and in one case 0.025, with the ticket range beside it | The price, in coins | Yes, in coins |
| **Here** | Yes, per item | Yes, per item, in coins, with the peg on the commit block | **Yes** |

**The one thing the baseline already does, and what it changes.** `baseline.md` section 4 records the finding in its own words: `D2` is **not a new capability, it is an inherited one.** The baseline publishes chance, price and ticket range per item, pre-login, on every card. What it publishes the price in is coins, and **since `D-28` of 19 August 2026 so do we**: the denomination is no longer the divergence. **The pairing survives the migration on one condition instead, and it is the condition `D-28` ships under:** the peg is on the commit block, so a published value can be converted by the person reading it. **The real distance between the baseline and this map is rows `D3` and `D4` and a provably fair page a logged-out person can open**, not `D2`.

**Why the pairing is the point rather than either number.** From the bank, verbatim: a chance without a value is a lottery ticket with no prize printed on it, and a value without a chance is a shop window.

**The freshness stamp, and the door it comes attached to.** skin.club stamps its odds panel "UPDATED 11 MINUTES AGO" and puts the panel behind a control. `0.11` rule 2 requires the stamp on anything that moves and the value figures are a per-read class, so **the stamp is taken and the door is refused.** Their freshness discipline is real, and their default is to hide the number the person came for.

**What the stamp is attached to, precisely.** One stamp on the drop table, covering the value column, which is the per-read figure. The published chance is static until the configuration changes and carries no stamp, `0.11` section 6. **Two figures on one card with different refresh classes must not share one as-of**, because a stamp that covers both quietly claims the chance was re-read too.

---

## 3. The drop table is a comparison table, and it has an order for a reason

**Built as a table, not as a decorated carousel.** Bank T3 **TAKE**, Refero Ableton: a wide comparison table with expandable detail, sortable and readable.

**Rendered as a uniform card grid at every width, amended 19 August 2026, and the comparison property is what the amendment has to protect.** Section 1 block 5 always said item cards `0.6`; section 14 granted desktop "a real multi column table" and the two readings had never been made to agree. **All four live pages walked for this node render a grid**, the baseline four cards across, Hellcase six, skin.club six. What makes a grid a comparison rather than a wall is a rule rather than a shape: **every field sits in the same place on every card and no card omits one**, so the grid is read column-major exactly as a table is, and a person comparing two items compares two identical anatomies. What a grid buys over a five column table is the artwork at a size where the item is recognisable, **and a skin is recognised by its finish before it is recognised by its name**, which is `0.8` field 8's argument applied to a static list.

**The markup stays a table and only the presentation is a grid.** The tier grouping is a row group, the tier heading is a row and not a heading, and each cell keeps the column name it belongs to as a visible label. **A grid of divs would have thrown away the row group, the caption and the header association in exchange for a layout CSS can produce from the table anyway.**

**Grouped by rarity tier.** `blocks.md` section 10 walked the ladder live on two Hellcase case pages: **seven tiers, and the seventh appears only on a case that contains knives or gloves.** Grouping is not decoration here: row `D3` puts the observed rate counter "beside every published tier percentage", so the tier is the unit the counter attaches to, and a table with no tier grouping has nowhere to put ~~block 5~~ **block 8, the tier ladder**.

**Ordered by ticket range inside each tier, and that is the default.** The ticket range is the interval the roll resolves against, `baseline.md` section 4 and the Drop table entry in `sitemap.md`. **An order a person can reconstruct is an order they can check**, which is the same argument `0.14` makes about the hash. Sorting by chance or by value is a control the person may apply, and every row keeps its ticket range, so the checkable order is never lost.

**Card fields, from `0.6`.** Weapon name, skin name, wear grade, image, current value, drop chance, ticket range, rarity treatment. **Rarity, wear and StatTrak are three axes and not one**, `blocks.md` section 11, which records that `0.6` gained a third field from the bank pass. **The free-unit count `A2` left this card on 21 August 2026, `D-60`**, with the state it existed for.

**The outbound market link sits on the top item only**, row `A1`, and it is genuinely outbound. `cjm-to-be.md` records that outbound clicks are tracked as an accepted cost and never as a failure metric, which is what stops the link from being quietly weakened later. `flows.md` flow 1 paints that route red because it leaves the product, and T2 accepted the cost in writing.

**Amended 23 August 2026 by `D-92`, and the route survives while the reason for it does not.** The founder named the venue `A1` asks for and the answer is us. **The link drawn on this screen points at Steam and it should stay pointed there**, because Steam is the one number in the chain a stranger can read without us and a link to our own listing would prove nothing.

**What breaks is what the link says it is for.** `cjm-to-be.md` describes it as "an outbound link to buy it on the market instead", and the drawn label reads "Open on the market". **Since `D-92` a copy from us is 39 percent and 27 percent under the Steam listing on the two walked captures**, so a control offered as the cheaper alternative leads to the dearer place while we sell the same copy cheaper. **A concession that costs the reader money is not a concession.**

**The defect predates the decision that exposed it, and by hours.** `D-91` already fixed that the settlement is struck against a purchasable copy and never against the Steam listing, and that the Steam listing is the higher of the two. `D-92` removed the last reading under which that could be overlooked.

**So the route is not in question and its wording is**, and this node does not write the replacement: whether we tell a person the cheaper source is us is a claim about our pricing and belongs to the founder before it belongs to stage 05. The accepted-cost protection above is kept whole because it has to survive whatever the label becomes. Full working and the verdict on `A1`: `numbers.md` section 2c.

---

## 4. The observed rate counter, and the condition travels with it

**Row `D3`, conditional on `D-B`, and on `D-C` in common with every published figure on this map.** Both conditions are printed here rather than in a footnote, because this is the block that does not ship if either comes back negative.

| Column | What it is |
|---|---|
| **Published** | The tier percentage, the same number the drop table's cards sum to inside that tier |
| **Observed** | The outcome count from the same settlement ledger that pays users, as a percentage |
| **N** | How many rolls that observation is over. **Printed always, and printed alone below the sample floor**, `0.11` rule 4 |

**Never reset, and a configuration change forks it.** From `D3` verbatim: the old configuration keeps its history and stays visible, the new one starts at zero and says so. `0.11` rule 5 generalises it: a counter that silently absorbs a weights change is worse than no counter.

**What this block is for, and the honest limit on it.** It is the only capability on the map that speaks in the same unit as the complaint. `cjm-to-be.md` answer 2: at launch this row is infrastructure and **it does not close `B7-2` until N is large enough to say so.** Until `D-B` returns, `B7-2` is answered by `D2` and `D4` and by nothing else, and that is recorded as a materially weaker answer rather than assumed away.

**It is not a personal figure and never becomes one.** `cjm-to-be.md` dropped personal streak math in the same divergence that chose this row: correct mathematics delivered next to a spend button to a losing user is loss-chasing encouragement and the single easiest artefact to hold up in a hearing. **Nothing on this page compares a person's own results to the published distribution**, in any phase, including the outcome.

**And it is where the round proof stops.** `0.14` section 0 sends the weight-table question here by name. The proof block on this page proves the roll was fixed before the click. **This block is the other question**, and the two are never merged into one claim.

---

## 5. Tested RTP and expected value, and one of them is recomputable on the page

**Row `D4`, on design principle 3 quoted by name: "odds, cost and expected value are visible and legible. Cost never hides inside excitement."**

| Figure | What it needs beside it | State when it is missing |
|---|---|---|
| **Published tested RTP for this case** | **Who tested, when, over how many opens.** `0.11` section 10 carries this as open: `D4` says "published tested RTP" and does not say tested by whom | Missing, explicitly, `0.11` rule 3. Never a zero, never a dash |
| **Expected value at this entry cost** | Nothing external. **It is recomputable with arithmetic from the chances and the values printed on the same screen** | Missing only if the values are missing |

**`0.11` calls the EV row the strongest in the register**, and the reason is that a reader who distrusts the figure can derive it without leaving the page. That property is a layout requirement, not a nicety: the EV figure and the drop table have to be on the same page, which they are, and the values in the table have to be the values the EV was computed from, which is a production rule this node states and stage 04 carries.

**A named comparison is allowed and bounded.** `0.11` rule 9 and its `aarrr.md` split: Hellcase 82.1 percent and DatDrop 80.6 percent across 118 cases are **tested** figures; Key-Drop 89 percent and Clash.gg 90 to 92.8 percent are **stated** ones. **A comparison never mixes the two**, and if only stated figures are available for a competitor, no comparison is printed at all.

**Both figures render before login**, `jtbd.md` MVP Core Job 1 and `D4`'s own row, which names published RTP as one of three things no competitor surfaces pre-login.

**And both render here rather than on the commit block**, `D-31`, which reversed `D-30` on that point the same day. The trigger carries the cost and the peg and nothing else. **What this block owes in exchange is a route from the trigger to itself**, so a person who wants the two figures at the moment of spending is one tap from them rather than one search.

### 5.1 The settlement rule, `D-91`, and this page is the earliest place it can land

**Added 23 August 2026 by founder decision.** On this product a win is a credit note rather than a delivery: **the item is credited at our value for it, and taking the real thing out to Steam means the platform buys a real copy at whatever it costs on the market that day.** In one walked capture the difference was **five times** the value of the win, and a copy of it costs **six times** what the win was credited at (`23.04 / 4.48 = 5.14`, `27.52 / 4.48 = 6.14`). **The earlier wording said the difference was six times and that was the market price's ratio, not the difference's.** `research/docs/baseline-account.md` section 5, and `5.3` section 0b.

**Why the gap is structural rather than a mistake, and the wording carries this.** Prices inside a case are frozen at the moment the case was priced, because **re-pricing one item re-prices the case and moves the value of every unwithdrawn copy in every inventory on the platform.** The market moves daily. **The lag is a property of the model, it will not go away, and a thing that will not go away cannot be handled by hiding it.** So the founder chose to say it before the spend instead of at the till.

**It says both directions and that is not softening.** Four of the nine rows in the 18 August walk had a site value **above** the market start, which is money back rather than money owed. **A sentence that can only describe a surcharge is wrong on nearly half the rows it has to cover.**

**No number is invented in it.** The size of the difference is per item and it moves daily, so the sentence carries the direction and never a figure.

**Amended 23 August 2026 by `D-92`, and one word of the sentence above stops being true.** "Buys a real copy at whatever it costs on the market that day" reads as an outside cost we absorb. **The copy is ours and the price is ours**, taken from Steam and set under it. So the wording on the drawn screens states the fact rather than the picture: **what we charge for a real copy is a different number, also ours and also set against Steam, and taking an item out settles the difference.** **The gap is still structural and the reason above is unchanged**, because the freeze inside a case is what creates it and a price we set on both sides does not un-freeze anything. **What changes is who the reader should hold responsible for the size of it**, and the honest answer is us.

~~**And the caveat travels with the wording.** The founder said "in principle", `D-92` section 2d of `numbers.md`. **If the copy is in fact sourced from a third party at withdrawal time, the earlier wording was right and this one is wrong**, which is why the drawn sentence says a copy has to be bought rather than naming who buys from whom. Owner founder.~~ **Closed by `D-93`, 24 August 2026: "our market, we sell the copy". The hedge is spent and the wording above stands.**

### 5.2 Why block 7 and not the commit row, and the commit row was the other candidate

**Four reasons, and the first one is a decision this node already took once.**

1. **`D-31` cut the commit block to the act and the cost of the act**, after the founder read three figures and two explanatory paragraphs in one box as "a page arguing". **This sentence is a third paragraph of exactly that kind**, and putting it there would be re-losing an argument that was already settled.
2. **This block is the one that carries the derivation, the as-of, the route and the named hole.** The settlement figure needs precisely that treatment, and the sentence is that figure's explanation. **Splitting them would put the claim in one block and its figure in another.**
3. ~~**This block exists on all ten case states; the commit row exists on six.** A rule about what a win actually is may not be absent from four states of the screen that sells the win.~~ **Corrected to the render of `D-125`: block 7 is on all thirteen case pages; the commit row is on six, the phase 1 pages.** The rule itself is on ten of the thirteen: as the Skin prices box under the act on the six phase 1 pages, and as the per-item settlement line with its figures on the four outcome pages, `3.6` at one, two and five and `3.7`, where the box and block 7's fifth figure are omitted because the line says the same with numbers. **The three phase 2 pages carry neither**: they render the case body in its outcome state, so the box is dropped and no win exists yet to print a line for.
4. **The commit row already routes here by name**, which is the exchange `D-31` set when it moved the two figures off the trigger.

### 5.3 The fifth figure, and its value is the thing that is missing

**One figure for how our values across this case stand against the market**, plus **the date those values were last set**. It is the size of the settlement a person would meet on the way out, before any single item is chosen.

| Part | State |
|---|---|
| **The value** | **`[?]`. ~~It renders as an absence and never as a placeholder.~~ Since `D-125` the default page draws a sample, `-6.2 %`, by `D-124`, and the absence lives on the state pages; the real value is still `[?]`.** `0.11` rule 3, missing is a state and never a zero, **and a zero printed here would read as "our values match the market"**, which is the one claim the two walked captures disprove outright. **Amended 23 August 2026 by `D-92`: the value is still `[?]` and it is no longer waiting on anybody.** Both operands are ours, so the figure is arithmetic on two numbers the platform already holds. **It stays absent because we do not hold it in this repository and `CLAUDE.md` forbids inventing one**, and its owner is now a decision rather than a dependency |
| **The method** | ~~**`[?]` and owned by `0.11`**~~ **Decided by `D-93`, section 5b**, which is also where the tested return's own hole is owed from. `numbers.md` names what a method would have to say. **Amended by `D-92`: one of the eight things a method has to state closed**, the venue, and **none of the remaining six waits on a third party**. What a method has to answer instead is how the relation to Steam is stated, because Steam is the only input a stranger can check |
| **The cadence** | ~~**`[?]`.**~~ **Decided by `D-93`, section 5b.** How often it is read is part of the claim, the same way the rolling window is part of the p90's claim. **`D-92` takes the cost out and leaves the claim in:** both sides move under our own hand, so the interval is chosen and not afforded |
| **The as-of on the values themselves** | **`[?]`, and it is marked separately rather than folded in.** Prices inside a case are frozen at the moment the case was priced and the market moves daily, **so the age of the freeze is half of what this figure would mean.** A gap figure with no date behind it cannot be checked by the person reading it |
| **Its sign** | **Unsigned, because it has no value.** When it arrives it carries a sign in both directions, since four of the nine rows in the walk sat above the market rather than below it |

### 5.4 The denomination of the expected value, stated in words, and the label deliberately not renamed

**The expected value and the tested return beside it are returns in coins, at our values.** Inside the coin economy they are true and consistent with each other: win at a value, sell back at that value.

**A person reading "tested return to player" has no way to know it is a return in coins rather than in items they can hold and sell on**, and the gap between those two readings is the whole of `D-91`. So the figure carries one sentence of denomination: **in coins, at our values; what a real copy costs on the market is a different number, and taking an item out settles the difference.**

**And the label is not renamed. No second percentage is added.** ~~Whether "tested return" survives the denomination being stated is the founder's call and `D-91` records it as **still open**.~~ **Closed by `D-93` as a no, section 5b: the label keeps its name.** **This is the formulation offered for it, not the decision taken for them**, which is the same discipline `D-38` used when a capability arrived with no parent: print the cost, do not absorb it.

---

## 5b. Amended 24 August 2026 by `D-93`. The gap figure gets a method and a cadence, the label keeps its name

**Two founder decisions, one row of figures.**

### The per-case gap figure: publish it

`D-91` left this figure `[?]` with its owner at `0.11`, its method undecided and its cadence undecided. **`D-92` removed the reason it was undecided.** While the market was a third party, reading it for every item in every case was a real recurring expense and a cadence was a budget question. **Both operands are ours**, so the figure is arithmetic on two values we hold continuously, and **declining to publish it stopped being a gap and became a decision.**

| | Decided 24 August 2026 |
|---|---|
| **Method** | Every item in the case, **weighted by its published chance**, our value against what we charge for a real copy, as one signed percentage |
| **Cadence** | Every item read at **one moment**, re-read when the case is priced again or when the market moves |
| **Sign** | Both directions |
| **The value** | Still `[?]`. **Owner moved from `0.11` to the founder** |

**The weighting is the expected value's own weighting.** Section 5 already computes the expected value as every chance multiplied by its value. Using a different weighting here would put two figures in one row that disagree about what the case contains, **and a disagreement between two of our own numbers is worse than one number missing.**

**The as-of is half of what the figure means.** A price inside a case is frozen when the case is priced and the market is not, so the age of the freeze is not a footnote on the gap, it is part of it. **A gap figure with no date behind it cannot be checked by the person reading it.**

**Signed in both directions**, because four of the nine rows in the 18 August walk sat **above** the market, which is money back. A figure that can only be a surcharge is wrong on nearly half of them.

~~**The value renders as an absence and never as a placeholder.**~~ **Since `D-125` the default page draws a sample, `-6.2 %`, by `D-124`; the absence is the Missing state on its own pages.** `0.11` rule 3: missing is a state and never a zero, and a zero here would read as "our values match the market", **which is the one claim the two walked captures disprove outright.**

**What changed is who owes it.** It was owed by node `0.11` with no method behind it, **which is a debt nobody can pay because nobody knows what would settle it.** It is now owed by the founder as one value against a published method.

### "Tested return to player" keeps its name

`D-91` stated the denomination in words and left the rename open. **It is closed as a no.**

**A rename owes a method for whatever the new name claims.** "Tested return in coins" invites "and in items?", which is a second percentage with its own window and its own n, and section 4's condition would then apply to two figures instead of one.

**What a reader needs is not a better word, it is the second number.** The denomination sentence says what the return is in; the gap figure two cells along says what the coins do not cover. **Two figures side by side do the work a new name only promises.**

---

## 6. Node `3.4`. Item at zero free units. **Dissolved 21 August 2026 by `D-60`** {#3.4}

**Type:** state. **Scope:** ~~MVP~~ **dissolved.** **Parent node:** `3.3`. **No URL.**

**Every item is current and available.** The drop table is not backed by a shelf that can run short, so this state has no subject and the node is dissolved rather than deferred: a deferred node is one that arrives later, and this one cannot arrive at all under the model the founder set on 21 August 2026.

**The whole section below is kept, unedited, and it is the most valuable thing this node ever produced.** Section 6.1 found a three way contradiction between `D1`, `D2` and `D3` that had no design answer, only a treasury one. **`D-60` does not answer it. It removes the condition that made it fire**, which is a better outcome than any of the three readings, and that is worth reading in full before anyone reintroduces a stock-backed table.

**What replaces it: nothing on this screen, and a requirement one cluster away.** The guarantee moved from the shelf end to the payout end. If a win cannot go to Steam, there is an exchange for a real skin or a sale back to the site. **That is `5.3`'s to specify and it is new**, recorded in `sitemap.md` under the `D-60` debt.

**Kept below as the record of a dissolved node:**

---

**Type:** state. **Scope:** MVP. **Parent node:** `3.3`. **No URL.** **Route out:** back to `3.3`, which is the page it is already on.

**The rule, from `sitemap.md` and `cjm-to-be.md` T5 in the same words: shown before the open and never after.** The card stays in the table, marked, with its free-unit count at zero. The roll cannot select it. `D1` exists so that out-of-stock happens before the win, where it is a published number, instead of after it, where it is a claim made when we already owe someone a knife.

**What the card shows in this state.** Every field it had, plus zero free units, plus the fact that this item cannot be rolled right now. **Not greyed into illegibility**, because the person is deciding whether the case is still worth opening and the item's value and chance are inputs to that decision.

### 6.1 The contradiction this state exposes, and it is not resolvable inside this node

**Three backlog rows are not simultaneously satisfiable as written, and nothing in this repository has said so.**

- `D1` says the roll can only select items with at least one free unit.
- `D2` says a published chance is printed per item.
- `D3` says a weights change forks the observed rate counter, the old configuration keeping its history and the new one starting from zero.

**So what is the published chance of the other items while this one is at zero.** Two readings both parse and they are not the same product.

| Reading | What it means | What it costs |
|---|---|---|
| **A. The chance in force is recomputed over the selectable entries** | The table's percentages move whenever stock moves, and the person always reads the chance actually used | **Every stock change is a weights change**, so `D3`'s fork rule fires, and at any real volume the observed counter forks itself into uselessness. `D1` and `D3` cancel |
| **B. The published chance is the configuration's chance and the zero item is simply unreachable** | The table is stable and the counter accumulates | **The printed number is not the number used**, which is barrier `B7-2` printed in our own drop table. This is the thing the product exists not to do |
| **C. The case is closed to opening while any entry is at zero** | Both numbers stay true and the counter keeps its N | Availability. A large case is unopenable most of the time, and it makes `D-D` a harder treasury question than it already is |

**Recommendation: C for a small backed catalogue, A with a stated recomputation for a large one, and B never.** The choice is not a design decision. It is a settlement and treasury decision that changes the meaning of two published numbers, so it goes in section 17 with an owner and a date, and stage 04 draws the card the same way under all three.

**This is what a state node is for.** Without `3.4` this question arrives at implementation as a bug report about a percentage that moved.

**End of the dissolved node. `D-60` chose none of A, B or C: it removed the shelf, and with it the question.**

---

## 7. Node `3.5`. Phase 2, the open {#3.5}

**Type:** state. **Scope:** MVP. **Parent node:** `3.3`. **No URL.** **Routes out:** `3.6`, and `3.7` if the animation does not finish on this device.

**One sentence from `cjm-to-be.md` T6 governs the whole phase: the person triggers the reveal and watches, and nothing else happens.**

| # | Block | What it does | Parent |
|---|---|---|---|
| 1 | **The reveal** | Renders the settled roll. **Computes nothing**. **One reel per roll when the count is above one, `D-35`, and they stand vertically from two, `D-37`**, each with its own pointer, because each roll is its own settled result with its own hash | `E1`, on `B6-1`, one signal, fatal class |
| 2 | **The hash chip** | `0.14` variant **V1** at the spin trigger, in its pre-roll state. **Never interrupts, never modals, never asks.** **Labelled `Server seed hash`, and `N server seed hashes` on a batch with one value and one copy per roll, `D-142`**: the field name V3 uses, where the chip read `Round hash` | `E4`, Related Job 3 |
| 3 | **The cost, spent** | The entry cost stays legible as a thing that has been paid, not removed the moment it is taken | Design principle 3 |
| 4 | **Rarity differentiation** | Speed, particles, audio and screen emphasis scale with outcome rarity, over the seven tier ladder | `E3`, Main Job and Emotional Job 2 |
| 5 | **The reduced-motion path** | The same phase, honouring the system preference | Design principle 2 and accessibility, section 7.3 |

### 7.1 The three rules that make the buildup honest

**The reveal renders and never computes, `E1`.** The roll is settled before the animation begins. `0.14` rule 4.2 carries the implementation half: recomputation is verification of a settled fact, and the two must not share a code path. **Divergence between the animation and the credit is impossible by construction**, which is `E1`'s own success signal.

**No near-miss theatre, `E2`.** From `sitemap.md`'s emotional table: the deceleration lands on the actual result **without visually passing better items first**. `jtbd.md` names near-miss as a confirmed dark pattern, and `research.md` section 6 names the same thing from the pattern side, "honest buildup, not manufactured near-miss". **What passing covers, `D-253`:** every card that crosses the line once the run slows, and the one card after the one it stops on. From the second card after it the strip is the case's own mix again, so a loss on the cheapest item does not read as a wall of one card, which looks rigged in its own way. **Every other card on the strip is drawn by the case's published chances, `D-257`:** a rare item passes as rarely as it drops and is never placed beside the stop on purpose, so a better item near a loss is chance, not staging.

**The hash reframes the wait, and that is the design claim `E4` actually makes.** `research.md` section 6: the animation is honest theatre over a pre-committed result. The chip is what makes the buildup legible as **watching a settled outcome rather than waiting for one to be decided**, which is precisely how `sitemap.md`'s emotional table describes the mechanism for Emotional Job 1.

### 7.2 Timing, and the two figures the research gives

`research.md` section 6 carries both, and this node prints both rather than picking one silently.

- **"4-6 seconds for single-case (full ritual)"**, in the duration calibration line.
- **"The 3-6 seconds of genuine tension during the spin are the emotional core of the product"**, in the Pattern B rejection.

**Taken here: 4 to 6 seconds for a single open**, the figure from the line that is about calibration. The discrepancy is small and it is recorded rather than smoothed, because stage 04 will time an animation against one of these numbers.

**Bulk opens are in round 1 since `D-31`, so the 0.5 to 1 second per card figure now has something to attach to.** It was recorded as unattached here and in section 16, and both places are amended rather than left standing.

**Where it is spent: on the settling, not on the running.** `D-35` draws the reveal at two rolls and at five, one lane per roll, and **the lanes run together and lock one after another** at that interval. The alternative reading, one lane resolving five results in turn, is five waits, and by the second of them the person is watching a machine rather than their own roll. **The whole batch therefore costs the single-open 4 to 6 seconds plus 0.5 to 1 second per additional lane**, rather than five times the single-open duration.

**And it never becomes a reason to open more.** The batch is not faster per roll as a feature and the page never says so: that is a volume argument wearing a timing figure.

### 7.2b The axis changes with the count, and the axis is doing work

**One roll runs horizontally. Two or more run vertically, side by side, `D-37`.**

**Stacked horizontal lanes put every extra roll below the previous one.** The second roll is further from the eye than the first, the fifth is off the first screen, and the batch acquires an order it does not have: all the rolls were settled at the same moment and none of them is first. **Standing them side by side puts every roll at the same distance from the eye**, and it gives the batch **one pointer line across all of the reels** instead of five markers at five heights.

**A single roll stays horizontal, and that is not an inconsistency.** With nothing beside it to compare against, the wide axis is the one that gives the artwork its room. The axis changes when there is more than one thing to line up, which is the only condition that makes the vertical reel better.

**Phase 1 follows the same rule, `D-46`, and it did not until then.** The node already said the stage is "the reveal lane standing still" and "the same region holding the same object in two states rather than two layouts trading places". **The state matrix then said phase 1 was unchanged when the count moved**, which made the stage the reveal's lane standing still only at a count of one. **A stage that shows one lane and then opens five is a layout trading places at the moment of the tap**, which is the thing the paragraph above exists to forbid.

**So choosing a count redraws the stage at rest into that many boxes**, one per roll, and **`D-47` corrected what the count moves.** `D-46` had multiplied the drifting strip along with them, which made the case's contents appear to double when a person asked for two openings. **What is in the case does not change because somebody wants two of them.** The boxes are the reveal and they multiply; the showcase is the contents and it does not.

**What a person sees before the tap is what they will see during it**, minus the motion that decides anything.

### 7.3 Reduced motion is an accessibility setting, and it is not a speed-up control

**Hellcase ships a "fast mode" toggle that shortens the reveal, and the baseline ships a speed control beside its five multi-open slots.** Both are refused, and the mechanism is kept.

| | Fast mode | Reduced motion here |
|---|---|---|
| **Where it lives** | Beside the spend trigger | In the system preference the browser reports, `prefers-reduced-motion` |
| **What it optimises** | Time to the next spend | Whether motion makes the product unusable for this person |
| **What it says about cost** | That the ritual is overhead | Nothing about cost at all |

**Same mechanism, opposite reason**, which is the bank's own phrasing. The reduced-motion path shows the same settled outcome, in the same order, with the animation stilled or shortened, and **it never changes the cost, the odds or the result**.

**Audio, and the open item it answers.** `E3` makes audio one of the four channels that scale with rarity, `research.md` section 6. Node `0.1` carries a sound control in the header and the drawer with a stated open item: it has no parent in any of the three legal classes and "it ships with a stated parent or it does not ship". **The parent it was missing is on this page:** the reveal has audio because `E3` requires it, and a person needs to be able to stop it. **That is an argument this node can supply and cannot ratify**, so it goes to `0.1`'s owner as a candidate parent, `E3` plus design principle 2, and not as a decision taken here.

### 7.4 What does not change during the reveal

**The drop table stays in the document.** It is not unmounted for the animation. Phase 2 takes the stage, and the page under it is the same page, which is what "states of one page" means structurally and what keeps phase 1 as the crawlable document, section 0.

**The trigger does not re-arm.** There is no second Open control on screen during a reveal, and no queued open. ~~That is the same rule that refuses the multi-open selector in section 16, applied to time instead of to quantity.~~ **Corrected: section 16 no longer refuses the selector, `D-31` shipped it at one to five.** What survives is the rule that refused AUTO, one deliberate act per open request, applied to time.

---

## 8. Node `3.6`. Phase 3, the outcome {#3.6}

**Type:** state. **Scope:** MVP. **Parent node:** `3.3`. **No URL.** **Routes out:** `1.2`, `5.1`, `7.1`, and back into phase 1.

**This is the activation node.** `flows.md` flow 1 names it as a node in the diagram rather than as an implication, and `aarrr.md` defines activation as arriving and completing at least one case open. **The promised value first lands here**, when the reveal resolves and the receipt appears.

| # | Block | What it holds | Parent |
|---|---|---|---|
| 1 | **The item** | Rendered by `0.6` at full stage: weapon, skin, wear, StatTrak, rarity. **Its own published chance prints above it, `D-34`**, read off this page's drop table so it is checkable rather than flattering. **One card per roll when the count was above one, `D-35`, and they sit in one row of N columns at every width, `D-39`** | Main Job. The chance is `D2`, already published two blocks down |
| 2 | **The instance value receipt** | Name, float, phase, **current sell price for the comparable float band and phase on two named venues** `[?]`, the inspect link, and a link that opens the venue listing **filtered to that float band**. **It renders as one caption line and not as a table, `D-34`:** every field survives, the container around them does not | `F1`, on `B7-1` pattern of 7, also closing `B7-3` |
| 2b | **The settlement line** | **Added 23 August 2026 by `D-91`.** One sentence, three figures: credited at this, a copy that can actually be bought costs that with its as-of, so sending it out settles the difference. **It sits under the receipt and above the two controls**, never inside the reveal and never below the acts. **Per item and never a batch net**, so a five roll outcome prints five lines and no sum | Row `A1` **applied rather than invented**, plus `B7-1`. **`D-35` for the refusal to net a batch** |
| 3 | **The verification link** | `0.14` variant **V2**. One tap to check this round, ~~**opening in place**~~ **opening `1.2`'s verifier with this round's fields filled in and nothing computed**, as the render draws it: `Check this round` on one roll, `Check all N rolls` and one `check this roll` per receipt line on a batch | `F3`, Related Job 3 |
| 4 | **The share** | One tap, producing an object that carries its own proof, landing on `7.1` | `F4`, Emotional Job 2 |
| 5 | ~~**Two controls, and keeping is neither of them**~~ **Three controls since `D-125`, and keeping is none of them** | **Open again**, which re-enters phase 1 with the cost visible again, ~~and~~ **sell**, `D-38`, **and Send to Steam carrying its number, `D-125`**. **Keeping is what happens if nothing is tapped**, because `E1` credits the item before the animation starts, so it is a route to `5.1` in one line of text rather than a button | Design principle 3 for the shape of the first. **The second has no parent in the three legal classes and carries that printed** |
| 6 | **A sell price on each item of a batch** | On the card, not in the batch row, because it is that item's price and not the batch's. **Deliberately not a primary control**, so that liquidating the whole outcome is not the default read. **It is the only place that item's value is printed while the sell price equals it, `D-39`** | **`D-38`, founder decision. No parent** |
| 7 | **The batch receipt, one line per roll** | Float, pattern, phase and the roll's own proof route, in the order of the row above, which is the order of the reels. **This is the only place these fields are printed on a batch, `D-39`**, so the card stays narrow enough for N columns at 360 | `F1`, and `F3` for the per roll route |

### 8.1 The receipt is priced as an instance, and that is the whole of `F1`

**From `cjm-to-be.md` T7, and the distinction is the entire capability.** The pain is not that a number was optimistic. It is that the number described **a different object than the one received, a name instead of an instance**. We hold the exact asset before awarding it, so its float, paint seed and phase are known, and it is priced as that unit.

**Two hard dependencies travel with it.**

- **Denominated in coins, with the peg on the receipt.** The dropped rival, sell price everywhere, left its load-bearing rule attached to the pick: a receipt in a unit the reader cannot price fails its own test. **`D-28` chose the coin, so the rule moved rather than died:** the peg travels with the receipt, `0.11` rule 10.
- **The venue link is filtered to the float band**, so the person checks it themselves rather than taking our word. **Which two venues is `[?]`**, `0.11` section 10, owner founder, before stage 04. **Narrowed 23 August 2026 by `D-92` and not closed:** the decision answers the settlement's venue and not this one, **and what it does settle is that neither of the two can be us**, since our price quoted beside our price is one reading printed twice and the point of this receipt is that the person does not take our word.

**And it persists, which is row `F2`.** ~~The receipt stays attached to the item in inventory `5.1` and on the withdrawal record `5.3`.~~ **Since `D-90` and `D-91` it persists on the round and not on the item: one fact, stored once, printed on `5.9`'s roll row and on `7.1`, and never on `5.1` or `5.3`. Struck in round 16 by `D-158`.** Success signal from the backlog: the same receipt is retrievable a week later. **This node does not own those surfaces**, it owns the obligation that what it renders here is the same object they render later.

### 8.1b One thing `F1` did not know it was about, added 23 August 2026 by `D-91`

**`F1`'s whole point is that the number described a different object than the one received, a name instead of an instance. The settlement is that same pain one step further on:** the credited value is the site's price for the win, a real copy on the market is a different price again, so taking the item out is a purchase rather than a delivery and the difference moves the balance.

**The cost is printed rather than absorbed.** Design principle 2 says motion serves emotion, and **this line puts a second number on the one surface the reveal owns.** `D-91` accepts that hit in as many words, and **the line is not softened to protect the principle.**

**Three rules travel with it and each one comes from a walked row rather than from taste.**

- **The number that settles is the price of a copy that can actually be bought**, never the Steam listing. On the second capture those two read `51.33` and `70.26`, which are 27 percent apart, and **presenting the listing as what an item is worth is the abstraction `B7-1` describes with a bigger number on it.**
- **The direction goes both ways and this surface must print both.** Four of the nine rows walked had a site price above the market start. **A surface that can only print a surcharge is wrong on nearly half its rows.**
- **Where no copy is on sale there is nothing to buy and nothing to settle.** That is its own state and never a zero, because a printed `0.00` there would read as free.

**And it is not the sell price, which the page may not read as though it were.** Selling back for coins and sending to Steam are **two different exits with two different arithmetics**: the sell exit pays the credited value and stops there, the Steam exit buys a copy and settles the gap. The open question about a sell spread in section 8.3 is about the first exit only.

### 8.2 The proof link ~~opens in place~~ opens the verifier, and the reason it was meant to stay is in `0.14`

~~`0.14` variant V2 must not take the person out of the flow: **the outcome screen is where the win is, and the win is not interrupted for paperwork.** This node adds nothing to that specification and contradicts nothing in it.~~ **Caught up with the render: the link navigates to `1.2` with this round prefilled**, `fair-prefilled.html?round=<round>`, and the win stays in My items, `5.1`, while the person checks it. ~~**No decision records the move away from "in place"**, so `0.14`'s V2 row now states what is drawn and the question of whether V2 should open in place again is carried to the founder rather than settled here.~~ **Decided by `D-146` item 7: V2 opens the verifier prefilled**, so the check happens on the page that explains it. Where the block sits on this screen is this node's decision, and it sits under the receipt, because the receipt is the claim and the proof is the check on it.

### 8.3 What is deliberately absent from the outcome, and each absence has a source

| Absent | Why |
|---|---|
| **A sell control** | **Reversed on 20 August 2026 by `D-38`, and the reason it was refused is unchanged and now a cost.** It read: round 1 has exactly one exit, withdrawal to Steam, and `cjm-to-be.md` T7 rejected a binding buyback at the displayed value before scoring because it adds a payout rail round 1 does not have. **The capability still does not exist in the backlog. The founder added it anyway and it ships with no parent in the three legal classes**, printed on its own row in the block table above |
| **A one-key repeat** | **Half reversed on 20 August 2026 by `D-38`, and this is the sharpest thing on this page.** The refusal named exactly the pair this screen now carries: **one key to liquidate and one key to spend again**, and `blocks.md` section 12 calls it the single most telling block in the whole bank. **What survives of the refusal is the half that was doing the work:** `Open again` is a full control that re-enters phase 1 **with the entry cost, the tested RTP and the expected value all on screen again**, so spending again costs the same number of deliberate acts as spending the first time. **It never becomes a key that re-rolls in place** |
| **A personal streak or session tally** | Dropped in the `B7-2` divergence, section 4. Also `0.11` rule 7: a number is never a score, no streaks, no progress, no celebration |
| **A "you were due" line, in any wording** | The same rejection. It is loss-chasing encouragement whichever way the last result went |
| **Similar cases** | Bank T3 **DIFFERENT** on Refero MWM: a shared result that recommends another case is an advertisement wearing a receipt. The rule was written for `7.1` and it applies with more force here, where the person has just spent |
| **A win celebration that scales with our margin** | Nothing in `E3` scales with anything except outcome rarity, which is the person's result and not our revenue |

**The two figures moved into the two controls, `D-38`.** They were printed as chips above the acts and then again inside them a line later, which is the duplication `D-33` removed from the commit block, applied to the surface after the spend rather than the one before it. **`Open again for <cost>` and `Sell all for <total value>` carry both numbers**, so what follows still holds unchanged:

**Two figures on a batch and never the difference between them, `D-35`.** What was spent and what landed are both facts of the one act, and design principle 3 puts them where the money moved. **The net is not printed:** a plus or minus on a batch is a score, `0.11` rule 7, and a red number after five rolls is the loss-chasing prompt the `B7-2` divergence dropped. A person who wants the difference can subtract; the page does not do it for them and does not colour the answer.

**The share stays per item on a batch.** `7.1` owns one object per result, and a batch card would be a shared object nothing on the map defines.

**Open again is a full control and not a repeat.** It re-enters phase 1, where the entry cost, the tested RTP and the expected value are all on screen again. **The brake for the session is `C2`, ~~the spend ceiling chosen at deposit~~ the deposit limit, set on `6.1` since `D-103`**, and it is not this node's to duplicate. What this node owes is that opening again costs the same number of deliberate acts as opening the first time.

---

## 9. Node `3.7`. Interrupted reveal {#3.7}

**Type:** state. **Scope:** MVP. **Parent node:** `3.3`. **No URL.** **Route out:** `3.6`. The same result is also in `5.1`.

**Why it exists, in `flows.md`'s own words, and it was the sharpest thing that critique found.** `E1` settles the roll before the animation begins, so at the moment a connection drops **the result already exists in the ledger**. Without a return path the person sees an animation that never resolved beside a balance that says they won, which is `B6-1`, the animation and the credited item disagreeing, **arriving through the back door of a missing state rather than through the front door of a bug**.

| What it shows | Why |
|---|---|
| That this round did not finish on this device, and that **the result was decided before the animation started** | It is the same sentence `E1` and `E4` already make. The interruption changes nothing about the outcome and the state says so plainly |
| **The outcome itself**, which is `3.6` in full: item, receipt, proof link, share | The person has already paid and already won. Making them re-watch to collect would be theatre attached to a settled fact |
| **The settlement line, inherited from `3.6` rather than exempted from it, `D-91`** | **`D-91` names `3.6` and not `3.7`, and that is a list of surfaces rather than a limit on them.** Everything below the animation here is the same object `3.6` carries: a won item, its receipt and the two exits. **A state that carries the outcome in full and drops the one line saying what the outcome costs to take out would be the one place a person could meet the settlement first at the till** |
| That the same result is in My items, `5.1` | A second route to the same object, for the case where this device is not the one they come back on |

**The reveal is not re-run by default.** The person may already have seen the header figures change, and replaying a suspense animation over a result they can already read is the near-miss problem in a different costume.

**It is a state and not an error.** Nothing failed on our side, and the copy does not apologise for a system fault that did not occur. `0.5` announces it; the state itself is on the page.

**How the interruption is detected is `[?]`** and belongs to production. This node specifies what the person meets, not the mechanism that routes them here.

---

## 10. The ~~age~~ geo gate fires on this node

**`2.1` fires at first case interaction**, ~~`B3` quoted from `CLAUDE.md`, "age verification before any case interaction", plus `D-17`~~ **plus `D-17`. The quoted parent no longer exists in `CLAUDE.md`, and since `D-26` it would point at the wrong layer.** The age control there now reads "an 18+ declaration enforced at sign in, two separate checkboxes and no press goes through until both are set, `D-26` and `D-58`, the control staying live so the refusal can say what is missing", which is `2.4`'s. **What `2.1` checks on this node is the market**, and its parent in `CLAUDE.md` is "a market allowlist closed by default, so a market with no row is `not launched` rather than open and that is the state the geo layer is designed around, `D-23`". Two files fix the ordering and they agree: `flows.md` flow 1 puts the gate between the case screen and reading the numbers, and `sitemap.md`'s tap count puts it at tap 2, between landing on this page and the Open at tap 3.

**One of three taps to the main job is this gate**, and `sitemap.md` records the cost out loud: the compliance layer eats a third of the budget for the main job. **It is also why the gate carries only the 18+ declaration.** `D-17` put identity verification before funding instead, and if that check sat at this tap the main job would be unreachable inside budget for a first-time visitor. **`D-26` then took that layer out of round 1 altogether**, so the declaration on `2.4` is not the cheap half of a split any more: it is the whole of the age control.

**What this node owns and what it does not.** It owns the condition, that the gate fires here for a person who has not declared, and the fact that phase 1 renders behind it as a document. **`2.1` owns the gate itself**, its copy, its decline route and how long a declaration is remembered. **`0.12` owns the market verdict** that the same layer checks, and every verdict in it is `[?]` until re-verified against current law.

**The gate is not an indexation wall.** `0.13` section 4.3: every public surface is readable by anyone from anywhere without serving a crawler anything different from a person. The category's usual pattern is a login wall, and skin.club runs one on this exact screen, section 16.

**Amended 1 September 2026 by `D-105`, and the amendment is a hole rather than a change of position.** The condition this section states is unchanged: the gate fires at first case interaction and `2.1` owns everything about it. **What changed is that the built prototype turns out never to have wired it to a control this node names.** `gate.md` section 1's own table fires on the open control, the daily free case, the starter credit and "any control that commits the person to a roll". The one live trigger was on the guest sign-in press, **which commits nobody to a roll and which that table excludes**, and the `Open` control on the three account states carried no trigger at all. `D-105` took the wrong wire out and did not add the right one, because `2.1`'s check state does not resolve and putting it in front of `Open` would make `Open` a dead end. ~~**The gate now renders only on its five pinned pages, and where it fires in the prototype is an open question owned by `2.1`.**~~ **Superseded by `D-136`, 29 September 2026: the guest `Sign in` press on the three guest case pages passes through `2.1`'s check state on its way to `2.4`**, "2.1 before 2.4 as the map draws it". On a market the allowlist opens the check resolves by itself and the sign-in dialog opens; the verdict states keep their own pinned pages. **The `Open` control on the account states still carries no gate**, which leaves `gate.md`'s own trigger table, the open control and "any control that commits the person to a roll", drawn on a press it excludes and absent from the one it names.

---

## 11. Components

| Component | Variant used here |
|---|---|
| `0.1` Navigation | Rail and header throughout. On mobile the bottom bar is present in every phase and does not hide, which section 14 pays for |
| `0.2` Footer | Full, below the SEO text |
| `0.6` Canonical skin item card | **Three instances on this node**: the drop table card in phase 1 ~~and `3.4`~~ (**`3.4` dissolved, `D-60`**), the tile in the recent drops row, and the outcome card in `3.6` at full stage. **Rarity, wear and StatTrak are three fields.** **The lane on the stage is not an instance of `0.6`**, and that is the point of the 19 August correction: it carries no name and no figure, so it is the reveal's track rather than a card at its smallest |
| `0.8` Live drop ticker | ~~**Not used on this node since `D-31`.** It rendered here and on `1.0`; it now renders on `1.0` only. The row is kept struck rather than deleted, because a component that leaves a screen leaves a hole with a name~~ **Used again since `D-59`**, as the shell strip on every page, all thirteen case pages included. Each tile opens its own round, `D-140` |
| `0.14` Canonical round proof | **V1** at the spin trigger in `3.5`, **V2** at the outcome in `3.6`. All seven of its states are inherited, including proof unavailable, which is `D-B` again |
| `0.11` Published numbers register | Read by five blocks. The figure anatomy is value, unit and caption, as-of, route, comparison |
| `2.1` Geo gate | Dialog, fires here, owned there. **The 18+ declaration left it on 18 August 2026, `D-26`, and now lives in the sign-in consent gate on `2.4`** |
| `0.5` Toasts | The interrupted state and a degraded value source are announced, and never only in a toast |
| `0.3` System pages | A case slug that does not exist is a real 404, never an empty case screen |

---

## 12. State matrix

Rows are what varies. Every published figure on this page additionally inherits all seven states of `0.11` section 7, which is not repeated per row.

**Thirteen of these rows are drawn pages in stage 04 and the rest are variations inside them**, `wireframes/_nav.js`: **the guest page**, signed in and funded, ~~`3.4`~~ (**dissolved by `D-60`, never drawn**), `3.5`, `3.6`, `3.7`, `D-B` negative, values degraded, since `D-35` the reveal and the outcome at two rolls and at five, and since `D-46` **phase 1 itself at two and at five**. **Since `D-144` three and four open as well, on the five roll pages under `?n=3` and `?n=4`**, with every figure the count moves computed for it; they are variations of those pages rather than pages of their own.

**And the registry names them the way this matrix does, `D-46`.** Until then each state carried its node code typed into its label as text, so one renderer printed every state as `3.3` and another printed `3.4` through `3.7` for the same eleven pages, **and the flow walker found a state by searching for its code inside a string.** The code is a field now. **A state with no code of its own is a variation of this node and is shown as one**, rather than borrowing a number it does not have. **The two figure conditions were drawn rather than described because only a render answers what they cost:** `D-B` negative is the state where the ranked `Best drops` row of `D-32` stands with no counterweight, and values degraded is the state where the expected value must not be printed from the last numbers we had.

| State | Phase 1 | The trigger | Notes |
|---|---|---|---|
| **Guest** | Full page, every figure. **The stage carries the artwork alone: no lane**, `D-32` | **The trigger reads `Sign in`, `D-105`, and opens `2.4` on this page**. ~~Routes into `2.1`, which is where the journey actually starts.~~ ~~**`2.1` renders nothing on an open market**, its own rule against a flash, so there is no layer between the press and the sign-in dialog~~ **Since `D-136` the press passes through `2.1`'s check state first**, which resolves by itself on an open market and opens the sign-in dialog, section 10 | `D-17`, and the numbers are readable behind it. **The label is the act that is available**, not the act the person cannot perform yet. The entry cost stays beside it, because a guest deciding whether this case is worth it needs the price and cannot read it off a button that no longer carries it |
| ~~**Guest, declared**~~ | ~~Full page, no lane~~ | ~~The trigger reads `Sign in with Steam` and routes to `2.4`, then back here~~ | **This row and the one above it were one row from 18 August 2026 and nobody merged them, `D-105`.** `D-26` took the 18+ declaration out of `2.1` and into `2.4`, so there is no declaration for `2.1` to hold and no state for this row to be in. **Kept struck rather than deleted**, because a state that stops existing leaves a hole with a name. `flows.md` flow 1 still holds: Steam refusal and Steam unavailable are `2.4`'s states, and the second returns here so a person who cannot sign in can still read the product |
| **Account, funded** | Full page. **The lane renders**, because from here the reveal is one tap away and the stage is its stage | **`Open for <total>`**, and the total moves with the count switch | The main path |
| **Count switch at two** | **Two reveal boxes, `D-46` as corrected by `D-47`. The showcase stays one strip** | The trigger restates the **total**, ~~`2 × 12.40 coins`~~ **`Open for 24.80 coins`, the total alone and never the multiplication**, and the balance relationship is stated against that total: `After this open, 49.40 coins` | **Drawn.** `D-31` for the switch, `D-46` for the stage following it. **The switch never persists across visits.** A remembered five is a multiplier that spends without being chosen again |
| **Count switch at five** | **Five reveal boxes**, shorter as well as narrower at 360. **The showcase is unchanged: the contents are the contents** | The trigger restates ~~`5 × 12.40 coins`~~ **the total, `Open for 62.00 coins`** | **Drawn.** Two is the shape and five is the load, the same pair `D-35` drew for the reveal and the outcome |
| **Count switch at three or four** | ~~**The stage at rest is not redrawn**~~ **Closed by `D-145`: three and four are links to `case-account-5.html?n=`, whose stage shows three or four boxes.**: three and four are buttons rather than pages, so the boxes stay at the count of the page the switch sits on | The trigger, the sticky bar and the line under the title follow the count, `Open for 37.20 coins` at three and `Open for 49.60 coins` at four, with the balance after, and **the press opens the five roll pages with the first three or four rolls**, `D-144` | **Drawn by `D-144`**, which made three and four honest rather than removing them, a named divergence from the baseline's switch refused. **The stage at rest at three and four is the gap `D-46` forbids**, a layout that changes at the moment of the tap, and it is carried as an open item rather than closed here |
| **Account, nothing to open with** | Full page | Routes to `4.1` deposit, or consumes a free entry if one is available | `I1` and `I2` are entitlements, not surfaces. The trigger states which it will consume before it is tapped |
| ~~**Item at zero free units**~~ | ~~Node `3.4`~~ | **Dissolved 21 August 2026, `D-60`** | Section 6 keeps the record |
| **Loading the table** | Skeleton with the chances and the values as the thing being waited on. **It read "the free-unit counts" until 21 August 2026**, `D-60` | Not yet armed | Specified here, not a node, per `sitemap.md` |
| **No drops from this case yet** | Block 4 says so in its own words and renders nothing else | Unchanged | **It never borrows another case's outcomes to fill the row**, which is `A3`'s no-invented-content rule applied to a carrier rather than to a name. A new case has no history and the honest row says that |
| **Fewer recent drops than the row holds** | Block 4 renders what exists and does not pad | Unchanged | The count is what it is. Padding a row to a round number is the same defect one level down |
| **Values degraded** | The table renders, the value column marked degraded, `0.11` | Armed | **A case with unknown values is still openable, and the EV figure is not printed from stale values** |
| **`D-B` negative** | ~~Block 5 does not render~~ **Block 8, the tier ladder, does not render**, and one line in its place says the observed rate is not published and routes to `1.2`; block 5, the drop table, stays whole. **Best drops loses its route to the ladder**, since there is nothing to route to | Armed | `0.11` withdrawn state. This is the state that keeps the page honest if the counter never ships |
| **Reveal running** | Node `3.5` | Spent, not re-armed | Section 7 |
| **Reveal running, count above one** | Node `3.5` with **one lane per roll**, drawn at two and at five, **and at three and four on the five roll page, `D-144`** | Spent, not re-armed. ~~The cost states the multiplication, `5 × 12.40 coins`~~ **The cost states the total spent**, `62.00 coins Spent` at five, `37.20` at three | `D-35`. **The lanes are shorter from three up**, because five at full height do not fit above the fold at 360 and the stage may not scroll during the one moment it is being watched |
| **Outcome** | Node `3.6` | Open again re-enters phase 1 | Section 8 |
| **Outcome, count above one** | Node `3.6` as **one card per item**, drawn at two and at five, **and at three and four on the five roll page, `D-144`**, each card carrying its own chance, value, instance fields and route to its own proof | Open again re-enters phase 1 **at the same count** | `D-35`. **Two figures, total value and total spent, and never the difference** |
| **Four or five columns below 900px** | The card carries the artwork, the chance and the price on its control, and nothing else | Unchanged | **`D-39`. A fifth of 360px is about 55px.** The name would break mid-word, so it is on the receipt line under the row instead. **The row never wraps**, because column `i` of the outcome is column `i` of the reel it came from |
| **A spread between sell price and current value** | The value returns to the card as its own figure | Unchanged | **`[?]` by `D-38`, answered in shape by `D-39`.** Whether a sell carries a spread against the published current value is not decided. **One number printed once while they are the same; two numbers the moment they are not**, and design principle 1 makes the difference mandatory: a buyback below a figure we published on the same screen is a cut the reader can see us take |
| **Sold, one item or all of them** | ~~Not drawn~~ **Drawn, round 14 and `D-143`** | ~~`[?]`~~ **Every sale asks first**: the first press turns the control into its question, `Press again to sell for 12.90 coins`, and it lapses back after five seconds | ~~**Named as a gap by `D-38` rather than discovered later.** Selling is instant and irreversible, and what the screen becomes afterwards, whether it confirms first, and what the balance figure does are all undecided.~~ **Answered in the render.** The control becomes its receipt, `Sold, +12.90`, and stays disabled; **the header balance rises and the value held falls by the same figure**, `D-140`; on a batch the batch control follows what is left, `Sell the other N for <total>`, then `All sold`, so a sale is never counted twice; **the Steam control leaves once nothing is left to send.** The line under the acts says it in advance: "Selling can't be undone" |
| **Count switch above the balance** | ~~Not drawn~~ **Drawn on the repeat, `D-132`** | ~~`[?]`~~ **Where the balance after the open does not cover the same count again, the repeat control reads `Add funds to open N again` and opens `4.1`**, rather than a price the balance cannot pay | ~~**Named as a gap by `D-35` rather than discovered later.** The switch can name a total the balance does not cover, and what the trigger does then is not decided~~ **Drawn on the five roll outcome, and at three and four since `D-144`.** On phase 1 the sample balance covers every count, so the switch never names a total above it and that half stays undrawn |
| **Interrupted** | Node `3.7` | Not shown until the outcome is acknowledged | Section 9 |

---

## 13. Emotional support

From `sitemap.md`, "Emotional and social jobs: what carries them". Three of its five rows live on this node, and nothing is added here for completeness.

| Job | Mechanism | Where exactly on this page |
|---|---|---|
| **Emotional Job 1**, genuine suspense rather than manufactured tension | `E1` the reveal renders the settled roll, `E2` no near-miss theatre, `E4` the hash at the trigger reframing the buildup | `3.5`, **as behaviour of the reveal itself rather than as a component**. Blocks 1, 2 and 4 of section 7 |
| **Emotional Job 2**, a win worth talking about | `F4` one-tap share producing an object that carries its own proof, plus `F1`, which **makes the number inside the story true so the story survives being checked** | `3.6`, blocks 2 and 4, then `7.1` |
| **Social Job 2**, be part of a platform that feels alive | `A3` live drop feed with no invented names and any bot labelled as one, every tile landing on a public result rather than a stranger's trophy shelf | ~~**Amended by `D-31`: the ticker left this page.** Phase 1, block 4, which lands on the same `7.1` and is about this case rather than about the platform. **A narrower answer than the ticker gave, and recorded as narrower**~~ **Superseded by `D-59`: the feed is back on this page as the shell strip**, and block 4 stays beside it, about this case where the feed is about the platform |

**Microcopy is a placeholder with a reserved place, not a blank.** Stage 05 writes the words for the reveal, the outcome and the interrupted state. What this node fixes is that each has a place in the block order already, so stage 05 is a rewrite and not a redraw.

---

## 14. Responsive

**Mobile, 360px base.**

- Blocks stack in the order of section 1. The commit block, block 3, is on the first screen with the entry cost and the trigger together.
- **The commit block becomes sticky once it scrolls out of view, and it sits directly above the mobile bar.** Two fixed layers at 360px is a real cost and it is named rather than absorbed: `0.1` fixes that the bar "does not hide and does not condense", so the commit bar is the layer that has to fit above it. **It never drops the entry cost to save the height**, because that is exactly what design principle 3 forbids.
- **The drop table is the longest block on the page.** At 360px each card is one row of the table, full width, with chance and value on the same line so the pairing survives the width. Nothing scrolls sideways: the table wraps into cards rather than becoming a horizontally scrolled grid.
- **The reveal lane on the stage runs off both edges of the frame and the page does not scroll with it.** It is the one region on this page that may, because the lane **is** a horizontal object: in phase 2 it moves along that axis, and wrapping it into a grid at 360 would mean phase 2 rebuilds it after all. **At 360 it shows fewer slots rather than smaller ones**, because a lane whose slots shrink with the viewport is a lane whose motion reads differently on every device.
- **The recent drops row scrolls the same way, inside its own box.** It is a sample and not an inventory, so a person who does not scroll it has not missed a number the page owed them.
- The tier ladder is three figures per row, published, observed and N, and **N is never dropped for width**, `0.11` rule 4.
- The hash chip truncates in the middle and keeps its copy control, `0.14` section 5. It never grows to a second line during a reveal.
- The reveal uses the full width and does not require landscape.
- The ticker scrolls horizontally by itself, with its pause control reachable, and the page does not.

**Desktop, from 900px.** The rail sits beside the content. **The commit block stays centred under the stage** rather than beside the artwork, section 1, and the drop table's card grid goes from one column to ~~four~~ **three, and to four only above 1100px, `D-132`**. **The block order does not change**, only the number of columns.

**Superseded here on 19 August 2026:** this paragraph used to grant the commit block a place beside the artwork and the drop table a real multi column table. Section 1 took the first away with an argument and section 3 replaced the second with the card grid and the rule that keeps it comparable. Both are recorded rather than quietly overwritten, because a later stage reading the old sentence would draw a different screen and think it was following this file.

---

## 15. SEO block

Inherited from `0.13`. Nothing below re-decides a row of that register.

### A. Meta

| Field | Value |
|---|---|
| **Title**, pattern, 37 characters plus the case name | `<Case name>: drop chances, values and RTP` |
| **Description**, pattern, 129 characters plus the case name | `Every item in <Case name> with its chance, its current value and its ticket range, plus the RTP and the expected value at this price.` |
| **Canonical** | Self, `/cases/<case-slug>` |
| **hreflang** | None. One language, `0.13` section 1 |
| **Robots** | `index, follow` |
| **OG and Twitter** | The case, its item count and its entry cost. **Not a win.** A share card built from someone's outcome belongs to `7.1`, which owns that object |

**Name budget.** The title pattern leaves 23 characters for the case name inside 60, and the description leaves 21 inside 155. **Longer names truncate the pattern from the right rather than the name**, since the name is what the query matches. The exact truncation rule is production's, and the pattern is sized here so the decision is not discovered there.

**A slug rename is a 301 and the old slug is never reused**, `0.13` section 2. That rule matters more on this node than anywhere else, because a case URL is in every share and every clip description that `F4` produced.

### B. Headings, exactly one H1 and the H2 list in block order

- **H1:** the case name, and nothing else, `0.13` section 5
- **H2:** Best drops _(the ranked drops row, block 4)_
- **H2:** What is in this case _(the drop table, block 5, with the freshness stamp of block 6 inside it)_
- **H2:** What this case pays _(tested RTP and expected value explained, block 7)_
- **H2:** Published against observed _(the tier ladder, block 8, and it does not render if `D-B` is negative)_
- **H2:** How this case works _(SEO text, block 9)_
- **H3:** ~~How a chance and a ticket range fit together~~ **How a round is checked**, as `D-125` cut the block to two paragraphs and the render draws it: the first paragraph now carries the chance and the ticket range itself, so the one H3 is the check
- **H3:** ~~What happens when an item runs out~~ **Removed 21 August 2026, `D-60`**, with the paragraph under it. ~~Nothing replaces it: the H2 above still has two H3s in the copy and the third had no subject left~~ Nothing replaces it, and since `D-125` the H2 above has one H3

**The stage and the commit block carry no H2 and that is deliberate.** The H1 names the case and the commit block is the act, not a topic. A heading over a trigger is a heading a person scrolls past on the way to the thing it labels.

**Reordered twice on 19 August 2026.** The second pass is `D-30`: block 4 arrived, the two case numbers moved onto the commit block and their section moved below the table, so this list follows section 1 to its new order. **Checklist item 2 is what makes that mechanical rather than a matter of taste**, and it is the reason the list could not simply be left alone.

**The first pass, earlier the same day, and it was a contradiction inside this file rather than a preference.** This list read drop table, then pays, then published against observed, while section 1 orders the blocks pays, then the ladder, then the table. **Checklist item 2 below makes the match mechanical**, so the two could not both be right. Section 1 wins because it carries the argument: "putting the summary under the list means the cost of the case is read after its contents, which is design principle 3 failing on layout rather than on content". This list had no argument at all, only an order.

**One H1 per page across all three phases.** The phases do not each get one, because they are states of one document.

### C. SEO text, finished copy

> **How this case works.** The entry cost buys one roll, and the roll lands on one item. Every item's chance is printed as a percentage and as a ticket range: the range is what the roll resolves against, which is what makes a result checkable.
>
> **How a round is checked.** The round is fixed before the animation starts and its hash is on screen when you open. After the reveal, one link checks the round against that hash.

**Replaced by the render of `D-125`, which cut this block to two paragraphs.** The earlier finished copy read, struck rather than deleted: ~~"How this case works. The entry cost buys one roll. The roll lands on one item, and every item's share of the possible outcomes is printed on its card as a percentage and as a ticket range. The two say the same thing twice: the percentage is easy to read, and the ticket range is the interval the roll actually resolves against, which is what makes a result checkable afterwards. How a chance and a ticket range fit together. A roll produces a number. That number falls inside exactly one ticket range, and the item holding that range is the item you get. The round is fixed before the animation starts, and the hash of it is on screen at the moment you open. After the reveal, one link checks that round against the number that was published before it ran."~~

**The third paragraph was removed on 21 August 2026 by `D-60`.** It read: what happens when an item runs out, every item in this case points at a unit we hold, and when the last unit is won the item stays on this page showing zero free units and cannot be rolled. **It is quoted here rather than deleted** because it is the only place the stock promise was ever made to a reader in plain words, and a promise withdrawn silently is worse than one never made.

**This block stays the property of this node.** Stage 05 aligns it to voice and syncs the final version back here. Interface strings, the trigger label, the reveal copy, the outcome copy and the interrupted state's sentence, do not move into this block: after stage 05 they live in `voice/docs/microcopy.md`, and this node holds the requirement that the information exists in that place.

### D. Structured data

`Product` plus `Offer`, from `0.13` section 7. **The case is the thing bought and the entry cost is its price.**

**Refusal, inherited and restated because this is the node it constrains.** `0.13` refusal 2: the drop table items are **not** offers. We do not sell that skin at that price, and marking each item as a `Product` with an `Offer` would state that we do. The items are content of the case, and **the only `Offer` on this page is the entry cost.**

`BreadcrumbList` on the visible breadcrumb, `0.13` section 6. No `aggregateRating` and no `Review` anywhere, `0.13` refusal 1.

### E. Optimisation checklist

1. Exactly one H1, and it is the case name.
2. H2s exist in block order, matching block B.
3. Breadcrumb drawn and marked up.
4. **Every figure is crawlable text, none is an image**, `0.11` rule 8. The chances, the values, the RTP and the EV especially: **the pre-login figures on this page are the product's entire pre-login argument**, and an image would remove them from search and from a screen reader in the same stroke.
5. LCP is the case artwork plus the commit block. The drop table images are lazy below the fold.
6. **The accessible name of every figure carries the unit and the as-of**, not the bare digits, `0.11` section 9. A screen reader that announces "82.1" has announced nothing.
7. **The reveal does not shout.** `0.11` section 9: real-time figures update silently by default, and an announcement is polite and rate limited only where an update changes what a person can do. The outcome is such a moment. The ticker is not.
8. The hash's accessible name is the field, not the value, `0.14` section 5.
9. Canonical present, no hreflang anywhere.

---

## 16. What was refused, with the reason on the row

| Refused | Where it is on a live page | Why |
|---|---|---|
| **Multi-open selector, 1 to 5** | Hellcase, opened 12 August 2026. The baseline runs five hexagon slots with an AUTO beside them, `baseline.md` section 4. A second founder capture of 19 August 2026 runs x1 to x30 | **Reversed on 19 August 2026 by founder decision `D-31`, at one to five and no further.** This row had said "if multi-open ever ships it ships behind `C2`", and it is shipping before `C2` exists: **that condition is now a printed cost rather than a satisfied one.** What the design owes in exchange is that the multiplier can never hide the amount: **the trigger carries the total, not the unit**, the switch defaults to one on every visit and remembers nothing, and there is one deliberate act per open request. **x10, x20 and x30 stay refused**, because five is a number a person can hold and thirty is a number they accept |
| **AUTO, beside the multi-open slots** | The baseline, in the same control group | **Still refused, and `D-31` sharpens the reason rather than softening it.** The switch that shipped has a deliberate act per open request; AUTO removes the act entirely. **It is the one control on the reference that spends without a decision per spend**, and it is the line the multiplier does not cross |
| **ADD TO BATTLE** | The second founder capture of 19 August 2026 | **Case battles are `LATER`**, `CLAUDE.md` scope. A control that enters a mode round 1 does not have is the dead item defect on a spend surface. The carrier is not deferred with it: the flank it sits on carries the favourite, which is live |
| **Keyboard shortcuts on the controls: `SELL → S`, `REPEAT → R`** | Hellcase, printed on the controls beside `GET → ENTER` and `QUICK STOP → SPACE` | **One key to liquidate what you won and one key to spend again.** Speed here is not service. `blocks.md` section 12: the single most telling block in the whole bank |
| **"Fast mode"** | Hellcase. The baseline ships a speed control beside its multi-open slots | A control that makes spending faster, sold as a preference. **The mechanism is kept as reduced motion honouring the system preference**, section 7.3 |
| **A sign-in wall over the open control** | skin.club, "Authorization is required to open cases". The baseline, "You must log in to be able to Open cases and get your winnings chance" | `B1-1` and `B3`. **A person deciding whether this place is real cannot see the mechanic.** We show the whole screen and gate at the first case interaction, `D-17` |
| **"Last 7 days top drop" with a multiplier, x38.8, and "Best drops" ranked by value** | Hellcase, with x536.2 on the top tile of a second capture. The baseline runs a "Best drops" row of recent wins with coin values. skin.club runs "Last top skins" | **Reversed in two steps on 19 August 2026, `D-30` then `D-32`, and the second step took the part the first one kept.** The refusal was survivorship by construction and the reasoning was never withdrawn: the biggest drops of a period are not what happens. **`D-30` took the carrier. `D-32` took the ranking and the name**, after the founder asked for it a third time. **What is still refused is the multiplier, the window chosen to flatter, and any person's name.** The counterweight is `D3` one tap away, and **if `D-B` returns negative that counterweight does not render at all**, which is the state this row should be reconsidered in |
| **"Skin.Club guarantees 100% case fairness transparency"** | skin.club | An unfalsifiable sentence. `D-14` bounds the claim and `0.14` carries a scope line saying what the proof does **not** cover, which is the opposite move |
| **A risk meter of three skull icons, two filled** | The baseline, beside "Medium-risk". **The second capture of 19 August 2026 runs the same band as a three-bar glyph beside the word MEDIUM**, which is the same refusal and the same exception: the word is text and the glyph is not | **Amended by `D-24`, 18 August 2026.** The band itself is no longer parentless: ~~it is computed from this screen's own drop table~~ **since `D-92` it is an input set when a case is built, section 1**, register `0.11` owns the method, and node `0.7` renders it on the tile. **What stays refused is the meter as icons alone**, `0.11` rule 8, a figure in an icon is not text, and `0.7` rule 5.5, the tier has a name and the name is in the markup. **What this screen owes the tile is the figure the band comes from**, printed beside `D4` in the same place, so the label a person read on the shelf resolves here. Thresholds `[?]`, see `0.11` |
| **The "Skin prices" explainer and the exchange route** | The baseline, stating that prices in a case are fixed and that a skin can be exchanged on the exchange page | **Half of it came back on 19 August 2026.** `D-28` gives us the coin denomination the explainer exists to explain, so that half is now a real question and it is answered by the peg on the commit block rather than by a block of prose. In-platform exchange is still LATER, so the route stays refused |
| **A like count on the case** | The baseline, a thumb icon with a count | No parent. `0.11` rule 7: a number is never a score. **The favourite is not this and the difference is the whole of `D-24`:** a favourite is the person's own press acting on their own shelf and it claims nothing beyond itself, while a like count is a popularity figure printed beside a spend trigger |
| **Bulk-open reveal timing, 0.5 to 1 second per card** | `research.md` section 6 carries it as Pattern B for bulk flows | **Reversed on 20 August 2026 by `D-35`, and the earlier wording is corrected rather than left standing.** It read that nothing in round 1 opens in bulk and the figure had nothing to attach to. `D-31` had already made that false by shipping the count switch. **The figure is now used, and section 7.2 says where: on the settling between lanes, not on the running** |

---

## The pages that draw this node, and the registry is where the list comes from

**Added 2 September 2026 by `D-122`.** Founder: actualise every IA node against the wireframes. **The check could not be written, because nothing joined a node to the screens that draw it except prose.** This table is that join, taken from `/_nav.js`, which is the one registry every page in the project already renders from.

**It is a contract, not a listing.** A page in the registry with no row here is a state nobody specified. A row here with no page is a specification nobody drew.

| Page | What it draws | Node |
|---|---|---|
| `case.html` | Phase 1, choosing | `3.3` |
| `case-account.html` | Signed in, funded | `3.3` |
| `case-account-2.html` | Two chosen, stage at rest | `3.3` |
| `case-account-5.html` | Five chosen, stage at rest | `3.3` |
| `case-open.html` | Phase 2, the open | `3.5` |
| `case-open-2.html` | The open, 2 rolls | `3.5` |
| `case-open-5.html` | The open, 5 rolls | `3.5` |
| `case-outcome.html` | Phase 3, the outcome | `3.6` |
| `case-outcome-2.html` | The outcome, 2 items | `3.6` |
| `case-outcome-5.html` | The outcome, 5 items | `3.6` |
| `case-interrupted.html` | Interrupted reveal | `3.7` |
| `case-nocounter.html` | D-B negative, no counter | `3.3` |
| `case-degraded.html` | Values degraded | `3.3` |

---

## 17. What this node does not decide

| Open item | What is missing | Owner |
|---|---|---|
| ~~**Whether "tested return to player" is renamed now the denomination is stated**~~ **Closed by `D-93`: no** | **Opened 23 August 2026 by `D-91`, section 5.4.** The figure is a return in coins at our values and the label does not say so. **This node states the denomination in words, adds no second percentage and does not touch the label**, because the wording of what a return means is the founder's | ~~**Founder**, and `D-91` records it as open~~ **Closed, `D-93` item 2** |
| **The per-case gap figure, its method, its cadence and the date the values were last set** | **Opened 23 August 2026 by `D-91`, section 5.3, and narrowed the same day by `D-92`.** The fifth figure in block 7 has no value, ~~no method and no cadence~~ **its method and cadence decided by `D-93`, section 5b**, and the freeze date behind the case's own values is not published either. ~~**All four render as absences and none as a placeholder**~~ **The default page draws the value as a sample, `-6.2 %`, since `D-125`, and the absences live on the state pages**, because a zero here would read as "our values match the market". **What `D-92` changed is the owner column and not the screen:** both sides of the subtraction are ours, nothing waits on a third party, and **a number we set on both sides and decline to publish is a decision rather than a gap** | ~~`0.11`, the published numbers register.~~ **The founder, since `D-93`.** **A decision, no longer a dependency** |
| **How far under Steam we set a copy** | **Opened 23 August 2026 by `D-92`.** It is the one figure that would make both of our prices checkable, because Steam is the only number in the chain a stranger can read without us. **Two walked captures read 39 percent and 27 percent, so it is not a constant**, and neither the figure nor the rule behind it is published. **An undeclared margin rather than an unknown**, `numbers.md` section 2c requirement R5 | **Founder** |
| **What the outbound market link on the top item says it is for** | **Opened 23 August 2026, section 3, "The drop table is a comparison table".** The link is drawn and points at Steam, which is right for verification. **Its wording offers a cheaper alternative and Steam is the dearer place** since `D-92`, by 39 and 27 percent on the two captures. The route is not in question; what the route is for is. **The defect predates `D-92` by hours and `D-91` created it** | Founder, because it is a claim about our pricing. Stage 05 writes the string afterwards |
| ~~**Whether the copies are in fact ours at the moment of withdrawal**~~ **Closed by `D-93`: ours** | **Opened 23 August 2026 by `D-92`, carried here because block 7 and the settlement sentence both rest on it.** The founder said "in principle" and the capture is consistent with a single seller rather than proof of one. **If a third party supplies the copy at withdrawal time, the settlement sentence in section 5.1 reverts and `A1`'s outbound link recovers its original job** | ~~**Founder**, and it is an open question of fact~~ **Closed, `D-93`: "our market, we sell the copy"** |
| ~~**What the published chance is while an item is at zero**~~ | ~~Section 6.1. **Three readings, and `D1`, `D2` and `D3` are not simultaneously satisfiable as written.** It changes the meaning of two published numbers. Recommendation: C for a small backed catalogue, A with a stated recomputation for a large one, B never~~ **Closed by `D-60`: no item is ever at zero, so the question has no subject.** Section 6.1 keeps the record | ~~Founder plus whoever owns settlement, before stage 04. It rides with `D-D`~~ **None** |
| **`D-C`, the internal observed-against-published check** | Scheduled before stage 04, and ~~**nothing in this register is drawn until it returns**~~ **since `D-124` the figures are drawn as marked samples until it returns**, `0.11` section 1. Every published figure on this page is conditional on it | Founder |
| **`D-B`, whether earlier roll history can be published** | Decides whether ~~block 5~~ **block 8, the tier ladder,** renders at all, and how common `0.14`'s proof-unavailable state is on day one | Founder, open question of fact |
| **The sample floor for the observed counter** | The N below which the counter shows N and no percentage, `0.11` rule 4 | Founder with the data |
| **Who tests our RTP, and over how many opens** | `D4` says "published tested RTP" and does not say by whom. Without it the figure is a claim rather than a test | Founder |
| **The two venues for the instance value receipt** | `F1` says two named venues. Which two is not decided anywhere. **Narrowed 23 August 2026 by `D-92` and not closed**, section 8.1: the decision answers the settlement's venue, not this one, **and what it does settle is that neither of the two can be us** | Founder, before stage 04 |
| **Whether the person controls the client seed** | `0.14` section 6 recommends user-settable and records that **no backlog row covers it today** | Founder, one backlog row |
| **The exact provably fair scheme** | `0.14` section 6. The category standard is HMAC-SHA256 over server seed, client seed and nonce; ours is not chosen | Production, before stage 04 treats the field list as final |
| **Whether the rarity ladder is the game's palette** | `blocks.md` section 10 walked seven tiers and left this `[?]`. If the values are the CS2 client's own, **we may not restyle them freely because the player already reads them without a legend** | Whoever specifies `0.6`, one page to check |
| **Float, paint seed and phase as fields** | The Skin instance entity marks them `[?]` and "not required by any job in the current list", while `F1` requires float and phase on the receipt. **The receipt therefore needs them and the entity does not know it**, which is a contradiction this node reports rather than edits | `sitemap.md` at its next pass |
| **The sound control's parent** | `0.1` carries it with no parent and a standing condition. **The candidate parent is here**, `E3` plus design principle 2, section 7.3 | Founder, before stage 04, and the decision belongs to `0.1` |
| **The method behind the risk band, not only its thresholds** | Added 19 August 2026 when stage 04 drew this screen. `0.11` says the band's method "reads the same drop table whose chances and values are printed on `3.3`", so a reader can recompute it, and it marks the thresholds `[?]`. **What it never says is what the method computes.** Stage 04 renders the one figure that satisfies the stated property and names it as a candidate rather than as the method: **the share of outcomes worth at least the entry cost**, recomputable by adding the chances of every item in the table priced at or above the cost. ~~Until the method is chosen the band itself cannot render on `1.0` or `3.1` either, which is why every tile currently reads "Risk not available".~~ **Since `D-124` and `D-127` every tile and this flank draw a sample band, by price on the tile, and the real band stays open.** **Half answered 23 August 2026 by `D-92`, and it is the half that changes what the other half is.** The founder: cases are formed at low, medium and high risk. **The band is an input at construction time, not a label derived from the finished table**, so the recomputable property `0.11` claims for it is not a property it has. **The thresholds stay `[?]`, the zone stays a hole, and what is missing is now a set of cut points plus the rule by which a case is assigned a band when it is built** | Founder, with `0.11`. **Half held by the founder's own answer and recorded rather than closed** |
| **How many recent drops block 4 shows, and over what window** | Added 19 August 2026 with `D-30`. **The window is the part that can be gamed**, which is exactly what the refused reference did with seven days, so it is chosen once and printed on the block rather than tuned. Stage 04 draws six tiles and marks the number `[?]` | Founder, before the block ships |
| ~~**The stage at rest at three and four**~~ **Closed by `D-145`**: three and four open the five roll commit state under `?n=`, with three or four boxes at rest | ~~**Carried from the state matrix, `D-144`.** Three and four are buttons and not pages, so the boxes at rest stay at the count of the page the switch sits on and redraw only at the tap, which is the layout change `D-46` forbids. Section 12 called it an open item and this table did not hold it until the step 8 pass~~ | Stage 04, the founder if it needs pages of its own |
| **The exact reveal timing inside 4 to 6 seconds** | `research.md` gives two ranges, section 7.2. The chosen curve, the deceleration and the hold are stage 06's, tested there | Stage 06 |

**And what belongs elsewhere.** How the reveal looks and sounds: stages 06 and 07, and `cjm-to-be.md` T6 states plainly that the target emotion for this phase is projected rather than measured, because no first-person account of joy at one's own reveal was found anywhere in the corpus. The words: stage 05. The gate: `2.1`. The market verdict behind it: `0.12`. The shared object: `7.1`. Where the receipt lives afterwards: `5.1` and `5.3`.

## Updated after publication, 19 October 2026. Words by stage 05

**Why.** Stage 05 step 7 rewrote this screen's words by `voice/docs/voice.md`. Interface strings are owned by `voice/docs/microcopy.md`, and the rows named below carry them there; SEO lines stay owned by this node and block C holds the aligned line. Where an earlier section quotes the text in the Was column, it is the text before stage 05.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Its own voice, the foundation of ours by `D-166`, `research/docs/baseline.md` section 11 | **That voice, and every block, state and requirement of this node** | **The words in the table below**, each by the `voice.md` rule named on its row |

| Row | Was | Now | Rule |
|---|---|---|---|
| `3.3-2` | Every item in {d} with its chance, its current value and its ticket range, plus the tested RTP and the expected value at this entry cost. | Every item in {d} with its chance, its current value and its ticket range, plus the tested RTP and the expected value at this price. | Glossary S4: price, never entry cost |

**Updated 23 December 2026, `D-327`:** Open reads the limits set on Responsible play and refuses with the reason and the end date; the hash shown before an open is that round's own; the value of items held moves with a win and a sale.

**Updated 24 December 2026, `D-357`:** the bar of section 14 is drawn. Under 830px of the page's column, while Open is off the screen, a bar above the mobile bar carries the count, RTP, the total and the act. A press brings the page to the stage first, then opens; an open that would be refused goes to its reason. It is gone while a case rolls and over an outcome.

**Updated 26 December 2026, `D-359`:** the card grid of the drop table never leaves one card alone in its last row from four a row up; the row takes fewer instead.
