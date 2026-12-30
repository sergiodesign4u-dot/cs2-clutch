# Node 7.3. Public profile

## As it is now

30 December 2026. What one account has won, for a stranger, with the round behind each item that has a proof. No account is needed to read it. It has no parent: a founder decision (`D-90`).

### Address and search

| What | Value |
|---|---|
| Address | `/u/<public-id>`. The public ID is not the account ID |
| Index | `noindex, follow`; the owner's two views `noindex` |
| Title | <name>, what this account has won; <name>, no cases opened yet; This page is not available; Your public profile, as a stranger sees it; Your public profile, hidden |
| Description | Every item this account has won, each with the round anyone can recompute. With nothing won: This account has not opened a case yet, so nothing is listed here. Not available: There is nothing at this address to show. The owner's views have none |
| H1 | The account's name; This page is not available |
| Breadcrumb and schema | None for a stranger; the owner's views draw Home, My account, Profile; no schema |

### What stands on the screen

1. **The player's band:** picture, name, public ID. Its blue keeps it apart from the owner's own account head.
2. **What this account has won:** a card for each item with what became of it (Still held, Sending to Steam, Sold), weapon, skin, wear, **Value when won**, the case, the date and Check this round, or No proof to check where the round has none.
3. **One line:** everything won is listed, including items sent to Steam or sold.
4. **Two buttons:** Provably fair, What this place is.

The owner's two views add above the band the account head with its tabs, a strip that says whose page this is, and whether it is on.

Items, values and names are samples. Another winner's page lists only the rounds the live drops show for them, each as Still held.

### Acts

Steps: `handoff/docs/behaviour.md`, Flow 5, 5.8 and 5.9.

| Act | What it does | When it refuses |
|---|---|---|
| Check this round | Opens the public result of that round | Never |
| No proof to check | Opens Provably fair at how a round is fixed | Never |
| See the cases, on an empty page | Opens the catalogue | Never |
| Provably fair; What this place is | The verifier; Home | Never |
| Back to your profile, the owner | Opens Profile | Never |
| Public profile in Settings; Change this in Settings | Opens Settings, where the one switch is | Never |
| A shared round looks like this, on the hidden view | Opens a public result | Never |

### States

| State | What is particular | Page |
|---|---|---|
| A stranger looks | The items won | `player.html` |
| Another winner | Their name, ID and picture, and their rounds | `player.html?u=kestrel` |
| Nothing opened yet | Says what will be listed, with See the cases | `player-empty.html` |
| Not available | One text for an address with no account and for a hidden page. Home and Provably fair; a result link still works | `player-gone.html` |
| The owner looks | This is what a stranger sees; the page is on | `player-owner.html` |
| Hidden by the owner | Nobody but the owner can open it. The items stay below, so the switch is not a guess. Two things stay public | `player-hidden.html` |

### Ways in and out

- **In:** a winner's name on the back of a live drop's tile and on a public result; See it as a stranger does in Profile; See what is on it right now in Settings.
- **Out:** the public result of a round, Provably fair, Home, the cases; for the owner, Profile and Settings.

### Rules it keeps

- **A stranger is never told that a page is hidden** (`D-93`, `D-350`).
- **On by default.** Switched off, the name stays in the live drops unless Make me anonymous is on, and pages for rounds already shared stay up.
- **No total, no count and no rank** (`D-142`).
- **No money of the account:** no balance, no value held, no Steam account on the stranger's page.
- **Every item carries its round,** or says there is no proof to check.
- **A bot has a name and no page.**

### Open

- **Make me anonymous and a public profile that is on.** The profile names the account and lists its rounds, while each of those results says Anonymous. Not decided whether one switch closes the other: the founder. No row in `handoff/docs/behaviour.md`.
- **The public page does not follow the visit:** what the visit opens or sells is not added. `handoff/docs/behaviour.md`, What travels between the pages, records what does not.
- **The format of the public ID, and whether a long shelf is split into pages:** production.

---

**Below is the record, to 30 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** page. **Group:** `pages`. **Scope:** MVP. **Cluster:** 7, tell someone.

