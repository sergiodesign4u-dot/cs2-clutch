# Node 5.10. Profile

## As it is now

30 December 2026. The account's own page: the daily case open to it now, the messages we send, and the way to the public profile. No capability or job asks for the page: it is a founder decision (`D-36`, `D-87`).

### Address and search

| What | Value |
|---|---|
| Address | `/profile`, signed in; no state has its own |
| Index | `noindex, follow` on every state |
| Title | Profile |
| Description | None |
| H1 | Profile, read out and not drawn: the open tab names the page |
| Breadcrumb and schema | Home, My account, Profile; no schema |

### What stands on the screen

1. **The account head and the four tabs,** as on `5.1`, My items, without the most valuable item: picture, name, ID, Steam account, Balance, Value of items held, Add funds. The Steam account leads to its place in Settings. A phone keeps the picture and the name.
2. **Your daily case:** how many daily cases can be opened now, what is wagered today, the daily reset at 00:00 UTC, and one button to the daily cases. The figures are samples, and what the visit wagers and opens counts.
3. **Your messages:** two tabs, Promo and System, each with its unread count. A message has a title, a text, its time, an Unread mark while unread, and one link.
4. **Your public profile:** what it shows, See it as a stranger does, and the way to Settings, where it is switched off.

On a phone they stand in this order. On a wide screen the messages take the right column.

### Acts

Steps: `handoff/docs/behaviour.md`, Flow 5, 5.5, 5.6 and 5.8.

| Act | What it does | When it refuses |
|---|---|---|
| A tab of messages | Shows its list; the arrow keys move between the two | Never |
| Mark all as read | Clears the unread marks of the open tab | Not drawn when nothing is unread |
| Delete all messages, Promo only | The first press asks with the count, the second deletes. Leaving the button takes the question back | Not drawn when there is nothing to delete |
| A message's link | The shelf, the daily cases, a withdrawal in History, a round in the verifier, a declined payment | Never |
| See the daily case | Opens the daily section of the catalogue. It reads See daily cases when none or several are available | Never |
| See it as a stranger does | Opens the owner's view of the public profile | Never. Switched off, it opens the hidden view |

### States

| State | What is particular | Page |
|---|---|---|
| Messages waiting | System opens first while it holds something unread (`D-350`) | `profile.html` |
| No messages | Each tab says why it is empty. Promo says the channel can be switched off in Settings | `profile-quiet.html` |
| Steam unreadable | No name and no picture. A notice says items, rounds, messages and withdrawals still work, with Support and My items. A line says the public profile shows neither; no such state of the public profile is drawn | `profile-steam-down.html` |
| Any limit set | Your daily case is not shown. Promo is empty and says no promotions are sent while the limit is in force (`D-329`) | `profile.html`, after a limit is saved |
| Promotions switched off | Promo is empty and says the person switched them off (`D-350`) | `profile.html`, after the switch |

### Ways in and out

- **In:** the Account menu, the account tabs, Read your messages in Settings, Back to your profile on the public profile.
- **Out:** the daily cases, the message links, Settings, the public profile, Add funds, My items, History; Support while Steam cannot be read.

### Rules it keeps

- **No score.** No level, no count of cases opened and no creation date.
- **A limit hides what invites play:** the daily case and the promotions. Messages about the person's own account stay.
- **Product messages are kept and never deleted** (`D-87`).
- **A control with nothing to act on is not drawn.**
- **Balance and Value of items held** are never summed.

### Open

- **Read and deleted messages.** The prototype forgets both when the page is left. Whether the build keeps them has no row in `handoff/docs/behaviour.md`.
- **Whether a person can change the display name:** the founder. It needs a backlog row first.
- **The format of the account ID:** production, then a lawyer.

---

**Below is the record, to 30 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** page. **Group:** `pages`. **Scope:** MVP. **Cluster:** 5, take out what I earned.

