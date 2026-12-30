# Node 7.1. Public result

## As it is now

30 December 2026. One round on its own page, for anyone who has the link. It holds `7.2`, a result that is not available. It serves Emotional Job 2, a win worth telling, and Related Job 3, checking it (`D-20`).

### Address and search

| What | Value |
|---|---|
| Address | `/r/<id>`, read without an account. The form of the id is not decided |
| Index | No: `noindex, follow`, on every state |
| Title | <Weapon> <Skin>, <Wear>, from <Case>. Not available: This result is not available |
| Description | The round proof for this open is on the page and needs no account to check. With no proof: This round has no published proof, and the page says why. Not available: The round can still be checked without this page. |
| H1 | <Weapon>, <Skin>, won from <Case>, for a screen reader only, with a vertical bar between weapon and skin. Not available: This result is not available. |
| Breadcrumb and schema | None |
| Share card | The title, the description and a picture 1200 by 630: the skin, its marks, the case, the logo |

### What stands on the screen

The live drops stand under the header. On a wide screen the result and the proof stand in two columns.

1. **The prize:** picture, weapon, skin, wear, StatTrak, rarity; **Value when it was won** with its moment, and **Value now** with when it was read.
2. **The case:** picture, name, when it was opened. It leads to the case.
3. **Yours,** for the owner only: Copy the link, Revoke this page, and what revoking cannot do.
4. **The round, and how to check it:** the full panel of `0.14`, the round proof.
5. **Won by:** picture and name, leading to the winner's public page.
6. Provably fair and What this place is.

Every round, value and name is a sample (`D-124`).

### Acts

Steps: `handoff/docs/behaviour.md`, Flow 1, 1.15 and 1.16.

| Act | What it does | When it refuses |
|---|---|---|
| Copy, on the hash and the seed | Copies the whole value and says Copied | When the browser refuses, it says Not copied. Select the address and copy it |
| Copy the link | Copies this round's address | When the browser refuses, it says to select it by hand |
| Revoke this page | One press opens the page of `7.2`. The prototype stores nothing, so the link still opens the round; in the build every copy leads to `7.2` | Never |
| Recompute it yourself | Opens the verifier with the round filled in; on a mismatch, the empty verifier | Never |
| published against observed | The case's table of both rates | Never |
| Report this round, on a mismatch | Sends the report at once and opens its ticket in Support | Never |

### States

| State | What is particular | Page |
|---|---|---|
| A stranger looks | The panel says Settled | `result.html` |
| Another round | Its own prize, case, proof and winner | `result.html?round=fawp` |
| Recomputed, it matches | Recomputed: matches. No act on this page recounts: the recount runs on Provably fair | `result-checked.html` |
| Recomputed, it does not match | The recomputed result, that it is our failure and not yours, the response deadline, Report this round | `result-mismatched.html` |
| No proof was kept | The round is older than the ledger, which begins on 12 January 2026. No fields; Read what the proof covers | `result-noproof.html` |
| The owner looks | Yours stands under the case | `result-owner.html` |
| Not available, `7.2` | Taken down, or the link never pointed at one, and we do not say which. No name, no skin. Check a round, and what it needs | `result-gone.html` |

**Make me anonymous,** in Settings, puts Anonymous in Won by, with no picture and no link. The owner still reads the name, with a line that says what others see (`D-343`). A winner with no public page is a name in plain text.

### Ways in and out

- **In:** a live drop; Best drops on a case screen; Public page and Check this round in History; Share this round after an open and on an item; a card on a public profile.
- **Out:** the case, the case's table of rates, the verifier, the winner's page, Support, Home.

### Rules it keeps

- **No account, no age declaration and no country check** to read a result or its proof.
- **Nothing in the result sells:** no Open, no deposit, no other case put forward. It leads to its own case only, by the name and by published against observed. Add funds stands in the signed in header and the footer.
- **The two values are two figures,** each with its moment, never merged.
- **The share card carries no value, no multiplier and no verified mark** (`D-345`).
- **One text for every reason a result is gone,** so a stranger learns nothing about a person. In the build the server answers not found.
- **Every round has a page.**

### Open

- **To be repaired:** on a mismatch, Recompute it yourself opens the verifier empty, without this round.
- **Publishing a revoked page again** restores the same address by `handoff/docs/behaviour.md`, 1.16; no act for it is drawn.
- **A proof that cannot be read this minute** is drawn in History and not on this page.
- **The share picture:** the prototype has one for all rounds; the build makes one for each.
- **The form of the address:** the engineer. `handoff/docs/behaviour.md`, Not decided, row 13.

---

**Below is the record, to 30 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** page. **Group:** `pages`. **Scope:** MVP. **Cluster:** 7, tell someone.

**Purpose.** Carry one open, with its skin, its case and its round proof, into a stranger's browser, and require no account to check any of it.

**The newest surface in the product.** It is the ninth, approved by founder decision `D-20` on 11 August 2026, which took the round 1 scope line from eight surfaces to nine. `sitemap.md` raised the question at base-layer step 5 and refused to decide it, because `CLAUDE.md` locks the list and a rule outranks a step.

