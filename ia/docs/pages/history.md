# Node 5.9. History

## As it is now

29 December 2026. The account's own record, in five ledgers: rounds, items, deposits, withdrawals and cash out. Its parent is Related Job 3 in `jtbd.md`, verify the outcome after I open; Deposits answers barrier `B4-3`, Withdrawals `B8-2`.

### Address and search

| What | Value |
|---|---|
| Address | `/history`. Each ledger is a page of its own |
| Index | No: `noindex, follow` on every ledger and state |
| Title | History. A ledger or a state adds its name after a comma: "History, deposits" |
| Description | None |
| H1 | History, on every ledger, for a screen reader. The H2 is the ledger's name with its count |
| Breadcrumb and schema | Home, My account, History; no schema |

### What stands on the screen

The breadcrumb, the account head, the four account tabs, the five ledgers as a second row of tabs, then the ledger, newest first.

| Ledger | A row holds |
|---|---|
| **Rounds** | The case, its price then, the time; the skin, its wear and where it went; its value when won and the chance of this skin; the first eight characters of its hash, Check it, Public page. A skin still held says nothing |
| **Items** | A card for every skin won: where it is now, its value when won, the case, the day, Check this round |
| **Deposits** | When, amount in coins, method, state with its reason, our reference, the payment reference |
| **Withdrawals** | When, the item, its value then, the state with its reason, who it waits on, our reference |
| **Cash out** | When, what was sold, network, wallet, amount, the state with its reason |

**The states of a row:**

- **Rounds and Items:** Sold, Sending to Steam, Sent to Steam, Cash out requested. Sending to Steam leads to the withdrawal.
- **Deposits:** Crediting, Complete, Declined, Refused by your deposit limit, Refused by your cool down. Skins, crypto and gift cards stand as Crediting from the press; a sum nobody knows yet reads "Not known yet" (`D-361`).
- **Withdrawals:** Our checks, which can be canceled until the copy is bought (`D-343`); Offer sent; With Steam; Past the time we publish; Trade offer expired; Canceled by you; Held while withdrawals are paused. An offer sent again takes the row and the reference of the expired one (`D-361`).
- **Cash out:** Requested, Blocked, Sent.

**On a phone** a round is two lines; Details or a press on the row opens the rest (`D-350`). The three money ledgers turn from a table into cards when their place is under 960px (`D-327`).

### Acts

Steps: `handoff/docs/behaviour.md`, Flow 5, 5.2 to 5.4.

| Act | What it does | When it refuses |
|---|---|---|
| Case, Date, Still held | Narrow Rounds; the count follows. The other ledgers have no filters | Never. With nothing left, Show all rounds puts every filter back |
| Check it | Opens the verifier with the round filled in. No panel opens here (`D-363`) | A round with no proof, one that cannot be read, or one that does not match has no such act and says why |
| Public page | Opens the round's public result | A round with no proof, or whose proof does not match |
| Check this round, on an item | Opens the public result | An item with no proof reads "No proof to check" and leads to Nothing to check |

### States

| State | What is particular | Page |
|---|---|---|
| Rounds | Fourteen rounds, a sample | `history.html` |
| No rounds yet | Cases | `history-empty.html` |
| No rounds match the filters | Show all rounds, in the place of the list | `history.html` |
| A proof that does not match | A notice and the row say it is our failure, already reported; the row leads to the ticket | `history-mismatch.html` |
| Proofs that cannot be read right now | A notice with Try again; each row says so in place of its proof. The rounds and results stand (`D-364`) | `history-unreadable.html` |
| Nothing to check | The rounds are real; no seed was kept | `history-no-seed.html` |
| An open that did not finish | The round was settled before the animation | `history-unfinished.html` |
| Items | Also the ones that left | `history-items.html` |
| No items yet | See the cases | `history-items-empty.html` |
| Deposits | Every attempt, also the failed and refused | `history-deposits.html` |
| No deposits yet | Add funds | `history-deposits-empty.html` |
| Deposits, a limit in force | Which limit and until when; Your limits | `history-deposits-blocked.html` |
| Withdrawals | Each with who it waits on | `history-withdrawals.html` |
| Nothing sent to Steam | My items | `history-withdrawals-empty.html` |
| Past our published time | It is on us; Support already has it | `history-withdrawals-overdue.html` |
| Withdrawals paused | The reason, to copy; the row is held; Appeal this | `history-withdrawals-restricted.html` |
| Cash out | Each request with its state | `history-cashout.html` |
| No cash out yet | My items | `history-cashout-empty.html` |

### Ways in and out

- **In:** History and Withdrawals in the account menu; the History tab on the account pages; Your deposits in Support; an item on its way to Steam; a Profile message about a withdrawal.
- **Out:** the verifier, the public result, a round's case, a withdrawal's record, My items, Cases, Add funds, Your limits, Support.

### Rules it keeps

- **A payment the deposit limit refused has a row** with its reason (`D-364`). A press refused for another reason, such as no email, has none.
- **A row stays,** whatever happens to the item or the payment after it.
- **Every figure is as it was on the day of the round.**
- **No verdict on a row that is fine.** Only our own mismatch is said.
- **No total, no profit or loss, no best drop, no sort by value.** The grade of a skin lights its picture, never the row.
- **A round without a proof says so with its reason.** Proofs begin on 12 January 2026.
- **No limit closes reading.**
- **The page belongs to an account.** Nothing is drawn for a guest.

### Open

- **The length of the list.** Paging is not drawn and no size is set: `handoff/docs/behaviour.md`, Flow 5, Edge cases.
- **The published time of a withdrawal** is a sample: `handoff/docs/behaviour.md`, "Decided for the build", row 7.
- **A withdrawal that has arrived** has no row drawn; its own record says Delivered, a round says Sent to Steam. No row in `handoff/docs/behaviour.md` yet.

---

**Below is the record, to 29 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** page. **Group:** `pages`. **Scope:** MVP. **Cluster:** 5, take out what I earned.

**Written 22 August 2026, twenty days after the map closed and two days after this node was added to it.** `D-36` put `5.9`, `5.10` and `5.11` on the map on 20 August so the account menu could carry live rows instead of dead ones, and it named the cost in the same record: "stage 04 owes three more screens". **It did not write them.** Three registered destinations went two days with a file in the wireframe registry, a 404 behind it, and no specification anywhere. This node closes one of the three.

**Purpose.** Hold every roll this account has made, each one reachable as a checkable round, so that the product's central claim survives past the moment of the reveal.

**Jobs served.** **Related Job 3**, verify the outcome after I open, `jtbd.md` section 2. **Parent class: job**, by way of row `F3`, post-reveal verification link, `cjm-to-be.md` phase T7, marked "MVP by locked round 1 scope and founder decision, not by persona score", weight secondary proof.

**And the parent is stronger than the row that names it.** `F3` is one link on one outcome screen. **Until this node existed, the only trace of a roll a person could reach was the item it produced**, `D-36`. An item is not a round: it survives a sale, it can be withdrawn away, and it carries no seed material. A product whose whole trust claim is "every round can be checked afterwards" had no afterwards.

**URL:** `/history`, renamed from `/roll-history` by `D-88`, section 0.4. **Indexed:** no, `noindex, follow`. **Canonical:** self. **Schema:** none. **Breadcrumb:** none. ~~**Not inherited, because `0.13` has no row for this node**, section 8.~~ **Inherited since `D-150`, which gave `0.13` this node's row with the same values, struck in round 16 by `D-158`.**

**Reached from:** the account menu, `0.1`, row 2; `5.1` beside the items; `3.6` the outcome, as the place the roll goes after the screen closes. **Leads to:** `1.2` the verifier, one route per row; `7.1` the public result, one route per row; `5.1`; `0.10` where a roll cannot be produced.

**States specified inside this file:** none numbered. `sitemap.md` gives this node no numbered states, and the four conditions below are internal states the wireframe draws.

**Baseline row, `5.9`.** The rule in `CLAUDE.md`: every node carries one baseline row, what the live product does, what we keep, what we change and why.

| What the live product does | What we keep | What we change, and why |
|---|---|---|
| **A public profile with four history tabs**, Inventory history, Case battle history, Gunfights history and Upgrades history, each a grid of item cards carrying the mode icon, the image, the weapon, the skin, the wear and a value in coins. Founder capture, 21 August 2026, `baseline.md` section 9.9. | **The idea that history is a first-class surface**, and the split by mode, which arrives when a second mode does. | **Everything about what a row is.** The baseline's history is an **inventory** history: it lists items, and an item is the outcome of a roll with the roll removed. Ours lists **rolls**, and the item is one column of a row. `baseline.md` section 9.9 records the same thing from the other side: that page is a trophy shelf, and `public-result.md` was written to replace the shelf with something checkable. **A history of items is the shelf again, one screen deeper.** And it is private: the baseline's is public and this one is the account's own. |


## Amended 24 December 2026 by `D-355`. Fourteen rounds, declared once