**Written 22 August 2026, two days after `D-36` put it on the map.** The same record that added it said what it is: "**`5.10` Profile has no parent in the three legal classes.** No capability in `cjm-to-be.md` asks for it and no job in `jtbd.md` needs it. **It ships with the empty cell printed**, the treatment `D6` the favourite got."

**Purpose.** Hold the account's own view of itself: who this account is on this product, which Steam account it was made from, and the identifiers a person needs when they have to describe themselves to us.

**Jobs served: none.** **Parent class: none, and this is the orphan cell printed rather than filled.**

| Legal class | Does it hold a parent for this node |
|---|---|
| A barrier code from the As-Is map | **No.** No barrier in `cjm-as-is.md` is about not knowing who you are |
| A job from `jtbd.md` | **No.** Not the main job, none of the five related jobs, neither social job |
| A compliance constraint or design principle from `CLAUDE.md`, quoted | **No.** Identity is `2.7` and it is `LATER`. Nothing in the compliance paragraph asks for a profile |

**So it exists because the founder said all three would exist in the real product, asked directly, `D-36`.** That is a legitimate reason and it is not one of the three classes, which is exactly why it is printed here instead of being dressed as a job. **A screen with no parent is cut or carried with its orphan status printed.** This one is carried, and the record of who carried it is in the decision file.

**And that has one consequence this node enforces on itself.** An orphan may not grow. **Every block below has to be either a fact the product already holds about this account or a control that already exists somewhere else on the map.** Nothing on this page may be the first home of a new capability, because a capability whose only justification is a page that has no parent has no parent either.

**URL:** `/profile`. **Indexed:** no, `noindex, follow`. **Canonical:** self. **Schema:** none. **Breadcrumb:** none. ~~**Not inherited, because `0.13` has no row for this node**; the finding and the shape of the three missing rows are in `history.md` section 8 and are not restated here.~~ **`0.13` has its row since `D-150`, the same values, so they are inherited; struck in round 16 by `D-158`.**

**Reached from:** the account menu, `0.1`, row 4. **Leads to:** `5.11` settings, `5.1`, `5.9`, all three by the account band's tab strip since `D-90` deleted the button row, and **`7.3` the public profile** from block 4.

**States specified inside this file:** none numbered.

**Baseline row, `5.10`.** The rule in `CLAUDE.md`: every node carries one baseline row, what the live product does, what we keep, what we change and why.

| What the live product does | What we keep | What we change, and why |
|---|---|---|
| **A public profile page**, walked by the founder's capture of 21 August 2026 and recorded in `baseline.md` section 9.9: a hexagonal avatar, the display name, **a numeric public id read as `ID 852261`**, three counters reading `N/A`, the name repeated under the avatar, four history tabs and a grid of item cards. | **The avatar, the display name and the Steam origin.** Three facts, and the baseline is the source for the fact that an account is not anonymous here. | **That it is public, and that it is a shelf.** Ours is the account's own view of itself and there is no public form of it in round 1: `D-69` records two of our own decisions pointing opposite ways on a public profile and leaves it `[?]`. **And the id is not copied.** `baseline.md` records that `852261` is sequential and that a stranger can decrement it, which makes the platform's registered-account count enumerable from outside. It is a fact about the baseline, recorded, and not a pattern to inherit. **The three `N/A` counters are not inherited either:** a counter that has never had a value is a field waiting for a score. |


## Amended 24 December 2026 by `D-350`. System messages come first

**Why.** Two unread messages about the person's own money stood behind an open tab of promotions.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Messages behind a login | Two tabs and their counts | **System opens first while it holds something unread.** Promotions switched off in Settings leave this list too, and it says so |

---

## Amended 4 October 2026 by `D-158`. Stale lines struck in place

**Why.** Round 16 of the critique, step 6, found lines in this node that later decisions had reversed and nobody had struck, read by a Claude subagent in Codex's place. They are struck in place, each followed by the line that replaces it and the decision behind it.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| As in the node's own baseline row | Everything the node decided | "0.13 has no row" is struck, D-150 |

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** The outline and the 360 order follow the render; the quiet and Steam down states are in the table; the cannot be turned off lines are superseded by `D-93`.