**Purpose.** Carry what one account has won into a stranger's browser, with the round behind every line of it, and require no account to read or to check any of it.

**Created 23 August 2026 by founder decision, `D-90`, and it is built against this project's own argument.** The node that refused it, `7.1` block 6, is not amended into agreement and its reason is not deleted. Read section 1 before anything else on this page.

**Parent class: none, and the cell is printed rather than filled.** Not a barrier from the As-Is map, not a job in `jtbd.md`, not a compliance constraint or a design principle. The founder asked for it directly, which is the same ground `D-36` put `5.10` and `5.11` on, and the treatment is `D-38`'s: **the capability ships with the empty parent shown and no backlog row is retro-fitted into `cjm-to-be.md`.**

**One thing it does close, and it is a routing debt rather than a parent.** `D-59` gave the live feed's avatar a public profile as its destination and printed `public profile: no node yet` on every tile of every page for two days. That mark is now off, because its subject is fixed. **A mark left standing after its subject is fixed is the next false statement.**

**URL:** `/u/<public-id>`. **Indexed:** no, `noindex, follow`. **Canonical:** self. **Schema:** none. **Breadcrumb:** none.

**Renders:** `0.6` the canonical skin card, in a stranger's field set.

**Sitemap transitions:** `7.1`, `1.2`, `1.0`.

**States specified inside this node:** the owner reading their own page, the page hidden with the owner looking at it, `D-93`, nothing won yet, and no page to show.


## Amended 24 December 2026 by `D-350`. Hidden is hidden

**Why.** The switch in Settings did not reach this page.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Not walked: a switch behind a login | `D-93`: a stranger is never told that a page is hidden | **With the switch off `player.html` answers with `player-gone.html`, and the owner's view with `player-hidden.html`.** Other people's pages are untouched |

---

## Amended 18 October 2026 by `D-177`. Every feed winner has a page

**Why.** The founder, on the turned tile: the click goes to the case, and the small row with the player goes to that player's profile. `D-156` had drawn one profile, the account's, and kept every other name as text.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| One profile page per account, reached from a live drop | **The page as `D-90` drew it** | **Every feed winner with an account has one**: `player.html?u=<name>` draws their name, an id and a shelf of the feed rounds they won, each with its route to the round. **A sample, `D-124`**: the shelf holds only the rounds this product draws for them, marked "Still held" by default. An address naming no such winner renders no page to show; a bot or a hidden profile has no page, `A3`, `D-93` |

**Measured:** `?u=emberjay` draws emberjay with one card, the Five-SeveN from Coldfront, and its check link opens that round; `?u=nobody` lands on `player-gone.html`; no parameter draws nightjar_cs with ten cards as before.

---

## Amended 4 October 2026 by `D-155`. No proof to check opens the public reason

**Why.** Round 16 found a stranger sent from a public profile into the owner's private history state.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A public shelf of wins | The shelf and its check links | **On a public profile "No proof to check" opens why a round may have none**, on `1.2`; the owner's history keeps its own state |

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** No counter anywhere, `D-142`; the card prints what became of the item and Worth when won; the peg is cited correctly to `D-28`; the page can be hidden by `D-93`; the hidden state joins the matrix.

---

## Amended 30 September 2026 by `D-142`. No counter, and ten cards

**Why.** Round 15 of the critique found this page rendering a cases opened counter that `5.10` refuses as a score on the same person's own page.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A profile with counters | The banner and the grid | **The counter leaves, founder answer of 30 September 2026**: a public page may not carry what the person's own page refuses, `0.11` rule 7. The grid renders the ten rolls of `5.9` |

---

## Amended 29 September 2026 by `D-135`. The public shelf is the account's rolls

**Why.** Round 14 of the critique found the three player pages carrying hand copies of five cards whose AK was won on 22 Aug from Ironbound at 21.40, while the round it opened said 18 Aug, and every card opened that one round.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A grid of won skins on the profile | **The grid** | **The cards are `5.9`'s Items tab cards, rendered from the same nine rolls**, each opening its own round. Two across at 360, where one column made five cards 4 563px of page. The count reads nine |