**Why.** The node says ten, the page shows fourteen, and no file said which is right.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A roll history | The ten rounds of `D-142` | **Fourteen: four sold rounds of 21 August, 08:38 to 08:49, joined them on 23 December 2026.** `samples.js` declares the list, and `samples-check.js` holds History, its Items, the public profile and My items to it. With no seed on record the page shows the ten older ones |

---

## Amended 24 December 2026 by `D-350`. A round is two lines on a phone

**Why.** Fourteen rounds took 4 345px on a phone, and the last ledger stood off the screen.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Rows of rounds behind a login | Every field of a round, and Check it in sight | **On a phone the row shows the skin, its value when won, its chance, its number and Check it.** Details, or a press on the row, opens the case, the price, the time and the public page. The ledgers wrap to a second line. The figure is named Value when won, because My items shows the value now |

---

## Amended 24 December 2026 by `D-345`. The visit is in the lists

**Why.** The coloured History printed one sample whatever was opened, against `D-155`.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| One history for the account | All five lists and their order | **What this visit did comes first on every list**: rounds, items, deposits, withdrawals and cash outs. A round says when its item was sold, sent or cashed out. No total is added |

---

## Amended 4 October 2026 by `D-163`. The Glock was sold back by the cash out

**Why.** Round 17 found the cash out ledger requesting the Minimal Wear Glock on 21 Aug while its roll said sold back on 18 Aug.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Items and cash out ledgers | Both | **The roll reads sold back on 21 Aug**, by the cash out requested at 08:35; two stale lines on the restriction are struck |

---

## Amended 4 October 2026 by `D-158`. Stale lines struck in place

**Why.** Round 16 of the critique, step 6, found lines in this node that later decisions had reversed and nobody had struck, read by a Claude subagent in Codex's place. They are struck in place, each followed by the line that replaces it and the decision behind it.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| As in the node's own baseline row | Everything the node decided | "0.13 has no row" is struck, D-150 added the rows; nine indexed and ten not; seo.md's URL map now lists /history |

---

## Amended 4 October 2026 by `D-156`. Nonces rise with time, and a blocked cash out the form cannot prevent

**Why.** Round 16 found the account's nonces falling as its rolls got newer on one client seed, and a blocked cash out row that the cash out form refuses before it can be sent.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Roll history and the cash out ledger | Both, as snapshots | **The account's nonces rise with time**: Desert Eagle 41 190 to MP9 41 220 around the AK's 41 207 and the Glock's 41 208, and an open in the session continues from 41 221. **The blocked cash out is the Factory New Glock**, stopped by a fee that rose after the request, which is why My items still holds it. **A published time in a ledger reason reads `WF_PUB`** |

---

## Amended 4 October 2026 by `D-155`. The session's rolls, the expired record and the report ticket

**Why.** Round 16 found an open's roll in no history, the expired offer's record unreachable from its row, and the mismatched row's "The ticket" opening a support form with no ticket.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A roll history and a withdrawals ledger | Both, as snapshots, `conventions.md` section 4.1 | **Rolls opened in this session come first** on the history and on Items, and the count follows. **A ledger row that has a record opens it**: the expired AK opens `withdraw-offer-expired.html`. **The mismatched row's ticket is the ticket the report made**, `support-submitted.html?r=`, with the round |

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** Block 2, the scope line, is struck by `D-107` and `D-128`; the headings are one H2 per tab page; the item state gains Sending to Steam; outside the amendment blocks the node agrees with `D-142`'s ten rolls and three cash out rows.

---

## Amended 30 September 2026 by `D-142`. Ten rolls, one timeline, and every ledger row follows its win

**Why.** Round 15 of the critique found the AK withdrawn two days before it was won, one withdrawal reference naming three items across three pages, a Nova accepted that no roll holds, a declined deposit dated after now, the interrupted roll dated 19 Aug under a second round id, and three cash out rows naming items from a 212 roll history the account no longer has.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| One account, one history | The rolls as the account, newest first | **Ten rolls**: the outcome's Glock from Ironbound, 18 Aug 14:58, is the tenth, ~~sold back on the outcome screen~~ **sold back by the cash out of 21 Aug 08:35, struck in round 17 by `D-163`**, and it is the interrupted roll too. **The Warsteel AK is won on 18 Aug at 20:52** and asked for ten minutes later; its 48 hour offer expired on 20 Aug. **Withdrawals**: base Glock cancelled 09:12, MP9 with Steam 07:21, AK offer expired 18 Aug 21:02. **Overdue** adds the AWP sent 20 Aug 18:52, `wd-8840c2`. **Restricted**, recorded ~~21 Aug 08:02~~ **17 Aug 08:02 since `D-156`**, holds the AWP asked for at 07:58, `wd-88b7e1`, ~~beside the MP9~~ **alone, since `D-156`**; the AK and Glock requests never happened there. **Deposits**: the blocked ledger is the base's six rows. **Cash out**: three rows, the Glock requested, the P250 blocked, the StatTrak AK sent; Sending has no row |

**Samples, `D-124`, marked here:** the ten rolls and every ledger row above, the references `wd-8840c2` and `wd-88b7e1`.

---

## Amended 29 September 2026 by `D-135`. One account, one story, on one clock

**Why.** Round 14 of the critique found the AK in four readings across this node, `5.1`, `5.3` and `7.3`, the AWP held in My items and on its way to Steam here, two rolls and three ledger rows dated after the prototype's now, 21 Aug 2026 09:31, "212 rolls" over an Items tab of five, and three filters with no handler.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Ledgers as tables | **The tables** | **At 360 each row stacks as label and value**: the State column started off screen at 703px in a 328px box |
| Filters over the roll list | **The three** | **They filter**: case and date step through their values, Still held toggles, and the count follows |

**The rolls are nine and they are the account.** Newest first: the Warsteel AK held, the MP9 on its way to Steam, the P250 sold back, the AWP and the Glock held, the Ironbound StatTrak AK sold back, then the USP-S, the M4A1-S and the Desert Eagle held. Every item `5.1` holds is a roll here at the value `5.1` prints; `7.3` renders the same cards; every roll with a proof opens its own result and verifier. **The ledgers sit before now**: the MP9 is the withdrawal with Steam, the AK's offer expired on 19 Aug, the cash out rows run 18 to 21 Aug, and the P250's cash out names the smallest amount on Litecoin, 2.00 coins. **Samples, `D-124`:** every roll, its case, value, chance and hash, and every ledger row. The labelled explanations under the Items tab left, as `D-128` decided for every ledger.

---

## Amended 27 September 2026 by `D-128`. 5.9 History takes the baseline's shape back

**Why.** The baseline distance round, `wireframes/docs/critique.md` section 13, against the founder's dated captures in `research/screens/baseline-account/`. What left the screen is kept in this node, not deleted.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Sub-tabs, opening on the first | **Opening on the first tab** | Rolls moved to the first position: history.html is the rolls, and it is what opens. The node's subject is roll history |
| "CS:GO SKINS DEPOSITS" tab | **The record, not the tab** | **Skin deposits are rows of the Deposits ledger with the method "CS2 skins"**, since `D-124` put CS2 skins back in the deposit grid. Named here where it had no verdict |
| Ledgers with no notes under them | **No notes** | The labelled explanations under every ledger go. One line stays on deposits, "Amounts in coins, 1 coin = $1.00", which is what reconciles a row with a bank |
| Nothing |  | The rolls page keeps one line, "Every figure is as it was on the day of the roll". State pages print the published ceiling and the appeal deadline as samples, `D-124` |

---

## 0.4 Amended 23 August 2026 by `D-88`. Four tabs, and the baseline row above was about a different screen

**The founder chose all four of the baseline's account tabs after the argument for three was put and lost.** Stage 04 proposed rolls, deposits and withdrawals, and refused cash out because it has no subject on our map. **The refusal was right about the fact and wrong about what follows from it:** a tab with no subject can be rendered honestly, and a tab silently dropped cannot be audited by anyone.

### The correction this forces on the baseline row above, and it is the largest finding here

**The baseline has two history surfaces, and the row above is about the other one.**

| Surface | Tabs | Source | What they are |
|---|---|---|---|
| **The public profile** | Inventory, Case battles, Gunfights, Upgrades | `baseline.md` section 9.9, founder capture 21 August 2026 | **Mode histories.** Four grids of item cards, one per game mode |
| **The account** | Inventory, Deposit, Withdraw, Cash-out, CS:GO skins deposits | `baseline-account.md` section 4, founder capture 18 August 2026 | **Transaction histories.** One item grid and four ledgers |

**This node is a private account page and the row above cites the public one.** The right source had been in the repository for five days when this node was written. **Nothing built on the wrong row is wrong**, which is exactly why it survived: the argument that an inventory history is a roll with the roll removed holds against both surfaces, because both first tabs are one. **What the wrong row could not show is the three ledgers the account surface has and the public page does not.**

**The rule that allowed it, named rather than worked around.** `CLAUDE.md` requires every node to carry a baseline row and does not say which surface the row is about. **For a private node compared against a public page, a row reads as sourced and describes a different screen.** Candidate line for the stage close.