---

## Amended 29 September 2026 by `D-137`. The Steam outage is one notice

**Why.** Round 14 of the critique found the "Who this account is" block `D-130` removed back on the Steam outage state, the id printed twice, and messages dated after the prototype's now.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| The profile band | **The band** | **The outage state is one notice**: name and picture unavailable, everything else open, two routes. The messages sit before 21 Aug 2026 09:31, and the withdrawal still with Steam is the MP9, as `5.9` has it |

---

## Amended 27 September 2026 by `D-130`. 5.10 Profile stops explaining itself

**Why.** The baseline distance round, `wireframes/docs/critique.md` section 13, compared against `acct_profile_daily.png`. What left the screen is kept in this node, not deleted, and every sample value is marked as one here.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Band, tabs, daily card, messages panel | **All four** | The daily reset is a sample moment, `00:00 UTC`. The note about where the ladder lives and the two notes under the messages go |
| Nothing else |  | **"Who this account is" leaves the screen**: the id is in the band. **"What a stranger can see" is three lines**: what the public page carries, one button, and one route to the two switches in Settings |

---

## 0.4 Amended 23 August 2026 by `D-87`, and this is the amendment the node's own rule was written to make expensive

**The founder asked for two things, on the same day and in this order:** a notifications block carrying marketing and system messages, then the profile rebuilt the way the live product builds it. **The source is `acct_profile_daily.png`, the founder's capture of 21 August 2026**, cited by shot and date.

### The shape

**Two blocks side by side under the account band, which is what the baseline's Profile tab is.** Left, the daily entry. Right, the messages panel with its two tabs. The record of who this account is sits under the daily card on desktop. **On a phone the DOM order is the mobile order and it is not the desktop one:** the daily entry, the messages, then the record. **What changes today comes first and what never changes comes last.**

### The cost, stated first because the node's own rule is what it costs

Section 0 of this file: **"An orphan may not grow... Nothing on this page may be the first home of a new capability, because a capability whose only justification is a page that has no parent has no parent either."**

**The messages panel is the first home of a new capability, and that sentence is amended rather than stepped over.** There is no notifications row in `cjm-to-be.md`, no barrier asks for an inbox and no job needs one. It is here because the founder asked for it directly, **which is the same ground `D-36` put this page on**. The treatment is `D-38`'s: the empty parent is printed here and on the page, and **no backlog row is retro-fitted**. `cjm-to-be.md` stays at 40 MVP rows over 39 capabilities.

**The rule holds for everything else on the page.** Nothing else was added.

### One half of the block does have a parent, and separating the halves decides two controls

| Tab | Parent | Consequence |
|---|---|---|
| **`SYSTEM`** | **`B8-2`, waiting with numbers.** Six people in the ledger with hard figures, 30 hours to almost 3 weeks. **What every one of them describes is not slowness, it is silence** | No switch, `D-86`. **No `Delete all`**, because a product that lets you erase its own notice can afterwards say it told you. Every row points at the page that holds the record |
| **`PROMO`** | **None, in any of the three classes.** It is the marketing channel and it is the orphan | Its switch is in `5.11`, `D-86`. `Delete all` and `Mark all as read` both live. **It never reaches an account with a deposit limit, a session limit or a cool down in force**, which is `D-25` rule 2 applied to a different carrier |

### The five tiers do not travel

The baseline's profile shows the daily mechanic **compressed**, with no ladder: the count, the wager figure and the control. **Ours does the same and the reason is written rather than copied.** `D-25` rule 3: "A tier gives a case, and nothing else. No badge, no title, no rank against other people, no public tier on a profile. **The moment the tier becomes an identity the ladder has stopped describing an entitlement.**"

**This is the page whose whole subject is who this account is, so a tier rendered here is a rank whatever it is called.** Component `0.15` renders on `1.0` and `3.1` where it is an offer. **The absence of the five rungs is rendered on the page**, with the route to where they live, because an absence nobody can see is indistinguishable from one nobody noticed.

### What else changed in this file