**Jobs served, and there are two.**

- **Emotional Job 2**, a win worth talking about, `jtbd.md` Section 3, Emotional and Social Jobs, closed by row `F4`, one-tap share of a result. This is the parent `D-20` acted on.
- **Related Job 3**, verify the outcome after I open, `jtbd.md` Section 2, Related Jobs. The tracing matrix found this one late and it is not a tick placed to rescue a screen: the job's own outcome clause reads "so that I trust the platform enough to open again **or to tell someone about my result**". That line had been in `jtbd.md` since stage 02 and nobody had traced it.

**Also the destination of every ticker tile in `0.8`**, which is the second job this node acquired. The baseline sends every tile to a stranger's profile at `/en/profile/<id>`, `baseline.md` section 3, and no job in this repository requires a profile object at all. **The social-proof surface now points at something checkable instead of at a trophy shelf.**

**Parent class:** job, twice, plus the founder decision that created the surface. Both jobs are legal parents under the three class rule.

**URL:** `/r/<id>`. **Indexed:** no, `noindex, follow`. **Canonical:** self. **Schema:** none. **Breadcrumb:** none. All five inherited from `0.13` sections 2, 3 and 4.1, and not re-decided here.

**Renders:** `0.14` variant V3, the full proof panel. `0.6` the canonical skin card with its instance value receipt. `0.7` the canonical case tile.

**Sitemap transitions:** `1.2`, `1.0`, and **`7.3` since `D-90`**, block 6.

**State specified inside this node, under its own anchor:** `7.2` result gone or private.

---

## Amended 24 December 2026 by `D-345`. The picture that travels with the link

**Why.** The head named no picture, so a shared link showed words alone.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| `[?]`, not walked | The refusals of block 5: no value, no multiplier, no verified mark | **The Share card is the picture**: the skin, its marks, the case and the logo, 1200 by 630. The prototype has one, the build makes one for each round |

---

## Amended 24 December 2026 by `D-343`. The winner may be Anonymous

**Why.** Block 6 always printed the name, whatever the switch in Settings said.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| An avatar and a display name | Both, by default | **With Make me anonymous on, the block reads Anonymous, with no picture and no link.** The owner sees the name and a line saying what others see |

---

## Amended 18 October 2026 by `D-177`. A winner's name opens their page

**Why.** The founder gave every feed winner a profile, through the live strip, and the round they won has to give the same answer as the strip.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| The winner on a shared drop | Block 6, the winner as they choose to appear | **The name is a link to their `7.3` wherever they have one**, `?round=ffive` opens emberjay's page; a bot or a hidden profile stays text, `A3`, `D-93` |

---

## Amended 4 October 2026 by `D-162`. A result's ticket lands in the table it points at

**Why.** Round 17 found rounds of Warsteel, Coldfront and Nightfall settled on tickets inside other items' ranges, and the range field reading "the range its case publishes".

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| The proof's ticket and range | `D-132`: the result proves the table it points at | **Every round of a case with a table prints the range of its own row**, and its ticket falls inside it |

---

## Amended 4 October 2026 by `D-161`. An address with no round behind it renders the gone state

**Why.** Round 17 found a session's round, opened in another browser, rendering the AK.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A public result | `7.2`, gone or private | **An unknown round opens `7.2`** |

---

## Amended 4 October 2026 by `D-158`. The value at the moment of the win is the round's, and this page is one of its surfaces

**Why.** Round 16's audit found this node and `0.6` disagreeing on whether the receipt is part of the card, and this node still counting `5.1` and `5.3` among the receipt's consumers after `D-90` and `D-91` took it off both.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| No result page, `baseline.md` section 3 | **Block 1 prints the receipt with its moment**, as the render does: `47.30 coins`, `Worth when it was won, 18 Aug 2026 14:44`, a sample | **The rule is `D-91`'s and it is stated the same way in `0.6`: one fact, stored once, on the round.** A surface about a round prints it, this page and `5.9`'s roll row, with `3.3` phase 3 where it is minted; a surface about the item held now, `5.1` and `5.3`, does not. The card renders it as field 13, whose subject is the round |

---

## Amended 4 October 2026 by `D-157`. The refused balance is the page's, not the shell's

**Why.** Round 16 read the owner's view rendering a balance and a deposit route against section 5's refusal of both.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A public result page | No spend control in any block | **The refusal binds the page's eight blocks, and none renders one.** The header is the global carrier, `0.1`: it carries the account's money on every signed-in page, the owner's view included, and a stranger's view carries none. Stated here so the two do not read as a contradiction |

---

## Amended 4 October 2026 by `D-156`. A proof unreadable this minute is unreadable on every surface

**Why.** Round 16 found history saying the Factory New Glock's proof source could not be read while its public page printed it settled, and the mismatched state's Report opening a support form with no ticket.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| The public result's proof block | Settled, checked, unavailable, mismatched | **A round whose proof source is unreadable shows that here**, with a way to try again; nothing about the result changes. **Report this round opens the round report ticket**, `0.10` |

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** The title follows the round shown; the H1 is the hidden Weapon, Skin, won from Case; one H2; the revoke row quotes the limit sentence the owner's page prints.