### The four tabs, and three of them have a parent this node had not gone looking for

| Tab | Parent class | Parent | What a row is |
|---|---|---|---|
| **Rolls** | job | `F3`, Related Job 3. Unchanged | **A roll**, seven fields, section 0 below |
| **Deposits** | barrier | **`B4-3`, money leaves and does not arrive.** Pattern of 4 across 3 platforms, ledger U-04 | A payment: when, amount in coins, method, state, our reference, the payment reference |
| **Withdrawals** | barrier | **`B8-2`, waiting with numbers.** Six people with hard figures, and what each describes is silence rather than slowness | An item sent to Steam: when, what, worth then, state, **who it is waiting on**, our reference |
| **Cash out** | **none** | **No parent in any of the three classes** | ~~Nothing. A rendered absence, below~~ **Superseded twice: the sell back ledger by `D-93`, section 0.7, then the crypto payout ledger by `D-118`, section 0.11, which still has no parent in the three classes** |

**So the three-tab proposal was refusing two capabilities with real barriers behind them.** Neither is new: `4.1` and `5.3` are round 1 nodes with drawn states. **What was missing was the place a person reads their own record of them afterwards**, which is the same shape as `D-87`'s system messages one node over.

**Nothing the baseline's first tab holds is lost by not inheriting it.** Its cards carry `SOLD` and `PENDING` ribbons, and section 0's seventh field already carries exactly that: the state of the roll's item, held, sold back or withdrawn.

### The fourth tab, and why it is a rendered absence rather than a dead item

**Turning coins back into money is not a capability anywhere in `cjm-to-be.md`, and the only capture of that tab is empty**, so the source cannot say what a row would hold. The panel prints both readings:

- ~~**Taking a balance out as money.** Nothing on this product does it, **and there is no unit for it either** while the peg is unpublished.~~ **Superseded by `D-95` and `D-118`: the coin is pegged one to one, and a balance leaves as crypto from `5.1`, section 0.11.**
- **Selling an item back for coins**, `D-38`. That exists, and it is already recorded on the Rolls tab by the roll it came from.

**The baseline prints `History is empty...` on three of its five tabs and nothing else**, which is the pattern `0.5` and `3.2` both refuse. **The difference between a rendered absence and a dead item is that a dead item promises something.** **The tab stopped being an absence with `D-93` and `D-118`, sections 0.7 and 0.11; the absence is now its empty state, `history-cashout-empty.html`.**

### What else changed in this file

| Where | What happens to it |
|---|---|
| **Title and URL** | **`Roll history` becomes `History`, `/roll-history` becomes `/history`.** A destination whose label names one of the four things behind it under-describes, which is the same defect as over-promising with the sign reversed. `0.1` row 2 and the account strip follow. **`0.13` owes the URL row with the three it already owes**, section 8 |
| **Section 2, blocks** | **Block 1 becomes the tab strip plus one count per tab**, and the count is still a count and never a total |
| **Section 2, refusals** | **Unchanged and now binding three more lists.** No total, no net, no profit, no ratio, no streak, on any tab. **Three ledgers make the temptation larger:** deposited against withdrawn is one subtraction away, and it is the same number in an accountant's clothes |
| **The deposits panel** | ~~Says on the panel that **it cannot be reconciled against a bank statement**, because the peg is unpublished. `D-28` arriving on a fourth surface~~ **Superseded by `D-95`: at one to one a row lines up with a statement, and since `D-128` the one line under the ledger is `Amounts in coins, 1 coin = $1.00`** |
| **The withdrawals panel** | Carries **who a row is waiting on and how long it has been, and never an ETA**, which is `5.3`'s clock rule applied to a list |
| **Section 5 B, headings** | **Rewritten.** H1 History. One H2 per panel, and the panel headings are Rolls, Deposits, Withdrawals, Cash out |
| **States** | **Unchanged in count.** `history-no-seed` and `history-mismatch` are states of tab one and of nothing else, which is why each notice sits inside the rolls panel rather than above the strip: a banner over four tabs would claim a payment failed to check out, and that is not a thing a payment can do |

---

## 0.5 Amended again, 23 August 2026, by `D-89`. Four pages, not four panels, and the bug that forced it

**The four tabs shipped as panels inside one page and the founder's screenshot killed that in one frame:** Deposits selected, the rolls list underneath it.

**The cause is a defect worth recording as a class rather than as a fix.** `[hidden]` is a user-agent rule and the author rule `.wf-hist { display: flex }` beats it, **so the panel marked hidden went on rendering.** The sweep checked that the strip rendered and that the selected panel appeared. **It never checked that the other one had gone**, and an assertion that reads one element cannot catch a contradiction between two.

**The design answer is larger than the bug and the founder gave it in the same message: each tab is a page.** A state that lives inside a panel nobody can link to is **a state the registry cannot list and the prototype panel cannot show.**

| Page | What it is |
|---|---|
| `history.html` | Rolls, and the strip to the other three. Its three existing states are states of this tab and of nothing else |
| **`history-unfinished.html`** | **An open that did not finish**, added by `D-90`, section 0.6 |
| `history-deposits.html`, `-empty` | The payment ledger, `B4-3` |
| **`history-deposits-blocked.html`** | **A boundary in force, read from the ledger's side**, added by `D-90`, section 0.6 |
| `history-withdrawals.html`, `-empty` | The Steam ledger, `B8-2` |
| **`history-withdrawals-overdue.html`** | **A row past our own published ceiling**, and the ceiling itself is `[?]`, section 0.5, **drawn as a sample, `6 h 15 m`, since `D-128`** |
| **`history-withdrawals-restricted.html`** | **`G4`'s written ground and appeal, read from the ledger's side**, added by `D-90`, section 0.6 |
| `history-cashout.html` | ~~The rendered absence. **It gains no second state and section 0.6 says why**~~ **The sell back ledger by `D-93`, then the crypto payout ledger by `D-118`, with `history-cashout-empty.html` as its second state since `D-93`** |

**The overdue state is the one worth building, and the argument is one this project has already made.** `0.10` earned its place because a published deadline with no state for its own failure is a number nobody has to meet. **A withdrawal ceiling is the same object.** The row is past our own published ceiling, it is our number and our failure, **and it was not the person's job to notice.**

**Corrected 23 August 2026, and the correction is a number this node invented.** ~~The page says we published 48 hours~~ **is deleted: no such figure exists anywhere in this repository.** `withdraw-clock.html` renders every ceiling as `not published`, and `0.11` is the register that would own the figure if there were one. **Caught by the agent that built the new states**, in `history-withdrawals-overdue.html`, which had carried the same 48 and was corrected on 23 August to refuse the figure and print why it is absent. **The wireframe was fixed and the node that specifies it was not**, which is the drift this correction closes. **The ceiling is `[?]` until `0.11` publishes one**, ~~and the overdue state renders the absence rather than a number~~ **and since `D-128` the overdue state prints it as a sample, `6 h 15 m`, the slow-case time Home publishes, `D-124`.**

---

## 0.6 Amended again, 23 August 2026, by `D-90`. Every tab gets its own state set, and none of the three states is a new subject

**The founder: empty states and the rest, for all four tabs.** Three states were added and **each one already existed somewhere in this repository with nowhere to land.** That is the whole test they had to pass: a state this node invents is a capability entering through a side door, and none of these is.

| State | File | Where it already existed |
|---|---|---|
| **An open that did not finish** | `history-unfinished.html` | `5.10` sends a system message saying exactly this and routes it to `history.html`, which had no state for it |
| **Deposits, a boundary in force** | `history-deposits-blocked.html` | `6.3` in force, read from the ledger's side rather than from the limit's |
| **Withdrawals, account restricted** | `history-withdrawals-restricted.html` | `G4`'s written ground and appeal, read from the ledger's side rather than from `5.6`'s |

**The unfinished open carries this project's first principle in one sentence:** the round settled before the animation ran, **so an animation that stopped part way changed nothing about the outcome.** The row is complete and the page says so. That is design principle 1 rather than an apology for a dropped connection.

**Neither of the other two re-words the ground it renders.** `5.6` owns the written ground and `6.1` owns the boundary; this page renders each from the ledger's side, with the route back to the node that holds it. **Two renderings of one ground is the defect `0.9` names**, and it is avoided here by pointing rather than repeating.

### Cash out gains nothing, and that is correct

~~**It is already a rendered absence**, `history-cashout.html`, it is the best-reasoned page in the set, and **a second empty state for a tab that is entirely empty would be a page about a page.** The tab has no rows because the capability behind it has no backlog row at all, `D-38`, and the absence names both readings of that. **An empty state for an empty tab would render the absence of the absence**, which describes nothing a person could act on.~~ **Superseded the next day by `D-93`: the tab gained a subject and rows, so it gained its empty state, `history-cashout-empty.html`, section 0.7.**

### One finding this node raises rather than fixes