| Where | What happens to it |
|---|---|
| **Section 0, the orphan rule** | Amended above. First home of one capability, by founder decision, empty parent printed |
| **Section 0, the refusal on counters** | **Narrowed, not broken.** Two numbers here are counters and neither is a score: the wager figure is money in coins, settled by `D-25` against `0.11` rule 7, and the unread count **goes to zero when the messages are read and nothing accumulates.** The refusal now reads: no counter that measures what this account has done |
| **Section 2, states** | **One row added:** no messages in either tab, `profile-quiet.html`. **It is the state the capture was actually taken in** and the state every new account is in |
| **Section 4, "Nothing here becomes two columns"** | **Amended.** Its reason was that five short blocks in two columns is a dashboard. **A list that grows, beside a short record, is a reading surface.** Two columns from 1000, one column below it |
| **Section 5 B, headings** | **Rewritten.** H1 Profile. H2s in block order: your daily case, your messages, who this account is, what a stranger can see. The account id is an H3 inside the third |
| **Section 6, open items** | **One added, and it is owed by another node.** Nothing anywhere else on the product says a message is waiting. `0.1` and the tab strip `D-84` are the two carriers that could hold an unread marker and **drawing it here would decide another node's carrier from inside this one.** The count on the panel's own tabs is the whole of the signal until `0.1` answers |

---

## 0.5 Amended again, 23 August 2026, by `D-89`. The record stops repeating the band, and the page gets its main action

**The founder said the record column looks wrong. It did, and there was a hard defect under the impression.**

### One account, two names, two ids, one page

**The account band renders the avatar and the display name. The record card ten pixels below rendered them again with different values:** the band read `[captured name]` and `ID [captured id]`, the card read `nightjar_cs` and `acc-7f3a91c4`.

**This is the third instance of one class.** `5.1` once had the header reading 18.60 for the value of items held while the page read 130.60, and the fix was to make the shell read the page. **The class is two renderings of one fact with no shared source.** Identity now has one, and anything that prints it reads it.

**So the card stops carrying identity.** The band owns it. **What the band does not carry is where the account came from, when it started and what a stranger can see**, and that is all that is left here, as rows rather than paragraphs, because this page is a record and it should read like one.

### The control the founder asked for, and what it does not settle

**The page gains its main action: see yourself as a stranger does.** This page's job is to let a person find out what we hold about them, **and the strongest form of that is showing them rather than telling them.**

**What it opens today is one of this account's own results as a signed-out reader sees it.** Whether a public profile page exists at all is still `[?]`, section 6, **and this control does not settle it: the route is correct under either answer**, which is the same treatment block 4's text already had.

---

## 0.6 Amended again, 23 August 2026, by `D-90`. Three corrections, and one of them is a whole block leaving

**The founder went through five screens in one sitting.** Two of the three changes here are defects the founder saw on the published page; the third is what `7.3` did to this node from outside it.

### The three buttons go

**Settings, My items and History sat at the foot of the record column**, and the account band at the top of this same page already renders a tab strip carrying exactly those three destinations, `D-84`. **Two carriers for one set of destinations, ten pixels of scrolling apart.** The founder saw no point in them and there is none. Block 5 above is struck rather than deleted, with the reason on the row.

**Nothing is lost by it.** The three destinations are still on the page, in the carrier that owns them, and this node's own rule holds: no carrier holds another's kind.

### Block 4 stops being true under either answer, because an answer was taken

**`D-90` built `7.3`.** Block 4's third row said there is no page a stranger can reach that lists what this account has won, and **that sentence is false as of 23 August 2026.** It is corrected rather than removed, and the block's main action, see yourself as a stranger does, **now opens `7.3` in its owner state**, `player-owner.html`, rather than one of this account's own results.

**The block's own paragraph said this would happen:** it stops being true the day one is taken, which is when this block is rewritten. **The day came, and rewriting it is the node keeping its word rather than a change of mind.**

### The messages list is bounded, and only where the two columns exist