---

## Amended 29 September 2026 by `D-132`. The result proves the table it points at

**Why.** Round 14 of the critique found this page proving a Classified AK-47 Redline worth 22.15 coins on ticket 7 318, while the case's drop table prices it at 47.30 coins, calls it Covert and gives ticket 7 318 to the M4A1-S. The proof page contradicted the table it proves. It also found no baseline row on this node.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| No result page. A ticker tile leads to the winner's profile, `/en/profile/<id>`, `baseline.md` section 3 | The tile as a route | **A page per round**, section 0: `F4` puts a shared object into the world and the baseline has none to share. The profile route survives as the winner's name on this page, `7.3` |

**One record per round.** The item, both values, the time, the seeds, the ticket and its range come from one record per round in `_nav.js`, which best drops, the outcome, this page and the verifier all read. **These are samples, `D-124`:** the AK-47 Redline, Field-Tested, StatTrak, Covert, 47.30 coins when won on 18 Aug 2026 14:44 and 46.85 now, ticket 417 in 1 to 640; the Glock-18 Water Elemental, 12.90 and 12.60, ticket 12 684; and one record each for the other best drops. `?round=` selects the record.

**Cut from the screen.** "No outside listing for this float band is published yet", and on `7.2` the reason we do not say which of two causes applies. The proof panel's scope is one line with a route to published against observed.

---

## 0. What this page is, in one paragraph, because the object was undefined for four steps

Entity 15 in `sitemap.md`, Shared result, entered the map with **every part marked `[?]`**. Nothing in this repository said what leaves the platform when a person shares a win. `F4` is the single exception to the priority test in the whole backlog, the path does not break without it but the referral loop does, and **a capability that emits an object into the world with no definition of what that object is, is a gap.**

This node is the definition. **One open, one page: the skin instance that was won, the case it came from, and the round proof that settles it, all readable by somebody with no account, from a link they were sent.**

**And the primary action on this page is a verification, not a purchase.** The most-shared surface the product owns leads with "check this round yourself" rather than with "open this case". That is design principle 1 arriving at the one place where it costs revenue, and it is the reason this page is worth building rather than pointing the share at a landing page.

---

## 1. Two things this node inherits and does not restate

**`0.14`, the canonical round proof, variant V3.** Every field, the result, the ticket range, the recompute route and the scope line in full. Its rule for this site is one line and it is the reason `7.1` exists as a public surface: **it must not require an account.** A stranger holds this link and can check it. All seven of the component's states are inherited here, and this node adds nothing to the field set, renames nothing and reorders nothing.

**`0.6`, the canonical skin card, with the canonical value receipt inside it.** ~~The global sweep found the receipt has four consumers and still refused to make it a node, because all four render `0.6` already, `3.6`, `5.1`, `5.3` and this one.~~ **Since `D-90` and `D-91` the receipt is the round's fact, stored once on the round: it prints where the surface is about a round, `3.6`, `5.9`'s roll row and this page, and not on `5.1` or `5.3`. Struck in round 16 by `D-158`.** The receipt is written once inside `0.6`, **as field 13,** and referenced. Rarity, wear and StatTrak are three fields on that card and not one, per the rarity walk in `blocks.md` section 10.

---

## 2. Blocks, mobile first

Composition from `blocks.md` section 4, type T3, plus what the two jobs require. **The T3 pass is weighted toward `3.3`**, which is the live-event half of the type, and the bank says in as many words that Refero holds no page whose centre is an outcome happening now. What T3 does give this node is the product detail craft and one refusal, both named below.

| # | Block | Source | Traces to | Scope |
|---|---|---|---|---|
| **1** | **The result.** The skin instance as `0.6`: weapon, skin, wear, StatTrak, rarity, image, **and its instance value receipt with the moment it was won** | Refero MWM product detail `e0369d2b`, hero card taken | `F1` and `F2` on barrier `B7-1`, the undervalued win, pattern of 7. **The receipt is what makes the number inside the story true**, so the story survives being checked by the person it is told to | MVP |
| **2** | **Current value, as a second figure with its own as-of stamp**, never merged with the receipt figure and never summed with it | skin.club's "UPDATED 11 MINUTES AGO", freshness taken, its hidden-odds door refused | `0.11` rule 2, an as-of moment on anything that moves | MVP |
| **3** | **Which case, and when.** `0.7` case tile plus the timestamp of the open | Own research, and `0.14` requires it: a ticket range resolves against a drop table entry, and an entry belongs to a case | `0.14` section 1, plus Related Job 3 | MVP |
| **4** | **The round proof, `0.14` variant V3, full panel**, with the scope line in full and the route to the observed rate counter `D3` | `0.14` | Related Job 3, `jtbd.md` Section 2, Related Jobs, and design principle 1 | MVP |
| **5** | **Recompute this yourself**, the primary action, leading into `1.2` with the round carried | `0.14` recompute route | Design principle 1 as limited by `D-14`: the product is built so that its own numbers are checkable | MVP |
| **6** | **Who won it, as they choose to appear: an avatar and a display name.** **Answered 21 August 2026 by a founder capture**, `baseline.md` section 9.9, and the answer is **not anonymous**. ~~Still not a profile, not a link, not a follow~~ **Amended 23 August 2026 by `D-90`: it is a link, and it goes to `7.3`.** The name and the avatar carry the route; nothing else about the block moves, and no follow control and no other-wins list appears here | `0.8`, "the winning account as it chooses to appear", and `7.3` | Social Job 2, `jtbd.md` Section 3, Emotional and Social Jobs, plus the consent reasoning in `0.13` section 4.1 | MVP |
| **7** | **Owner controls: share and revoke.** Rendered only to the account that owns the open | `F4` | Emotional Job 2 through `F4`, plus consent | MVP |
| **8** | **Two routes out for a stranger:** `1.2` provably fair, and `1.0` home | `0.13` section 4.1, which is why this page is `follow` rather than `nofollow` | Related Job 1, arrive with confidence, `jtbd.md` Section 2, Related Jobs | MVP |