**One boundary, two renderings, and they disagree about whether the unit and the period are known.** `history-deposits.html` row 4 prints "Your deposit limit was 40.00 coins for the week", while `responsible-in-force.html` renders the same limit as "40.00 unit not set per period" with all four periods reading "Period not set". **The figure agrees and the two facts around it do not.**

**Amended 25 August 2026 by `D-95`, and only the unit half closes.** The peg is one to one, so both surfaces now render **`$40.00`** and the unit disagreement is gone. **The finding survives its own fix as a lesson:** the two renderings never disagreed about the number, only about what the number was in, and **at one to one a unit error is invisible in the figure.** The period is still `[?]`.


**It is recorded rather than fixed, for two reasons.** The wireframes belong to another agent who may still be in them, and **deciding whether the period is known is not a documentation call**: it is either a real gap in what `6.1` holds or a placeholder that outlived its state. **Owner: the founder**, with `6.1`. This node renders whichever answer comes back and does not pick one.

---

## 0.7 Amended again, 24 August 2026, by `D-93`. The fourth tab has a subject, and it is not the one its label sounds like

**Founder decision, 24 August 2026.** The Cash out tab becomes the **sell-back ledger**: every item this account has sold back for coins.

**Why it needed one.** Selling a skin back for coins is round 1 since `D-38`. Deposits have a ledger, withdrawals have a ledger, rolls have a ledger. **This is the only movement of value on the product with no record of its own.**

**And the Rolls tab does not already carry it.** The roll row prints `Sold back, 21 Aug` on the item, which is a fact about the roll: the thing you won is gone and here is why. **It does not say what the sale credited, when it settled, or under what reference.** A person reconciling their balance against ours cannot get any of those from a mark on an item.

**The `D-88` argument was right on a wrong premise and it is superseded, not deleted.** Section 0.4 shipped this tab as a rendered absence on the ground that "turning coins back into money is not a capability anywhere in the backlog" and that the only capture of the tab is empty. **Both halves of that are still true.** What was wrong is the conclusion that the tab therefore had no subject, and **the rendered absence named the subject itself**: "selling an item back for coins, which does exist, is in round 1, and is already recorded one page over".

**Both readings stay on the page, because the label is still the baseline's.** ~~Taking a balance out as money is not built, and the coin has no published rate to do it at, so that reading is stated in one line under the bar and never performed.~~ **Superseded by `D-95` and `D-118`: the coin is pegged, and taking a balance out as crypto is built, section 0.11.** A tab that gained a subject and dropped the reading its label carries would be a promise nobody made.

### The columns, and the one that is deliberately absent

| Column | What it holds |
|---|---|
| **When** | The moment the sale settled |
| **What you sold** | The skin, its wear, as `0.6` names it |
| **Credited** | Coins added to the balance, **our price for the skin at that moment** |
| **From this roll** | The case and the moment of the round it came from |
| **Our reference** | The same shape the other two ledgers use |

**No state column, and that is a decision rather than an omission.** A sell back completes or it does not happen: there is no waiting party and no stage. Deposits and withdrawals carry one because both of them wait. **A column with one value on every row is a picture of a column.**

**"Credited" and not "worth", and `D-91` is the reason.** Inside the coin economy a win is credited at our value and a sell back pays our value, so on the same day they are one number and on a later day they are not. The column name has to survive the later day.

~~**And the second price is named under the bar.** What a real copy of the same skin costs is our other price, and the difference between selling back and taking it out is the whole of `D-91`. **A ledger that prints one of the two teaches that there is only one.**~~ **Superseded by `D-118` and `D-128`: the tab is the crypto payout ledger, and no note sits under it.**

### The empty gains a route, and the `D-88` rule survives its own reversal

Section 0.4 refused this tab an empty-state control on a rule it stated out loud: the other three empties offer a route because there is an act that would fill them, and there was no act that filled this one, so a button would have been the promise the page was careful not to make.

**There is an act now.** Selling an item back starts on `5.1`, so that is where the control goes. The rule did not bend; its input changed.

**One state page, `history-cashout-empty.html`.** ~~The filled page carries exactly one row, the P250 the Rolls tab marks and `7.3` shows as gone.~~ **Superseded by `D-118` and `D-142`: the filled page carries three rows, the Glock requested, the P250 blocked and the StatTrak AK sent, each one a roll of the ten**, section 0.11. **A second invented row would be a sale no other surface has ever heard of**, and the rule holds: none of the three is invented.

---

## 0.8 Amended 1 September 2026 by `D-107`. The rows come first, and one line left the screen for this file

**Founder, on the built pages:** why is there so much text, and what are these explanations on every page for.

**Every tab opened with its notes between the count and the first row.** They now sit under the set, in one labelled block: what the list is, and what a row will or will not tell you. ~~**Nothing is cut.**~~ **Superseded by `D-128`: the labelled blocks went, and one line stays on deposits and one on rolls, section 2.** The rolls page moved its proof scope line the same way, under the rows it describes and after the filters, which stay above because they control what is shown.

### The line that left the screen entirely, and it is here instead

The deposits tab carried, in italic, under the count:

> Whether a row shows the money charged or the coins credited is not decided, and since the bonus was added those are no longer the same number

**That is a question of ours, not a fact of theirs.** A person cannot act on it. What it tells them is that the ledger they are reading has not been specified, which is true and is not theirs to carry.

**The question itself is unchanged and it is this node's.** `D-94` put a bonus on a deposit, so a payment of 40 dollars credits 42 coins, **the money charged and the coins credited stopped being one number, and a ledger with one amount column cannot be both.** Until it is answered every bonused row is ambiguous, and the answer belongs to this node with `4.1`'s receipt as its input. **It is `[?]` and it is the founder's.**

### And the vocabulary changed across the whole stage

**Our side of an unknown is that we have not decided. The person's side is that we have not told them.** Only the second is a fact about them, so `is not decided`, `is not settled` and `is not chosen` became `is not published yet` on every product surface. `D-107` carries the count and the exceptions.

---

## 0.9 Amended 2 September 2026 by `D-108`. The fifth tab, and the answer to where the inventory history was

**Founder, with the baseline capture beside ours:** here is our history and here is the product's, where is our Inventory History, with skin cards and their status.

### It was on the stranger's page

**Node `7.3` already renders exactly that shape**, and has since it was built: every skin the account has won, as cards, with where it went in place of a value on the ones that have gone.

**The owner had no such view.** `5.1` holds only what is held now. This node's Rolls tab holds everything, keyed by the event, as dense rows, **with the item's fate as a small line under its name and held rendered as silence**, so a person cannot tell "still here" from "nobody wrote it down".

**An account that can see less about its own items than a stranger can is the defect**, and no fifth ledger would have fixed it.

### `D-88` refused this tab and it was right about the risk

Its ground: an inventory history is a roll with the roll removed, so building one makes **two renderings of one set with two places to drift**. It also said "nothing the baseline's first tab holds is lost by not inheriting it", because section 0's seventh field carries the item's state.

**Both halves were wrong in the same way, and the way is instructive.**

**The count was already two before this tab existed**, `5.9`'s roll rows and `7.3`'s card grid, both written by hand, both claiming to be the same five rolls. **And they had drifted.** So had the ledgers.

| What disagreed | The surfaces | What was true |
|---|---|---|
| **The AWP's wear** | `Field-Tested` on the roll rows and in the withdrawal ledger, `Well-Worn` on `5.1` and on `7.3` | **A wear cannot change.** The roll is the record of what came out of the case, so the roll wins and the two grids are corrected |
| **Which item went to Steam** | The roll marked the MP9 withdrawn. **The ledger has three rows and the MP9 is only one of them** | The ledger is the record of the act. All three rows now have a state on the item |
| **The MP9's withdrawal** | Ledger: sent **18 Aug**. Roll: won **21 Aug 23:02** | **An item sent to Steam three days before it was won.** Sent date corrected to 22 Aug 09:40, which is the day the roll already said |
| **The Glock's withdrawal** | Ledger: cancelled **12 Aug**. Roll: won **20 Aug 18:36** | **Cancelled eight days before it existed.** Corrected to 21 Aug 09:12 |
| **The overdue state's AWP** | Ledger: sent **19 Aug**. Roll: won **20 Aug 18:40** | Same defect, third instance. Corrected to 21 Aug 15:02 |

**Three impossible dates on one ledger, and every one of them was readable by subtracting two numbers on two tabs of one page.**

### And the field this node specified had three values where the product has four

Section 0's seventh field reads **held, sold back, or withdrawn**. **The withdrawal ledger has had four states since it was built:** with Steam, accepted, cancelled by you, held while the account is restricted.

**So an item with a ledger row reading "With Steam" was rendering as held on the roll**, which is the product telling a person an item is theirs to spend while it is halfway to somebody else. **The fourth state is `Sending to Steam`, and it is the founder's capture's own `PENDING` ribbon**, the one thing on that capture this node had no word for.

### What the tab is