**At 1000 and up the left column ends and the right one keeps going**, so an account with twenty messages made a profile page twenty messages long with a column of nothing beside the bottom half of it. **The list scrolls inside itself at that width.**

**Below 1000 it does not.** The columns are stacked, so there is no mismatch to fix, and **a nested scroll region on a touch screen traps the page's own scroll.** That would be trading a real defect for a tidy one. Section 4 carries the rule.

### What else changed in this file

| Where | What happens to it |
|---|---|
| **Section 0, block table** | Block 5 struck with its reason. Block 4 renamed to what a stranger can see and given `7.3` as its action |
| **Section 0, refusals** | **A public link to this page is still refused**, and the reason changed rather than went away: `7.3` is a different surface with a different field set, not a public form of `5.10` |
| **Section 4, responsive** | The bound list, with the 1000px condition and the touch reason |
| **Section 6, open items** | **The public profile row is closed.** What is left of it is narrower and it is not this node's: whether an account can hide `7.3`. Owner, the founder |

---

## 0.7 Amended again, 1 September 2026, by `D-106`. The grid this node specified had been switched off, and nothing here changes

**Founder, on the built page:** it looks very strange, and it should look like the baseline, the daily case card in a narrow left column with the messages panel beside it.

**That is what section 4 already specifies and what `.wf-pf` already says.** `grid-template-areas: "daily msg" "rec msg"` above 1000px, `1fr` against `1.35fr`, a 24px row gap and a 40px column gap. **No layout was decided in this amendment.** The rule was correct and reading nothing.

**The wrapper had been renamed onto another component.** On 26 August, closing a collision found by `D-101`, the bare string `class="wf-pf"` was replaced with `class="wf-fpair"`. **That string existed on two owners**, node `1.2`'s key and value pairs and this page's grid, and the replace hit both. This page inherited the pair's rules, `display: flex; flex-direction: column; gap: 2px`.

| | The daily card | The messages | The record |
|---|---|---|---|
| Renamed, at 1440 | x 464, **952 wide** | x 464, 952 wide, below it | x 464, 952 wide, below that |
| Restored, at 1440 | x 464, **388 wide** | **x 892, 524 wide, on the same row** | x 464, 388 wide, under the daily |

**And the three sections sat two pixels apart.** The page ran 3517px and now runs 3174px. **At 360 nothing moved and nothing should:** one column in the DOM order this node fixes, what changes today first and what never changes last.

**A second class was missing.** The messages section carried `wf-msg` and `wf-pf-g` and never `wf-pf-msg`, so it had no area to be placed in. **A correct wrapper alone would still have failed**, which is why the repair is two edits.

**The instrument this earns, recorded here because this node paid for it.** A wrong side rename leaves exactly one trace, a rule nothing reads, and the collision scan cannot see it because after the rename there is one name and one rule. **The detector is the opposite scan: every class defined in the stylesheet and used by no markup and no renderer.** **It returns 64, run after both of today's repairs**, and the two live defects would have made it 66: a grep for each returned the rule and no consumer, which is what the scan looks for. **The 64 that remain are carried as a measured debt.**

**Still not decided, and it is the founder's:** whether the daily card should be the compact horizontal band the baseline draws rather than the column of a ring, two figures, a control and a note. **The two column layout was the whole of the ask.**

---

## 0. What this page holds, and the test every row had to pass

**The test:** is this a fact the product already holds, or a control that already exists elsewhere on the map. **Nothing else was allowed on**, per the orphan rule above.