**Block order is reasoned from mobile and from the arrival.** A stranger arrives from a chat message having been told something. The first screen answers what was won and what it is worth, because that is the claim they were sent to check. The proof is second, not first: a page that opens with a hash panel answers a question the visitor has not asked yet.

### What this page deliberately does not carry

Each refusal has a parent or an explicit no-parent verdict. This table is half the specification.

| Refused | Why |
|---|---|
| **An owner profile, a follow control, or "other wins by this user"** | **No job in this repository requires a profile object at all.** The baseline links every ticker tile to one and that is an observation, not a decision. Adding it would rebuild the trophy shelf this node was created to replace. **And on 21 August 2026 the product acquired two opposite verdicts on the same object:** `D-59` gave the feed's avatar a public profile destination, and the founder's capture of 21 August shows what that profile is, an inventory history. **Settled 23 August 2026 by `D-90`, and settled against this row.** The founder chose to build the page, `7.3`, and this refusal is not deleted or softened: it stands as the losing argument with its reason intact, because it lost rather than turned out to be wrong. **What answers it: every card on `7.3` carries a route to its own round proof, and the page has no total, no rank and no tier.** What changes here is one link, block 6's, and nothing else on this page gains a follow control or an other-wins list |
| **A "similar cases" or recommended-cases block** | `blocks.md` T3, the MWM row, verbatim: **a shared result that recommends another case is an advertisement wearing a receipt.** The strongest single refusal in the bank for this node, and it is refused even though the craft reference carries it |
| **A multiplier, an "x38.8", or a "top drop" frame** | `blocks.md` T3, the Hellcase row: survivorship by construction. **The top drops of the week are not what happens**, and this page is one result rather than a highlight reel |
| **Comments, reactions, likes, a view counter or a share counter** | No parent, and `0.11` rule 7: a number is never a score. A view count on a win is the page keeping score of attention |
| **A leaderboard placement or a rank** | Leaderboards are `LATER` by scope, `CLAUDE.md`, and their parent is a hypothesis marked `[?]` at its own source |
| **A verified badge, in any form** | `0.14` section 0. The badge asserts the one proposition the scheme does not prove, and `blocks.md` T6 records a live competitor instance of exactly this, printing "Outcome Verified" for a round that never happened |
| **"Skin.Club guarantees 100% case fairness transparency" and every sentence of that shape** | `blocks.md` T3 records it live. `D-14` bounds our claim, and an unfalsifiable sentence on the surface that travels furthest is the worst possible place for one |
| **A spend control of any kind: no open button, no deposit route, no balance** | This page is read by strangers with no account, no age declaration and no market check. **The only commercial route is the case name in block 3**, and it is a navigation, not a purchase |
| **An age gate on arrival** | `2.1` fires at **first case interaction**, `B3` and `D-17`, and reading a settled result is not one. The gate fires when the visitor taps into `3.3`, exactly as it does from Home. `0.13` section 4.3 already depends on this being true |

**The one commercial route, named and bounded.** The case has to be identified, because `0.14` renders a ticket range and a ticket range resolves against a drop table entry that belongs to a case. Making that name a link is a choice, and it is taken: the link goes to `3.3`, where the gate fires at the first case interaction just as it does from any other entry. **One route, on a page with no other, and it sits third rather than first.**

---

## 3. Who this page is for, and it is two different people

| Reader | Arrives from | What they came for | What the page owes them |
|---|---|---|---|
| **A stranger with no account** | A chat, a Discord, a clip description, `0.13` section 4.1 | To see whether the thing they were told is real | The result, the receipt, the proof, and a route to check it without taking our word. **No account, at any point** |
| **A stranger already inside the product** | A ticker tile on `1.0` or `3.3`, `0.8` | Curiosity about a win scrolling past | The same page. A tile that lands on something checkable is the whole reason the ticker's destination changed |
| **The owner of the result** | Their own outcome, `3.6`, through `F4` | To send it, and later to unsend it | The share affordance, the revoke control, and their appearance |