---

## Amended 27 September 2026 by `D-130`. 7.3 Public profile stops explaining itself

**Why.** The baseline distance round, `wireframes/docs/critique.md` section 13, compared against baseline.md section 9.9. What left the screen is kept in this node, not deleted, and every sample value is marked as one here.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Banner with the name and counters, then the shelf | **The band and the shelf** | The public id is a sample, `p-4k9x2m`. **"What this page is" leaves the screen**, with its four rows kept here |
| Nothing |  | The owner and hidden states say what the two switches do in one line each, and "cannot be turned off" is gone from every state |

---

## 0.2 Amended 24 August 2026 by `D-93`. The page can be switched off, and it is on by default

**Founder decision, 24 August 2026.** A person can hide their public profile. The default is visible.

**Why the node needed this and did not have it.** `D-90` published a page carrying a person's name and everything they have won, and gave them no way to take it down. **That is the one shape of this node nobody argued for.** `0.8` wanted the destination, `7.1` refused a trophy shelf outright, and **neither of them wanted a permanent one**. A page about someone that they cannot withdraw is a stronger claim than either carrier ever made.

**Default visible, and the default is the decision rather than an absence of one.** Off by default would switch off something the product already does, and would empty `0.8`'s destination, this node and the route from `5.10` at once. The smaller move is that the page is on and the person it is about can switch it off.

### Exactly three things the switch changes

| Surface | Visible | Hidden |
|---|---|---|
| This address, to a stranger | The page | `player-gone.html`, the same screen an account that never existed gets |
| `0.8`, the winner's name in the strip | Name, linked here | Name, **not linked**, and no badge |
| `5.10`, "See yourself as a stranger does" | The public view | The hidden state, carrying the switch's route |

### And two things it does not change, printed on the page rather than only here

**The public page of a round already shared stays up.** `7.1` is a page about a round, its address was given out by the person who shared it, and retracting it is a different capability with a different owner. **The name still appears in the live drop strip.**

**A switch trusted for more than it does is worse than no switch**, so both exclusions render on the hidden state and on the settings row itself.

### A stranger is never told that a page is hidden

They get `player-gone.html`, and it is the same page an account that never existed gets. **A "this person hid their profile" screen publishes the very fact the setting exists to withhold**, and it tells a stranger that the address is worth trying again later. **The two causes are indistinguishable from outside, which is what makes the switch worth anything.**

**The strip carries no hidden badge either**, for the same reason and one more: a badge would mark out which accounts have something worth looking at.

**Nothing on `player-gone.html` changes for this.** Its copy already says what is true of both causes and does not speculate about which. That restraint was the right call before it had a second cause and is load bearing now that it has one.

### The hidden state shows the page, not a stub

**What a person needs in order to decide whether to turn this back on is the thing itself**, not a description of it. A hidden state that showed a stub would make the switch a guess. Same argument `D-89` made for `5.10`'s "See yourself as a stranger does": three sentences about a public footprint are three sentences taken on trust.

**The control is not on this page.** It lives once, on `5.11` under Security, and this page routes to it. One setting, one control, `D-58`.

---

## 1. The argument this node lost, kept whole

`D-69` left the product holding two opposite verdicts on one object for two days.

| Carrier | Verdict on a public profile |
|---|---|
| `0.8`, the live drop feed | **Has one.** Every tile's avatar pointed at it, with the absence printed under the name |
| `7.1`, block 6 | **Refuses one**, in these words: adding it "would rebuild the trophy shelf this node was created to replace" |

**The founder chose the first.** `7.1`'s refusal stands where it was written, with its reason. It lost; it did not turn out to be wrong.

**And the refusal was accurate about the object.** `baseline.md` section 9.9, the founder's capture of 21 August 2026: the live product's profile is an inventory history with four tabs, every item that account has won, priced, and nothing on it a reader can check. **That is a trophy shelf and this node builds one.**