| # | Block | What it holds | Where it already exists | First screen at 360 |
|---|---|---|---|---|
| **1** | **The identity band** | Avatar, display name, and the moment the account was created | The avatar and the name are on `0.1`'s account control and in `0.8`'s tile hover. The creation moment is a fact of the account | Yes |
| **2** | **The Steam origin** | Which Steam account this was made from, and that sign in is Steam and nothing else | `2.4` row `B6`: no password anywhere outside Steam OpenID, and no profile changes requested | Yes |
| **3** | **Your account id** | The identifier support and an appeal refer to | `0.10` section 3, whose appeal form carries the decision and the account | Yes |
| **4** | **What a stranger can see** | One statement of what a stranger can see today, and what they cannot, **and its main action opens `7.3` as the owner reads it**, `player-owner.html` | `7.1` block 6, `D-69`, and `7.3` since `D-90` | Partly |
| ~~**5**~~ | ~~**Routes**~~ | ~~Settings `5.11`, My items `5.1`, History `5.9`~~ | **Deleted 23 August 2026 by `D-90`.** The account band at the top of this same page already renders a tab strip carrying exactly those three destinations, `D-84`. **Two carriers for one set of destinations, ten pixels of scrolling apart** | Gone |
| **6** | Footer, `0.2` | Unchanged | `0.2` | No |

**Block 4 is the only one that is not obviously a fact, and it is the one this page is worth having for.** `D-69` left the public profile `[?]` with two of our own decisions against each other: `0.8` gives the feed's avatar a destination and `7.1` block 6 refuses an owner profile outright, on the ground that it would rebuild the trophy shelf that node was created to replace. **A person cannot be told what is public about them by a product that has not decided**, so block 4 stated exactly what was true at the time: a shared result carries the display name and the avatar, ~~and there is no page a stranger can reach that lists what this account has won~~.

**The day arrived on 23 August 2026 and the block is rewritten, as this paragraph said it would be.** `D-90` built `7.3`, so the third row above is now false and is corrected: **there is a page a stranger can reach that lists what this account has won, it exists for every account, ~~and it cannot be turned off~~.** **Superseded by `D-93`: the person can switch it off, and it is on by default.** The block says what the page carries and routes to the switch in Settings. The row says that, in those terms, because this is the page whose whole job is telling a person what we hold about them.

**And the main action points at it.** "See yourself as a stranger does" opened one of this account's own results while there was nothing else to open. **It opens `7.3` now**, in the owner state, `player-owner.html`, which is the page a stranger reads with a band on top saying so and a route back here. The route to a single result is not lost: it is one card on that page and every other card carries the same route to its own round.

### What this page refuses, and every refusal is the orphan rule doing its job

| Refused | Why |
|---|---|
| **Any counter: cases opened, best drop, days here, level** | The baseline runs three of these and every one reads `N/A`. **A counter is a score**, `0.11` rule 7, and `CLAUDE.md`'s limits rule binds the whole product. **This is the page where a level would be invented**, and it has no parent to invent it for |
| **An avatar upload, a name change, a bio** | Each is a new capability with no row in `cjm-to-be.md`. The avatar and the name come from Steam, `B6`, and a product that lets them diverge from Steam has two names for one person |
| **A public link to this page** | **Still refused, and the reason changed rather than went away.** There is no public form of *this* page: `5.10` is the account's own record and `7.3` is a different surface with a different field set. **`D-90` closed `D-69` and did not merge the two.** What block 4 gains is a route to `7.3`, which is not a public link to `5.10` |
| **The numeric public id** | Sequential, and a stranger can decrement it. Recorded in the baseline walk as a fact and refused here as a pattern |
| **Anything about other accounts** | Friends, followers, comparisons. No parent, and the social jobs are carried by the ticker and by `7.1` |
| **A settings control of any kind** | `5.11` owns settings. **A profile that quietly holds two toggles is settings with a different heading**, and the map already has one place for them |

---

## 1. The two nodes this one is between, and the line that separates them

| Node | What it is | The line |
|---|---|---|
| **`5.10`, this one** | **Who this account is.** Facts, and no control that changes anything | A page a person reads to find out what we hold about them |
| **`5.11` Settings** | **What this account does.** Controls, and its round 1 contents are `[?]` | A page a person opens to change something |

**The line matters because `5.11` cannot be drawn yet and this one can.** `D-36`: settings "has no contents yet... what it holds in round 1 is `[?]` and the node owes that answer before it can be drawn". **If the line is not fixed now, the first thing that happens when settings is answered is that half of it lands here**, because this page has space and no parent to defend.