**Three arrivals, one page, and the only dimension that changes anything is ownership.** Blocks 1 to 6 and 8 are identical for all three. Block 7 renders for the owner and for nobody else.

---

## 4. The share affordance `F4`, and what publication actually means here

### The thing this node found, and it is a real one

`F4` is described everywhere as one-tap share of a result, which reads as though sharing is what makes the result public. **But `0.8` says every ticker tile lands on `7.1`, and a ticker tile is a win the person did not share.** So for any open the ticker carries, the page exists before anybody taps anything, and `F4` hands the person a link to an object that is already public.

**Both readings were live in the map at once and neither was written down.** The node is specified as the superset, which is the treatment `2.7` got for the same reason: one branch is deleted later rather than the whole node redrawn.

| Question | What the map says today | Status |
|---|---|---|
| Does every settled open get a page? | `0.8`: a destination on every tile, and every tile lands on `7.1` | **Follows for ticker-eligible opens** |
| Which opens enter the ticker? | Nothing. `0.8` specifies the tile, not the selection | **`[?]`, owner node `0.8`** |
| So does `F4` publish, or only hand over a link? | Unresolved. For a ticker open it hands over a link. For an open the ticker never carried, it is the publication | **Specified as both, superset** |

**The consent consequence, stated plainly rather than smoothed.** If the ticker publishes an open the person did not share, then the page exists before any act of consent, and **the revoke control in block 7 is the only consent instrument on this node.** That raises revoke from a nicety to a requirement. `0.13` section 4.1 already reasons from the same place when it keeps this page out of the index: indexing turns public-if-you-have-the-link into findable-by-name, "which is a different promise from the one the share button makes".

### What a person can revoke, and what revoking cannot do

| Action | Effect | Rule |
|---|---|---|
| **Revoke** | The URL stops resolving as a result and renders `7.2`. Copies of the link already sitting in a chat resolve to `7.2` as well, which is the point | One response for every reason, section 6 |
| **The ticker tile** | Stops linking here. Whether the tile itself is removed is `[?]`, owner `0.8` | |
| **Publish again** | **Restores the same URL.** A second id for one round would put two proof pages for one object into the world, which the one-canonical-rendering rule in `0.14` forbids | Derived from `0.14`, not invented here |
| **What it cannot do** | Unsend a screenshot, or retract an unfurl preview already rendered in somebody's chat client. **The page says so rather than implying a power it does not have**, in these words under the revoke control: "Revoking takes the page down, and every copy of its link then opens the gone page. It cannot unsend a screenshot or a preview already shown in someone's chat." ~~"Revoking takes it down for everyone"~~ was the drawn sentence until round 15, and it claimed the power this row denies | Own research |
| **Appearance** | How the account appears is the person's, per `0.8`. Changing it changes it here | `0.8` |

---

## 5. The unfurl card, which is the product on this node

`0.13` section 4.1: `F4` exists for the referral loop, a shared result lands in a chat rather than in a search result, **"the unfurl preview is the product, not a search position"**, so the OG and Twitter card is a hard requirement here while the meta description is nearly irrelevant.

### What the card carries

| Element | Content |
|---|---|
| **Image** | The skin, its wear, and the case it came from |
| **Title** | The skin and its wear, then the case. Pattern in block A below |
| **Description** | That the round proof is on the page and needs no account |

### What the card must never carry, and the reason is one rule applied three times

- **No value figure of any kind.** An unfurl image is frozen at render time and cannot carry an as-of, and `0.11` rule 2 requires one on anything that moves. **A price baked into a card rots silently while still reading as current**, and it is the exact failure `B7-1` describes: a number that describes a different object than the one received.
- **No multiplier, no "insane", no rarity boast.** `0.11` rule 7, a number is never a score, plus the survivorship refusal in section 2.
- **No verified mark.** `0.14` section 0, and an image cannot be checked, which makes it the worst possible carrier for a proof claim.

**The cost of this rule, stated rather than hidden.** The story a person wants to tell has a number in it, and the card refuses to carry the number. The card is weaker for it. **The page is one tap away and carries the receipt with its as-of, in text, where it can be read, copied and checked**, which is where a number belongs in this product. A card that travels further by carrying a figure nobody can check would be trading design principle 1 for a click.

---

## 6. Node `7.2`. Result gone or private

**Type:** state. **Scope:** MVP. **Anchor:** `7.2`. **Route out:** `1.2`.

**Three ways to arrive:** the owner revoked it, the account is closed or restricted, or the id never existed at all.

### One response for all three, and it is a privacy decision rather than a shortcut

Distinguishing "revoked" from "never existed" tells a stranger whether a particular person ever had a particular result, which is precisely what a revoke was meant to stop telling them. **So the three arrivals render one state with one message.**

**HTTP 404, not 410 and not 200.** `410 Gone` states that the resource existed, which leaks the same fact the message refuses to leak. `200` would be a soft 404, which `0.3` forbids outright. The page is `noindex` either way, so nothing here is an indexation trick.