**Items, first in the strip, because the baseline puts its inventory history first.** `baseline-account.md` section 4: Inventory, Deposit, Withdraw, Cash-out. **Ours reads Items, Rolls, Deposits, Withdrawals, Cash out, and the one the baseline does not have is the one this product exists for.**

**One card per item**, the status first and in words rather than a colour band, since colour arrives at stage 07. **One figure, worth when won, dated to the roll.** What an item is worth today belongs to `5.1` and what a sale credited belongs to the cash out ledger: **three figures, three owners, and a card carrying all three would be three owners on one line.**

**The ~~five~~ ten rolls, since `D-135` and `D-142`, are declared once**, in `_nav.js`, and this tab renders from that array. **Its empty state empties the array rather than copying the page**, so the two states cannot disagree about what a card looks like.

### The debt this leaves, named rather than left as a surprise

~~**The roll rows and `7.3`'s card grid are still hand written.**~~ This tab cannot drift from them because it is generated, **and they can still drift from each other until they are moved onto the same array.** The shared array now exists, which is the only thing that was missing. **Carried against this node and `7.3`.** **Half closed 2 September 2026 by `D-117`, section 0.10: the roll rows render from the array, and they were carrying two figures `D-90` had corrected ten days earlier. `7.3`'s grid is the last hand copy.** **Closed in round 14, `D-135`: the player pages render the same cards from the same array.**

~~**And `5.1` still lists the AWP with no mark while it is in flight**, so a person could try to sell back an item that is halfway to Steam.~~ **Superseded by `D-135`: the item on its way to Steam, the MP9 since the timeline was rebuilt, is not on `5.1`, so nothing in flight can be sold back.** **Whether an inventory shows an item under a live withdrawal with a mark, rather than not at all, is `5.1`'s to answer.**

---

## 0.10 Amended 2 September 2026 by `D-117`. The row is three cells, and fourteen hand copies of five rolls ended

Founder, on the built Rolls tab: there is far too much information here, especially in text, and pointing at the three figures. **"Я бы сделал иконку откуда (режим), потом скин с ценой и шансом, потом Roll ID с чек ит и публик пейджа."**

### What was actually heavy, and it was not the facts

The row had four cells and the third was a stack of three labelled figures:

| Rendered | Characters of label | Characters of value |
|---|---|---|
| `COST THEN` over `12.40 coins` | 9 | 11 |
| `WORTH WHEN WON` over `22.15 coins` | 14 | 11 |
| `CHANCE PUBLISHED THEN` over `0.42%` | 21 | 5 |

**Forty-four characters of caps label to carry twenty-seven characters of number, six lines to say three things, on every row of a list of 212.** The label was longer than the thing it labelled. That is the text the founder was reading, and it was the build's, not the product's.

### So the labelling went and the facts stayed

Three cells, in the founder's order.

| Cell | What is in it | Why it is one cell |
|---|---|---|
| **1. Where it came from** | The **mode mark**, then the case as a link, then the moment under it | The baseline row above records that the live product's cards carry **a mode icon**, so the mark is inherited rather than invented. It carries its name for a screen reader and shows **no word**, because the word is the text being cut |
| **2. The skin, with its price and its chance** | Art, weapon, skin and wear, the state line where there is one, then **`Cost then 12.40 coins   Worth when won 22.15 coins   Chance then 0.42%`** as a strip under the whole cell | The founder put the figures with the skin. They are facts about the roll's item and they read as a sentence about it rather than as a column beside it |
| **3. The roll id and what opens from it** | The chip, `Check it`, `Public page` | Unchanged. This is the cell the whole node exists for |

**No field left the row.** All seven of section 0's fields are still rendered, and all three figures are still there: the pair says whether the roll won or lost, and the chance is what design principle 1 rests on. **A row that kept two of the three would have dropped a fact rather than a label.**

### What the labels were carrying, and the first answer was wrong

`then` and `when won` were doing real work: **the figures are dated to the roll**, so a case that is repriced does not rewrite what a past roll cost and an item that moves does not rewrite what a past roll returned.

~~That is a sentence, and it was being paid for 212 times as two words per row. **It is now one entry in the block under the list**, which is the block `D-107` built for exactly this: text that qualifies a set belongs under the set, once.~~

**Corrected the same day, 2 September 2026, and the founder is the evidence.** The short form shipped as `Cost` / `Worth` / `Chance` and his next message was **"что значат цифры"**. **If the person who owns the product has to go looking for that sentence, nobody else finds it at all.** A label that needs a legend under the list is not a shorter label, it is a label with its meaning stored somewhere else.

**So the dating is back in the labels**, `Cost then`, `Worth when won`, `Chance then`, and it stays one strip rather than the six line stack. **Eighteen characters a row is what the answer costs**, against forty-four characters of caps that were answering nothing.

**And `Worth` had lost its unit.** Only `Cost` carried `coins`, **so the two figures that exist to be compared were rendered as if they were two different things.** That was not a trade, it was a miss.

**The block under the list keeps the consequence and drops the restatement.** It now reads why every figure says *then*, which is the thing a label cannot fit: a repriced case does not rewrite the past, and what an item is worth today lives on `5.1`.

### What the longer labels cost in layout, measured rather than assumed

**The strip moved out of the name stack and now spans the whole item cell**, which buys back the 64px the art was indenting it by. **The three columns start at 900 as before.**

**Moving that breakpoint to 1100 was tried and reverted in the same step.** The ground was that the strip breaks into three lines at 900. **The ground was not checked:** the same row as one column is 202px tall at 900 and the three column form with a three line strip is 154px. **The layout it was going to be replaced by is the taller one at every width it covers.**

**Height of the first row, measured on three builds of the same page:**

| Width | Before `D-117` | Short labels, the first form | Dated labels, shipped |
|---|---|---|---|
| 1440 | 182 | 113 | **120**, one line |
| 1200 | 199 | 135 | **154** |
| 900 | 199 | 135 | **154** |
| 600 | 234 | 206 | **202** |
| 360 | 281 | 228 | **246** |

**The whole list of five: 914px before, 688px now at 1440. 1527px before, 1352px now at 360.** The dating costs between 7 and 19px a row against the short form and the row is shorter than the original at every width.

**And cell 3 gives its width to cell 2.** Widening the proof column enough to hold the chip and both controls on one line takes the figure strip to two lines at 1440. **The figures win that:** three facts split across two lines is a worse reading than two small controls stacked, and the figures are what the founder was reading. **The rule the row still holds is the old one, that no control's own label runs to two lines.**

**What is guaranteed is not the line count, it is that a pair never splits:** each label and its number are one inline box, so a label can never end a line without the figure it names.

### The larger finding, and it is the reason this took a renderer

**The rows were fourteen hand copies of five rolls across four pages, and they had already drifted.**

`D-90` corrected two entry costs on 23 August: Ironbound read `2.40` and Nightfall read `1.10` against a catalogue that prices those cases at `12.40` and `31.00`. **The correction landed on `history.html` and on no other page of this node.** Ten days later `history-mismatch.html`, `history-no-seed.html` and `history-unfinished.html` were still serving `2.40` and `1.10` for the same two rolls, one click apart from the page serving `12.40` and `31.00`.

**Two of the three had the corrected figures sitting on the same page in another row**, because `history-unfinished.html`'s own fifth row reads `12.40` for Ironbound. One page, one case, two prices.

**So the rows now render from `WF_ROLLS`, the array `D-108` declared for exactly this reason, and a page declares only what differs:** which rolls it lists, and what proof each one carries. Four states of this node differ in that and in nothing else.

| Page | What it declares |
|---|---|
| `history.html` | Five rolls, one of them with a proof source we cannot read this minute |
| `history-mismatch.html` | Three rolls, one of them with our own recomputation disagreeing with what we published |
| `history-no-seed.html` | Three rolls, none of them with material kept |
| `history-unfinished.html` | Three rolls, plus one passed inline: the interrupted open, every figure read off `3.7` |

**Superseded by `D-135`, `D-141` and `D-142`:** every page in the table lists **the ten rolls**, the count is read off the rows, and what a page still declares is the proof each roll carries. The interrupted open is the tenth roll, the Ironbound Glock of 18 Aug 14:58, under its own round id rather than a second one.

### Two corrections this forced, both of them the array telling the pages they were wrong

**One round id was on four different rounds.** `a91f4c2e` was the chip on every row of every page. **On a provably fair product the round id is the round**, and four rolls sharing one is the one identifier a person would paste to check, pointing at something that is not theirs. Each roll now carries its own. The mismatch page's `c02b7d19` was already the MP9's id on that page and it is now the MP9's id everywhere.

**The MP9 lost its withdrawal mark on one page.** `history-mismatch.html` rendered that roll with no state line while every other page marked it withdrawn on 22 August. One roll, one item, one fate, and one page saying nothing about it.

### What this closes and what it does not

**Section 0.9's debt is half closed.** ~~The roll rows and `7.3`'s card grid are still hand written.~~ **The roll rows are generated from the array.** ~~**`7.3`'s card grid is still a hand copy** and is the last one, carried against that node.~~ **`7.3`'s grid renders from the same array since `D-135`, and the debt is closed.**