---

## 2. States

| State | What the page does | Where it is specified |
|---|---|---|
| **Account exists** | ~~The five blocks.~~ The account band, then your daily case, your messages and your public page, `D-87`, `D-90` and `D-130`. This is the only account state the page has of its own | Here, `profile.html` |
| **No messages in either tab** | Added by `D-87`. The messages panel says nothing has been sent and where the channel is switched off; the rest of the page is unchanged. **The state the baseline capture was taken in** | Here, `profile-quiet.html` |
| **Guest** | Never rendered. There is no public form of this page | `0.13`'s transactional zone, and `D-69` |
| **The Steam link is broken or the account is unlinked** | The band renders with the origin marked unreadable, "Name unavailable", and one notice, "Steam cannot be read right now", with two routes, `D-137`. **Never a silent fallback to a generated name**, because a name the product invented is a second name for one person | `B5`, readable failure states. `profile-steam-down.html` |
| **Boundary in force `6.3`** | Unchanged. Reading who you are is never closed by a boundary | `6.1` |
| **Restricted `5.6`** | Unchanged, and the written ground is not repeated here. `5.6` owns it and two renderings of one ground is the defect `0.9` names about the identification block | `5.6`, `0.9` section 2 |

---

## 3. Components

| Component | Where | Variant |
|---|---|---|
| Navigation `0.1` | Shell | Account exists |
| Footer `0.2` | Below | Full |
| Live feed `0.8` | Shell | Full. **This node refuses nothing** |
| Toasts `0.5` | `aria-live` | Never the only place a state is announced |

**No new component, and that is a consequence of the orphan rule rather than a coincidence.** A component is a thing with more than one consumer. **An orphan page that produced one would be a capability entering the map through the one door with no lock on it.**

---

## 4. Responsive and accessibility

**Mobile 360, the base.** One column: ~~the identity band, the Steam origin, the account id, what is public, the routes~~ the account band with the name and the id, then your daily case, your messages and your public page, which is the DOM order `D-87` fixed: what changes today first.

~~**Desktop from 900.** The same single column held to a readable measure. **Nothing here becomes two columns**, because five short blocks in two columns is a dashboard, and this page is a record.~~ **Amended by `D-87`:** two columns from 1000, one column below it. A list that grows, beside a short record, is a reading surface.

**Amended again 23 August 2026 by `D-90`: the messages list is bounded, and only where the two columns exist.** At 1000 and up this page is two columns: the daily card and the record on the left, the messages on the right. The left column ends and the right one keeps going, so **an account with twenty messages made a profile page twenty messages long**, with a column of nothing beside the bottom half of it. **The list scrolls inside itself at that width.**

**Below 1000 it does not, and that is the whole of the rule rather than an omission.** The columns are stacked there, so there is no mismatch to fix, and **a nested scroll region on a touch screen traps the page's own scroll**: a finger that starts inside the list scrolls the list to its end instead of scrolling the page. That would be trading a real defect for a tidy one.

- **The avatar is decorative and its accessible name is empty**, because the display name is beside it as text. An avatar with the name repeated into its alt text is the name announced twice.
- **The account id is monospace, copyable, and never an image.** Same rule as the round hash and the ticket id: it exists to be pasted into a message to us.
- **Every target at least 44 by 44 CSS pixels.**
- **Nothing on this page is an image of text.**

---

## 5. SEO block A to E

**A. Meta.** `robots: noindex, follow`, canonical self. No OG or Twitter card: **an unfurl preview of a person's own account page is a card that should never be generated**, and the same sentence is in `4.1` for the same reason. One language, no `hreflang`.

**B. Headings.** One H1, Profile. ~~H2s in block order: the Steam origin, your account id, what is public about you.~~ **H2s in block order, as rendered:** Your daily case; Your messages, with the open tab's name as an H3 inside it; Your public page. On `profile-steam-down.html` the notice "Steam cannot be read right now" is an H2 between the messages and the public page. The account id has no heading: it is in the band since `D-130` removed "Who this account is".