### What it says, and the limit it has to admit

**It routes into `1.2`, where the round can still be checked without this page.** That is `0.14` state seven, inherited, and it is right: a round proof does not depend on this page existing.

**And here is the limit, named rather than glossed.** A stranger who arrives from a dead link is holding no server seed, no client seed and no nonce, so `1.2`'s verifier form is a form they cannot fill. **Routing them there without saying what it needs is a route to a wall with a friendlier colour.** So `7.2` states what `1.2` requires and who has it: the person who shared the link still holds the round.

**Whether the id in the URL is enough to look a round up on `1.2` is `[?]`.** `sitemap.md` gives `1.2` "the verifier form, the round input", and whether a round input accepts an id or only a seed set is not settled anywhere. **If it accepts an id, `7.2` becomes a real continuation rather than a redirect.** Owner: node `1.2`, at its own step. This node does not decide another node's input field.

### What `7.2` does not do

- **No search, no "browse other results", no recommended case.** Same refusal as section 2, and stronger here: a dead end is exactly where a product is tempted to sell.
- **No suggestion that the person contact the owner.**
- **The shell renders in full**, so the rail, the header and the footer carry the routes out. `0.3`'s rule holds here too: never a dead end.

---

## 7. State matrix

| Zone | Stranger, no account | Stranger, signed in | Owner | `7.2` gone or private |
|---|---|---|---|---|
| **Block 1, the result** | Full, `0.6` with the receipt | Full | Full | Absent |
| **Block 2, current value** | Full, with its as-of | Full | Full | Absent |
| **Block 3, the case** | Full, links into `3.3` | Full | Full | Absent |
| **Block 4, the proof, `0.14` V3** | **Full, and this is the whole reason the page is public** | Full | Full | Absent |
| **Block 5, recompute** | Full, into `1.2` | Full | Full | Replaced by the honest version, section 6 |
| **Block 6, who won it** | As they choose to appear | Same | Same | Absent |
| **Block 7, share and revoke** | Absent | Absent | **Present, and only here** | Absent |
| **Block 8, routes out** | Full | Full | Full | Full |

**The proof block's own seven states are inherited whole from `0.14` and not redescribed:** pre-roll, settled, checked and matched, checked and mismatched, malformed input, proof unavailable, and gone or private. **Two of them are worth naming for this surface in particular.**

- **Proof unavailable.** `0.14` says the real case is rounds predating the published ledger, and whether earlier history is publishable at all is `D-B`. **On this node that means a shared result may render with no proof to show**, which is the one thing this page exists to carry. It states that the round predates the published ledger and routes to the explanation on `1.2`. It does not hide the page and it does not pretend.
- **Checked and mismatched.** Our own proof failing, in a stranger's browser, on the surface that travels furthest. It renders here exactly as `0.14` specifies, report route and published response deadline included. **It is the state this page is least likely to be built for and the one where building it late costs the most.**

**Loading.** Renders the page's own skeleton. Not a numbered node, by the rule in `sitemap.md`: a loading state that renders its parent's skeleton is specified inside the parent.

**Geo blocked, `2.2`.** This node reads no market rule of its own, and `0.12` does not list it as a consumer. The market check happens where it always happens, at first case interaction, through `2.1` on `3.3`. **Whether a person in a blocked market should be able to read a public result at all is an open item below, not a decision taken quietly here.**

---

## 8. Adaptive behaviour

**Mobile, base, 360px.** One column: the result with its image, the two value figures stacked with their stamps, the case row, the proof panel, the recompute action, who won it, the routes out. The owner's controls sit directly under the result rather than at the bottom, because the owner arrives to act rather than to read.

**The 64-character problem arrives here in its worst form**, `0.14` section 5, and this node inherits every line of it rather than solving it again: truncate in the middle and never at the end, the full value always retrievable by copy and by selection, monospace, always text, the accessible name is the field rather than the value, and copy is a first-class control because there is no hover on a phone and this string exists to be pasted somewhere else.

**No horizontal scroll at 360px, and the two things that would cause one:** the hash, handled above, and the ticket range printed beside the result on one line. The range wraps to its own row rather than pushing the panel wide.

**Desktop, from 900px.** The result and the proof panel can sit side by side, and **the proof does not shrink into a footnote when there is room for two columns.** Width is not permission to demote the evidence.

---

## 9. SEO and accessibility

**`noindex, follow`, inherited from `0.13` section 4.1 with its three reasons: scale, since one page per win is thousands of near-identical templated pages, which is thin content by construction; where the object actually travels, which is a chat and not a search result; and consent.** `follow` rather than `nofollow` is deliberate, because every result links to `1.2` and `1.0` and those are the pages that should collect whatever the link is worth.