**And the instrument was wrong before the code was.** The dead class scan reported `wf-roll` and `wf-roll--bad` dead the moment the renderer chose between them with a ternary, because its pattern only matched a class name written as a literal argument. **A false positive in a detector is worse than a miss**, since it is read as a finding and spends a step being verified. The scan now counts any quoted string in the renderer whose whole contents are class tokens, and the dead count is 56 before this change and 56 after, where it read 65 both sides before the fix.

---

## 0.12 Amended 2 September 2026 by `D-120`. Every figure names its subject, and the case's cost goes back to the case

Founder, on the row for the second time in a day: **"я тут не понимаю что за цифры: Cost then 12.40 coins, Worth when won 22.15 coins, Chance then 0.42%."**

### Three builds of one strip, and the first correction was wrong about why

| Build | Rendered | What happened |
|---|---|---|
| Before `D-117` | `COST THEN` over `12.40 coins`, three caps labels stacked | Founder: too much information, especially in text |
| `D-117` | `Cost 12.40 coins   Worth 22.15   Chance 0.42%` | Founder: **what do these numbers mean** |
| `D-117` corrected | `Cost then 12.40 coins   Worth when won 22.15 coins   Chance then 0.42%` | Founder: **what do these numbers mean** |

**The diagnosis was that the labels were too short. It was wrong.** Both forms labelled **the tense** of each figure and neither labelled **its subject**: cost of what, worth of what, chance of what. **Adding `then` dated a number nobody could identify.**

### And the strip was making a claim about one object that was false

The cell held `Cost 12.40` and `Worth 22.15` **side by side, inside the skin's cell, under the skin's name.**

**So the row read: this AK-47 cost 12.40 and is worth 22.15.** That is a statement about one object and it is not true of any object on this page. **12.40 is the price of Ironbound Case. 22.15 is the value of the AK-47.** Two facts about two things, rendered as two facts about one.

**The figure did not need a better label. It needed the right cell.**

### What each cell holds now

| Cell | Line | Why it needs no more label than this |
|---|---|---|
| **1, the case** | `Ironbound Case` | The link, as before |
| | **`12.40 coins to open`** | **Under the case name, the cost of opening needs no noun.** The sentence says what the number does |
| | `22 Aug 09:14` | Demoted a step further, since the cell now holds three lines |
| **2, the skin** | `AK-47`, `Redline · Field-Tested` | As before |
| | **`Worth 22.15 coins`** | **Unambiguous the moment the case's cost is out of this cell.** There is one object here and one price for it |
| | **`0.42% chance of this skin`** | **Which chance it is, said out loud:** this skin, out of this case. Not a rarity band and not a case average |

**The figure comes before its subject on the chance**, because the subject is the long half and a person scanning a column of rows is scanning the numbers.

### It is shorter than what it replaces

**The strip in the skin's cell went from 66 characters to 44.** The third figure did not get cut, it moved to the cell it was always about.

| Width | Before `D-117` | `D-117` short | `D-117` dated | Now |
|---|---|---|---|---|
| 1440 | 182 | 113 | 120 | **120**, one line |
| 1200 | 199 | 135 | 154 | **120**, one line |
| 900 | 199 | 135 | 154 | **120**, one line |
| 360 | 281 | 228 | 246 | **245** |

**One line at every width from 1099 up**, which neither earlier form managed, and the row is 62px shorter than the one the founder first objected to.

### And the block under the list stopped restating the labels

`Why every figure says then` became **`Every figure is as it was on the day`**, because no label says `then` any more. The consequence is what the block is for: a repriced case does not rewrite what a past roll cost, and what a skin you still hold is worth today is on `5.1`.

---

## 0.11 Amended 2 September 2026 by `D-118`. The fourth tab's label was right all along, and its subject changes a third time

Founder: **"в истории нужно это отметить, там есть реквест, мы типа подтверждаем или блокируем, поэтому надо учесть это все в истории: дата, сеть, кошелек, сумма, статус (как на бирже)."**

### Three readings of one tab, and every one of them read the same missing input

| When | What this node said the tab was | Why it said it |
|---|---|---|
| `D-88`, 23 Aug | **A rendered absence.** "Turning coins back into money is not a capability anywhere in the backlog, and the only capture of this tab on the live product is empty" | True on the evidence. The walk is public pages only, and **a cash out layer exists only behind a login** |
| `D-93`, 24 Aug | **The sell back ledger.** "The subject was one page over the whole time" | Also true. Selling back for coins is round 1 since `D-38` and had no ledger anywhere |
| `D-118`, 2 Sep | **The crypto payout ledger, which is what the baseline's label always meant** | The founder had the layer. **The input was missing, not the capability** |

**Neither earlier reading is deleted.** `D-88` was right that the baseline could not tell us what a row holds. `D-93` was right that the sell back had no record. **What both were reading is one hole in the inputs**, and the way it closed is the way `CLAUDE.md` says it should: the founder filed the surface.

### What a row is now

| Column | Founder's list | Note |
|---|---|---|
| **When** | дата | |
| **What you sold** | not in his list | **A payout row with no subject cannot be tied back to an item**, and this ledger exists because a Sold back mark on a roll is a fact about the roll rather than a record of the sale |
| **Network** | сеть | |
| **Wallet** | кошелек | **Truncated in the cell and whole in the source.** Forty characters of hex per row is a table nobody can read a row of. Crawlable text, never an image, the rule section 7 already states for a hash |
| **Amount** | сумма | **In coins, at 1 coin = $1.00**, `D-95`. **No row carries a crypto figure**, because the rate at the moment of sending is `[?]` |
| **Status** | статус (как на бирже) | Four of them, below |

### The status column is back, and `D-93` removed it on a premise this decision falsifies

`D-93`'s ground: *"a sell back completes or it does not happen: there is no waiting party and no stage, so a column carrying one value on every row is a picture of a column."*

**A crypto payout waits twice.** On us, and on the chain.

| Status | What it means | Who is being waited on |
|---|---|---|
| **Requested** | We have it and have not decided | Us |
| **Sending** | We approved it and the chain has not confirmed | The network |
| **Sent** | It is on the chain | Nobody |
| **Blocked** | We refused it, and the ground is on the row | Nobody, and the money did not move |

**The ground travels with the status in the same cell and never in a tooltip**, `B8-3`: a refusal whose reason is only in a hover is a refusal with no reason on a phone. **And no row estimates when a chain will confirm**, the same rule the withdrawals tab holds: `5.3`'s clock shows elapsed and a party, and a history that invents a fourth number contradicts its own screen.

### Selling back for coins did not stop existing, and it is not on this tab

It is round 1 since `D-38`, **nothing leaves the product when it happens**, and its record belongs to the item under `5.1`. **This tab is only for money that left.** ~~The line saying so is in the block under the rows.~~ **Since `D-128` no note sits under the ledger, and the sentence lives here.**

### ~~The four rows, and two thirds of them are not reconciled~~ Three rows since `D-142`, and every one is reconciled

**One is.** The P250 is on the Rolls tab as sold back on 21 August and on `7.3` as gone. It was requested as crypto for `0.31 coins` and **blocked, because 0.31 will not cover any chain**, which is exactly why those coins are on the balance the header shows. **The smallest amount we can send is `[?]`** and the row says so rather than naming one. **Superseded on two facts:** the P250 is sold back on 20 Aug, the roll's own date since `D-135`, and the row names the smallest cash out on Litecoin, 2.00 coins, a sample by `D-134`; the real value is still `[?]`.

~~**Three are not.** They name items this account opened in **the 207 rolls this history pages past**: the Rolls tab reads `212 rolls` and lists five, and the Items tab lists the same five. **So the items behind those three rows are legitimately outside every list on this page, and they are also unverifiable against anything.** `D-93` refused invented rows on the ground that "a second invented row would be a sale no other surface has ever heard of", and that ground held while the tab had one act to show. **A ledger with four statuses and one row cannot show three of its four statuses.**~~

~~**Carried as a debt against this node**, not resolved: if the corpus ever needs those three items on another surface, they were written here first.~~ **Superseded by `D-142`, and the debt is closed.** The account is ten rolls and the tab carries three rows, every one of them a roll the Rolls tab and the Items tab list: **the Ironbound Glock requested on Ethereum, the P250 blocked on Litecoin under the smallest cash out there, 2.00 coins, `D-134`, and the Ironbound StatTrak AK sent.** The Sending status has no row, and the tab shows three of its four statuses.

---

## 0. What a row is, and why that is the whole node

A row is **a roll**, not an item. Seven fields, and every one of them exists because something reads it separately.