**C. SEO text.** None, `noindex`.

**D. Structured data.** None. **Explicitly not `Person` and not `ProfilePage`:** `0.13` section 7 assigns the schema and ~~it has no row for this node~~ **its register row for this node, since `D-150`, assigns none, struck in round 16 by `D-158`**, and a node that adds a type its register did not assign has done the thing the register exists to stop. `0.9` refused `FAQPage` on the same reasoning.

**E. Checklist.** One H1. `noindex` as a meta tag, never a `robots.txt` disallow. The account id is crawlable text. No horizontal scroll at 360. **No colour-only state anywhere**, which here is the broken Steam link.

---

## The pages that draw this node, and the registry is where the list comes from

**Added 2 September 2026 by `D-122`.** Founder: actualise every IA node against the wireframes. **The check could not be written, because nothing joined a node to the screens that draw it except prose.** This table is that join, taken from `/_nav.js`, which is the one registry every page in the project already renders from.

**It is a contract, not a listing.** A page in the registry with no row here is a state nobody specified. A row here with no page is a specification nobody drew.

| Page | What it draws | Node |
|---|---|---|
| `profile.html` | The daily entry, the messages, the record | `5.10` |
| `profile-quiet.html` | Nothing to read | `5.10` |
| `profile-steam-down.html` | Steam unreadable | `5.10` |

---

## 6. What this node does not decide

| Open item | What is missing | Owner |
|---|---|---|
| ~~**Whether a public profile exists at all**~~ | **Closed 23 August 2026 by `D-90`.** It exists: node `7.3`, built over `7.1` block 6's refusal, which is kept with its reason. **Block 4 was rewritten the day the answer was taken, exactly as this row said it would be.** What replaces this row is narrower and it is not this node's: **whether an account can hide `7.3`.** ~~There is no toggle and there will not be one until it is decided, `D-58`, so both `7.3` and this page render the absence as a sentence~~ **Closed 24 August 2026 by `D-93`: yes, default visible.** The switch is on `5.11`, and this page's "Your public page" block routes to it | Closed, both halves |
| **Whether a person can change their display name here** | Refused above as a new capability with no row. **If the answer is that they can, it is a backlog row first and a block second**, not the other way round | Founder, then `cjm-to-be.md` |
| **The three register rows** | `0.13` has none for `5.9`, `5.10` or `5.11`. Shape in `history.md` section 8 | Node `0.13` |
| **Whether this page survives its own orphan status** | **The honest question, asked here rather than left implicit.** It has no parent, it holds five facts, and three of them are one line each. `D-36` put it on the map because the founder said it would exist. **If it is cut, the account menu loses a row and the rule that put it there applies again in the other direction** | Founder |
| **What the account id looks like** | Not the baseline's sequential number, section 0. Beyond that it is `[?]` and it is a production decision with a privacy face | Production, then counsel |

**And what belongs elsewhere.** Controls: `5.11`. The items: `5.1`. The rolls: `5.9`. The public form of one round: `7.1`. Identity verification: `2.7`, and it is `LATER`. The words: stage 05.

## Updated after publication, 19 October 2026. Words by stage 05

**Why.** Stage 05 step 7 rewrote this screen's words by `voice/docs/voice.md`. Interface strings are owned by `voice/docs/microcopy.md`, and the rows named below carry them there; SEO lines stay owned by this node and block C holds the aligned line. Where an earlier section quotes the text in the Was column, it is the text before stage 05.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Its own voice, the foundation of ours by `D-166`, `research/docs/baseline.md` section 11 | **That voice, and every block, state and requirement of this node** | **The words in the table below**, each by the `voice.md` rule named on its row |

| Row | Was | Now | Rule |
|---|---|---|---|
| `5.10-12` | Your public page | Your public profile | Glossary N3: public profile for what others see; matches the Settings switch 'Public profile' |

**Updated 23 December 2026, `D-327`:** the daily case says what was wagered since 00:00 UTC and nothing of a next tier; Delete all messages asks once more.