- **No schema at all**, `0.13` section 3. And the two refusals in its section 7 land here directly: the skin is not an `Offer`, because we do not sell that skin at that price, and nothing on this page is a `Review` or an `aggregateRating`.
- **Exactly one H1**, and it is the result in words.
- **No breadcrumb.** `0.13` gives this node none. **`0.1` says the opposite in one sentence**, and that is a finding in section 10 rather than a decision taken here.
- **The proof is text, never an image**, `0.11` rule 8. A hash in a picture cannot be pasted into anyone's verifier, which is the point of the whole node.
- **The unfurl image carries `alt` text describing the skin and the case**, and the page never depends on the image to state anything.
- **Both value figures are programmatically paired with their labels and their as-of stamps**, so a screen reader never reads a number with no idea what it is or when it was true.
- **The owner's controls are real controls** with accessible names, and revoke is not a hover affordance.

### SEO block, A to E, in the reduced form a `noindex` node gets

The pack gives a full A to E block to indexed pages and `noindex, no schema` to private zones. **This node is neither, and it says so rather than picking the closer of the two.** It is unindexed and public, so blocks A and B are written in full because the card and the heading structure are the product, block D states the refusal, and block C holds the strings that travel rather than a search text.

**A. Meta tags, finished copy.**

- **Title, a pattern rather than a string, because every instance is a different object:** ~~`<Skin name> (<wear>) from <Case name>`~~ `<Skin name>, <wear>, from <Case name>`, as rendered, for example `AK-47 Redline, Field-Tested, from Ironbound`. **It follows the round shown, round 15**: `?round=` changes it with the record. The template is 37 characters before substitution. **Whether every real instance stays inside 60 is `[?]`**, because the values come from the catalogue and no skin or case name lengths are recorded anywhere in this repository. Truncation rule owed by production
- **Description:** nearly irrelevant, per `0.13`. It renders the OG description below rather than being written twice
- **Canonical:** `https://<host>/r/<id>`, self. Host is `[?]`, `0.13` open items
- **Robots:** `noindex, follow`
- **hreflang:** none, anywhere. One language
- **OG and Twitter, the hard requirement on this node:**
  - `og:type` `article`, `og:url` the canonical, `twitter:card` `summary_large_image`
  - `og:title`: the title pattern above, ~~`<Skin name> (<wear>) from <Case name>`~~
  - `og:description`, 102 characters: `One open, with the case it came from and the proof of the round. Check it yourself. No account needed.`
  - `og:image`: the skin and the case. **No value, no multiplier, no verified mark**, section 5

**B. Heading structure, in block order.**

- **H1:** ~~`<Skin name> (<wear>)`~~ `<Weapon> | <Skin>, won from <Case name>`, as rendered, for example `AK-47 | Redline, won from Ironbound`. It is visually hidden: the card in block 1 shows the weapon, the skin and the wear, StatTrak and rarity as separate fields, and the H1 names the result for a screen reader and the outline
- **H2:** The round, and how to check it, which heads the proof panel, blocks 4 and 5
- ~~**H2:** What it was worth~~
- ~~**H2:** The case it came from~~
- ~~**H2:** The proof of this round~~
- ~~**H2:** Check it yourself~~
- ~~**H2:** Won by *(rendered only where the account chooses to appear)*~~
- ~~**H2:** Your share link *(owner only)*~~

**One H2, as rendered.** The other blocks carry their labels as captions rather than headings: the two values each name what they are and when, the case row names the case and the moment of the open, the winner sits under "Won by", and the owner's controls sit under "Yours". The struck H2s are kept as the outline this block first specified.

**C. The strings that travel.** Product language, English. Stage 05 aligns them to voice and syncs the final version back into this block.

> **One open, and everything behind it.**
>
> This is a single result: the item, what it was worth at the moment it was won, the case it came from, and the round that produced it.
>
> **The proof is on this page and it needs no account.** The server seed hash was published before the roll. Take the fields, recompute them yourself, with our tool or with anyone's.
>
> What that proves: this round's outcome was fixed before the click and was not altered afterwards. What it does not prove: that the published chances are the chances used. That question has a different answer, and it is the observed rate beside every published percentage.

**D. Structured data.** **None**, `0.13` section 3. And the reason is worth carrying: the two refusals in `0.13` section 7 are the same rule twice, markup describes what a page truly is, and there is no schema type that truthfully describes one settled roll.

**E. Optimisation checklist.** One H1. LCP is the skin image, so it is the one image on this page that is preloaded and sized. Every route a crawlable `<a>`, including the two routes out, because `follow` is doing work here. Canonical self, no hreflang. **The proof is text, never an image.** Core Web Vitals to production.

---

## The pages that draw this node, and the registry is where the list comes from

**Added 2 September 2026 by `D-122`.** Founder: actualise every IA node against the wireframes. **The check could not be written, because nothing joined a node to the screens that draw it except prose.** This table is that join, taken from `/_nav.js`, which is the one registry every page in the project already renders from.

**It is a contract, not a listing.** A page in the registry with no row here is a state nobody specified. A row here with no page is a specification nobody drew.

| Page | What it draws | Node |
|---|---|---|
| `result.html` | Stranger, no account | `7.1` |
| `result-owner.html` | The owner | `7.1` |
| `result-checked.html` | Recomputed, matched | `7.1` |
| `result-mismatched.html` | Recomputed, mismatched | `7.1` |
| `result-noproof.html` | Proof not available | `7.1` |
| `result-gone.html` | Result gone or private | `7.2` |