| Field | What it holds | Why it is a field |
|---|---|---|
| **When** | The moment of the roll, to the minute | The only field a person navigates by. Everything else is looked up once they have found the row |
| **The case** | Which case was opened, with a route to it | A roll with no case is an event with no price and no chance attached |
| **What it cost** | The entry cost at the moment of the roll, in coins | **The cost is dated to the roll and never re-read from the case today.** A case whose price changed would otherwise rewrite what every past roll cost |
| **What it returned** | The item, as `0.6`, with the `F1` receipt figure it was worth at that moment | ~~Two dated figures, never one, and never a third made out of them. Same rule as `5.1`~~ **One figure since `D-90` and `D-120`, what the item was worth on the day of the roll; what it is worth today lives on `5.1`.** Never a third made out of the two |
| **The published chance** | The chance of that outcome, as published at the moment of the roll | `D3` and `D4` live on `3.3` and they are about the case. **This is the same claim about one event**, and it is what makes a row checkable rather than merely recorded |
| **The round proof** | Component `0.14`, variant V1 in the row and V3 on demand | The whole reason this page exists |
| **The state of the roll's item** | Held, sold back, or withdrawn, **and since `D-108` a fourth, Sending to Steam, section 0.9.** The rolls tab prints it as a line under the skin, `Sold back, 20 Aug` or `Sending to Steam, 21 Aug`, and prints nothing for held | **Derived and stated, because the item is the part of a roll that moves.** A row whose item has gone is not an error and it is not a gap: it is a roll whose outcome left, and `7.2` already has that shape for a public result |

**No row is ever removed.** Selling the item back or withdrawing it changes one field and deletes nothing. **A history that loses a roll when its item leaves is a history of the inventory again**, which is the exact thing the baseline row above rejects.

---

## 1. The dependency this node inherits, and what it does if the answer is no

**`D-C` decides whether roll history is retained per roll, with seed and nonce, in a publishable form.** It was scheduled before stage 04 by `D-17`, carried with `D-B` as one open question by `D-20`, and **it has not come back.** `D-36` already wrote what happens if it comes back no: "the page renders the rolls without the seed material and says so."

**This node draws both readings rather than waiting**, because the shape does not change and only one block does.

| If `D-C` returns | What this page renders |
|---|---|
| **Yes, retained per roll** | Every row carries its hash, and its seed and nonce once revealed. The route into `1.2` arrives prefilled. This is the page as specified below |
| **No, not retained** | Every row still exists, with all six other fields. **The proof column says the seed material was not retained for this roll and why**, and the route into `1.2` is absent on that row rather than present and broken |

**The second reading is not a degraded state, it is a different product, and the page has to say which one it is.** `0.14` section 0 already fixes the vocabulary: the proof shows the round was fixed before the click and not altered after it. **A history that cannot produce the material for that sentence is a log**, and calling it a proof would be the fabricated-verifier defect `1.2` refuses, moved one screen over.

**The founder decision this exposes and does not take.** If `D-C` is no, `F3`'s success signal is unmeasurable for every roll older than the retention window, and Related Job 3 is served for a session rather than for an account. **That is a platform answer, not a design one**, and it stays with the request already sent.

---

## 2. Blocks, reasoned from 360px

Composition from `blocks.md` section 3, **T2 listing with an empty state**, rows marked TAKE, plus what `F3` requires of this node specifically.

| # | Block | What it holds | Parent | First screen at 360 |
|---|---|---|---|---|
| **1** | **H1 and the count** | Every roll on this account, and how many. **A count and never a total** | `F3` | Yes |
| ~~**2**~~ | ~~**The scope line**~~ | ~~What a proof here shows and what it does not, from `0.14` section 0, in the short form the component carries everywhere~~ **Superseded by `D-128`:** `D-107` moved the line under the rows, and `D-128` took the notes under every ledger off the page except one line, which on the rolls tab is `Every figure is as it was on the day of the roll`. **The page draws no scope line**; what a proof shows and does not is said on `1.2`, one press away through each row's `Check it` | `0.14`, design principle 1 | ~~Yes~~ No |
| **3** | **Filters** | By case, by date range, by whether the item is still held. **No filter by outcome value** | `F3`, and the refusal below | Partly |
| **4** | **The rows** | Section 0, one per roll | `F3`, Related Job 3 | Yes |
| **5** | **The empty state** | No rolls yet, with the route to a case | `blocks.md` T2, which makes the empty state the default composition rather than a fallback | Yes when it fires |
| **6** | **The pager** | Whatever the list does past one screen, and its end | `blocks.md` T2 | No |
| **7** | Footer, `0.2` | Unchanged | `0.2` | No |

**No block 8 and no summary of any kind, and the absence is the decision.** A history of rolls invites a total: how much was spent, how much came back, the ratio of the two. **Every one of those is a session score with a longer window**, and `CLAUDE.md`'s limits rule binds it: a limit never acquires a session score. The same sentence protects this page, because a lifetime profit figure is the strongest completion mechanic the product could ship and nothing in the backlog asks for one.

**What that costs, printed rather than absorbed.** A person who wants to know whether they are up or down cannot learn it here. **That is a real loss and it is the correct one:** `B7-1`'s answer is that each figure is honest at the moment it is shown, not that the product keeps a running score of a person's luck. The tested RTP on `3.3` is the honest form of the same question and it is about the case rather than about the person.

### What this page refuses, each with a reason

| Refused | Why |
|---|---|
| **Any total, profit, loss, ratio or streak** | Above. The limits rule, and `0.11` rule 7: a number is never a score |
| **A best drop, a rarest pull or a personal record** | Survivorship by construction, which `blocks.md` section 4 already refuses for a competitor's "top drop of the week". The top of a history is not what happened |
| **Sorting by value** | The one sort that turns a history into a leaderboard of yourself. Sorting by date is the only order a history has |
| **Sharing the page** | `7.1` shares **one round**, publicly and checkably. A shared history is the trophy shelf, and the shelf is what `7.1` was built to replace |
| **A rarity-tinted row** | The tint belongs to the item, `0.6`. A list tinted by outcome reads as a scoreboard whatever the columns say |

---

## 3. The proof in a row, and the one thing it may not become

**Component `0.14`, and this node uses two of its variants rather than inventing a third.** V1, the hash chip, sits in the row. V3, the full panel, opens on demand or on `1.2`.

- **The hash renders as text, monospace, copyable, never an image**, `0.14` section 5 and `0.11` rule 8. It exists to be pasted into a verifier that is not ours.
- **The route into `1.2` arrives prefilled** with what that node's form takes, so a person checking their own roll types nothing. `1.2` is public and needs no account, which is why the same route works for a stranger holding a `7.1` link.
- **No row prints a verdict.** `0.14` section 0 forbids a verified badge in every variant, and `1.2` is the one page in the product that never prints one either. **A history that ticks every row green has asserted the thing the scheme does not prove.**

**And the mismatch case is drawn rather than assumed away.** If our own recomputation of a row disagrees with what we published, the row says so and routes to `0.10` with the round attached, exactly as `1.4` does. **It is drawn on purpose and early**, for the same reason `7.1`'s was: the states nobody wants are the states that get discovered late.

---

## 4. States

| State | What the page does | Where it is specified |
|---|---|---|
| **Rolls exist** | The list, section 0 | Here |
| **Empty, no rolls yet** | The default composition of block 5, with one route into `3.1`. **Never an illustration with an invitation**, which would be the product selling a roll on the page that records them | `blocks.md` T2 |
| **Loading** | The list's own skeleton. Rows, not a spinner | `3.1`'s treatment, inherited |
| **Degraded, the proof source is unavailable** | The rows render and the proof column says the material could not be read **now**, distinguished from not retained **ever**, which is `D-C`. `0.11` rule 6: a failed source is marked degraded, never frozen at its last good value | `0.11` |
| **A row whose item has gone** | The row stays, the item field says sold back or withdrawn with its date | Section 0 |
| **A row whose proof does not match** | Section 3 | Here |
| **Guest** | Never rendered. This is an account's own record and there is no public form of it | `0.13`'s transactional zone |
| **Boundary in force `6.3`, or a market closing `0.12`** | **Reading your own record is never closed by a boundary**, the same rule `6.1` states about the exit. **Amended 23 August 2026 by `D-90`: the deposits tab renders the boundary rather than ignoring it**, `history-deposits-blocked.html`. The ledger stays fully readable and what the state adds is the notice that no new row can join it, read from the ledger's side rather than from the limit's | `6.1`, `markets.md` section 9, and section 0.6 |
| **An open that did not finish**, the rolls tab | `history-unfinished.html`. The roll settled before the animation ran, so **an animation that stopped part way changed nothing about the outcome** and the row is complete. Its source is the system message `5.10` already sends, which had nowhere to land | Section 0.6, and `5.10` |
| **Account restricted `5.6`**, the withdrawals tab | `history-withdrawals-restricted.html`. `G4`'s written ground and its appeal, read from the ledger's side rather than from `5.6`'s. The rows stay, the balance is frozen and never zeroed, and the ground is not re-worded here | Section 0.6, `5.6`, row `G4` |

---

## 5. Components