### What answers it, and it is the only reason this build is defensible

**Every trophy on the shelf carries a route to its own round proof.** Design principle 1 applied to the one surface built against a node's advice: the shelf exists, and nothing on it is a claim rather than a record. A stranger can recompute any line.

**And there is no total.** No sum, no rank, no tier, no position against anyone. `D-25` rule 3 says a tier gives a case and nothing else. **A shelf with a total at the top is a leaderboard with one row.**

---

## 2. Blocks, mobile first

| # | Block | What it holds | Why it is here |
|---|---|---|---|
| 1 | Banner | Avatar, display name as `h1`, public id, ~~one counter: cases opened~~ **and no counter, `D-142`** | `baseline.md` 9.9, reduced. See section 3 |
| ~~2~~ | ~~What this page is~~ | ~~Four rows: the public id and why it is not the account id, no total, other modes absent, and how a reader got here~~ **Left the screen by `D-130`, its four rows kept in this node.** The one line left under the shelf says it lists everything won, including items since sent to Steam or sold | The page states its own limits where they are read, not in a footnote |
| 3 | The shelf | `0.6` per item: picture, what became of it (still held, sold back, sending to Steam, with the day), weapon, skin, wear, **the value when it was won, `D-135`**, the case, the date, and **check this round**, or "No proof to check" where the round has none | Section 1. The route on every card is the whole argument |
| 4 | ~~The open half of `D-69`~~ **The switch, to its owner only** | ~~One sentence: this page cannot be turned off, and whether it will be able to be is not decided~~ **Superseded by `D-93`: the page can be hidden and is on by default.** A stranger sees nothing of the switch. The owner's view says "This page is on" with the route to Settings, and the hidden view says what hiding does and the two things it leaves, section 0.2 | `D-58`. A control that does not do its thing is a picture of it |
| 5 | Two routes out | How the proof works, what this place is | The same pair `7.1` carries, and for the same reason |

**No spend control of any kind**, the rule `7.1` runs on: this is read by people with no account, no age declaration and no market check.

**Block order is the mobile order.** Desktop changes the grid the shelf runs in and nothing else.

---

## 3. Four things the baseline's profile does that this node refuses

**No counter, not three.** The capture's banner reads Cases, Case battles and Gunfights, and two of the three read `N/A`. **Two modes that do not exist, rendered as empty figures, is the dead item defect with a number in it.** ~~Round 1 has one mode, so the banner carries one count and names the absence in words. When a second mode arrives it brings its own count and its own list.~~ **Superseded by `D-142`:** the one count left too, because `5.10` refuses a cases opened counter as a score and the same person's public page may not carry it either, `0.11` rule 7.

**No history tabs.** For the same reason and by the same rule as Home's four game mode cards, `D-19`: one live tab of four is the defect, so the carrier is not drawn until it has more than one live item in it.

**The name is not printed twice.** The baseline repeats it under the avatar. Two renderings of one fact is the defect class this project has now caught four times.

**The public id is not the account id.** The id on `5.10` is what support and an appeal refer to; publishing it hands a stranger the string an impersonation uses. The public id is a different value and **its format is `[?]`**. The node's recommendation is that it is opaque: the live product's is a six digit number a reader can decrement, which makes the registered account total readable from outside. Same class of leak `7.1` flags for the round id, and the same recommendation.

---

## 4. What the shelf lists, and it is not the inventory

**It lists what the account has won, not what it holds.** An item sent to Steam or sold back for coins leaves the account and stays on this page, because what happened happened. **A shelf that empties when a person cashes out is a shelf reporting current wealth**, which is a different and worse object than a record of outcomes.

**The item card is `0.6` with a stranger's field set.** No tick, no actions, no market foot: a stranger owns nothing here and may act on nothing here. What is added is the case it came from, the date, and the route to the round.