---

## 10. What this node does not decide

| Open item | What is missing | Owner |
|---|---|---|
| **Which opens get a page at all** | Section 4. `0.8` says every tile lands here and does not say which opens become tiles. The answer decides whether `F4` publishes or only hands over a link, and therefore what consent means on this node | Node `0.8`, then the founder |
| **Whether the id alone can look up a round on `1.2`** | Section 6. It decides whether `7.2` is a continuation or a polite dead end | Node `1.2` |
| **Whether a blocked market can read a public result** | This node reads no market rule and `0.12` does not list it as a consumer. Reading is open everywhere else in the product, `2.6` and `0.2`, and this page sells nothing. **Recommendation: reading stays open and the case link resolves into `2.2`.** Not drawn | Node `0.12`, with counsel |
| **The id format** | `0.13` allows an id in this one slug because the object is a record with no name. Whether it is sequential, which would make the product's total open count enumerable by a stranger, or opaque, is not decided anywhere. **Recommendation: opaque, and this is a real leak rather than a preference** | Production, before stage 04 treats `/r/<id>` as final |
| ~~**Whether the account appearance is a name, a Steam avatar, or anonymous by default**~~ | **Answered 21 August 2026 by a founder capture**, `baseline.md` section 9.9: **an avatar and a display name, not anonymous.** What the row warned about is unchanged and is now a decision rather than an omission: **the default publishes the person's name.** What remains open is whether they can turn it off, which no node says | Founder |
| ~~**Two verdicts on the public profile, and they are both ours**~~ | **Closed 23 August 2026 by `D-90`, and the losing half is kept.** `D-59` gave the feed's avatar a public profile destination and this node refused a profile link on the ground that it rebuilds the trophy shelf. **The founder chose to build the page:** node `7.3`, `/u/<public-id>`, `noindex`. **The refusal is not deleted and not amended into agreement.** What answers it is that every card on `7.3` carries a route to its own round proof and the page has no total, no rank and no tier. **What stays open is one thing, and it is on `7.3` now: whether an account can hide the page.** Owner, the founder | Closed. The open half moved to `7.3` |
| **Whether a revoked result can be republished, and how often** | Section 4 decides that republishing restores the same URL. Whether there is any limit on the cycle is not decided | Production |
| **Everything `0.14` leaves open** | The exact scheme, whether the person controls the client seed, where the published algorithm lives, and rounds before the ledger under `D-B`. All four land on this page because this page renders the proof | `0.14`, founder, production |

**Two findings for other nodes, raised rather than edited, per the verify-before-fixing rule. Both are the same contradiction seen twice.**

1. **`0.1` says this node is indexed. `0.13` says it is not.** `navigation.md`: "1.0, 1.2, 3.1, 6.1 and 7.1 are indexed". `0.13` section 3 and section 4.1: `noindex, follow`, with three reasons and an open item naming the founder as the person who could reverse it. **This node inherits `0.13`**, which is the register that owns indexation. Owner: `0.1`.
2. **`0.1` gives this node a breadcrumb and `0.13` gives it none.** `navigation.md`: "they belong to nodes with a parent to point at, 3.3 under 3.1 and 7.1 under 1.2". `0.13` section 3 puts `None` in the breadcrumb column, and section 6 explains why the set is short. **A result is not a child of the verifier**, it is a record that links to one. This node inherits `0.13`. Owner: `0.1`.

**And what belongs elsewhere.** The words in any of it: stage 05, which syncs the final version back into block C. How it looks, including how a rarity tier reads without a legend: stages 06 and 07, on the ladder walked in `blocks.md` section 10. The reveal that produces the object: `3.6`. The explanation of what a proof does and does not cover: `1.2`, and the component that renders it: `0.14`.

## Updated after publication, 19 October 2026. Words by stage 05

**Why.** Stage 05 step 7 rewrote this screen's words by `voice/docs/voice.md`. Interface strings are owned by `voice/docs/microcopy.md`, and the rows named below carry them there; SEO lines stay owned by this node and block C holds the aligned line. Where an earlier section quotes the text in the Was column, it is the text before stage 05.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Its own voice, the foundation of ours by `D-166`, `research/docs/baseline.md` section 11 | **That voice, and every block, state and requirement of this node** | **The words in the table below**, each by the `voice.md` rule named on its row |

| Row | Was | Now | Rule |
|---|---|---|---|
| `7.1-35` | Revoking takes the page down, and every copy of its link then opens the gone page. It cannot unsend a screenshot or a preview already shown in someone's chat. The round stays checkable by anyone holding its seeds. | Revoking takes the page down for every copy of its link. It cannot unsend a screenshot or a preview already shown in someone's chat. The round stays checkable by anyone holding its seeds. | Principle 1 and microcopy "Dangerous act": say what will happen in the reader's words; "the gone page" was the node's internal name for state 7.2, not a word the reader has. The limit sentence stays whole |