| Component | Where | Variant |
|---|---|---|
| Navigation `0.1` | Shell | Account exists. The account menu row is the current destination |
| Footer `0.2` | Below | Full |
| Skin card `0.6` | The item column of a row | ~~Compact, two dated figures~~ **Compact, one figure dated to the roll, `D-120`** |
| Round proof `0.14` | Every row | **V1 in the row, V3 on demand.** No new variant |
| Live feed `0.8` | Shell | Full. **This node refuses nothing**, and the absence of a refusal is deliberate rather than unnoticed |
| Toasts `0.5` | `aria-live` | Never the only place a state is announced |

---

## 6. Responsive

**Mobile 360, the base.** One row per card, stacked: when, case, cost and return, then the proof chip. **The list is never a horizontal table at 360**, and it is not a table with a scroller either: `blocks.md`'s only permitted horizontal overflow is a table inside its own container, and a history a person has to scroll sideways to read is a history they will read one column of.

**Desktop from 900.** The same rows widen into columns. **The order does not change** and no column is dropped: a column that disappears at a width is a field the page decided a person did not need, and `F3`'s whole point is that they do.

**The filter set is a stack at 360 and a row above 600**, the same treatment `3.1`'s drawer settled.

---

## 7. SEO block A to E

**A. Meta.** `robots: noindex, follow`. Canonical self. Title and description exist for the tab and for history, not for a result page. **No OG or Twitter card:** this page is one account's record and an unfurl preview of it is a card that should never be generated. One language, no `hreflang`.

**B. Headings.** One H1, ~~the page's job in words~~ **`History`, on every tab, `D-88`**. ~~H2s in block order: the scope line, the filters, the rolls, and the pager is not a heading.~~ **Superseded by `D-88`, `D-89` and `D-128`, as section 0.4 said and this block never followed: one H2 per tab page, the tab's own name**, `Rolls`, `Items`, `Deposits`, `Withdrawals` or `Cash out`, with the count beside it. The scope line is not drawn, section 2, the filters are controls rather than a section, and the pager is not a heading.

**C. SEO text.** None, and the reason is `noindex`. What the node holds instead is the field list in section 0.

**D. Structured data.** None. Private transactional zone.

**E. Checklist.** One H1. `noindex` as a meta tag and never a `robots.txt` disallow, `0.13` section 4.5. **Every hash is crawlable text and never an image**, and here the reason is that a hash exists to be pasted. Every figure carries its unit in its accessible name. No horizontal scroll at 360. **Colour alone never carries the state of a row**, whether that is a mismatch, a degraded proof or an item that has gone.

---

## 8. The finding this node cannot fix, and the register that owes it

~~**`0.13` has no row for `5.9`, `5.10` or `5.11`.**~~ **`0.13` has the three rows since `D-150`.** ~~Its URL map lists fourteen addresses and its indexation register lists sixteen rows, and **none of them is one of the three nodes `D-36` added on 20 August.** The register's closing sentence, "nine indexed surfaces and six that are not", is a count taken before those nodes existed.~~ **Struck in round 16 by `D-158`, since `D-150`: the indexation register in `0.13` section 3 now holds these three rows and `7.3`'s, and its closing sentence reads nine indexed and ten not. One half of the old finding still holds and is returned to that register rather than fixed here: the URL map in `0.13` section 2 still lists fourteen addresses and none of the four.**

**The URL above is derived from the register's own rules rather than invented:** no language prefix, and one destination carries one label in every carrier, which is the rule that produced `/my-items` and is stated in `0.13` section 2 as "not a styling choice". ~~The account menu's label is Roll history, so the address is `/roll-history`.~~ **Corrected 23 August 2026: the label became History and the address became `/history`, `D-88` and section 0.4, and this section went on printing the old value.** The rule is unchanged and its output moved with the label. **The old value is kept struck rather than deleted**, the treatment `D-89` used on the settings node's equivalent self-contradiction, because the derivation is what this paragraph is for and a derivation with its input hidden proves nothing.

**Recorded as a finding rather than fixed here**, `CLAUDE.md`: a node returns a contradiction against a register it consumes instead of editing it. **The shape of the three rows `0.13` needs:**

| Node | URL | Indexed | Canonical | Schema | Breadcrumb |
|---|---|---|---|---|---|
| `5.9` History, ~~Roll history~~ | `/history`, ~~`/roll-history`~~ | No | Self | None | None |
| `5.10` Profile | `/profile` | No | Self | None | None |
| `5.11` Settings | `/settings` | No | Self | None | None |

**And the count sentence moves with them:** nine indexed and six that are not becomes ~~nine and nine~~ **nine and ten, because `D-150` added `7.3` with these three, struck in round 16 by `D-158`**. The indexed half does not change, which is why this is a bookkeeping error rather than a scope one, and it is exactly the class the step 8 audit calls count reconciliation.

---

## The pages that draw this node, and the registry is where the list comes from

**Added 2 September 2026 by `D-122`.** Founder: actualise every IA node against the wireframes. **The check could not be written, because nothing joined a node to the screens that draw it except prose.** This table is that join, taken from `/_nav.js`, which is the one registry every page in the project already renders from.

**It is a contract, not a listing.** A page in the registry with no row here is a state nobody specified. A row here with no page is a specification nobody drew.

| Page | What it draws | Node |
|---|---|---|
| `history.html` | Every roll, each with its hash | `5.9` |
| `history-items.html` | Items, every skin won | `5.9` |
| `history-items-empty.html` | Items, none yet | `5.9` |
| `history-empty.html` | No rolls yet | `5.9` |
| `history-no-seed.html` | Nothing to check, D-C is no | `5.9` |
| `history-mismatch.html` | A proof that does not match | `5.9` |
| `history-deposits.html` | Deposits | `5.9` |
| `history-deposits-empty.html` | Deposits, none yet | `5.9` |
| `history-withdrawals.html` | Withdrawals | `5.9` |
| `history-withdrawals-empty.html` | Withdrawals, none yet | `5.9` |
| `history-withdrawals-overdue.html` | Withdrawals, past our ceiling | `5.9` |
| `history-cashout.html` | Cash out, four statuses, **the registry's label: three render since `D-142`, and Sending has no row** | `5.9` |
| `history-cashout-empty.html` | Cash out, none yet | `5.9` |
| `history-unfinished.html` | An open that did not finish | `5.9` |
| `history-deposits-blocked.html` | Deposits, a boundary in force | `5.9` |
| `history-withdrawals-restricted.html` | Withdrawals, account restricted | `5.9` |

---

## 9. What this node does not decide

| Open item | What is missing | Owner |
|---|---|---|
| **`D-C`, whether rolls are retained with seed and nonce** | Sent to the platform on 11 August with `D-B` as one request and not returned. **Section 1 draws both answers and the page shape survives either**, but which one ships is not a design choice | The founder |
| **How far back the history goes** | Whether it is every roll ever or a window. **A window is a retention decision with a privacy face**, so it belongs in the privacy document, which does not exist | Counsel, then production |
| **The three register rows** | Section 8 | Node `0.13` |
| **Whether a roll can be hidden by its owner** | `7.1` publishes one round to a stranger with a link. Whether a person can keep a specific roll out of that is not decided anywhere, and this page is where they would do it. **Narrowed 24 August 2026 by `D-93` and not closed:** the founder gave the whole public profile a switch, and that switch takes down the page rather than a round. `D-93` says so on the row itself, because a switch trusted for more than it does is worse than no switch | Founder, with `7.1` |
| **What a row shows when the case itself is gone** | A case can be retired. The roll happened and the case page may not exist. **Named rather than assumed either way** | Node `3.1`, then here |
| **The page size and what the pager is** | `blocks.md` T2 gives the shape and no number | Production |
| ~~**Whether the deposit boundary's unit and period are known**~~ **Half closed 25 August 2026 by `D-95`** | Section 0.6. It read: `history-deposits.html` renders "40.00 coins for the week" and `responsible-in-force.html` renders "40.00 unit not set per period", one boundary in two renderings disagreeing about what is known. **The unit is known: the peg is one to one and both surfaces now render `$40.00`.** The two renderings agreed all along and the disagreement was about the unit rather than the figure. **The period is still `[?]`** and `responsible-in-force.html` still reads `Period not set` | Founder, with `6.1` |
| **The published withdrawal ceiling** | Section 0.5. The overdue state needs a figure to be past and **no figure exists in this repository**: ~~`withdraw-clock.html` renders every ceiling as `not published`.~~ **since `D-128` the clock and the overdue state print a sample, `6 h 15 m`, `D-124`.** It is `[?]` until `0.11` publishes one | Node `0.11`, then production |

**And what belongs elsewhere.** The words: stage 05. How it looks: stages 06 and 07. The verifier itself: `1.2`. The proof component's anatomy: `0.14`. The public form of one round: `7.1`. The item's own record: `5.1`.

**Updated 23 December 2026, `D-327`:** Deposits, Withdrawals and Cash out carry a picture, a gold sum and one date form, and turn to cards when their place is under 960px; a round with no proof is older than 12 January 2026, when the ledger began.