~~**The value shown is the value at the time it is read**, in coins, and what one coin is worth in real money is not published, `D-28`. This node does not print a value at the moment of the win: row `F2` was removed from the item card by `D-90` and this node does not reintroduce it on a public surface.~~ **Superseded by `D-135`:** the cards are `5.9`'s Items tab cards, read from the same rolls, and **each prints the value when it was won**, labelled "Worth when won", in coins. **The coin is pegged and the peg is published, `D-28`**: the footer prints "Prices are in coins. 1 coin = $1.00" on every page. The struck sentence cited `D-28` for the opposite of what it decided.

---

## 5. Indexation, and it is decided here rather than inherited

**`noindex, follow`.** `7.1` is noindex because indexing one object is pointless. **This page is noindex because it is about a person.** Letting a crawler hold a list of what someone owns is a publication decision nobody has made, ~~and the owner cannot turn this page off yet~~, and the page is on by default, `D-93`, so the least the product does is not hand it to a search engine.

**There is no directory and no search.** The page is reached from a drop in the live strip or from a shared result. **The shelf exists and is not enumerable**, which is a real limit on the harm and is the reason section 3's recommendation about the id format matters: an opaque id keeps it that way, a sequential one does not.

---

## 6. State matrix

| State | File | What changes | Reader |
|---|---|---|---|
| Base | `player.html` | Nothing. A stranger reading someone else's page | Stranger, no account |
| The owner reading their own | `player-owner.html` | Signed-in shell and the account band, a band at the top saying this is their page as a stranger reads it, a route back to `5.10`, and ~~the `D-69` sentence sharpened because it is the person it concerns reading it~~ **"This page is on" with the route to the switch in Settings, `D-93`** | The account holder |
| Hidden, the owner looking at it | `player-hidden.html` | **Added by `D-93`.** The page itself, not a stub, under a band saying nobody but the owner can open it, that a stranger gets the same screen as for an account that never existed, the route to Settings, and the two things that stay: the name in live drops unless Make me anonymous is on, and the pages for rounds already shared | The account holder |
| Nothing won yet | `player-empty.html` | ~~Counter reads `0`~~ **No counter since `D-142`**; the shelf is a rendered absence naming what would fill it | Either, and the page says which it is drawn for |
| No page to show | `player-gone.html` | One message for "no such account" and "not available", because telling them apart from outside is how an id gets enumerated | Stranger |

**The empty state carries no control for a stranger**, on the rule `history-cashout.html` set: a rendered absence makes no offer, and a dead item is an offer that is not kept.

---

## The pages that draw this node, and the registry is where the list comes from

**Added 2 September 2026 by `D-122`.** Founder: actualise every IA node against the wireframes. **The check could not be written, because nothing joined a node to the screens that draw it except prose.** This table is that join, taken from `/_nav.js`, which is the one registry every page in the project already renders from.

**It is a contract, not a listing.** A page in the registry with no row here is a state nobody specified. A row here with no page is a specification nobody drew.

| Page | What it draws | Node |
|---|---|---|
| `player.html` | A stranger reading it | `7.3` |
| `player-owner.html` | The owner reading their own | `7.3` |
| `player-empty.html` | Nothing won yet | `7.3` |
| `player-gone.html` | No page to show | `7.3` |
| `player-hidden.html` | Hidden, the owner looking at it | `7.3` |

---

## 7. What this node does not decide

| Open | Why it is not decided here | Owner |
|---|---|---|
| ~~**Whether an account can hide this page**~~ | ~~It rewrites what `0.8` renders in every tile and what `7.1` renders in block 6. `D-69` opened it, `D-90` sharpened it: the page now exists for every account and cannot be turned off~~ **Closed 24 August 2026 by `D-93`: yes, and default visible.** Section 0.2 | Closed |
| The public id format | Production's, before the URL is final. The recommendation is opaque and the reason is in section 3 | Production |
| Whether a bot account has one of these | Row `A3` requires a bot to be labelled and a bot has nothing this page could hold, so the feed does not link one. Whether that is the final answer is not settled | Founder |
| Whether the shelf paginates | No account in this prototype has enough items to make it a question. It becomes one at a real data volume | Production |

**Updated 23 December 2026, `D-327`:** an item is a row on a phone.
