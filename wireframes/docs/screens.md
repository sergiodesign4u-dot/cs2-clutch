# Stage 04, step 1. Screen inventory, the state matrix, and the etalon

**What this file is.** The list of every screen the grey prototype has to hold, every state each one owes, and the one screen that sets the standard. **It invents nothing.** Every row comes from `ia/docs/sitemap.md`, the node spec of that screen in `ia/docs/pages/`, and `ia/docs/flows.md`. A screen or a state that appears here for the first time would be an IA defect, and there is none: this file is a projection, not a decision.

**Where it gets a visible place.** Step 3 renders this matrix live inside `wireframes/overview.html`, section "Coverage". Until that step exists, this file is the source and the page is owed.

**Derived on 18 August 2026**, from the map as `D-24`, `D-25` and `D-26` left it: 65 nodes, 49 MVP, `2.3` dissolved, `2.7` with `2.8` and `2.9` parked as `LATER`.

---

## 1. What becomes a screen, and what does not

The map holds 26 file-level nodes and **not all of them are screens.** The rule is the map's own and it is applied here rather than re-derived.

| Kind | Nodes | Drawn at stage 04? |
|---|---|---|
| **Register** | `0.11` published numbers, `0.12` markets, `0.13` SEO | **No.** `sitemap.md`: a register is read by several nodes and drawn by none. **The nodes that read them are drawn** |
| **Global element** | `0.1` navigation, `0.2` footer | **Not as their own screen.** They render inside every screen, from `wireframes/_nav.js`, once |
| **Component** | `0.5` toasts, `0.6` skin card, `0.7` case tile, `0.8` ticker, `0.14` round proof | **Not as their own screen.** They render inside the screens that use them, and the etalon is where each one is built first |
| **Page, dialog, state** | everything else | **Yes, one page per node**, because the prototype navigates between states |
| **`LATER`** | `2.7`, `2.8`, `2.9` identity, and cluster 8 | **No.** Parked by `D-26`, kept on the map |

**So the count that matters is not 26.** It is **35 numbered MVP nodes in clusters 1 to 7, plus 4 surfaces from cluster 0**, and that is the floor before the internal states each spec declares on top.

---

## 2. The matrix, screen by state

~~**One page per row.**~~ **Since round 15 a row is a map code, and it names each page `wireframes/_nav.js` registers for it**, and a state the registry holds under a parent node is listed in that parent's row or in the row of the map code it draws. Job column is the job or barrier the node names as its parent, shortened. Flow column is where `flows.md` puts it. **A row marked `unnumbered` is a state its own spec declares and the map does not number**, so it gets a page here and no code: inventing a map code at stage 04 would be the defect this file exists to avoid.

### Cluster 8, new ways to play, after round 1

Added 30 December 2026 by `D-366`: a new mode brings its own grey pages, and the table under this one stays as stage 04 left it.

| Node | Screen or state | Job or parent | In the flow |
|---|---|---|---|
| `8.3` | Upgrade, fourteen pages: **guest**, **nothing chosen**, **ready**, **nothing held**, **no item fits**, **a limit in force**, **withdrawals paused**, **one value cannot be read**, **no value can be read**, **a value moved**, **the wanted item sold out**, **it hit**, **it missed**, **interrupted**. Five joints: the outcome of a case, My items, History, the verifier, the public result | Related Job 4 | Flow 7. Drawn by `wireframes/_upgrade.js` |

### Cluster 0, the shell surfaces that are screens

| Node | Screen or state | Job or parent | In the flow |
|---|---|---|---|
| `0.3` | System pages: **404 external arrival**, **404 internal referrer**, **404 on a retired case slug**, **500, carriers render**, **500, carriers cannot**, **503 planned**, **503 unplanned** | ~~Six states~~ **Seven pages since `D-79` drew the 500 twice**, one template. `B5`, and the withdrawal clock for the 503 | Off-flow, reachable from any wrong address |
| `0.4` | Cookie consent: **pending**, **layer 2, nothing chosen**, **accepted**, **rejected**, **partial**, **changed later**, **consent expired**, **storage unavailable**. Eight pages | Compliance constraint. Fires on arrival, so it lands on `1.0` | Layer over the first screen |
| `0.9` | Legal and policy: **current**, **changed since you last agreed**, **guest never agreed**, **superseded version**, **not yet published** | Compliance constraint, four documents on one template | Footer routes |
| `0.10` | Support and contact: **entry**, **appeal a decision**, its own page since `D-82`, **appeal submitted**, **waiting with attribution**, **appeal answered**, **upheld**, **refused**, **deadline missed**, **no dispute to appeal**, **ticket id not found**. Ten pages | `B8-3`, row `G4` | Footer routes, and the exit from `5.6` |

### Cluster 1, decide whether this place is real

| Node | Screen or state | Job or parent | In the flow |
|---|---|---|---|
| **`1.0`** | **Home, guest** | `B1-1`, Main Job, Related Job 1 | **Entry. Tap 1 of the main job** |
| `1.1` | Home, account exists | Same page, account state; ~~state-dependent strip~~ no strip since `D-169` | After sign in |
| `1.2` | Provably fair, public, with the verifier: **default, verifier idle**, **prefilled, nothing computed**, **checked and matched**, **proof not available yet** | Design principle 1 as limited by `D-14`, Core Job 1 | From `1.0` B7 and from `3.6` |
| `1.3` | Verifier, malformed round | Names which part is missing | Inside `1.2` |
| `1.4` | Verifier, our own proof failed | A report route and an incident with a deadline | Inside `1.2` |

### Cluster 2, get through the door

| Node | Screen or state | Job or parent | In the flow |
|---|---|---|---|
| `2.1` | **Geo gate**: **checking the market**, **staged market, one limit**, **not launched, the default**, **detection unavailable** | `D-23`, the allowlist closed by default | Fires at first case interaction |
| `2.2` | Geo blocked, **blocked, with the ground**, registered as a state of `2.1`, `gate-blocked.html` | Legal ground cited | **Dead end by design** |
| **`2.4`** | **Sign in, consent not given**, drawn twice: **the dialog, over the case screen**, and **cold arrival at /signin** | `B6`, `B3-2`, and the consent gate `D-26` added | **Tap 2 of the main job** |
| `2.4`, unnumbered | Sign in, **one of two given** | `D-26`. The control names which declaration is missing | Inside `2.4` |
| `2.4`, unnumbered | Sign in, **press refused, nothing declared**, the refusal beside the live control, `D-58` | `D-26`. The press names both missing declarations | Inside `2.4` |
| `2.4`, unnumbered | Sign in, **consent given** | `D-26`. The provider control becomes available | Inside `2.4` |
| `2.5` | Steam refused | `B5`, a readable failure rather than a code | Back into `2.4` |
| `2.6` | Steam unavailable | Reading the product stays open | Into `3.3` |

### Cluster 3, choose what to open and open it

| Node | Screen or state | Job or parent | In the flow |
|---|---|---|---|
| `3.1` | Case catalogue: **guest, unfiltered**, **account**, **filter drawer open**, **filtered**, **loading**, **degraded** | Main Job, `D-20` puts it off the main path | "All cases" from `1.0` |
| `3.2` | Catalogue, nothing matches | Node `3.2` itself, which needs a route out. **It read `D1`, the shelf is legibly empty rather than silently short, until 21 August 2026**, `D-60` | Inside `3.1` |
| **`3.3`** | **Case screen, phase 1, choosing**, and its registered states: **signed in, funded**, **two chosen, stage at rest**, **five chosen, stage at rest**, **`D-B` negative, no counter**, **values degraded**. Three and four chosen render on the five pages under `?n=`, `D-144`, and are not pages of their own | Main Job, `D2`, `D3`, `D4` | **The screen the main job is decided on** |
| ~~`3.4`~~ | ~~Item at zero free units~~ | ~~`D1`, `B8-1`~~ **Dissolved 21 August 2026, `D-60`** | |
| **`3.5`** | **Case screen, phase 2, the open**, with **the open, 2 rolls** and **the open, 5 rolls** | `E1`, `E4`, design principle 2 | **Tap 3 of the main job** |
| **`3.6`** | **Case screen, phase 3, the outcome**, with **the outcome, 2 items** and **the outcome, 5 items** | `F1`, `F2`, `F4`, `E3` | The end of the main job |
| `3.7` | Interrupted reveal | `E1`. The roll settled before the animation | Out of `3.5` |

### Cluster 4, put money in

| Node | Screen or state | Job or parent | In the flow |
|---|---|---|---|
| `4.1` | Deposit: **the dialog, over the case screen**, **cold arrival at /deposit**, **card and wallets**, **crypto**, **crypto, no address yet**, **gift cards**, **CS2 skins** | `C1`, `C2`, `C3`, `C4` | From the money control, and from `3.3` with no balance |
| `4.2` | Deposit limit reached this period | `C2`, the deposit limit, `D-103` | Inside `4.1` |
| `4.3` | Deposit limit raise pending 24 hours | `C2`. The old limit holds | Inside `4.1` |
| `4.4` | Crediting, with a named timer | `C3` | After the deposit |
| `4.5` | Payment declined | `B4-3`. Ceiling and threshold preserved | Inside `4.1` |

### Cluster 5, take out what I earned

| Node | Screen or state | Job or parent | In the flow |
|---|---|---|---|
| `5.1` | Account and inventory: **items held**, **values degraded**, **cash out, the layer** | Related Job 5, `F2`, `G5` | From the shell |
| `5.2` | Inventory empty | Where every new account starts | Inside `5.1` |
| `5.3` | Withdrawal, with the public clock: **before the request**, **requested, the clock running**, **several items at once** | `B8-2`, `G1`, `G2`, `G6` | From `5.1` |
| `5.4` | Not eligible, limit stated before entry | `G5` | Inside `5.3` |
| `5.5` | Steam degraded | `G2`, the health probe | Inside `5.3` |
| `5.6` | Account restricted, notice and appeal | `B8-3`, `G4` | Into `0.10` |
| `5.7` | Restriction upheld | The ground stays on the record | **Dead end by design** |
| `5.8` | Trade offer expired | Resend from the same record | Inside `5.3` |
| `5.9` | Roll history, and its ledgers: items, deposits, withdrawals, cash out, with their states. **Sixteen pages:** every roll, items, items none yet, no rolls yet, nothing to check (`D-C` is no), a proof that does not match, deposits, deposits none yet, withdrawals, withdrawals none yet, withdrawals past our ceiling, cash out four statuses, cash out none yet, an open that did not finish, deposits with a boundary in force, withdrawals with the account restricted. **Row added in round 14, `D-136`**: the node arrived by `D-36` after this matrix was written | Core Job 1 afterwards, `F3` | From the account menu |
| `5.10` | Profile: the daily case, messages, the public shelf, then **nothing to read** and **Steam unreadable**. **Added in round 14** | No parent in the three legal classes, printed on the map | From the account menu |
| `5.11` | Settings: **the trade URL is set**, **trade URL not set**, **saved value refused**, **no Steam account linked**. **Added in round 14** | `G5`, the trade URL, and the switches `D-86` carries | From the account menu |

### Clusters 6 and 7

| Node | Screen or state | Job or parent | In the flow |
|---|---|---|---|
| `6.1` | Responsible play: **no boundary in force**, **guest, no account**, and **self excluded** | **No job. The compliance constraint, quoted** | From ~~the rail and~~ the footer and the account menu, off the rail since `D-29` |
| `6.2` | Self exclusion confirmation | An explicit confirmation with the period named | Inside `6.1` |
| `6.3` | Boundary in force | The boundary holds without being a thing to engage with | Across `4.1`, `3.3`, `5.3` |
| `7.1` | Public result: **stranger, no account**, **the owner**, **recomputed, matched**, **recomputed, mismatched**, **proof not available** | `F4`, and the shared object `D-20` created | From `0.8` and from a share |
| `7.2` | Result gone or private | Routed into `1.2` | Inside `7.1` |
| `7.3` | Public profile: **a stranger reading it**, **the owner reading their own**, **nothing won yet**, **no page to show**, **hidden, the owner looking at it**. **Added in round 14**, the node `D-90` created | `F4`'s shared object, and every card a route to its own round | From `7.1`'s name and from `0.8` |

### The count

| Group | Pages |
|---|---|
| Cluster 0 surfaces, with their internal states | **26** |
| Clusters 1 to 7, numbered MVP nodes | **35** |
| Sign-in consent states the spec adds and the map does not number | **2** |
| **Floor for the prototype** | **63 pages** |
| **Registered since round 15**, `wireframes/_nav.js` | **133 pages**, 30 of them in cluster 0 at round 15 |

**Sixty three is a floor and not an estimate, and the live list has since passed it.** `wireframes/_nav.js` is that list and every count the prototype prints is computed from it. The floor stays here as what the matrix produced on 18 August 2026. Internal states that a spec declares without numbering, catalogue's guest, account, loading, filtered and degraded among them, are drawn where the node says they change the screen. **The number goes up at step 6, never down**, and a state that is not in this matrix does not get drawn.

---

## 3. The etalon: `1.0` Home

**Chosen: `1.0` Home, guest.** The pack asks for the workhorse with maximum reuse rather than the first screen of the flow. Here they are the same screen, and that is a coincidence worth naming rather than leaning on.

**Why it, on four grounds.**

1. **It carries the most distinct component kinds of any screen in the product:** the shell `0.1`, the footer `0.2`, the ticker `0.8`, a grid of `0.7` tiles, one `0.6` skin card in the worked example, and the figure-block anatomy from `0.11` applied to six different figures. **Building it builds most of the kit.**
2. **It is the densest surface.** Ten blocks, two account states, and the tightest 360px budget in the product, where the ticker, the banner and the H1 all compete for the first screen. **A grey contract that survives Home survives everything.**
3. **Its unknowns render rather than block.** The risk band and the daily countdown both have a specified "not available" rendering. **Nothing on Home depends on an answer that could delete a whole block.**
4. **It is where the last three decisions landed.** `D-24` rebuilt the tile it renders, `D-25` put a banner above its H1 and a ladder under its grid. **Seeing those in a live screen is the fastest correction loop available.**

**The strategic dimension, named at the stage close on 29 September 2026.** `research/docs/benchmark.md`'s dimension, the reveal moment, chosen by the founder on 5 August 2026, is expressed by one element: **the case screen's stage, `.wf-stage-frame`, one size through every phase, `D-48`**, so the artwork at rest, the reel and the outcome are one region changing what it holds. It was built and never linked to the dimension here.

**Rejected, and why each one loses.**

| Candidate | Why it was considered | Why not |
|---|---|---|
| **`3.3` case screen** | The main job is decided on it, it holds four state nodes, and it renders `0.14` which Home does not | **`D-C` is unanswered.** If the internal check returns negative, row `D3`, the observed rate counter, leaves this screen entirely. **An etalon whose block set is conditional sets a standard that may be withdrawn.** It becomes screen 2 the moment `D-C` lands |
| **`5.1` account and inventory** | Renders `0.6` many times, which is the component with the most fields | One component repeated is not maximum reuse. And it is behind sign in, so the prototype cannot start there |
| **`3.1` catalogue** | A grid of `0.7`, plus filters and an empty result | A thinner version of Home's grid with none of Home's argument blocks |

---

## 4. The first flow to assemble

**The main job, end to end, five screens:**

`1.0` Home → `3.3` Case screen, phase 1 → `2.4` Sign in with the consent gate → `3.5` Phase 2, the open → `3.6` Phase 3, the outcome

**Why this one and not a shorter one.** `CLAUDE.md` fixes the main flow and this is it, with sign in in the place `D-26` put it. **It crosses three clusters, it ends on the product's emotional peak, and it is the only flow in the product where every screen is load-bearing.** It also forces the two hardest problems early: the reveal, which has no baseline reference at all, and the consent gate, which is two days old.

**The branch this flow does not take, and it is drawn at step 7 rather than step 6:** `2.1` the geo gate fires at first case interaction, so it sits between Home and the case screen for a person whose market has no row. It is a dialog over `3.3`, not a sixth screen in the line.

---

## 5. The eight holes this matrix carries, and where each one bites

**Named at the stage 04 input gate on 18 August 2026 and accepted by the founder.** None is filled with a median. Each renders as the "not available" state its own node already specifies.

| Hole | Where it bites | How it renders until answered |
|---|---|---|
| **`D-C`, the internal check on live data** | `3.3`, `0.11`. **Structural: it decides whether row `D3` exists** | **Not rendered as a hole. It is why `3.3` is not the etalon**, and it is due before step 6 draws it |
| **Withdrawal: delivery or purchase** | `5.3`, and the outcome screen `3.6` | **Drawn against option B**, what you win is what you receive, which is what the node was written against. Option A adds a block to `3.6` and a table to `5.3` |
| **Risk band thresholds** | `0.7` on `1.0`, `3.1`, `3.3` | The band prints **"not available"** in its slot. `0.7` state 6 |
| **Daily reset and tier wager** | `1.0` block B5 | The ladder renders, **the countdown does not**. `1.0` section 2.5 rule 4 |
| **Deposit crediting window `C3`** | `4.1`, and state `4.4` | The named timer renders **without a value**, which is the state `0.11` rule 3 requires |
| **Withdrawal ceilings, p90 window, appeal deadline** | `5.3`, `5.4` to `5.8`, `0.10` | Three figures print as missing, never as zero |
| **Starter credit `I1` and threshold `C4`** | `1.0` B9, `2.4`, `4.1`, `5.3` | The offer renders with its bound stated and the number missing |
| **Featured grid size and selection rule, `D-D`** | `1.0` B4, `3.1` | **The etalon draws four tiles** and says so here, so the number is a decision on this page rather than an accident in the markup |

---

## 6. What step 1 does not decide

| Open item | Owner |
|---|---|
| The grey conventions themselves: semantics, naming, the state contract, the viewport rule | **Step 2**, `conventions.md` |
| Which of the three candidates leads the hero on `1.0` | Founder, then stages 06 and 07. **Structure is unaffected: the hero is one unit either way** |
| How many screens the fanout at step 8 takes per subagent | Step 8, with the conflict-free contract |
| Whether `0.4` cookie consent is drawn as six pages or as two with four variants | **Step 5**, when the etalon's own states are built and the layer contract is set |

---

## 7. Three open items handed to this stage, answered at the etalon

**All three were handed here by name.** They are answered on `1.0` because that is the screen that renders them first, and the answer is measured rather than preferred.

| Open item | Owner named in the node | The answer, and what measured it |
|---|---|---|
| **Whether the ticker tile carries the item image**, `0.8` section 6 | Stage 04, "whether artwork is legible at 92px is a drawing question rather than a field question" | **It carries one.** The strip is read at a glance rather than read, `baseline.md` section 3 runs artwork at exactly 92 by 120 and it is legible there, and four text fields alone at 92px read as a list rather than as a feed |
| **The minimum tile count**, `0.8` rule 5.2 and section 6 | Stage 04, "from the drawn width" | **Eight.** One row at 360px holds 3.9 tiles of 92px, so a loop needs two screenfuls before it can run without a visible gap. Below eight the strip is a static row and says so. The etalon draws twelve, which is the first count that still reads as a feed at 1440px |
| **The ambient sound control at 360px**, `0.1` section 6, cell left `[?]` | Stage 04 drew it; the parent is still the founder's, `0.1` section 9 | **It leaves the header below 900px.** `0.1` section 9 fixes the mobile header at one row, and menu plus two figures plus deposit plus avatar plus sound does not fit 360px. The baseline makes the same cut at 390px. Audio during the reveal belongs to `3.5`, on the screen where the sound plays. **This does not give the control a parent**, and if the founder rules it out it leaves the header at every width: one deletion, not a redraw |

**And one thing this stage measured against its own node rather than answering.** `home.md` section 1.2 sets the H1 target at 360px: it has to begin above the fold, which the same section measures at 584px once the fixed bottom bar takes its 56px. **The H1 begins at 420px.** The banner and the ticker together spend 294px of the 420, which is the budget `D-25` said it would spend.

---

## 8. Two founder decisions taken during step 5, and what still carries the old rule

**`D-27`, the row of four ways to play.** Drawn on `1.0` and `1.1` as block B4, one live card and three reading "Not launched yet". Node `1.0` took it in the same step: the block table, section 2.3a, the order argument, the fold note, the adaptive table and the SEO heading table, with B4 to B10 renumbered to B5 to B11 on both the markdown and the page.

**`D-28`, the coin.** Row `C1` is reversed and the cost is printed in the decision record. What the wireframes now render:

| Where | What it says |
|---|---|
| The header's two figures, the tile entry cost, the daily wager figure, the item value, the entry cost and the expected value | **coins** |
| Beside the entry cost in B7 | **The peg, as its missing state.** "Peg not available: what one coin is worth in real money is not published yet". `D-28` ships on the condition that the peg is printed wherever money is spent, and a wireframe that hid the condition would hide the whole cost |
| The Steam market price in B7 | **Still EUR, and marked as not comparable.** It is Steam's price, not ours. `D-28` names this consequence in its own table: `A1`'s comparison is no longer one unit against itself |
| The withdrawal times, the tested RTP, the expected return | **Unchanged.** Time is time and a ratio is a ratio, `A4`, `G3`, `D4` |

**Propagation, closed on 19 August 2026 in the same session.** `CLAUDE.md`, row `C1` and every node that states the unit were rewritten with their pages: `0.11`, `0.7`, `0.1`, `1.0`, `3.1`, `3.3`, `4.1`, `5.1`, plus `sitemap.md`, `blocks.md`, `flows.md` and the concept map. **`0.11` gained rule 10**, so the peg is a rule of the register rather than a sentence in a decision record, and every node that spends money now points at it instead of restating it.

**Three kinds of file were deliberately left alone.** `baseline.md`, `baseline-account.md`, `competitors.md` and `research.md` **record what was walked**. `D-21` and `D-25` carry a **superseded** marker rather than new wording, because a decision record says what was decided then. And the critique entries that quote `C1`'s old name are records of a namespace collision, where the old string is the evidence.

**One node was checked and needed nothing: `0.2`.** Its statistics strip carries a count, two times and a ratio, and `D-28` turns none of those into coins.

---

## 9. `D-29`, the rail

**Decided on 19 August 2026 after the founder read the drawn rail beside the live product.** The rail is the ways-to-play carrier and round 1 ships one way to play, so it holds **Cases**, plus **My items** once an account exists.

| What the rail holds now | Where it went |
|---|---|
| **Logo slot**, saying `Logo`, no wordmark beside it | The mark is stage 06's asset and the name is part of it |
| **Cases**, plus **My items** with an account | Unchanged |
| **Provably fair** | The footer's **Play** column, which already held it |
| **Responsible play** | The footer's **Play responsibly** column, which already held it |
| **Sound, language, social** | **The foot of the rail**, as the baseline runs them. The sound control leaves the header, which is what finally clears the one-row rule at 360px |

**The language is not a switcher.** One language is locked in `CLAUDE.md`, so it states `EN` and carries no menu: a picker with one option is a dead control. It becomes one when a second language ships.

**One cost is a rule violation and it is drawn, not hidden.** The mobile bar is now Home plus Cases, two before an account, and `0.1` quotes Material's floor of three. `D-22`'s justification was that the bar cleared it exactly. **That justification is void and `D-29` prints it instead of reinterpreting the quote.** The bar is drawn as it stands; whether it is retired, which the baseline would support since it has no bar at all, is not decided.

**Measured after the change, both states at 360px:** the header holds at one row and 61px, and nothing overflows with the drawer open or closed.

---

## 10. The quality pass on `1.0`, 19 August 2026

**Run as an instrumented sweep rather than by eye:** heading outline, landmarks, controls without an accessible name, links without a destination, duplicate ids, and the measured height of every block. Six findings, and the first one was invisible on this page and wrong on every page.

| Finding | Why it is a defect | Fix |
|---|---|---|
| **The footer spent four `H2`s** on its column labels | Node `1.0` section 8B makes the H2 list the block order and the check mechanical: read the block order, read the H2 list, they match or the node is wrong. **Four headings injected by a global break that check on every screen in the product**, not on the one where it was noticed | The labels are text. Each column's name is already carried by its own `<nav aria-label>`, which is what a screen reader announces anyway |
| **Two placeholder treatments** | Half the reserved areas were an outline on the page background, half an outline on a surface, which reads as two kinds of missing thing. It is one kind. **Stage 07 extracts components from these files, so two treatments here become two components there** | One rule, applied to all ten placeholder classes |
| **`A5` was two figures in an empty column** | The node calls it "the institutional trust unit" and DANGER 1's locked implication is a hybrid hero, the badge **in the same unit**. Two figures floating is not a unit | It is a bordered unit inside the hero |
| **The SEO block was the tallest on the page**, 555px | It is the lowest-priority block on the page and it was the largest. `0.13` makes it the structural SEO layer, not the page's case | Two columns from 900px, **357px**. Multi-column rather than grid: a grid pairs a heading with the paragraph beside it and breaks the one thing prose depends on |
| **The daily control was a link carrying `aria-disabled`** | A link with `aria-disabled` still navigates when clicked. A control that cannot act is a disabled control | A real `<button disabled>` |
| **A drawn track nobody could see** | The ladder's rule ran behind tier markers that carry a surface of their own. **Something drawn that renders invisible is a defect, not decoration** | Removed. Five equal cells are what make it a ladder |

**And one thing the node asked for that no tile carried:** the daily marker. `0.7` field 6 makes it a marker shown only where it applies, and every tile in the grid was silent. One tile carried it from that step, which is also what proved the marker and the stock marker did not collide. **Both markers left the tile on 21 August 2026**, `D-60` and `D-61`, and the tile is four fields and one control in every state.

**Measured after the pass.** Desktop page height 4,326 to 4,123. At 360px the H1 begins at 500 against a fold of 584. No horizontal overflow at either width, in either account state, with the drawer open or closed. One `H1`, and the `H2` list matches the block order on both states.

---

## 11. The two-instrument audit of `1.0`, 19 August 2026

**Run because the founder asked for one more pass over Home.** Claude took the browser side, measured at 1440 and 360 in both account states. Codex ran read only over `index.html`, `index-account.html`, `_wf.css` and `_nav.js` against the nodes that own them, with the falsifiable classes named in its brief: a rule a node states and the code contradicts, a state the node specifies with no code, a value drifted from its token, an orphan, a broken link, a fact with no source. **Twelve findings came back, every one was re-read in the file before it was touched, nine were confirmed and three are withdrawn with their reasons kept.**

| # | Finding | Found by | Status and what changed |
|---|---|---|---|
| 1 | **The rail toggle rendered under the header** | Founder, with a screenshot | Confirmed. `position: sticky` opens a stacking context, so the toggle's `z-index: 31` resolved inside the rail while the rail itself sat at `auto`: the header's 30 covered a control `0.1` section 1 puts on the seam on purpose. The rail carries the number now |
| 2 | **`A5` rendered twice on `1.1`**, once in the hero and once below the grid | Codex | Confirmed. The comment above the second one said "the same unit, not a second one" while the code drew both. `home.md` section 4.1 says the unit **moves**. Removed from the hero |
| 3 | **The guest daily block showed progress and a wager figure** | Codex | Confirmed, and the worst of the twelve. Section 4.1: "the ladder renders as a description of what exists, with no progress and no wager figure, because a guest has none. The control routes to `2.4`". It shipped as `0.00 of 5.00`, Silver marked reached and a disabled control, which is the account render with its numbers zeroed. **A zero is not the guest state, it is a claim that this person has wagered nothing**, which `0.11` rule 3 refuses |
| 4 | **`1.1` had replaced B10 with a second withdrawal-threshold block** | Claude | Confirmed. Same missing figure twice on one page, `I1` dropped from the account render, nothing in `decisions.md`. Put back to the matrix, and **the product question it was silently answering is now an open item on the node** |
| 5 | **The Trustpilot score was hardcoded at `4.3 of 5`** | Codex | Confirmed. `0.11` group B: "Live or not at all. A hardcoded score is a fabricated review claim", and whether we have a score at all is an open item on the node. It renders as the missing state, like the auditor beside it |
| 6 | **The favourite control was a 28px target** | Codex | Confirmed. `0.7` section 6 asks for "a target no smaller than 44px that does not overlap the link's own tap area". A corner mark is a decision about the visible chip, not a licence to shrink the target: the chip is drawn by the button's own `::before` so the target can be 44 while the mark stays small |
| 7 | **The featured grid carried no peg** | Codex | Confirmed. `0.7` section 5.1 puts it "on the grid once", and the first mention of the missing peg was two blocks lower. One line, above the first prices on the page |
| 8 | **Neither money figure in the header was a route** | Codex | Confirmed. `navigation.md` gives balance `4.1` and value of items held `5.1`. Both were `div`s, so the account half of the header was four figures and two buttons of which only the buttons worked |
| 9 | **The footer statistics passed a route and never rendered it** | Codex | Confirmed. The fourth field was in the data from the first version and no line read it. `0.11` rule 1: a route, or it does not ship |
| 10 | **The footer link columns were open lists at every width** | Codex | Confirmed. `0.2` requires three accordions plus the interlinking one, collapsed by default at 360 and **present in the DOM**, each header a `<button>` with `aria-expanded` and `aria-controls`. The links were all there and the control was not, which is the wrong half of the pattern. The compliance lines stay outside every accordion at every width |
| 11 | **The median and p90 carried no window length, and the Steam fee no source** | Codex | Confirmed. `home.md` section 2.8 makes the window part of the claim, and `competitors.md` marks the 15 percent fee `[?]` in the record itself. The window renders as a named hole; **the comparison does not render at all until the fee carries its source and date**, `0.11` rule 9 |
| 12 | **The section head rule collapsed to a 15px stub** | Claude, measured | Confirmed. The description took what it wanted and a long title left a hairline that reads as a rendering fault. The rule has a floor of 96 and the description pays for it |
| 13 | **The state strip was four rows and 227px at 360** | Claude, measured | Confirmed. Section 7 says it is "one row that wraps to two". Two figures share row one, the next step takes row two, and the caption that explained why the balance is repeated came off: **a caption arguing for a duplicate is an admission that the duplicate is not needed** |
| 14 | **The account control ran 8px past the right edge at 360** | Claude, measured | Confirmed. The header row needed 320px inside 297. The header gives back the screen's own gutter and runs edge to edge below 900, which is also how the baseline draws it |
| 15 | **The footer statistics carried our backlog in the product** | Claude | Confirmed. Four figures each carrying a second italic line reading "Conditional on `D-B`", "Slot 2, filled with a figure that has a route", "it needs its own backlog row". Every one of them is already in `footer.md`. **A route is rendered, a process note is not**: the route survives on the one figure that claims to be checkable against something else |

**Withdrawn on verification, kept with their reasons.**

| Finding | Why it does not stand |
|---|---|
| **Links point at pages that do not exist**, `case.html`, `catalogue.html`, `signin.html` and the rest | True and not a defect. The panel prints the built count against the whole list on every screen, both computed from the registry rather than typed. **The figures here were two of 63 when this row was written on 19 August 2026** and they are left as the record of that moment. The routes are the map's, and they resolve as the map is drawn. What would be a defect is a route to a file no node names, and there is none |
| **The ticker does not move, the pause control does nothing, and there is no reduced-motion state** | Motion is not this stage's. `conventions.md` section 7 defers finished UI and the pipeline puts motion later; the control is a real element because section 2 requires real elements, and a reduced-motion state has nothing to reduce until there is motion to reduce |
| **The favourite has no behaviour: no toggle, no count change, no route while signed out** | `conventions.md` section 4: every state is its own page, not a live script. The on state is drawn on a tile of its own. The signed-out press routes to `2.4`, which step 6 builds |

**Measured after.** Guest page 4,123 to 4,167 at 1440, the growth being the peg line and the window marks, both of which are content the nodes asked for. `1.1` at 4,440 with one `A5` instead of two. At 360 the strip is 175px against 227, the header holds one row at 61px with nothing past the edge, all four footer accordions are collapsed with their eight links in the DOM, and the favourite targets measure 44 high. No horizontal overflow on either page at either width.

---

## 12. `3.3` Case screen, phase 1, 19 August 2026

**The second screen, and the first one that is not Home.** Node `3.3` holds three phases and four states; this step draws phase 1, the document a crawler and a first-time reader both see. `3.4` to `3.7` are the next step.

### 12.1 Two contradictions inside the node, found by drawing it

**The heading list and the block order disagreed, and the node's own checklist made that fatal.** Section 15B listed the H2s as drop table, then what this case pays, then published against observed. Section 1 orders the blocks the other way round, pays and the ladder above the table. Checklist item 2 in the same section says "H2s exist in block order, matching block B", so the two could not both be right. **Section 1 wins because it carries an argument and the heading list carried only an order:** putting the summary under the list means the cost of the case is read after its contents, which is design principle 3 failing on layout rather than on content. `case.md` and `ia/case.html` were both corrected before the page was drawn.

**The risk band has no method, not only no thresholds.** `0.11` says the method "reads the same drop table whose chances and values are printed on `3.3`" and marks the thresholds `[?]`. **It never says what the method computes.** This screen renders the one figure that satisfies the stated property, the share of outcomes worth at least the entry cost, and names it a candidate rather than the method. New open item on the node, owner founder.

### 12.2 Every figure on the page is recomputable from the table under it

`case.md` section 5 calls the expected value the strongest row in the register, and the reason is that a reader who distrusts it can derive it without leaving the page. **That is a layout requirement and it is also an arithmetic one, so the drawn table was built to satisfy it rather than filled with plausible numbers.** Checked in the browser against the rendered DOM:

| Printed | Recomputed from the nine rows | Match |
|---|---|---|
| Expected value **11.68 coins** | Sum of chance times value | **11.68** |
| Tested RTP **94.2 %** | Expected value over the 12.40 entry cost | **94.2** |
| Share worth at least the entry cost **37.000 %** | Chances of the six items priced at or above 12.40 | **37.000** |
| **100 000** tickets | Every range added, none overlapping, no gap | **100 000** |
| Chances | Added across all nine items | **100.000 %** |

**The ticket ranges and the percentages say the same thing twice**, which is what section 15C's own copy claims and what makes a result checkable afterwards. Tickets 1 to 37 000 are exactly the outcomes worth at least the entry cost.

**One figure changed on `1.0` to keep this true.** Home's worked example carried the AK-47 Redline at 18.60 coins over tickets 7 300 to 7 420, a range of 121 tickets beside a chance of 3.180 per cent. **A drop table whose ticket ranges contradict its percentages is the defect this product exists to prevent, printed in our own copy.** Home now carries 47.30 coins over tickets 1 to 3 180, which is the same row this screen prints.

### 12.3 What the node asked for that the browser refused

**`position: sticky` cannot do what section 14 describes.** The commit block "becomes sticky once it scrolls out of view and sits directly above the mobile bar". Sticky with `bottom` pins an element while its normal position is still below the threshold: it holds a block you are scrolling down towards and releases it the moment you pass it, and it never drags one down from above. Drawn that way the block simply scrolled off. **The behaviour is a second, condensed carrier**, built by `_nav.js` from the real block and shown by an `IntersectionObserver`. The entry cost and the trigger are on it always, because "it never drops the entry cost to save the height" is the node quoting design principle 3; the sentence explaining what the trigger will ask for has been read by then and is the part that goes. It is `aria-hidden`, because a screen reader meeting the same trigger twice is being told there are two ways to spend and there is one.

**The drop table had to stop being a table at 360.** Section 14: "nothing scrolls sideways: the table wraps into cards rather than becoming a horizontally scrolled grid, with chance and value on the same line so the pairing survives the width". Drawn as a table it needed 445px inside 313 and scrolled inside its own box. Each row is now a card: the item full width, then chance beside value, then the ticket range. **It read "tickets beside free units" until 21 August 2026**, and `D-60` took the second half of that pair. **The column headers move onto the cells**, because a header row a person has scrolled past is not a header.

**Four tier groups are not four headings.** The drop table groups by rarity because `D3` attaches the observed counter to the tier, so a table with no grouping has nowhere to put block 5. Four `H3`s inside it would break the same mechanical check that the footer's four `H2`s broke on every page. The group is a row, and its name travels in the `tbody`'s own accessible name.

### 12.4 Measured

**1440:** page 3 553px, no horizontal overflow, one `H1`, and the `H2` list is pays, published against observed, what is in this case, live drops, how this case works, matching the block order exactly. The commit block sits beside the artwork, section 14. **360:** no horizontal scroll on the page or inside either table, the commit bar rises to meet the mobile bar at 584 and the two fixed layers take 117px of 640, which is the cost the node names and accepts. Every control has an accessible name, no link is without a destination, no id repeats.

**What is drawn as a named hole rather than as a number:** the coin peg, who tested the RTP and over how many opens, the risk band's thresholds and its method, the sample floor under the observed counter, and the two conditions `D-B` and `D-C` that decide whether the tier ladder ships at all. **And one that is a hole in the record rather than in the product:** whether this rarity ladder is the game's own. `blocks.md` walked seven tiers by reading colours and did not capture their names, and `CLAUDE.md` already says the ladder is the one inherited thing nobody wrote down.


---

## 13. The header's account zone, 19 August 2026

**Reported by the founder against the baseline capture**, and the node had already said most of it. Three of the four findings are the render contradicting `0.1`, not a new decision.

| # | What was drawn | What the node says | Status |
|---|---|---|---|
| 1 | The two money figures side by side, separated by a vertical hairline | Section 5 names them the **upper** and the **lower** figure, and the state matrix says "two lines" on desktop and "one line each" on mobile. **It has said that since the node was written** | Fixed. The block is stacked, balance above |
| 2 | Money first, the account control last | Section 5, left to right: "**the account control**, the two figures, the deposit control". The capture runs the same order | Fixed |
| 3 | A word-labelled `Deposit` button, condensing to `+` only below 900 | Section 5: "**a single add control** beside the figures". The capture is one compact round control at every width | Fixed. **No badge**, and the capture shows exactly the badge rule 4 refuses: a green 5 per cent welded to a money control |
| 4 | The account control was a link to `5.1` | **New, by founder decision.** It opens a menu, which the baseline does and the node did not | Node amended first, then drawn |

### 13.1 What replaced the hairline

The vertical rule between the two figures was not decoration: rule 2 says they are never summed and never a total, and the rule enforced it. **Stacked, the same job falls to weight and caption.** The balance is the larger figure, the value of items held is smaller and dimmer, and each keeps its own caption. **Two figures of equal weight in a column is a receipt**, which is the one reading this zone may not produce.

**And the caption sits beside its figure rather than under it, which is a height decision with a rule behind it.** Figure over caption twice put the header at 96px against the 61 that section 9 measures for one row, and every screen in the product would have lost that difference from its first screen. **Dropping the captions instead would have been cheaper and is refused:** rule 3 says the lower figure is labelled a current market value and never profit or growth, and a label only a screen reader gets is not doing that job for the person looking at it. The mono value takes a fixed measure so the two captions line up. Header back to **62px** at 1440 and **61px** at 360.

### 13.2 The menu carries four rows, and the two the reference has that we do not are refused

The capture's menu is INVENTORY, HISTORY, PROFILE, SETTINGS, LOGOUT. Ours is **My items** `5.1`, **Withdrawals** `5.3`, **Responsible play** `6.1`, **Sign out**. **No node in the map holds a profile or a settings page**, and `CLAUDE.md` says a carrier is inherited and filled with live items while only a dead item is deferred. The carrier is inherited and filled with the four rows that exist: **a row for a page nobody has specified is the dead item defect inside a menu.** There is no separate history node either, so the withdrawal record is the row that answers it.

**Responsible play now has three persistent entries and that is deliberate.** The footer column since `D-29`, the entry inside the money control, and this menu. Each answers a different moment: reading the site, being about to spend, managing the account. **A brake that has to be searched for at the worst moment is not a brake.**

### 13.3 Hover, and the bug that separating it fixed

The reference opens on hover. **Hover alone excludes touch entirely and the keyboard almost entirely**, so the control opens on hover, on click and on Enter or Space, and closes on Escape, on a click outside and when focus leaves.

**Bound as two JS handlers that both wrote the same flag, the control appeared dead to a mouse:** hover opened the menu, and the click that followed toggled the flag straight back to closed. **Hover is a pointer affordance with no state behind it.** `:hover` and `:focus-within` show the panel in CSS and record nothing, inside a `(hover: hover)` query so a touch device never inherits a rule it can only fire with the tap it already spent. Click, Enter and Space set the class, and that class is the only thing `aria-expanded` reports, because hover is not a state a screen reader has.

**Measured:** header 62px at 1440 and 61px at 360, one row in both, no horizontal overflow in either state. The menu sits inside the viewport at 360, where it anchors to the screen edge rather than to a 44px avatar, and every row is a 44px target.


---

## 14. The case stage, 19 August 2026

**Two founder captures put beside `3.3`:** the baseline's own case screen, and a second product the founder prefers. **Both run the same composition and this screen now runs it too:** the risk band on one flank, the title in the centre, the object control on the other, a framed stage holding the case artwork, and the trigger centred under it with the cost on it.

### 14.1 The stage is the argument, not the decoration

Section 0 of the node says the phases are states of one page and the person never navigates during the main job. **A frame that holds the artwork while the choice is made, and the reveal once it is made, is what makes that true in the layout** rather than only in the routing: nothing is unmounted, one region changes what it holds.

Drawn as artwork in one column with the trigger in another, which is how it shipped first, **phase 2 would have to build a stage phase 1 never showed, and the person would watch the page rearrange itself at the exact moment they have just spent.** Section 14 allows either placement, "the commit block **may** sit beside the case artwork rather than under it", so nothing was overruled. The centred reading is taken and the reason is written into the node.

### 14.2 What the captures carry that this screen refuses, each with the reason already on the node

| On the reference | Refused because |
|---|---|
| **Multi-open, 1 to 5 on one capture and x1 to x30 on the other** | **No parent.** A spend multiplier next to the trigger before any ceiling is visible. **The second capture strengthens the refusal rather than reopening it:** x30 behind one tap is thirty spends behind one deliberate act, and `C2`, the spend ceiling chosen at deposit, does not exist yet |
| **AUTO** | The multiplier's refusal with the deliberate act removed entirely. **The one control on the reference that spends without a decision per spend** |
| **FAST OPEN** | A control that makes spending faster, sold as a preference. The mechanism is kept as reduced motion honouring the system preference, which is the same mechanism for the opposite reason |
| **ADD TO BATTLE** | **Case battles are `LATER`.** A control that enters a mode round 1 does not have is the dead item defect on a spend surface |
| **The risk band as skulls, or as bars beside the word** | `0.11` rule 8: a figure in an icon is not text. `0.7` rule 5.5: the tier has a name and the name is in the markup. **The word is taken and the glyph is not** |
| **The like count** | `0.11` rule 7, a number is never a score. **The favourite is not this and the difference is the whole of `D-24`:** a favourite is the person's own press on their own shelf and claims nothing beyond itself, while a like count is a popularity figure printed beside a spend trigger |

**The flanks they occupy are inherited and filled with live items**, which is the rule `CLAUDE.md` states: only a dead item is deferred, never the carrier that would have held it. One flank carries the risk band as a word, currently its named hole because neither the thresholds nor the method is set. The other carries the favourite, `D-24`, **in MVP with no parent in the three legal classes and that cell printed**.

### 14.3 The trigger is the loudest thing on the page, and in grey that is size

`conventions.md` section 1.6 gives every screen exactly one main action. Both captures put the cost inside the trigger, which is what puts the number and the act in one glance, and this screen does the same. **The figure stays above it as well**, because a number inside a button is a label and this block owes a figure with a caption and a named hole beside it.

### 14.4 The entry cost was thirty pixels under the fold, and the fix was the rule read literally

Section 14 asks for "the commit block on the first screen **with the entry cost and the trigger together**". At 360 the head, the stage and the cost fit above 584 and the trigger landed at 614. **Two things gave the height back and one rule was rewritten.**

The description line under the title ran three lines. Block 2 asks for the item count and "the one line that says what kind of case this is", and everything it said beyond that is already the drop table's own section head, two blocks down, **where it is read beside the numbers it describes**. It is one line now. The stage gave up its padding at this width: a frame with room to spare above the fold is room the cost is not using.

**And the condensed commit bar now watches the trigger rather than the block.** Watching the block, the bar stayed hidden because the block was partly in view, so the one control the screen exists for was the thing below the line. **The rule is literal now: the trigger is on screen at every scroll position, as itself or as the bar**, and the bar's own bottom margin is the mobile bar's height, because a control behind a fixed carrier is not visible however much of it intersects the viewport.

**A note on how that was found, because it cost two false readings.** The first two attempts at this appeared not to work and were not wrong: the browser was serving a cached `_nav.js`, which the page's own cache-busting query does not touch. **A behaviour that is not in the file the browser loaded cannot be measured**, and the project's own rule, a fresh port for every acceptance pass, exists for exactly this.

**Measured after.** 1440: page 3 809px, one `H1`, the `H2` list still matches the block order, no horizontal overflow, every control named, no link without a destination, no repeated id. The expected value, the tested RTP, the risk figure, the ticket total and the chance total still recompute from the nine drawn rows: **11.68, 94.2 %, 37.000 %, 100 000, 100.000 %.** 360: no horizontal overflow, the head stacks to flanks over title, and the first screen carries the entry cost and a trigger.

---

## 15. `D-30`. The case screen takes the reference's shape, 19 August 2026

**Six captures went in front of the node at once:** three of the live product and of two competitors' case pages, three of our own wireframe. **Nothing was drawn before `ia/docs/pages/case.md` and `ia/case.html` were amended and `D-30` was written**, which is the rule this stage runs on: fix the IA first, then render.

| # | Change | Where the argument is | Found by |
|---|---|---|---|
| 1 | The stage carries the case's contents, standing still | Node section 1. **In phase 2 that strip is the thing that moves**, so one region holds one object in two states rather than two layouts trading places | Founder capture |
| 2 | The strip carries chance **and** value on every tile | Section 2. A strip of values alone is the shop window | Claude, against `D2` |
| 3 | No pointer over the strip in phase 1 | All three competitor captures draw one. **Before a roll exists, a marker over an item points at a result that has not been decided**, which is `E2` arriving one phase early | Claude, against the references |
| 4 | Tested RTP and expected value move onto the commit block | `D-30`. Design principle 3 asks for them **where money is about to be spent**, and `0.11` rule 10 calls that block the last surface before money moves. The old argument defended a position 800px above the table | Founder, "the parts are too large" |
| 5 | The commit block condensed, 500px to 290 at 360 and 253 at 1440 | **The size of a block is not neutral: a commit block that fills the screen is the page arguing for the act** | Founder capture |
| 6 | The drop table renders as a uniform card grid at every width | Section 3. All four live pages walked for this node render a grid. **What keeps it a comparison is a rule and not a shape:** every field in the same place on every card, no card omitting one | Founder capture |
| 7 | Three columns and not four | Each tier is its own grid and the ladder runs two or three items per tier. **At four the fourth cell was empty in every tier on the page**, which reads as a broken layout rather than as a tier holding two items | Claude, at 1440 |
| 8 | A row of this case's recent drops, under the trigger | `D-30`, half of a refusal reversed. **The dead item was the ranking, not the row** | Founder capture |
| 9 | The figures sit at the foot of every strip tile | A value that moves down the tile because the name above it is longer is a column that cannot be read across | Claude, at 1440 |

### What the row under the trigger kept from the refusal

**Section 16 refused Hellcase's "last 7 days top drop" and the baseline's "Best drops" as survivorship by construction, and that reasoning was not wrong.** What it did was defer a carrier because the item inside it was dead. `CLAUDE.md`: a carrier is inherited and filled with live items, and only a dead item is deferred.

**Refused and still refused:** the ranking by value, the multiplier (x38.8 on one capture, x536.2 on another), the seven-day window, the word "best", and any person's name. **Taken:** the row, the item, its value in coins, its moment, and a destination on every tile.

**The line between this row and the ticker is what each carries, not where it sits.** The ticker carries people and no values. This row carries values and no people. Neither is the other with a different sort order.

**The drawn row is five outcomes below the entry cost out of six**, and the page says so out loud: that is what an unranked row looks like, and a row sorted by value would have shown six wins and told a reader nothing about the sixth.

### Two defects found by measuring rather than by looking

**The strip wrapped into two rows instead of scrolling.** A global rule sets `flex-wrap: wrap`, so nine tiles at 122px inside 885px became two rows of 158px and the stage frame ran 577px tall at 1440. `flex-wrap: nowrap` restored the one axis the strip has, and at desktop the nine tiles now share the width so **nothing scrolls and no item is cut off at an edge, which none of the three references manage**.

**The mobile stage overrides never applied.** They sat in a `@media (max-width: 899px)` block **above** the base rules they were meant to override. Equal specificity, later rule wins: **a media query is not specificity.** Moved below the base block, the stage went from 345px to 298px at 360.

**And the cache trap fired again, on the stylesheet this time.** `_wf.css` is linked with no version query, so a `?v=` on the page does not touch it. Two measurements came back byte-identical after a real edit. **Fresh port, every acceptance pass.**

### The cost at 360, named rather than absorbed

**The trigger is not on the first screen at 360 by 640 and cannot be.** Head plus stage plus the strip ends at 567, the commit block starts at 583 and its trigger at 684. Section 14's budget is 584 once the fixed bar takes its 56.

**The condensed commit bar is the answer the node already specified**, and it is on at load at this width: it carries the entry cost and the trigger, so **the requirement that the cost and the trigger are together and reachable at every scroll position is met literally**. What the strip cost is the real block's place on the first screen, and that is the trade the founder asked for by putting the contents on the stage.

**Proof:** superseded by section 16 the same day. The shots under those names now show the screen `D-31` left behind it, and **a proof file that no longer matches its page is worse than no proof**, so they were overwritten rather than kept beside the new ones.

---

## 16. `D-31`. Six corrections from the founder, and two of `D-30`'s four decisions did not survive

**Same session, hours after `D-30`.** The founder read the drawn screen block by block and sent six corrections in a row. **Every one was written into `ia/docs/pages/case.md`, `ia/case.html` and `docs/decisions.md` before the render changed.**

| # | Correction | What it replaced | Found by |
|---|---|---|---|
| 1 | The risk band gets a **reserved zone** on its flank | A line of italic text. **A hole drawn as a sentence in the corner is a hole that has no size** | Founder |
| 2 | The stage is the **reveal lane at rest** with the case artwork large on it, and **the lane prints nothing** | `D-30`'s nine tiles carrying a value and a chance each. Too much information on the stage | Founder |
| 3 | The commit block is **the act and the cost of the act, and nothing else** | Three figures, two paragraphs and a trigger in one box. `D-30`'s move of the RTP and EV onto it is reversed | Founder |
| 4 | A **count switch, one to five**, beside the trigger | The refusal section 16 made twice, and `C2` still does not exist | Founder |
| 5 | The row is called **Last drops**, and the drop card puts **the image first with the information beside it** | "What has come out of this case", read as unclear, and a card that led with a name | Founder |
| 6 | The **ticker leaves this screen**, and each footer statistic gains a **reserved icon zone** | A component on two surfaces, and a statistics band with no room for what is coming | Founder |

### The one thing inside the founder's instruction that was refused

**The founder named the category's two labels: skin.club's "Last top skins" and Hellcase's "Last 7 days top drop".** The length was the right complaint. **The word is the problem:** both claim a ranking and this row is in time order, so either label would be **a heading that lies about the list under it**. Taken: the short form. Refused: the claim. **If the word "top" is wanted the row has to actually rank by value**, and `D-30`'s survivorship cost comes back with it. It is in section 17 with the founder as owner.

### The argument that was sound and whose conclusion was wrong

`D-30` put chance and value on every strip tile because **a strip of values alone is the shop window**. That rule is real. **What it binds is any surface that prints a value**, so the honest way to satisfy it on the stage is **to print no value, not to print two**. The lane makes no claim and needs no pairing.

### Three defects the change created and measurement caught

**The commit bar stopped mounting.** `mountCommitBar` required a `.wf-fig-v` inside the commit block, and `D-31` removed the last one: the total now lives on the trigger label alone. The bar returned `undefined` at 360 and **the one control section 14 requires at every scroll position was gone**. It now mounts on the trigger and carries the figure only where one exists.

**The drop card put its name under the picture** in a 96px column, so "Field-Tested · StatTrak · Covert" ran three lines. **The artwork became its own cell** so it can hold the left column at the card's full height while the name sits with the figures it belongs to, and the head gained the matching column: **a body cell with no column is a table that only looks like one.**

**The tier heading rows still spanned five columns** after the table gained a sixth. Corrected in all four groups.

### What leaving costs the ticker, printed rather than absorbed

**`0.8` now has one consumer.** Stage 04 argued against exactly this a few hours earlier and `D-30` kept the ticker for that reason; the founder cut it. **Social Job 2 was carried on this page by the ticker** and is now carried by `Last drops`, which lands on the same `7.1` but is about this case rather than the platform. **A narrower answer, recorded as narrower.** The claim "renders on `1.0` and `3.3` only" lived in five other files and all five were corrected in the same step, plus their pages: `sitemap`, `ticker`, `catalogue`, `system`, `navigation`, `responsible`.

**Measured after the change.** 1440: no horizontal overflow, five H2s in block order, no nameless control, no duplicate id. 360: page width 345 inside 360, the lane clipped inside its own frame rather than scrolling the page, the commit bar on at load carrying `Open for 12.40 coins`.

**Proof:** `screens/case_1440_stage.png`, `screens/case_1440_droptable.png`, `screens/case_360_stage-commitbar.png`, `screens/footer_1440_stat-icons.png`.

**Not done, and it is the next thing.** The two-instrument audit of `3.3` has not run: this was a build step and Codex owns what is falsifiable in the source, so it belongs after the four states of `3.3` are drawn, not between two founder corrections.

---

## 17. `D-32`. Best drops ranks, and the third pass on one block ends the argument

**Same session, third pass.** The founder asked for the ranked row a third time and asked what would have to change for it to happen. **Nothing had to change except the record.**

| # | Change | What it replaced |
|---|---|---|
| 1 | **Block 4 ranks by value and is called `Best drops`** | `Last drops` in time order. **The label and the sort now agree**, which is the one thing `D-31` said had to be true before that word could be used |
| 2 | **The guest stage carries the case artwork alone**, and the artwork takes the room the lane was using | The lane at rest under the artwork. **A guest is two steps from a reveal**, so the track was showing them the mechanics of something they cannot start |
| 3 | **The trigger reads `Sign in with Steam`** on the guest state, `Open for <total>` once an account exists | `Open for 12.40 coins` in front of a person who cannot open. **A label that promises an act the page then refuses** |
| 4 | **The entry cost is a figure again**, above the switch | Nothing. **Forced by change 3:** the total left the button, and design principle 3 does not stop applying because the trigger changed its wording |
| 5 | **The commit block loses its frame** | A bordered box, which was **the block insisting on itself** on a screen that already has exactly one main action |

### What the ranking costs, stated once and not softened

**This is survivorship by construction**, in section 16's own words, and the reasoning was never withdrawn: the biggest drops of a period are not what happens. **What makes it survivable is that the block saying what does happen is on the same page and one tap from this row's caption**, `D3`.

**The dependency is sharper than it was.** `D-B` decides whether that block renders at all. **If it returns negative, a ranked row of the biggest wins stands on this page with no counterweight.** That is the state to reconsider the row in, and it is now written on the node, on the decision record and here rather than assumed.

**Still refused inside the row:** the multiplier, x38.8 and x536.2 on the captures; the window chosen to flatter; and any person's name.

**Measured.** 1440: values descend 47.30, 14.20, 12.90, 7.90, 7.40, 6.90; five H2s in block order; no lane in the DOM; commit block border 0; no horizontal overflow; no nameless control. 360: page 345 inside 360, **the entry cost is above the fold at 452 to 500**, the trigger sits at 600 and the condensed bar is on at load carrying both the cost and `Sign in with Steam`.

**Proof:** `screens/case_1440_guest.png`, `screens/case_360_guest.png`.

---

## 18. `3.3` closes: seven state pages, 20 August 2026

**The pack's rule, and it is the reason these were not deferred:** «екран не готовий, поки не закриті його стани». Step 6 is «решта екранів головного флоу, кожен зі своїми станами», and the iteration gate before moving on is that question. **States are where a specification is tested.** A base page can look right and its states are what prove the blocks have somewhere to go.

| Page | State | What only the render could answer |
|---|---|---|
| `case-account.html` | Signed in, funded | **`D-32` created this state and left it without a page.** Three things differ from the guest: the lane renders, the trigger names a different act, and the balance relationship is finally stated, which section 1 block 3 has asked for since the node was written |
| ~~`case-item-out.html`~~ | ~~`3.4`~~ | **Deleted 21 August 2026 with `D-60`.** Every item is current and available, so the state has no subject. **The contradiction it exposed is not lost:** `D1`, `D2` and `D3` are not simultaneously satisfiable while an item sits at zero, and `D-60` removed the condition rather than answering it. The whole argument is kept in `case.md` section 6 |
| `case-open.html` | `3.5`, phase 2 | **The lane that stood still is the lane that runs.** Nothing is unmounted, which is the whole argument for drawing the frame in phase 1. The pointer exists only here, because only here is there a roll to point at |
| `case-outcome.html` | `3.6`, phase 3 | The item lands where the artwork and then the reveal were: **the third state of one region rather than a third layout** |
| `case-interrupted.html` | `3.7` | A state and not an error, carrying the outcome in full and the second route to it in My items |
| `case-nocounter.html` | `D-B` negative | **The state `D-32` made expensive.** The counterweight to a ranked `Best drops` row is the block that just disappeared |
| `case-degraded.html` | Values degraded | The case stays openable, and **the expected value is not printed from the last values we had** |

### Three defects the states found, and one design question they answered

**The receipt linked to nowhere.** `F1` requires a venue listing filtered to the float band, and the two venues are `[?]`, so the first render drew `href="#"` twice. **A link to nothing is a dead end**, which conventions forbid outright; a named absence is a question with an owner. Both became printed holes.

**The condensed commit bar mounted on the outcome.** It matched `.wf-commit .wf-btn--primary` and produced a sticky bar reading `12.90 coins / Keep it` over a control already on screen. **Section 14 specifies that bar for the surface where money is about to be spent**, and phase 3 is the surface where it already has been. Suppressed by an opt-out on those two sections. **Phase 2 needed no opt-out and that is the check that it is right:** it has no primary trigger at all, because the trigger does not re-arm during a reveal.

**The won item rendered as a narrow column.** A flex column with centred items collapsed a `width: 100%` child to its content.

**And the question the states answered rather than raised:** what `D-B` negative actually costs now that `Best drops` ranks. `case-nocounter.html` is the page to look at before deciding whether the ranked row survives that condition.

**Measured across all eight pages.** One `H1` each, and the same `H1` in every phase, because they are states of one document. No duplicate ids, no hrefless links, no nameless controls, no dead in-page anchors. **`case-nocounter.html` carries four `H2`s and the rest carry five**, which is the heading list closing over the missing block rather than leaving an empty section. Every state page is `noindex`: a state has no URL of its own. At 360 no page scrolls sideways.

---

## 19. `3.3` again, on 20 August 2026: the pair, the lighter outcome, and the states multi-open never had

Three founder captures in one session, and each one is a decision before it is a render. `docs/decisions.md` `D-33`, `D-34`, `D-35`.

**The commit block became a row of two, and the two are different in each state.** The price and the act are one decision, so they sit side by side: stacked, the second glance is the button and the number is already behind the eye. **The guest gets the cost beside the trigger and no count switch at all**, because a switch there sets a quantity for an act this person cannot perform and nothing carries the choice across the sign in. **The account holder gets the switch and loses the cost figure**, because the trigger already carries the total and the figure was printing the same number twice. The unit price moved into the caption and prints at every count, since a total with no unit beside it cannot be checked against the drop table.

**The outcome lost everything that was not the item.** The founder's word was overloaded, next to a capture where the item, its chance, its name and three controls are the whole screen. **`F1` asks for the fields that make this this unit rather than a name; it never asked for a bordered table around them, with a three line hole in its last cell.** Four fields became one caption line, two paragraphs became one, and every route and every named hole survived the move. **The item's own published chance now prints above it**, read off this page's own drop table, which is the one thing the capture carried that this screen did not.

**And multi-open got the states it never had.** `D-31` shipped a switch of one to five and neither phase had a state above one roll, so the switch changed a number on a button and nothing else in the drawn product. Four pages: the reveal at two and at five, the outcome at two and at five.

| Page | What only the render could answer |
|---|---|
| `case-open-2.html` | **One lane per roll, each with its own pointer.** One lane resolving two results in turn is two waits, and the second is a person watching a machine rather than their own roll |
| `case-open-5.html` | **The load, and it is where the cost of the switch shows.** Five lanes at full height do not fit above the fold at 360, so they are shorter from three up. Five pointers bleeding past their lanes join into one line down the stage, so each stops at its own edge |
| `case-outcome-2.html` | The batch is items and not a summary: each card carries what the single outcome carries, including **its own route to its own proof**, because each roll is its own round with its own hash |
| `case-outcome-5.html` | **Two figures, total value and total spent, and never the difference between them.** A net on a batch is a score, and a red number after five rolls is the loss-chasing prompt this node dropped in the `B7-2` divergence |

**One research figure came back off the shelf.** `research.md` carries 0.5 to 1 second per card for bulk reveals, and section 16 of the node recorded it as having nothing to attach to because multi-open was refused. **`D-31` had already made that sentence false.** It is amended in place rather than left standing, and the figure is spent on the settling between lanes rather than on the running, so a batch costs one wait plus an interval per extra lane instead of five waits.

**One gap is named rather than drawn.** The shell balance rose to 74.20 coins so that five rolls at 12.40 are affordable in the state being drawn. **The state where the count names a total above the balance is not drawn and is not decided.**

**Measured across all twelve pages.** One `H1` each and the same `H1` in every phase. No duplicate ids, no hrefless links, no nameless controls, no dead in-page anchors. Eleven are `noindex` and only `case.html` is indexable. `case-nocounter.html` carries four `H2`s and the rest five. At 360 no page scrolls sideways, and the condensed commit bar mounts on the five phase 1 pages and on none of the reveal or outcome pages.

**And the shell changed under all of them.** `D-36` gave the account menu three destinations it did not have: `5.9` Roll history, `5.10` Profile and `5.11` Settings. **The menu was refusing those rows on a correct argument**, that a carrier may not promise a destination the map does not hold, and the founder closed the gap on the map's side rather than the menu's. The prototype registry gains three `spec` screens, **two of the three nodes carry no parent in the three legal classes**, and `5.11` cannot be drawn until what it holds in round 1 is decided.

---

## 20. The reveal stands up, and the outcome gets controls it had refused

Two more founder captures the same day. `docs/decisions.md` `D-37`, `D-38`.

**The reels turned vertical from two rolls.** Stacked horizontal lanes put every extra roll below the previous one: the second is further from the eye than the first, the fifth is off the first screen at 360, and **the batch acquires an order it does not have**, since every roll was settled at the same moment and none of them is first. Side by side, every roll is the same distance from the eye and the batch gets **one pointer line across all the reels** rather than five markers at five heights. **`D-35` had already had to shorten the lanes to fit five of them, and that was the axis saying it was the wrong one.** A single roll stays horizontal, because with nothing beside it the wide axis is the one that gives the artwork its room.

**The outcome's controls became the accent, and two of the node's own refusals went with it.** The founder asked for the sell control: on each item of a batch, and one for the whole batch. Section 8.3 refused exactly this, twice, and **both reasons are kept rather than deleted**.

| What was refused | What happened to it |
|---|---|
| **A sell control**, because round 1 has one exit and `cjm-to-be.md` T7 rejected a binding buyback before scoring | **Reversed. The ground is unchanged and is now a cost.** No backlog row holds the capability, so it ships **with no parent in the three legal classes**, the treatment the daily free case and the favourite carry |
| **A one-key repeat**, "one key to liquidate and one key to spend again", the single most telling block in the whole bank | **Half reversed, and the surviving half is the one doing the work.** `Open again` re-enters phase 1 with the entry cost, the tested RTP and the expected value all on screen again. **It never becomes a key that re-rolls in place** |

**Two controls, not three.** The reference carries OPEN AGAIN, UPGRADE ALL and SELL. **Upgrade is a capability that does not exist here**, so the row has two rather than a placeholder holding its place.

**Keeping stopped being a button, and that is a correction rather than a cut.** `E1` credits the item before the animation starts, so **keeping is what happens if nothing is tapped**. A button for the default was a control that could not fail. It is a line of text with a route to `5.1`.

**And the two figure chips went the same way the commit block's did.** They printed the total value and the total spent, and then the two controls printed the same two numbers one line later. **Both numbers are still on screen and the page still never subtracts them**, which is `D-35`'s rule surviving the rearrangement.

**Three things this left open, and one of them should block closing the node:**

- **The sold state is not drawn.** Selling is instant and irreversible, and what the screen becomes afterwards, whether it confirms first, and what the balance does are all `[?]`. **A control that cannot be undone with no drawn confirmation is the one thing this node should not close without.**
- **Whether the sell price carries a spread against the published current value is `[?]`.** They are drawn as the same number. If they differ, **design principle 1 makes printing the difference mandatory rather than optional**.
- **`CLAUDE.md` lists in-platform exchange as `LATER`**, and a buyback for coins is close enough to it that the scope list should say which of the two it is.

---

## 21. One row carried to the end, and My items leaves the rail

**`D-39`, the batch outcome is one row at every width.** N items in N columns at 360 exactly as at 1440. **The argument is structural rather than a preference:** since `D-37` the reveal is N reels side by side, so **column `i` of the result is column `i` of the reel it came out of.** Wrapping to a second row at 600px broke that correspondence at the exact width where it is hardest to hold five things in the head, and it gave five results a two-then-three shape they do not have.

**Carrying it to the end meant cutting the card, not the row**, and each cut removed a duplication before it removed anything real:

| What left the card | Where it went, and why it was safe to move |
|---|---|
| **The value figure**, at every width | Into the sell control, which printed the same number a line later. **While the sell price equals the published current value there is nothing for a second printing to say.** The figure returns the moment a spread exists, because then they are two numbers |
| **Float, pattern, phase and the proof route** | One receipt line per roll under the row, in the row's order. **`F1` is now satisfied at every width instead of at wide ones** |
| **The name**, below 900px at four columns and up | The same receipt line. At 55px a skin name does not wrap, **it breaks mid-word, and "Asii mo v" is not a name.** What identifies a skin at that size is the picture |

**What the card never loses:** the artwork, the chance it landed against, and its price on a control. **The verb stays on that control at every width and only the words around the number go**, because a control whose whole label is a number reads as another figure in a box.

**`D-40`, My items leaves the rail.** It did not lose a destination, **it stopped holding one twice**: since `D-36` the account menu carries My items as its first row, and no carrier holds another's kind. **The superset rule forces the rest** - every bar item exists in the rail, so it leaves the bar in the same step. **The rail now carries one destination and the bar two, identically in both states**, and neither changes on sign in.

**The cost is bigger than the one `D-29` printed.** The bar is below Material's floor of three **for a signed-in person as well as for a guest** now, and the way out `D-29` named is still not taken.

**Two defects found and not fixed, because both are global and pre-existing.** Every page in the prototype, including Home, reports a scroll width of 1040px from a 900px viewport up: **between 900 and 1040 the whole prototype scrolls sideways.** It is in the shell rather than in any screen, it predates this session, and it belongs to the audit rather than to a founder correction. **It is written down here so it is a finding rather than a discovery.**

**And the cluster counts on `ia/sitemap.html` do not sum to its own total.** The nine cluster headers add to 69 and the hero figure reads 68. **The discrepancy predates today by exactly one:** before `D-36` added three nodes to cluster 5 the same headers added to 66 against a hero figure of 65. **Nothing here was derived a second time and nothing was quietly corrected**, because a total that cannot be reconstructed should be reconstructed by the instrument that owns falsifiable contradictions rather than by the hand that just changed three of the numbers.

**The IA caught up in the same step, and the debt is worth naming because it was mine.** Node `3.3`'s own page had stopped at `D-32` while its markdown carried `D-33` to `D-39`. **The decisions were never made at the wireframe level:** every one of them was written into the node before the render moved, which is the rule. **What had frozen was the node's published page**, which is exactly the failure "markdown stays alive, html does not freeze" exists to catch, and it happened because the corrections came in a chain and the render of the node was deferred each time. Rebuilt from the node: the block table, the reveal section, the outcome section with its 360px mock redrawn, the refusals table, and **the entire state matrix regenerated from the markdown rather than edited by hand**, so the two cannot drift again in that table. `ia/sitemap.html` gained `5.9`, `5.10` and `5.11` and **a line saying none of them has a node page**, since `D-36` created them at stage 04 after 03b had closed.

---

## 22. The two-instrument audit of `3.3`, closed

Twelve findings raised, **ten confirmed and fixed, two withdrawn on verification with their reasons kept.** Codex ran read only over the source, Claude ran a browser over nine widths and twelve pages, **both sets taken in full before either was read against the other.** One finding came from both instruments and is merged into one row rather than counted twice.

| # | Class | Found by | Finding | Status |
|---|---|---|---|---|
| 1 | Contradiction | **Codex** | Block 7 of the node read "the figures themselves are already on the commit block" while section 5 of the same node read "both render here rather than on the commit block, `D-31`". `D-30` moved them, `D-31` moved them back, and block 7 kept `D-30`'s sentence | **Fixed** |
| 2 | Contradiction | **Codex** | All twelve pages printed "The first two are already on the trigger above" under `What this case pays`. The trigger carries the cost and the peg and nothing else | **Fixed on all twelve** |
| 3 | Decision not carried | **Codex** | `sitemap.md` row `3.3` still listed `ticker 0.8` among its components. `D-31` took the ticker off this screen and six other files were corrected at the time. This one was missed, **and the rendered `ia/sitemap.html` was already right**, which is the drift running in the unusual direction | **Fixed** |
| 4 | Decision not carried | **Codex** | The rail's contents table was **two decisions out of date**: `D-29` moved Provably fair and Responsible play to the footer, `D-40` moved My items to the account menu, and only the second had been applied. In `navigation.md` and on the published page | **Fixed, and see below** |
| 5 | Decision not carried | **Codex** | The mobile bar's table, the same two decisions, the same half-correction, plus "exactly one slot is added" describing a bar that no longer changes on sign in | **Fixed** |
| 6 | Counts | **Codex and Claude** | `sitemap.md` totalled **65 / 49** while its own cluster rows summed to 68 / 52 and the published hero already read 68 / 52. Claude had printed half of this the day before, the 69-against-68 on the html; Codex found the other half, the stale Total row and the cluster 2 header still carrying pre-`D-26` numbers | **Fixed by derivation, not by typing:** adding the cluster rows gives 68 and 52 |
| 7 | Counts | **Codex** | The **63 page floor** derived on 18 August was being quoted as a live count in `_nav.js`, on `overview.html` and in the critique table here, while the registry held 73 and every printed count is computed | **Fixed:** the floor stays as history, the count stays computed |
| 8 | Layout | **Claude** | **The scaffolding panel took the left edge from 900px**, 220px of it, at the same width the product's rail also stopped being a drawer and took 220. So at a 900px window **the screen under test was measured in a 445px column, narrower than the 665 it would really have.** Every desktop rule fired against that fiction: the drop grid asked for 628px inside 445, the footer statistics row would not fold, and **every page in the prototype including Home scrolled sideways from 900 to about 1100** | **Fixed** |
| 9 | Accessibility | **Claude** | The outcome's row of routes rendered its targets at **20px tall** at every width. Node `0.1` section 2 carries WCAG 2.2 target size, whose minimum is 24 by 24 | **Fixed at 24** |
| 10 | Legibility | **Claude** | The chance on a batch card rendered at **10px** in the compact tier, under the floor every other figure on the page holds | **Fixed. The word goes instead of the size:** the per cent sign carries the reading and the roll's own line names it in full |

### Withdrawn on verification, with the reason

| Finding | Why it did not survive |
|---|---|
| **The `Best drops` row overflows its column on every page at every width** | `.wf-recent` is `overflow-x: auto` by design, scroll width 856 against a client width of 313. **A scroller is not an overflow**, and the detector was reading the children of a deliberate one |
| **Tier headings and drop table cells overflow at 900 and 1024** | **A symptom of finding 8 rather than a finding of its own.** They stopped overflowing the moment the scaffolding gave the column its real width, and reporting them separately would have produced two fixes for one cause |

### What the audit produced that neither instrument was looking for

**Finding 4 surfaced a cost no decision record had printed.** Correcting the rail table meant writing down what the rail now holds, which is **one destination in both states.** Material's collapsed rail wants **3 to 7**, and this node used to say the guest state "clears the floor exactly", on three. **At one it does not clear it at all.** `D-29` printed the mobile bar's floor violation and `D-40` widened that one to both states; **neither said the same thing about the rail itself, and it is the same violation one carrier up.** It is printed on node `0.1` now.

**Finding 8 is the one worth keeping in mind for every stage after this.** The prototype's own furniture was standing inside the measurement. **The scaffolding may not take a third of the screen from the thing it is showing**, and while it did, the product's desktop layout had never actually been seen at 900 to 1200 by anyone, including the two acceptance passes that ran at 360 and 1440 and found nothing.

**Measured after the fixes.** Nine widths from 360 to 1440 across twelve case pages plus Home, Home with an account and the overview: **no page scrolls sideways at any of them.** The card tiers now key on the card's own width rather than the window's, so the same card is the same card at 900 and at 1440.

---

## 23. The collapsed rail, which the node had specified and nothing had drawn

**Founder request of 20 August 2026, and the node answered it before the render did.** `0.1`'s state matrix has carried this row since the node was written: **"rail collapsed, icons with the active indicator, labels gone, tooltips on hover and on focus"**, with Material's "collapsed and expanded transform into each other when the menu button is selected" beside it. **No page had ever rendered it.** That is class 3 of the audit, a state the specification holds and no page shows, and neither instrument caught it because the audit was scoped to `3.3`'s states rather than `0.1`'s.

**Three defects went with it, and none of them is a decision.**

| Defect | What the node already said |
|---|---|
| The toggle rendered a **chevron** | Section 3 of `0.1` quotes Material: "the expanded navigation rail **should always open from a menu icon**". **A chevron names a direction; a menu icon names what is behind the control**, and it is the same glyph the mobile header uses for the same job. The wireframe had invented the chevron **against this node's own source** |
| The collapsed state did not exist | The state matrix specifies it. 220px to 64px, the active indicator kept, the labels gone |
| The rail carried the toggle **below 900 as well**, where it collapsed nothing | The anatomy row is explicit: "Desktop: collapse to icons and back. **Mobile: leading edge of the header**". Below 900 the rail is a modal drawer that the header's own menu icon opens, so a second toggle inside it was **a dead control in a carrier** |

**The labels go and the controls do not, and that line is the whole of the state.** The destination labels and the SOCIAL heading are names for things still on screen. **The sound control becomes its glyph and the language keeps its two characters**, because a control that disappears is a control that was removed, and `D-29` put both of them at the foot of this rail on purpose.

**The tooltip is the label and nothing else.** A tooltip saying something the expanded rail does not say would be a second name for one destination, which the superset rule forbids one carrier down. **It fires on hover and on focus**, because hover alone excludes touch entirely and the keyboard almost entirely, which is the same accessibility limit `0.1` section 5 already applies to the account menu.

**The choice persists across a walk through the prototype**, which the node also already asked for: "collapse to icons and back, **and the choice persists**".

### The ambient pair stacks, and one half of it may not become a button

**The founder read the collapsed rail and asked for the sound and the language stacked as controls rather than side by side.** Stacked they are: the strip is a two column grid at full width and becomes one column when the rail narrows, the divider turning from a left edge into a top edge, which is the same object rotated rather than a second component. In 64px, two halves were two half width targets.

**The sound is a control and the language is not, and that is not a styling choice.** `0.1` says it in its own words: **"the half that reports rather than acts, no press state, and not a button element. One language is locked, so there is nothing to pick."** Drawing it as a button would be the interface promising a choice that does not exist. It keeps its two characters and says the rest in the tooltip, which is what every other item in this rail does when collapsed.

**Superseded the same day, and left standing here as the record of what was believed at the time.** `D-41` made the language a button hours later and `D-42` gave it nine options. **The paragraph above was quoting `0.1` accurately: the node still said it, and went on saying it in two more places until section 24 found them.** See section 24.

### The social set was in the rail's foot and not in the node that owns it

**`0.2`'s own row is explicit:** "Social links. **This node owns it**, and the rail's drawer renders it from here rather than keeping a second list." **The footer had never rendered it.** So the owning node was the one carrier not showing the thing it owns, and the rail was holding what it was supposed to be borrowing. **Found by the founder's eye, in the same class as the collapsed rail:** a specification ahead of its render.

**It sits in band 4, beside the payment marks**, because both are the same kind of object: a reserved row whose contents are decided elsewhere, and neither is a destination. **Which channels are ours in round 1 is `[?]`, owner founder**, so the row draws the reserved set and prints the hole rather than guessing at networks.

**The language was asked for in the footer, refused by the node, and the founder answered the question that refusal raised.** `0.2` read "Language, absent. `D-02`, one language", and `0.1` drew the rail's `EN` deliberately as **not a control**: "the half that reports rather than acts, no press state, and not a button element." The founder's answer: **the real product has a switcher, so it should exist, and this project has no translations.** `docs/decisions.md` `D-41`.

**That separates two things those rows had welded together.** The carrier is inherited from the live product; the content does not follow. **`D-02` is untouched and every consequence of it still holds:** one IA node is still one page, microcopy is still strings rather than keys, voice and glossary still run once. **None of that depends on whether a control exists.**

**What it opens is decided by the rule that shaped the rail itself.** A carrier is filled with live items and only a dead item is deferred, so **eight rows for languages that do not exist would be the dead item defect inside a control**. It opens **one live option and a printed sentence**: the others arrive with their translations, and **the product carries no hreflang until they do**. A switcher is the usual reason a crawler is told a page has alternates, and saying so here stops a later stage inferring it.

**The cost is printed rather than absorbed: a control with one option is a control a person can press and get nothing from.** The sentence inside it is what keeps that honest rather than a menu opening onto itself.

**Measured.** Rail 220 to 64 and back, the content column 985 to 1141 at 1440, `aria-expanded` and the accessible name both flipping, the tooltip rendering clear of the rail's own edge, the toggle absent below 900 while the header's menu icon stays, and no page scrolling sideways in either state at any width.

**Not done:** `3.3` is closed. The rest of the main flow is not: `2.4` sign in with its consent states, `2.5`, `2.6` and `2.1` the geo gate are all `spec`.

---

## 24. The footer's kinds get sorted, and a control gets eight options that do nothing

**Founder request of 20 August 2026, from the rendered footer plus one competitor footer supplied as an image.** Two asks: move the social icons under the brand column, and decide where the language goes. **The reference is an input, not an output**, and it is a founder-supplied screenshot rather than a page walked in this session, so nothing in it is cited as a fact about anyone. What it contributed is a question, and the question was good.

### The row was holding three kinds

`D-41`'s render put the social set and the language side by side in band 4, next to the payment marks. Stated plainly, that row held **a claim about a contract** (a payment mark), **an exit from the product** (a social link) and **a preference of the session** (a language), and called them one group.

**The brand column already holds every way to reach us:** the Support button, the tagline, the identification block. The social set is one more of those, so it moves there and joins its own kind. **The language does not follow it**, because a preference of the session is not a way to reach us. It stays in the bottom row, which is where a product keeps the meta of the page a person is on: who owns it, what it accepts as payment, what language it is in. **Kind, not convenience, is what decides the row.**

**Ownership did not move with the drawing.** `0.2` still owns the canonical set and the rail's drawer still renders it from here rather than keeping a second list, which is the rule that put it in the footer at all.

### Eight options that change nothing, on purpose

**`D-41` refused exactly this, in writing:** "Eight rows for languages that do not exist would be the dead item defect inside a control." That refusal followed the rule that fills every other carrier in this project, the rule that took the baseline's rail of nine down to one live destination.

**The founder reverses it, and the reversal is scoped rather than general.** The prototype is a portfolio artefact rather than a release, and a reader should see the shape the live product has, which is nine.

| | |
|---|---|
| **What is bought** | The footer reads as the real product's footer rather than a reduced one, and the carrier is drawn ahead of its content on purpose |
| **What is paid** | **A control that changes nothing is a promise the product does not keep.** In anything shipped that is a defect, not a placeholder |
| **How it is kept honest** | The panel says it in its own words: English is the only one that does anything, the other eight switch the control and leave the interface in English, the page stays `lang="en"`, and there is no hreflang until real translations arrive |
| **Why it is not a precedent** | The rule stands everywhere else. `D-42` is the reason to refuse the next carrier that asks for dead items on the "it is a portfolio" argument, not the reason to allow it |

**The nine are sourced.** `en de zh fr pl tr pt es ru`, `baseline.md` section "Header", walked live on 11 August 2026 with the switcher itself as evidence. **Since `D-205` the ninth is `uk`, Ukrainian, shown as UA, in the place of Russian, by founder decision of 30 October 2026, the one option that is not the baseline's.** **This project does not invent a list of languages any more than it invents a number.** The names render in English because the interface is English; endonyms are final copy and belong to production.

**Three things the stubs deliberately do not do.** The page keeps `lang="en"` in every option, because **English announced to a screen reader as German is an accessibility defect** and it is the one change that would make the stub look real. **No hreflang, no localised URL, no second IA node**, so `D-02`'s three consequences stand untouched. **No flag icons**, because a flag is a country and a language is not, and Chinese, Portuguese and Spanish each have no single flag that is not a claim about who counts. **The grey screen still draws none; the coloured copy does since `D-205`, the founder's reversal, with the cost printed there.**

### Three stale places, found by writing the record rather than by either instrument

All three were left standing by `D-41` earlier the same day. **All three are corrected in place with the reason kept, never deleted.**

| Where | What it still said | Found by |
|---|---|---|
| `0.1` rejected-items table | "The language switcher, **cut permanently**, `D-02`" | Claude, writing `D-42` |
| `0.1` section 9 | The language "is a label with no border and no press state, **because one language is locked and there is nothing to pick**" | Claude, writing `D-42` |
| `_wf.css` collapsed-rail block | Two comment blocks, one of them quoting the same sentence as a styling rule, the other a near duplicate of the first | Claude, reading the block to scope a selector |

**What "permanently" was right about is still right:** no second language ships. What it got wrong was **reading a decision about content as a decision about a control**. And section 9's reasoning was sound while its premise moved under it, which is the failure the "markdown stays alive" rule exists to catch, appearing twice in one node on one day.

### Two rendering defects, both found by measuring rather than by looking

| Defect | Cause | Fix |
|---|---|---|
| In the **collapsed rail**, the footer's panel opened past the right edge of the screen at 1280 and 1440 | `.is-rail-collapsed .wf-lang-wrap.is-open .wf-lang-pop` was written for the rail and **matched every language control on the page**, beating the footer's own rule on source order. **It shipped in `D-41`:** that pass measured both rail states but never opened the footer control in the collapsed one | Selector scoped to `.wf-rail-amb` |
| At 360px the footer panel opened at **x = -174** | The base band wraps, so the control that sits at the far right on desktop sits at the **left margin** on a phone, where opening leftward from its right edge leaves the screen. The right-edge anchor was a `D-41` fix for the opposite failure | Keyed on the **content column** with `@container col (min-width: 640px)`, which is what every wrap rule in this file has been keyed on since the scaffolding audit |

**Measured.** 4 pages x 7 widths, no page scrolling sideways anywhere. The social set in the brand column and absent from the base band on every page. Two controls per page, nine options in each, both moving together when either is used, `lang` staying `en`, and every panel fully on screen at 360, 900, 1280 and 1440 in both rail states.

**Not done, unchanged:** `2.4`, `2.5`, `2.6` and `2.1` are all `spec`. And `CLAUDE.md`'s locked row "Language | One, English" still carries the reading risk `D-41` named, now with more to say: **not only that a switcher may be drawn, but that eight of its options are deliberately inert.** That clause is still not written, because that file changes only on an explicit go.

---

## 25. The page gets centred, and the footer is rebuilt

**Founder, 20 August 2026, reading the rendered page on a wide monitor.** Two things in one message: the page does not stretch, and the footer is weak. Both were right and the first one was a single missing declaration.

### The measure was capped and never centred

`.wf-screen-body` carried `max-width: 1440px` **and no auto margin**. On a 2000px monitor the whole application sat against the left edge with 560px of dead grey on the right. **The cap was right. The centring was missing.** And because the cap sat on the app box rather than on the measure, no band inside it could ever reach the edges of the screen either, so the header rule and the footer bands stopped short of both sides. **One missing declaration was doing two kinds of damage.**

**The fix is one declaration in three places rather than three declarations.** The header, the main column and every footer band share `padding-inline: max(gutter, (100% - var(--wf-content)) / 2)`. Their content edges cannot drift apart because there is nothing to keep in sync, and it serves 360px and 2560px with no breakpoint of its own.

**Three rules had to be removed, and each had been correct when it was written.**

| Rule | What it was for | Why it had to go |
|---|---|---|
| `.wf-header { padding: var(--wf-s-1) }` | The header's own inset | A `padding` shorthand beats a later `padding-inline`, so the header alone stayed uncentred while main and footer moved |
| `.wf-header { margin: -16px -16px 0 }` below 900 | Pulling the header out of `.wf-screen-body`'s 16px padding to reach the edges | That padding is gone. The margin then pushed the header **16px past both edges** and put a sideways scroll on every page below 1200 |
| `.wf-foot-cols` fractions inside `@media (min-width: 900px)` | The 19 August scaffolding audit's fix | It sat later in the file than the container query that replaced it and **beat it silently.** This is how a container query stops working with nothing reporting an error |

### The footer, rebuilt as three bands

**Four became three.** The interlinking block is one hairline and one sentence; a band is a promise of weight it does not have, so it is the last row of the main band. **Nothing left the footer.**

| Change | Why |
|---|---|
| **The brand block leads with the logo slot** | It opened with "CS2 Clutch" set in bold, which is a placeholder pretending to be finished. The logo is an asset stage 06 draws and what this stage owes it is **the space it will occupy** |
| **The about line is one sentence** | Published chance, current value, tested return before the spend, and a round checkable after it. Principle 1 and `D-14`'s stated limit in one line |
| **The language switcher moves into that block** | One day after `D-42` put it in the bottom row. Both supplied references put it here and the reason survives the reference: **it is the only control in the footer that changes how the whole page reads.** Wide with the full name here, two characters in the rail, **one function writing both so they cannot disagree** |
| **The compliance statements leave column 4** | **Not a decision.** `0.2` has said since it was written that the statement belongs "beside the legal identity and the copyright". The render had it stacked in a column where it made that column three times the height of every other one |
| **The trust row is three kinds on purpose** | A way to reach us, a statement about who may be here, a claim about what we accept. A stranger checks all three in one look |
| **One brand art slot, and it is an orphan** | Founder request. No barrier code, no job, no compliance constraint, and it ships with that printed. `aria-hidden`, and **because it carries nothing it is the first thing to go** when the column can no longer hold five |

**Play holds two, and that is not an omission.** The column is inherited and filled with what is live, and the LATER modes enter it as they ship, exactly as they enter the rail. **A short column is the truth about the round.**

### Four layout defects found by measuring, all fixed

| Defect | Cause | Fix |
|---|---|---|
| Every page scrolled sideways 16px below 1200 | The header's negative margin outliving the padding it cancelled | The margin removed with the padding |
| `363 777 660` **broke after the second group** at 1440 | The scaffolding panel leaves a 952px column there, and four cells at 28px mono do not fit it | The figure steps down instead of wrapping, and the step is asked of the column |
| A 26px sideways scroll at exactly 900 with the rail collapsed | The nowrap that stopped the figure breaking **also held "Not available" on one line**, and in mono that string is wider than the track four columns leave at that width | Scoped with `:not(.wf-fig-missing)`. **A figure may not break, a printed absence may** |
| Cookie settings rendered as a filled button in a column of links | Its base rule was **lost in the rebuild of the footer block** and it fell back to the generic button styling | The rule restored, with the reason it exists written above it |

**Measured.** 15 pages x 7 widths x both rail states, 196 checks, **no page scrolling sideways anywhere.** The header, the main column and the footer bands share one content edge at every one of nine widths from 360 to 2560, the measure caps at 1220 and centres from 1920 up, and the brand art slot appears only where the column can hold five.

**One known dead link, and it is not new:** the footer's Cases route points at `catalogue.html`, which is `3.1` and still `spec`. It was there before this rebuild.

**Not done, unchanged:** `2.4`, `2.5`, `2.6` and `2.1` are all `spec`. And `CLAUDE.md`'s locked row "Language | One, English" still carries the reading risk `D-41` named, with `D-42`'s eight inert options to add to it. That clause is still not written.

---

## 26. Five link columns, and one row that is not drawn

**Founder, same day, reading the drawn band.** Three asks: one game in Play, a Cases column with the cases we put forward, and a Help column carrying FAQ, Provably fair and contact.

### The one place the ask collided with a rule, and how it dissolved

The founder asked for Help **instead of** Play responsibly. **`CLAUDE.md` says the opposite in as many words:** "Provably fair and Responsible play are carried by the footer, which holds each in its own column." **Responsible play has had no other carrier since `D-40` took it off the rail.**

**Separating the halves dissolved it.** Of the three things wanted in Help, only Provably fair was already placed, **and it was not in Play responsibly, it was in Play**. So Help is built from Provably fair plus the contact route, **Play responsibly keeps its column untouched**, and nothing is displaced. The rule holds: each still has a column, they are just not the same two columns as before.

**Provably fair earns the move on its own merits.** A person looking for the proof is checking us, not choosing a mode.

### The FAQ row is not drawn, and the reason is on the page

`sitemap.md` cut the baseline's FAQ **on an argument rather than on scope**, and the argument is recorded: on the live product the FAQ is the whole of the age control and the whole of the geo statement, both of which move to real surfaces here, `2.1` and `6.1`, and the residue goes to `0.10` Support.

**A row for it would be a carrier promising a destination the map does not hold**, which is the rule applied to the rail, the account menu and the mobile bar in turn. **So the absence is printed in the column instead**, in the smallest type in the footer: "No FAQ: its two jobs moved to the geo gate and to Responsible play, and the rest went to Support."

**That is a question handed back rather than a refusal.** Reopening the FAQ needs a node before it needs a link, and the founder can decide it with the argument in front of them instead of discovering the row missing.

### Play holds one, Cases holds the few

| Column | What is in it | Why |
|---|---|---|
| **Play** | Cases | **One game, because the product has one.** The LATER modes enter as they ship, exactly as they enter the rail. A short column is the truth about the round |
| **Cases** | All cases, then Ironbound, Warsteel, Coldfront, Nightfall | **The four this prototype already draws** on Home and on `3.3`, not four plausible-sounding new ones. **Which four deserve the slot is a merchandising decision and it is not made**, printed beside them |
| **Help** | Provably fair, Contact support | Plus the FAQ absence, printed |
| **Company** | Four legal documents and Cookie settings | Unchanged |
| **Play responsibly** | Responsible play, Where we operate | Unchanged. It is the divergence this node is built on |

**The Cases column is not the interlinking row.** The row points a crawler at the priority indexed set; the column points a person at the cases we are putting forward. **They may turn out to be one list**, in which case the row goes and the column stays. `3.1` decides that.

### What it cost in layout

Six tracks plus the art slot is seven inside a measure of 1220. **Every step is asked of the content column, never of the window:** one column, then two with the brand block taking the whole row, then three, then six, then seven with the art.

**One defect, and it was mine to make twice.** The art slot's own breakpoint and the seventh track's were set to different numbers, so between them the art wrapped to a row of its own under the brand block and stood there as a 240px empty box. **They switch at exactly the same width now.**

**Measured.** 15 pages x 7 widths x both rail states, 196 checks, **no page scrolling sideways anywhere.** Six columns at a 952px content column, seven from 1180, three from 760, two from 480, one below that, and the accordions still collapse below 900 with every link in the DOM.

**Still open and now printed on the page rather than only here:** whether an FAQ node is reopened, and which four cases the column carries.

---

## 27. Stacking is not merging, and the language finds its third address

**Founder, same day, two messages.** Put the order back to Company then Help, **and put Play responsibly under Help** rather than beside it. Then: move the language above the payment marks.

### Merging was refused. Stacking is not merging

The question before this one was whether Help and Play responsibly should **merge**. **The answer was no, on three grounds, and all three are about taxonomy.**

| | |
|---|---|
| **The rule** | `CLAUDE.md`: "Provably fair and Responsible play are carried by the footer, **which holds each in its own column**." Responsible play has had no other carrier since `D-40` took it off the rail |
| **The kind** | Help is *I have a problem, help me*. **A limit you set on yourself is not help, it is a boundary.** Filing self exclusion under a support heading reframes a compliance instrument as customer service |
| **The divergence** | The compliance section is the whole reason this band diverges from the baseline: no responsible play route, no footer link, no age statement anywhere, `baseline.md` section 6 |

**Stacked, it keeps its own heading, its own accent bar and its own list. What it shares is a grid track**, which is a layout fact. **The section is still nobody's subheading.**

**The literal wording is bent by this and it is said out loud rather than reasoned away.** "Its own column" becomes "its own titled section in a shared track". **What the rule protects is intact; what it happens to say about geometry is not.** If that distinction ever stops being obvious in the drawing, the stack goes back to a column.

**What it fixes:** two sections of two rows each, side by side, read as one half empty block. **Stacked, the track fills and the row of column headings stays a row.** Four tracks of links now instead of five, so every one of them gets more width.

### The language switcher's third address in two days

Band 4 by `D-42`, the brand column by `D-43`, above the payment marks now. **That is a lot of moving for one control, and what settles it is a reason rather than a preference.**

**This cell is already the page's meta corner:** what we accept as payment, and now what language you are reading. **The brand column answers who we are**, and a preference of the session is not part of that answer. `D-43` put it there on two references that do; **the references were right about the shape and wrong about the kind.**

**It is drawn to the width of the marks under it**, so a control and a row of marks read as one cell rather than two things that happen to be near each other.

### One defect, and it is the second of exactly the same shape

**The rail's collapsed tooltip rule matched by attribute and was not scoped to the rail.** The footer's language control carries the same `data-lbl`, because it is the same control, so **focusing it in the footer drew a rail tooltip off the right edge of the last band and pushed the page 105px sideways** in the collapsed state.

**`D-42` fixed the identical leak in the panel rule two days ago.** A rule written for the rail, matching by class or by attribute, reaching a copy of the control somewhere else on the page. **Both are scoped now**, and the pattern is the one to look for the next time a control exists in two carriers.

**It was found by opening the control rather than by loading the page.** The page sweep at that width and that state was clean: the tooltip needs focus, and nothing in a load-and-measure pass focuses anything.

**Measured.** 196 checks over 15 pages, 7 widths and both rail states, no sideways scroll. The language panel fully on screen at 360, 900, 1440 and 2000 in both rail states, the control matching the marks under it at every width above the stacked step, and the rail's own tooltip still firing on hover and on focus.

---

## 28. The stage at rest, the count it follows, and one naming scheme for the states

**Founder, 20 August 2026, three things in one message.** The state list is chaos and two lists disagree. The screen is missing phase 1 at two and at five. And the strip under the artwork could carry the case's own skins, moving.

### The strip: a refusal paid off rather than reversed

On 19 August the lane went from nine tiles carrying a value and a chance each to nothing at all, and **the node printed what that cost in its own words**: "the stage now shows what the reveal will look like rather than what is in the case, so a person who reads only the first screen learns the case's name, its cost, its tested RTP and its expected value, and nothing about its contents."

**The founder's idea separates the two things that refusal had welded together.** What was refused was **figures on the lane**, and it stays refused. What was lost with them was **the items themselves**, and nothing required that. **An artwork is not a claim.** No value, no chance, no name, no pointer, and the first screen answers what is in this case again, in the region that will show the same objects moving one tap later.

**The drift has a job, which is the test `CLAUDE.md` sets for motion.** Principle 2 cuts motion without an emotional or informational job. **Informational: a strip that moves is legibly longer than its frame**, so it reads as a sample of a set rather than as the set. **Emotional: principle 4.**

| Limit | Why |
|---|---|
| **No pointer, ever, in phase 1** | A marker over an item before a roll exists points at a result nobody has decided, which is `E2`'s near-miss objection arriving one phase early |
| **It stops under `prefers-reduced-motion`** and renders the same items still | Section 7.3. **A drift a person cannot switch off is decoration with a job description** |
| **It never accelerates into the reveal** | `E1`: the roll is settled before the animation. A stage that speeds up on the trigger is the interface pretending the roll is happening now |

**The track holds the item set twice and shifts by exactly half**, which is what makes the loop seamless without the second copy reading as a repeat. **The lanes do not share a phase:** five tracks moving in lockstep read as one object sliding behind five windows rather than as five samples of the same set.

### Phase 1 at two and at five, and the matrix had said it was unchanged

The node has said since it was written that the stage is "the reveal lane standing still" and "the same region holding the same object in two states rather than two layouts trading places". **Its own state matrix then said "count switch at more than one: phase 1 unchanged"**, which made that true only at a count of one.

**A stage that shows one lane and then opens five is a layout trading places at the moment of the tap**, which is the thing that paragraph exists to forbid. **So the stage at rest takes the axis and the count the reveal will use**, and the geometry is the reveal's own: one horizontal, two or five vertical and side by side, shorter from three up.

**One, two and five are walkable and three and four are not**, which is a prototype fact rather than a product one: two is the shape and five is the load, the same pair `D-35` drew for the reveal and the outcome, so three and four would be two more pages saying what these two already say. **The counts that have a page behind them are links now**, so the switch walks the prototype instead of only looking like it would.

### Two lists, two answers, one set of files

**The founder asked what the difference was between them. There was none in the files and every difference in the reading.**

| Reader | What it printed | Why |
|---|---|---|
| The flat "built so far" list | `3.3` for **all eleven** states of the case screen, as "Case screen, <state>" | It used the host's code and **stripped the code out of the state's own label** |
| The list on the screen itself | `3.4` through `3.7` for the same eleven pages | Those codes were **typed into the label text** |
| The flow walker | Resolved a state by **searching for its code inside a string** | So a state could only take part in a flow if somebody had remembered to prefix its label |

**The code is a field now.** Both renderers read the same two fields: the state's own node code where it has one, the host's where it does not, and the state's own label untouched. **A state with no code of its own is a variation of its host node and is shown as one**, rather than borrowing a number it does not have. **Twenty-nine states across the registry gained the field in one pass.**

**And the rows are in flow order**, which they were not: the two phase 1 states at a chosen count had been appended after `3.4` because they were added last. Phase 1 first, all of it, then `3.4`, then the open, then the outcome, then the interruption, then the two figure conditions that are not phases at all.

### Two small defects fixed while measuring

- **The five count buttons and their label did not fit one row of a 360px screen**, so the label wrapped and pushed the fifth button onto a line of its own. The group carries the same words as its accessible name, so the visible label leaves below 420px and a reader loses nothing.
- **The roll count line above the stage still read "one roll" at two and at five.**

**Measured.** 17 pages x 7 widths x both rail states, **224 checks, no sideways scroll**. Both navigation lists print the same code and the same label for all fourteen pages of `3.3`, the stage carries one, two and five lanes with no pointer in any of them, the drift stops under reduced motion, and the trigger reads 12.40, 24.80 and 62.00 against a balance of 74.20.

**Still open, unchanged:** `2.4`, `2.5`, `2.6` and `2.1` are `spec`. The sold state and the count above the balance are still not drawn, and `D-38` and `D-35` named both as gaps rather than leaving them to be discovered.

---

## 29. The stage is two objects, and one of them stopped multiplying

**Founder, same day, reading the drawn stage at a count of two.** The big box should multiply with the count. **The strip below should not:** it is the showcase of this case, and what is in the case does not change because somebody asked for two openings. And it should carry the picture, the name, the price and the chance, **and nothing else.**

### One object was doing two jobs

`D-46` had made the drifting strip multiply along with the boxes, on the node's own reasoning that the stage is "the reveal lane standing still". **Splitting them dissolves the conflict the 19 August cut was about.**

| Object | What it is | What it prints |
|---|---|---|
| **The reveal boxes** | **One per chosen roll**, each the place one roll's artwork lands | **Nothing.** A track is not a listing, and no box carries a pointer |
| **The showcase** | **One horizontal strip, and it never multiplies** | **Artwork, name, current value, published chance.** Nothing else |

### Why the figures come back without the reading behind the cut being reversed

On 19 August the lane went from nine tiles carrying a value and a chance each to nothing at all. **The founder's reading then was that it was too much information on the stage, and that reading stands: the stage carries none of it.**

**What the cut was enforcing was `D2`**, in the node's own words: "the rule against a value with no chance beside it binds any surface that **prints** a value, and the honest way to satisfy it here is to print no value, not to print two." **That was the honest answer for an object that was the reveal's track.** The showcase is not that object. **Once the strip is a listing rather than a track, printing both is not the compromise, it is the requirement.**

**And it pays a cost the node has carried in writing since 19 August:** that a person who reads only the first screen learns the case's name, its cost, its tested RTP and its expected value, **and nothing about its contents**.

### Four fields and no fifth, and two costs stated

The ticket range, the wear axes and the outbound market link stay in block 5, the surface that makes those figures checkable, and **the strip routes to it** rather than trying to be a second one.

- **Two surfaces printing one pair is a real cost.** They render from one source, and if they ever disagree the page is broken rather than merely untidy.
- **The strip carries `aria-hidden` and the table below it does not.** Nine items read twice is nine items read twice, and a moving region is a poor thing to make a screen reader walk.

### The guest gets the showcase, and that half was a derivation

`D-32` kept the **lane** off the guest screen because a lane is the reveal's track and a guest is two steps from a reveal. **The showcase is not that object.** A guest is the person most deciding whether this case is worth it, which is principle 1 and principle 3 pointing the same way. **Nothing in `D-32` required the contents to be hidden from a guest; it required the track to be.** The guest still sees one box rather than a lane, because a guest has no count to choose.

**It was not asked for and it is marked as such**, so reversing it is one word.

### Measured

**17 pages x 7 widths x both rail states, 224 checks, no sideways scroll.** One box at a count of one, two at two, five at five, on all four pages that carry a stage. **One showcase strip on every one of them**, nine items rendered twice so the loop is seamless, no pointer anywhere in phase 1, and the drift stopping under reduced motion.

**One defect fixed while measuring:** at 360 the value and the chance did not fit one line of a 136px card and "47.30 coins" broke across two, which is a figure a person has to reassemble. **The pair stacks at phone widths and the unit stays**, because a figure without its unit is `0.11` rule 1 broken to save a word.

**Still open, unchanged:** the sold state and the count above the balance, both named as gaps by `D-38` and `D-35` rather than left to be discovered.

---

## 30. One stage, one size, in every phase

**Founder, 20 August 2026, six drawn states side by side.** The frame that holds the case, the reels and the skins has to be the same block in all of them.

### The measurement, before

| Page | Frame at 1440 | Frame at 360 |
|---|---|---|
| `3.5` the reveal, one roll | **179** | **128** |
| the three figure conditions | 330 | 146 |
| `3.6` the outcome, one item | 370 | 338 |
| `3.5` the reveal, two and five | 335 | 260 |
| `3.6` the outcome, five items | 479 | 469 |
| `3.3` phase 1 | **501** | 380 |

**The node has said since it was written that choosing, opening and the outcome are one address** and that the person never navigates during the main job. **A region that changes height when a state changes is three layouts wearing one URL**, and everything below it, the commit block, the Best drops row and the whole drop table, moved up and down under a person walking one flow.

**One token now, `--wf-frame-h`: 460px from 900 and 380 below it.** All fourteen pages measure exactly that at both widths.

### The content is centred, and what stretches is what the phase is about

**A phase with less to show shows less, in the same place.** What does stretch is the thing the phase is for, and two of them grew because the box stopped being their size.

- **The single-roll reveal was a row of 72px tiles floating in the middle of a 460px frame**, smaller than a card in the Best drops row underneath it, while the vertical reels already filled theirs. It is one lane of 360 by 260 now, which is what section 7.2b means by "the wide axis is the one that gives the artwork its room".
- **The outcome cards sized to their own content**, leaving the difference as empty grey inside a bordered box. The grid fills the stage and the artwork takes what is left after the chance, the name and the control.
- **Phase 1's boxes take whatever the frame has left** after the showcase and its route, so choosing one, two or five gives the same frame with differently shaped boxes in it.

### The batch receipt left the frame

One line per roll made the five-roll outcome the tallest stage on the page and the one-roll outcome the shortest. **The receipt is not the stage: it is what the stage produced**, and it belongs under it the way a receipt belongs under a purchase.

**No field was removed.** Float, pattern, phase and the per-roll proof link are still printed, still one line per roll, still in the order of the row above, which is the order of the reels they came out of. **`F1` and `F3` are satisfied exactly as they were.**

**Measured.** 17 pages x 7 widths x both rail states, 224 checks, no sideways scroll. **All fourteen pages of `3.3` report a stage frame of 460 at 1440 and 380 at 360**, against a range of 179 to 501 and 128 to 469 before.

### One defect shipped in section 30 and the founder found it, not the sweep

**The case boxes rendered as 2px lines.** `height: 100%` on a flex item whose parent's height comes from `flex-grow`: several engines treat that parent height as indefinite, so the percentage resolved to `auto`, and the `min-height: 0` set in the same change removed the only fallback. Every box collapsed to its own border. **`align-items: stretch` on the row was already doing the job**, and the percentage was overriding the thing that worked.

**Why 224 checks did not catch it, and this is the part worth keeping.** The sweep measured **the stage frame**, and the stage frame was exactly right: 460 at 1440, 380 at 360, on all fourteen pages. **The row inside it was 239px tall and every box in that row was 2px.** A container measurement cannot see a collapsed leaf, and the whole finding of section 30 was about container heights, so the instrument was pointed at the one thing that was already fine.

**The sweep now asserts leaves as well.** Any statically positioned element inside the stage frame that is wider than 40px and shorter than 6px is a collapse: nothing in this prototype legitimately looks like that.

| | |
|---|---|
| **Before** | boxes 239x420 reported as the row, each box **2x420** |
| **After** | boxes 239x420, each box **239x420** at one, **239x168** at five, **182x56** at five on 360 |

---

## 31. The account control moves to the right edge, loses its name, and its menu becomes reachable

**Founder, 20 August 2026, reading the drawn header.** Move the profile to the right side. Drop the nickname, avatar only. And make the hover menu reachable, because the pointer moving down towards it closes it.

### The order was a first reading of a capture, and the baseline disagrees with it

Node `0.1` has said since it was written: "the account control, the **two figures**, the **deposit control**". **`baseline.md` records the opposite**, in the section on the header: "`.user-panel-right`, right aligned at `x=1174`". **The live product puts the user panel at the right edge.**

**And the new order is the order of the job:** what I have, how to add to it, who I am. **The account control is the least used of the three and it is the one that opens a menu**, so it belongs at the edge the menu hangs from.

### One control in two forms was the defect

It carried the display name on desktop and dropped it at 360. **That is a difference a person can see and cannot explain**, and the node's own state matrix printed it as two rows: "Avatar and name" against "Avatar only".

**The name is not information a signed-in person needs on every screen: they know who they are.** What it is for is confirming **which** account you are in, and **that question is asked at the moment the menu opens**, so the answer moved there as the menu's first line. **It stays in the control's accessible name**, so nothing is lost to a reader.

**Desktop and mobile are one control in one form now:** 44 by 44 at both widths.

### A hover menu you cannot move into is a menu that only works by click

The panel hung **four pixels** below the control, and those four pixels are outside the control's own box. **Moving the pointer down towards the menu left the control and closed the menu before it could be entered.**

**The gap is a visual decision and the hover target is a functional one, and they were the same box.** The panel keeps its gap and grows an invisible bridge across it, and because the bridge belongs to the menu and the menu is inside the wrapper, hovering the gap is still hovering the wrapper.

**This was never a keyboard or touch defect.** `0.1` section 5 already requires hover, click, Enter and Space to open it and Escape, an outside click and focus leaving to close it, and every one of those worked. **It was the one input the drawing appeared to support and did not.**

### Measured

The pointer walked from the centre of the avatar, through the gap, into the panel: **the menu reports `display: flex` at all three points**, at 1440 and at 360. Order in the header row is money, deposit, account, with the account control's left edge at 1372 of 1440 and 300 of 360. The control is 44 by 44 at both widths, carries no `.wf-acct-name`, and its accessible name is still "Account, [captured name]". **224 checks, no sideways scroll, no collapsed leaf.**

---

## 32. An icon is stage 06's. Its space is this stage's

**Founder, 20 August 2026:** reserve room for icons, there should be many of them, **and remember this is a game site that has to be interactive and engaging.**

### It is not a new rule, it is an existing one applied where it was not

The rail has followed it since it was drawn, in its own words: **"a destination whose icon has no reserved space gets one bolted on later, which moves every label in the carrier on the day it arrives."** The footer statistics strip follows it. The case tiles, the item cards and the showcase all follow it.

**Three carriers did not, and all three are the ones a person sees on every screen.**

| Carrier | Drew | Draws now |
|---|---|---|
| **The account menu** | Seven rows of bare text | A **20px** slot per row, Sign out included |
| **The mobile bar** | Bare text labels | A **22px** zone over the label, solid on the current item |
| **The two money figures** | A number and a caption | A **coin slot against the value**, not against the caption, because it is a unit mark rather than a decoration on a label |

**A carrier drawn without its icon zones is not simpler, it is unfinished.** The grey contract's "no icons" line was being read as "no icon zones", **which is the opposite of what it is for: the zone is structure and the glyph is look.**

### The founder's framing is already in `CLAUDE.md`

**"This is a game site and it has to be interactive and engaging."** Design principle 4 says it: high energy, neon accented, premium dark, **the main stage, not a back room**. What was missing was the operational consequence at this stage: **a stage 04 drawing that leaves no room for the icons stage 06 will add is a drawing that will be redrawn.**

**Written into `conventions.md` section 2 rather than into `CLAUDE.md`**, because it is how this stage draws rather than a rule that must hold across the project, and because it generalises a line that file already carries rather than sitting beside it.

**Measured.** Seven slots in the menu at 20px, two zones in the bar at 22px with the bar still 56px tall, two coin slots against the two figures, at 1440 and at 360. **224 checks, no sideways scroll, no collapsed leaf.**

---

## 33. The batch receipt becomes a disclosure beside the acts

**Founder, 20 August 2026:** this has to leave the page, maybe into a tooltip or behind an icon beside the buttons.

### The cards are the result, the buttons are the act, and this is the paperwork

`D-48` took the receipt out of the stage frame because it made the five-roll outcome the tallest stage on the page. **It was still in the flow**, and at five rolls that is five lines of float and pattern **standing between the results and the two acts**. The last thing read before a person spends again was machine detail.

**A drawer is the right carrier for it**, because what it holds is **how to check a result later, not what the result is.**

### What the drawer holds, and what it may never hold

| | |
|---|---|
| **In it** | Float, pattern and phase per roll, because `F1` owes them on this screen and a control on this screen is on this screen. A proof link per roll |
| **Still in the open** | **`F3`'s aggregate route, "Check all N rolls"**, in the link row, so the per-roll links are a convenience rather than the only way |
| **Never in it** | **The cost, the odds and the sell prices.** Design principle 3 binds those and none of them moved |

**The single outcome keeps its line in the open, deliberately.** One item has one line and it sits directly under the thing it describes. **A drawer for one line would be a control that hides less than it costs.**

### Escape had to beat `:focus-within`, and the account menu had the same defect

The control opens on hover, on click, on Enter and on Space, and it carries the bridge `D-49` gave the account menu. **Escape then failed on both, and for the same reason:** Escape closes the panel and returns focus to the control, **which is inside the wrapper, so `:focus-within` reopened it in the same frame.** The class came off and the panel stayed.

**A dismissal is a state and not an event**, held now until the pointer leaves or focus does. **The account menu was fixed in the same pass, because it was the same bug and it had already shipped.**

### Measured

At 1440 and at 360, on both batch pages: no `.wf-rolls` left in the page flow, the panel closed on load, **open on hover at 1440 and on click at both widths**, two rows and two links at a count of two, five and five at a count of five, **the panel fully on screen at both widths**, still open when the pointer crosses the gap below it, and **closed by Escape**. The stage frame is still 460 and 380. **224 checks, no sideways scroll, no collapsed leaf.**

---

## 34. A button label never wraps, and a control in a row is the height of that row

**Founder, 20 August 2026: total ban on a second line.**

"Open again for 24.80 coins" broke after the verb. **A label read over two lines is a label read twice:** the eye finds the act, loses the amount, and comes back for it, **on the one control where the amount is the decision.** And a wrapped label makes its control taller than the one beside it, so **a row of two equal acts stops being a row of two equal acts** on exactly the screen where they are meant to be equal.

**What gives instead is the row, not the label.** Below 599px the acts already take a line each at full width, which is where a long label gets its room.

**The roll detail control is the height of the acts now.** It sat at the 44px tap floor beside two 60px acts, **so a row of three controls read as two controls and an afterthought.** It still does not try to look like an act: it is the width of an icon and they are the width of a sentence.

### The instrument had to change with the rule, and it took three passes

| Pass | What it did | Why it was wrong |
|---|---|---|
| Height against line height | Flagged 216 of 224 checks | **A height test is not a wrap test.** Every square control in the file is tall by design: the rail toggle, the sound control, the deposit control |
| Distinct rect tops from a range over the text | Flagged the language control and every favourite | **An icon slot and its text sit on the same line box** and round to neighbouring pixel values |
| **Spread of rect tops against line height** | **Clean** | Two line boxes is two lines. Tops a pixel apart are one |

**224 checks across 17 pages and 7 widths report no wrapped label anywhere.**

---

## 35. The screen list keeps its place and shows where you are

**Founder, 20 August 2026:** clicking a row navigates and throws you back to the top of the list, so you cannot see what is selected and you lose the place you were reading.

### Two parts, and they are not the same part

**Restoring the offset is what keeps a person where they were.** **Bringing the current row into view handles the arrival that did not come from the list**: a link inside the page, a flow step, a typed address. The offset is restored first and the row is only pulled in if it is not already visible, **so the common case does not move at all.** It stops the moment a person scrolls the list themselves, and it tells its own writes apart from theirs.

**Both lists have it:** the screen panel on the wireframes and the roadmap sidebar on the IA and document pages.

### Three defects on the way, and the third is the one worth keeping

| | What happened | What it teaches |
|---|---|---|
| **1** | `scrollTop` set on a **detached** element. The panel is built, then appended | An offset written before the element is in the document is discarded, and its rect is all zeros |
| **2** | **Measured too early.** At render time the current row sat at y=675 in an 800px panel, so it looked visible and nothing moved. **The rows are two lines once the real type is applied**, and the same row ends up at y=1694 in a panel 2209 tall | **An honest early measurement is the same as a wrong one.** It runs again on the next frame, on load, and when the fonts resolve |
| **3** | **A comma.** `querySelector('.wfp-state.is-current, .wfp-done.is-current')` returns whichever match appears **earliest in the document**, not the first selector that hits | The panel opens with a "Built so far" list whose current row is always visible near the top, **so the reveal always found a row that needed no revealing.** It asks for one selector at a time now, in priority order |

**Measured.** Arriving cold on the last state of `3.3`: offset 1308, current row visible. Scrolling to 380, navigating from the panel: offset restored, current row visible. Arriving on a page in a new tab in the same session: offset restored, then corrected to bring the row in. **224 checks, no sideways scroll, no collapsed leaf, no wrapped label.**


---

## 36. Node 2.4, sign in: one card, two carriers, five pages

**Built 21 August 2026, after `D-54` changed the carrier and before a pixel was drawn.** The founder's decision: sign in stops being a page a person is sent to and becomes a dialog opened over the surface they are already on, drawn once as a canon and then mounted wherever a guest meets a control they cannot use. **The IA was amended first**, `ia/docs/pages/signin.md` section 0.9, and the rendered node page with it.

### What the change is worth, and it is smaller than it sounds

**A dialog does not remove a step.** The Steam round trip is unchanged, the gate still fires first, the tap count in `CLAUDE.md` is untouched. **It removes a loss.** On a page the case a person chose, the count they set and the price they were reading are behind them; in a dialog they are behind the scrim, still on the screen. The route defect in `flows.md` narrows from four screens to three and **does not close**, and `flows.md` now says so at the place it counted them.

### The address survived, and this stage drew it

`/signin` is still a real address, and these five pages are it: **the cold arrival for a typed URL, a deep link, a session with no script, a crawler, and the node's own "already signed in" state, which exists precisely because a person can type it.** Deleting the address would have deleted four reasoned rules out of the node's own SEO checklist without a decision being taken about any of them.

**What this carrier has that the dialog will not:** the H1, the H2 outline, the footer `0.2`, and block 6 as a real crawlable link. The dialog gets no H1 because the host page owns that outline, no footer because the surface behind already has one, and no block 6 link because the dismissal is block 6.

### The card is built once, in `_nav.js`

`authCard(state, carrier)` is the only place this content exists. **Six copies of one statement is how five of them rot and the shortest becomes the real one**, and the statement is the reason the node exists. The five pages differ by one attribute, `data-state`, because they are states of one document and not five documents.

| Page | State | What is different |
|---|---|---|
| `signin.html` | Consent not given | Both declarations clear, the provider control a real `disabled` button rather than a dimmed div, and **the reason in words** under it |
| `signin-consent-partial.html` | One of two given | The control stays inert and the text **names which declaration is missing**. Two declarations means two failure messages |
| `signin-consent-given.html` | Consent given | The control becomes available and **nothing else moves**, because a card that rearranges itself when a box is ticked has moved the target a person was aiming at |
| `signin-steam-refused.html` | `2.5` | The failure replaces blocks 1 and 3 in place, **block 2 stays visible**, and the message names which side failed with the reference as a secondary line rather than as the message |
| `signin-steam-unavailable.html` | `2.6` | The failure is Steam's and the sentence says so first. **No spinner and no promised time**, because the retry interval is `[?]` and a countdown that expires into the same failure is worse than none |

### Three things carried in the open

- **Every field of the "what we read" list is `[?]`.** What Steam OpenID returns and what the Web API returns are technical facts with no source opened in this repository, and **a permission list written from memory is a permission invented from memory**. The rows are drawn, the rule is drawn, the values are not.
- **The starter credit and its withdrawal threshold are both `[?]`**, and `C4` is printed beside them anyway: whatever the figure is, it is stated before the deposit and can never rise.
- **The starter credit stays on screen in `2.5` and `2.6`.** The node replaces blocks 1 and 3 on a failure and says nothing about block 5, so cutting it would have been a silent divergence. **Two things about that are worth a second look and are raised rather than fixed:** an offer beside a failure message, and, in `2.6`, an offer that cannot be acted on while the provider is down.

### Measured

**294 checks**, 22 pages by 7 widths by both rail states, no page scrolling sideways at any width, no collapsed leaf, no wrapped button label. The only failures are the two known `catalogue.html` 404s, which predate this step.

**The node's one hard adaptive requirement, checked rather than assumed:** blocks 1 and 2 both above the fold at 360px. The consent block ends at 517px in the default state and 501px in the partial state, so both clear a 640px viewport and a 800px one. **In `2.5` at a 640px tall viewport the consent block starts above the fold and ends 30px under it**, which the node permits, because there the requirement is that block 2 stays visible rather than that it fits above the fold. Printed rather than rounded off.

---

## 37. The sign in dialog, and it goes out onto the guest surfaces

**Built 21 August 2026, same day as section 36 and after it.** The founder brought three competitor arrival modals and made two decisions: `D-55`, four providers, and `D-56`, the split between the dialog and the address. **The point, in the founder's own framing: a person is never taken off the page they are on.**

### The canon is drawn over the case screen, and that is the argument

`signin-dialog.html` is a copy of the guest case screen with the dialog pinned open, which is how every other state page of `3.3` already works. **Drawing it over a plain surface would have illustrated the frame and hidden the reason:** the case a person chose, the count they set and the price they were reading are behind the scrim, still on the screen, so they can see the thing they are signing in for while they decide whether to sign in.

### Four providers, one of them the act

**Steam full width as the primary control; Google, Discord and X as one secondary row.** The difference is structural rather than decorative: **Steam is the only provider that can receive a skin, so it is the only one drawn as the act.** Four equal buttons would say the four are equal.

**The price is printed beside the three, not after the deposit:** those three get you in straight away, and to take a skin out you will need Steam linked. `C4` generalised, what is required to withdraw is stated before the money moves.

**It cost three states the map did not have**, listed in `ia/docs/sitemap.md` and in node `2.4` section 0.10.2: no Steam linked at `5.3`, link Steam at `5.1`, and a person with no Steam about to spend at `4.1`. **None is built and all three are debt.**

### The order changed in both carriers

**The two declarations come before the provider controls now.** `D-54` fixed that the block order never differs between the carriers, so it changed in both or in neither. **One inert control above its own explanation was tolerable, four is a wall of dead buttons a person meets before being told why they are dead.**

### The dialog contract, measured rather than asserted

| Property | Result |
|---|---|
| Escape closes it | yes, and focus returns to the control that opened it |
| The scrim area closes it | yes |
| The close control closes it | yes |
| Focus moves in on open | yes, onto the close control |
| Tab is trapped inside | yes, both directions |
| The surface behind is inert and still there | yes. Nothing is unmounted and the page cannot scroll behind the scrim |
| Opens from the header on every guest page | yes, and **the `href` stays real**, so a middle click, a copied link and a session with no script all reach `/signin` |

**The trigger keeps a real address on purpose.** A destination reachable only by a script handler does not exist for a keyboard either, `0.13` section 8.

### Measured at 360

**The dialog is a full height sheet below 599px and a centred card above**, `D-54` section 0.9.8. At 360 the consent block ends at 513px and the Steam control at 581px, **so both clear a 640px viewport**, which is the node's one hard adaptive requirement. The secondary row ends at 666px and the four absolute lines at 880px, both inside the dialog's own scroll.

### What was not taken from the captures

**No email field and no password field**, which the node already forbade under `B6`. **No single bundled checkbox**, because one gesture answering two questions is exactly what `D-26` split. **No separate sign-up route**, because there is no separate registration here and a second door implies a first one that is different.

---

## 38. The dialog gets shorter, `D-57`

**The founder read the built dialog and said it was too long.** It is 659px tall at desktop instead of 877, and 847 instead of 946 at 360. **Nothing the node requires was removed to get there.**

| Width | Before | After |
|---|---|---|
| 1440 and 900 | 877 | **659**, and the picture is beside the content |
| 600 | n/a, it was one column | **779** |
| 360 | 946 | **847** |

**Most of it came from the layout.** The image slot moved beside the content above 600px: **stacked, the picture spends 150px of the one axis the dialog is short of; beside the content it spends an axis that was empty.** That is 150 of the 218 saved and it cost nothing.

**The rest came from four sentences, each of which was answering a question the person had not asked.** They are in node `2.4` section 0.10.5 with the reason each one was not load bearing. **The rule this leaves behind: a surface owes a person what to do, and the node owes the reader why.**

**The requirement is still met and still measured:** at 360 the consent block ends at 431px and the Steam control at 499px, so both clear a 640px viewport with more room than before.

### Two defects the reorder found, and the first is the third of its kind in this file

- **A media query lost to a later flat rule, again.** `@media (min-width: 600px)` set the art column to full height and the plain `.wf-dlg-art` rule below it set 120px back, so the picture rendered as a small box in the corner of a two column grid. **This is now the convention:** a responsive block goes after everything it overrides, and both dialog breakpoints sit at the end of their section.
- **Below 600 the sheet kept its 460px cap.** From 500 to 599 it rendered as a full height card with margins down both sides, **which is neither of the two shapes the node specifies.** A sheet is full width or it is not a sheet.

### Cleared at the same time

The three untracked PNGs in the repository root, `_a_top.png`, `s1440-top.png` and `wf-1440-top.png`, were measurement screenshots from 18 and 19 August that a run wrote to the working directory instead of the scratchpad. Unreferenced, never committed, and showing a page count two sessions out of date. **Deleted.**

---

## 39. Nothing on the sign in surface is disabled, `D-58`

**Founder decision of 21 August 2026, from category experience:** a person meets a dead control, cannot see what to do about it, and **either leaves or writes to support**. Four dead controls in a row is that four times over, which is the wall section 37 already named.

**`D-26` is enforced exactly as before.** The press does not sign anyone in. **The baseline's defect was that its provider buttons worked with the box unticked**, with no `required` attribute anywhere; these do not work. **The collision was with the word inert in the node's wording, not with the rule underneath it.**

### Built as behaviour, because a still picture of a press cannot be reviewed

Convention section 2: a live screen, not a diagram. **The two declarations really toggle and the four providers really refuse.**

| Step | Result |
|---|---|
| Ambient, nothing pressed | "Both declarations are needed before you sign in" |
| Press with nothing declared | Both marked on themselves, **"Tick both to continue. Neither declaration has been made yet."**, focus on a checkbox, **no navigation** |
| Press with one declared | **"The age declaration is still missing."**, no navigation |
| Both declared | `aria-checked` true on both, **zero disabled elements in the dialog** |
| Press with both | Goes through |
| The terms link inside a declaration | **Navigates and ticks nothing.** Opening the terms is not agreeing to them |

**One still exists too**, `signin-blocked.html`, so the state has a page like every other state of this node.

### What the mark is, in grey

Grey has no red, so a missing declaration is marked with **weight and a rule**: the box takes a second pixel of border and the full ink, the label goes from dim to full, and the consent frame brightens. **Stage 07 colours it. This stage decides that the mark exists and where it sits.**

### The clause of `CLAUDE.md` this needs, written out and not yet applied

The compliance paragraph says "two separate checkboxes with the provider controls **inert** until both are set". **The word is now wrong and the sentence around it is right.** The replacement is in `docs/decisions.md` D-58, and it replaces the clause rather than sitting beside it. **Not written, awaiting an explicit go.**

---

## 40. The live feed is drawn into the shell, and the case tile loses both markers

**`D-59`, `D-60` and `D-61` rendered, 21 August 2026.** The IA was amended first, on the same day, and this step draws what it says.

### The feed is built once and mounts on every page

`renderFeed()` in `wireframes/_nav.js`. **Twelve tiles doubled to twenty four**, and the number is inherited from the measurement Home's block already made rather than picked again: at 360px one row holds 3.9 tiles, so a loop needs eight before it can run without a gap, and twelve is the first count that still reads as a feed at 1440. **The loop needs more than that floor**, because the keyframe travels half the run and half the run has to be wider than the widest column it plays in. **Measured: 1628px of travel against a 793px column. It was 1088 against 793 at eight, which passes, and 1084 against 1180 in a wider shell, which does not.**

**The tile:** the item image leads, weapon and skin under it, the mode icon top right. **On hover:** the case with its own image and name, and the winner's avatar.

| Target | Goes to | Measured |
|---|---|---|
| Tile body | `result.html`, node `7.1` | `href` present |
| The case, in the hover layer | `case.html`, node `3.3` | `href` present |
| The avatar | **A public profile, which the map has no node for** | **Not a link.** Drawn as a target with the absence printed on it |

### Home's own ticker block was removed, and it went upward rather than away

**The first render put two live drop strips on Home**, the new global one and the block `1.0` had carried since it was drawn. The block is gone and **its comment is kept in the page** with the measurement it made, so the twelve is sourced and not re-derived. Its CSS went with it: **eleven dead rules removed rather than left**, because dead CSS is a rule a later stage finds and assumes is load bearing.

### The measurement overruled the placement, exactly as the node said it would

**`D-59` put the feed under the header, and node `0.8` pre-committed: "stage 04 measures what it costs the first screen at 360, and the measurement outranks this paragraph."**

**It was measured, and the paragraph lost.**

| | Without the feed | Under the header | After the content |
|---|---|---|---|
| The act on `3.3`, 360x800 | y=744, **above the fold** | y=886, **through the fold** | y=744, **above the fold** |
| Band height at 360 | | 143px | 143px |

**Node `3.3` section 14 forbids pushing the entry cost off the first screen at 360.** So on mobile the strip sits after the content and on desktop the grid puts it back under the header. **It is still on every page, which is what `D-59` asked for.** What moved is where a furniture strip stands relative to the act a person came for.

**And it is placed after `.wf-main` in the DOM deliberately**, not only so the mobile order falls out for free: **the strip is twenty four links of furniture, and a keyboard reaches the page's own content before them on both layouts.** The cost is a desktop visual order that is not the tab order, and that is the trade this component is worth in this direction and not the other.

**A defect on the way:** the feed first mounted inside `#wf-shell`, which is `display: contents` on desktop, so it was auto-placed into the rail's grid column and **the first tiles rendered underneath a fixed rail: visible in a screenshot, unreachable by a pointer.** It has its own grid area now.

### The case tile

**Artwork, name, risk, cost, favourite.** Both markers gone: the stock marker with `D-60`, the daily marker with `D-61`. **The artwork takes the square its three references give it** rather than a 4:3 letterbox, which is the founder's "the visual is the main thing" made structural.

**Stock left the pages too, not only the tile.** The free-unit column came out of the drop table on all fourteen case pages, 14 headers and 126 cells, along with the caption and four prose references, and the SEO paragraph "what happens when an item runs out" was rewritten as **what happens if a win cannot be sent to Steam**. **One rule in it survived unchanged and is worth keeping:** a row never disappears from this table, because a table that quietly loses rows is a table you cannot check against what you read a minute ago.

**Node `3.4` is off the registry and `case-item-out.html` is deleted.** 22 pages built of 76.

### Measured

**301 checks**, no page scrolling sideways at any of seven widths in either rail state, no collapsed leaf, no wrapped button label. The two known `catalogue.html` 404s are unchanged. **128 checks over the IA and document pages, clean.**

---

## 41. Node `3.1`, the case catalogue: six pages, and it jumped the queue

**Drawn 21 August 2026**, after `D-64` cleared the stock model out of the node that specifies it.

### It existed as a link before it existed as a page

The rail carries one destination, Cases, `D-40`, and **it pointed at `catalogue.html` on all twenty two built screens while the file returned a 404**. The footer, the mega menu and the published numbers table pointed at it too. **A dead link on every page outranks the next screen in the flow**, which is why this node was drawn ahead of `2.1`.

**And it could not be drawn as the node stood.** `catalogue.md` was written on the stock model in six separate places: section 3 entire, a refusal row, two states, three block parents, the node's own parent class and **the whole SEO layer**. Drawn first, the wireframe would have reintroduced a shelf that can run short, three days after the founder removed it. That is the sequence rule working: fix the IA first, then render.

### Six pages from one source

| Page | State | What it is for |
|---|---|---|
| `catalogue.html` | Guest, unfiltered | The base. **No wall of any kind**: the whole page, every figure, every tile, every count |
| `catalogue-account.html` | Account | Identical, plus the daily case showing its own availability |
| `catalogue-filtered.html` | Filtered | Two filters in force, the chips carrying them, **and the daily case gone from the grid** |
| `catalogue-loading.html` | Loading | A grid skeleton in the tile's own shape, never a spinner |
| `catalogue-degraded.html` | Degraded | A failing source marks its own figure, the rest of the tile intact |
| `catalogue-empty.html` | `3.2` Nothing matches | The chips stay above it, because **they are the route out** |

**Generated from one source rather than copied.** Six hand copies of the one statement this node exists for is how five of them rot, which is the same reason the sign in card is built once in `_nav.js`.

**The gate does not fire here.** `B3` requires it before any case interaction, and `flows.md` flow 1a passes through the whole catalogue without one. **Choosing which case to look at is not a case interaction.**

### Three things the page refuses to invent, and says so on the surface

**The category bar is drawn with one member and the absence stated.** Whether it exists at all rides on `D-D`, and **nothing in this repository names a single category**. Thirteen invented chips would have read as a decision to everyone downstream. The carrier is inherited, the dead items are deferred, and the missing list is a sentence rather than a placeholder. Same treatment Home gives the promotion countdown.

**Every risk band on the shelf reads "Risk not available".** The method exists, `0.11`, and the thresholds are `[?]`, so `0.7` forbids the band from rendering. Twelve tiles saying it is heavy, and **it is the honest weight**: this is what the page looks like until a treasury answer arrives.

**The peg renders once on the shelf, and renders as missing.** `0.7` section 5.1. Twelve pegs would be noise, none at all is the unconvertible price `B7-1` names.

### The daily free case is tile 1, and it is this node's open debt drawn

`D-61` made it its own case rather than a marker, and **no node yet says what a daily case is as a case**. The tile is four fields and no markers, so the only field that could carry "once a day" and "taken today" is the entry cost slot. **This page proposes that carrier and prints on the surface that it is not deciding it.** Row `I2` carries its orphan status here too: the one capability on the map with no parent in any of the three legal classes, in MVP by founder decision, `D-15`.

**The filtered state is where the cost of `D-61` is kept rather than worked around.** A banner survives every filter because it is not part of the list; a case does not. **On `catalogue-filtered.html` the daily case is gone from the grid.** `catalogue.md` section 2 states that price and warns stage 04 not to quietly promote it back into a banner to keep it always visible. This is the one screen where that would have been tempting.

### Measured

**84 checks over the six pages, seven widths, both rail states: clean.** No sideways scroll, no collapsed leaf, no wrapped button label, one `H1` each, and the `H2` list matches the block order on all six. Every favourite control is a 44px target with the corner chip drawn inside it.

**174 checks over all twenty nine wireframe files, and every internal link resolved once.** `catalogue.html` is off the dead list. **Fifteen dead links remain and every one is a screen this stage has not drawn.** One was not: `overview.html` linked `../ia/flows.md`, a markdown path that has never resolved on any deploy. Fixed.

**28 pages built of 80.**

### Two things this page hands on

**Where the daily case's availability renders.** Proposed in the cost slot, not decided. Founder, with this node.

**Page size and how many tiles a page holds.** It rides on `D-D` and on the image weight, so the twelve drawn here is the drawn set and not a decision.

---

## 42. Node `3.1` second pass, `D-65`: the shelf takes the baseline's shape

**Drawn 21 August 2026, hours after section 41.** The founder pointed at the live catalogue and three of the node's rows turned out to be wrong about the baseline. The walk is `baseline.md` section 10; the decision is `D-65`.

### What changed on the page

| First pass | Second pass |
|---|---|
| One flat grid, one H2, `All cases` | **A run of named category sections**, one H2 and one subtitle each |
| A category bar with one chip and the list stated as absent | **A sticky jump bar over those sections**, with the search and the filter at its right end |
| Search and filter as a row above the bar | **Inside the bar**, and they never leave it at any width |
| No filter panel | **A drawer: case name, price amount, risk level, case type, sort**, plus reset all and a close |
| Three facets | **Five and a sort**, and two of them reverse refusals this node made without opening the page |

### Four sections, and the number is the point

**The baseline runs thirteen.** Four are drawn, because a chip whose section has no case is the dead item defect and thirteen sections over twelve round 1 cases is `D-20`'s own example. **The carrier is inherited and only the live chips render.** Which of the thirteen ship is the founder's, with the round 1 case list.

**The filtered state proves the rule rather than describing it.** Two of four sections empty out, **and their chips leave the bar with them**: a jump to a heading that is not on the page is a dead control. On `catalogue-empty.html` the bar keeps its label and its two controls and holds no jumps at all.

### The price control is a range and two steppers, and the steppers are not decoration

A slider cannot be typed into, and **a person holding a ceiling in their head has a number rather than a gesture**. Same control, two jobs: narrowing, and staying under `C2`'s spend ceiling.

**One thing the steppers caught that the sweep did not:** at 360 two steppers share the drawer's width and `55.00` rendered as `55.0(`. **The figure is the whole point of the control.** The sweep gained a check for an input whose value is wider than its box.

### The risk checkboxes are the one disabled control this stage has drawn

`D-58` took every disabled control off the sign in surface on the founder's own argument. **That argument does not reach here and the difference is the whole of it.** On sign in the precondition was something the person could satisfy. Here it is a number that does not exist in this repository: **the live product has the thresholds and this project does not.** Nothing the person does turns it on, so the control is inert **and the reason is printed beside it in words**, which is what `D-58` actually asked for.

### The grey contract reached the form controls, and it had not before

A range and a select render in the browser's own accent, **which put live blue on a wireframe** the moment the drawer was drawn. `accent-color` neutralises the checkbox and the range thumb, and the select loses its arrow for one drawn from the same ink as everything else. **A colour value that arrives by default is still a colour value**, and stage 07 extracts components from these files.

### Measured

**98 checks over seven pages, seven widths, both rail states: clean.** Plus two new assertions: **every category chip jumps to a heading that exists**, and no input clips its own value. **180 checks over all thirty wireframe files, every internal link resolved.**

**29 pages built of 81.**

---

## 43. `D-66`: the filter opens, the prose leaves the surface, and the walk had missed a group

**Three founder notes in one message**, hours after section 42.

### The notes come off the wires and stay in the IA

The founder pointed at a paragraph on the screen explaining why four sections were drawn, what the baseline runs, what the dead item defect is and what the founder still owes. **None of that is on a screen. It is the specification of a screen.**

**The rule this leaves binds every page from here:** a wireframe may state a **state**, and may never cite a decision record or explain the project to the person looking at it. `Peg not available` stays, because `0.11` rule 3 makes missing a rendered state. `Peg not available, D-28` does not. **Nothing was lost**: every sentence removed was already in the HTML comment above it and in `catalogue.md`.

Off the surface: the four-sections note, the daily-case debt note, the sort limit, the case-type values note, and four decision codes inside otherwise correct missing-state text.

### The filter control opens the filter

**It was drawn as a static state page**, and the founder's note is the whole argument against that: **a filter control that does not open a filter is not a wireframe of a filter, it is a picture of one.**

Built once in `_nav.js`, mounted on every catalogue page, seven copies avoided. **Opens on a press, traps the keyboard, closes on Escape, on the scrim, on the x and on apply, restores focus to the opener and moves `aria-expanded` with it.** `catalogue-filter.html` keeps its place and renders it open on load, the same `data-*-pinned` device the sign in canon uses.

### The account drawer carries two rows the guest drawer does not

**The pre-login walk had missed a group.** The founder's capture of the same panel signed in has **Additional**, holding **Liked** and **Sufficient Funds to open**, between Risk Level and Case Type. Both read an account, so a guest meets neither and a public walk could not have found them.

**That cuts against a refusal written three hours earlier.** `D-65` refused a sufficient-funds filter partly because its source was `[?]`. **It is on the baseline.** Both ship, and the argument against the second is kept in `catalogue.md` section 4.4 rather than deleted, along with the line that binds stage 07: **when it empties the result, the nearest facet to relax is the filter itself, never a deposit.**

### Measured

**98 checks over the seven pages, clean.** Plus an interaction pass: the drawer opens at 360 and 1440 in both account states, `aria-expanded` moves, focus lands on the close, the scroll locks and unlocks, Escape closes and focus returns. **The account drawer has six groups and the guest drawer five**, asserted rather than eyeballed. **180 checks over all thirty files.** A grep of the rendered `main` for decision codes, `baseline.md`, `catalogue.md` and process words returns nothing.

---

## 44. `D-67`: the daily ladder comes to the catalogue and becomes a component

**The founder asked for the baseline's Daily Cases banner on the shelf.** `catalogue.md` had refused it in a row that said it was not refused on merit and belonged in front of the founder. It went in front of the founder and the answer is yes.

### What the Daily section holds now

**The ladder panel above the section's grid, then the daily case tile in it.** Two objects, not one: **the ladder is the entitlement, the tile is the case.** `catalogue.md` section 2 exists to stop this node promoting the case back into a banner, and that argument is untouched: the case is still addressable, still filterable, and on `catalogue-filtered.html` it still leaves the grid.

**The panel is part of the section, so a filter that empties the section takes the panel with it.** A ladder standing over an empty grid is an entitlement to a case that is not on the page.

### It is built once now, and `home.md` had refused a component in as many words

> No component exists for it either, and this is deliberate: a ladder that becomes a component is a ladder that spreads.

**It spread, and it spread towards the baseline rather than away from it.** `baseline.md` section 4 has this panel on `/en/cases` and **no ladder on the baseline's Home**, which is the surface `D-25` shipped it to "as the baseline does it".

**And the sentence that refused a component is the reason it had to become one.** Three rules hold this block apart from a progress mechanic, and **boundaries attached to a node stay behind when the markup travels.** Registered as `0.15` and mounted from `_nav.js` on both surfaces: guest gets five rungs, no reached tier, no wager figure and a sign in route; account gets the reached tier, the wager figure in coins and the count of cases available. **Asserted at 360 and 1440 on both pages rather than eyeballed.**

### The rest of the ask: the descriptions came off every wire, not just this one

`D-66` set the rule on node `3.1`. **A rendered-text sweep of all twenty nine files found 31 decision citations across 17 of them**, every one a `D-28` appended to an otherwise correct missing-state sentence: "not published yet, `D-28`", "in coins, `D-28`", "until the coin peg is published, `D-28`".

**All 31 removed from rendered text and none from the comments.** The reasoning belongs in the comment and it was already there.

**The sweep is an instrument now.** A page fails if its rendered `main` contains a decision code, a repository file name, or the words a specification uses about itself. **It reads zero across all twenty nine files.**

### Measured

**98 checks over the seven catalogue pages, clean.** The ladder asserted on four pages at two widths in both account states: five rungs, the reached tier only when signed in, the wager figure only when signed in, and the right control in each. **Prose sweep: 0 of 29.**

---

## 45. `D-68`: the daily case loses its tile

**The founder took the tile off the Daily section minutes after the ladder landed on it.** The section is the ladder and nothing else, which is what the baseline does.

### It reverses section 2 of the node, and the wireframe carries the cost visibly

Section 2 refused a banner because **a banner survives every filter because it is not part of the list, and a case does not.** The Daily section is now literally that panel.

**So it renders in every state of this page.** On `catalogue-filtered.html` two sections empty out and lose their chips, **and Daily stays**. On `catalogue-empty.html`, where nothing matches at all, **the shelf is gone and Daily is still there**, holding the one chip in the bar that never leaves.

**That is drawn rather than described.** The chip list and the section list still match exactly in all seven states, which is the check `D-65` added.

### The counts moved and they moved honestly

**Twelve cases in three sections**, not thirteen in four. The Daily section is a section of the page and not a section of the shelf: the result count counts case tiles and it has none.

### It closes a debt instead of opening one

`D-66` printed this open question on the wireframe itself: **where do "once a day" and "taken today" render**, once the daily marker is gone and the tile is four fields? The page proposed the cost slot and refused to decide.

**The answer is that no field does, because there is no tile.** The ladder's control states what is available. **`0.7`'s two daily states are void**, both marked with their arguments kept.

### Measured

**98 checks over the seven pages, clean.** Chips match sections in every state: four and four, three and three when filtered, one and one when nothing matches. **The ladder renders on all four states that carry it**, guest and account, at 360 and 1440.

---

## 46. Node `7.1`, the public result: six pages, and it jumped the queue on the rule the catalogue set

**Drawn 21 August 2026.** `D-69`.

### Why this and not the geo gate

`D-59` put the live feed in the shell on every page, and every one of its twenty four tiles lands on `result.html`. **Counted: referenced from sixteen files and from `_nav.js`, returning a 404 on all thirty pages.** `gate.html` is referenced six times.

**A dead link on every page outranks the next screen in the flow.** That rule was written when the catalogue jumped ahead of the gate, and it binds the person who wrote it. **The gate is still the only unbuilt screen of the main flow and it is next.**

### Six pages

| Page | State |
|---|---|
| `result.html` | Stranger, no account. **The reader this page exists for**, and no wall at any point |
| `result-owner.html` | The owner. Block 7 renders here and nowhere else, **directly under the result** because the owner arrives to act and the stranger arrives to read |
| `result-checked.html` | Recomputed and matched |
| `result-mismatched.html` | **Recomputed and does not match** |
| `result-noproof.html` | Proof not available: the round predates the published ledger, `D-B` |
| `result-gone.html` | `7.2`, gone or private |

### The mismatched state is drawn on purpose and early

The node says it is **the state this page is least likely to be built for and the one where building it late costs the most**: our own proof failing, in a stranger's browser, on the surface that travels furthest. It carries the report route and the published response deadline, and its own words are "that is our failure, not yours".

### `0.14` variant V3 is a built component now

V1, the hash chip at the spin trigger, already shipped inline on the case screen. **V3 is the whole panel and this is the first surface to need it**, so it is built once in `_nav.js`: the component has four consumers, `1.2`, `3.3` at two phases and `7.1`.

**The scope line is not softened on any of the five states.** It says the round was fixed before the click and was not altered after it, and that whether the published chances are the chances used is a different question with a different answer.

### What the page refuses, asserted rather than described

**No spend control of any kind: no open button, no deposit route, no balance.** The sweep asserts it: a page fails if its rendered `main` contains "open for", "deposit", "balance" or "top up". The only commercial route is the case name in block 3, and it is a navigation.

### `7.2` admits its own limit

It routes into `1.2`, and **a stranger arriving from a dead link holds no seeds**, so the verifier is a form they cannot fill. **Routing them there without saying what it needs is a route to a wall with a friendlier colour.** The page says what the verifier needs and who has it: whoever sent the link.

**One response for three arrivals.** Distinguishing revoked from never-existed tells a stranger whether a particular person ever had a particular result, which is what a revoke was meant to stop telling them.

### Measured

**84 checks over the six pages, seven widths, both rail states: clean.** One `H1` each, no wrapped labels, no sideways scroll, no spend word, no process prose, and **every proof panel carries its scope line**, asserted rather than eyeballed.

**216 checks over all thirty five wireframe files. `result.html` is off the dead list.**

### And the instrument was under-reporting, which is worth more than the screen

The link sweep stored each `href` raw in its set, so **`fair.html` and `fair.html#verifier` were two entries** and the report collapsed them wrongly. **It printed nine dead links where there are fourteen.** Every earlier count this sweep produced was low by the same mechanism, including the fifteen reported when the catalogue shipped.

**Fixed by normalising before the set rather than at the request**, and the correct list is fourteen: `account`, `deposit`, `fair`, `gate`, `history`, `legal`, `markets`, `profile`, `provably-fair`, `responsible`, `settings`, `support`, `withdraw`, `withdrawal`. **Every one is a screen this stage has not drawn.**

**An instrument that under-reports is worse than no instrument**, because it is trusted. This one was trusted three times.

---

## 47. `D-70`: the geo gate, and the node had gone on specifying a control that moved three days ago

**The last screen of the main flow.** Home, catalogue, case, **gate**, sign in, open, outcome, public result: drawn end to end.

### `D-26` had reached the header and not the body

`gate.md` opened with the correct sentence on 18 August: the 18+ declaration left this node for `2.4`. **Section 4 then went on listing the declaration, its decline control and its recording line as blocks 2, 3 and 4**, and section 5 listed "the declaration, unanswered" as the default state.

**Same defect `D-64` named, same rule:** a decision is applied when nothing left in the repository still asserts what it reversed. The old five-block table is kept under section 4.4 with its argument intact.

### What is left is smaller than a dialog

**On an open market this node renders nothing at all.** It resolves a lookup and the person continues. **The interrupt exists only when the answer is no, or when the answer carries a limit.**

Five states: checking the market, staged with a named limit, not launched, blocked with the ground, detection unavailable.

### The gate fires, and it fires over the surface it interrupts

Built once in `_nav.js` and wired to the case screen's own trigger on nine pages. **A gate that does not fire is a picture of a gate**, which is the standard the founder set for the filter control.

**Each state page is the case screen with the gate pinned**, the way the sign in canon already works. **The page behind is never removed:** what the person was doing is what the interrupt is a consequence of, and deleting it would make the gate read as an ejection rather than a step.

**One CSS defect found by drawing it.** The dialog inherited the sign in dialog's two-column grid, so an empty 220px art column squeezed the copy into the rest at 1440. **A modifier rather than a second dialog treatment**, because two kinds of interrupt in one product is two components at stage 07.

### The instrument had the rule the wrong way round

The first check read the whole rendered `main` and failed the gate pages for containing "sign in" and a figure. **Both are on the case screen behind the dialog, which is required to be there.** Scoped to `.wf-gate`, and the sweep gained the opposite assertion in the same edit: **it now fails a gate page whose interrupted surface is missing.**

**The word "balance" is required and the figure is forbidden**, and the first version had that backwards too. A refusal has to say the balance stays yours, because a blocked market is a restriction on service and not an ejection from the building.

### Measured

**35 checks over the five pages at seven widths: clean.** One `H1` each, no wrapped labels, no sideways scroll, no sign in and no figure inside the dialog, the interrupted surface present, and every refusal carrying its "what is still open" sentence. **Plus an interaction pass:** the gate opens from the case screen's trigger, locks the scroll, keeps the surface behind, and Escape closes it and unlocks without recording anything.

### And the live feed runs the other way

Founder decision. **Reversed with `animation-direction` on `.wf-feed-run` rather than by flipping `wf-drift-x`**, because the case screen's showcase run shares that keyframe and it is not what changed. **A shared keyframe edited for one consumer is the drift the grey contract's own header warns about.**

---

## 48. `D-71`: node `5.1`, and the third decision in two days found applied to a header and not a body

**The front door of the cluster that sits at the floor of the entire As-Is emotional map**, T8 at `-5`. Three pages: items held, values degraded, and `5.2` inventory empty.

### `D-40` had reached the map and not this node

`account.md` section 6 said the rail carries **four** destinations including My items and the mobile bar **rises to four**. `D-40` made the rail one destination in both states, moved My items into the account menu, and left the bar at two.

**Three days of a node describing a navigation the product does not have.** `D-60` reached three files out of nine, `D-26` reached `gate.md`'s header and not its body, and now `D-40`. **The rule `D-64` left is holding. What it has not become is a check that runs.**

### Two dated figures, and no third number made out of them

`F2` is one line of the backlog and it is the whole page: the receipt stays on the item, and the same receipt is retrievable a week later. **A page that shows today's price and nothing else cannot be wrong a week later, because there is nothing left to compare it against.**

**No arrow, no percentage, no up-or-down colour, no badge.** A rendered delta turns a held skin into a position and this page into a portfolio. **The two figures never share a line at 360**, because collapsing them is how a delta gets invented by a layout.

**The sweep asserts it rather than trusting it:** two figures per item, each with its own as-of, never on one line, and no delta pattern in the rendered text.

### The empty state, where the refusal is the design

**No offer, no free case, no nudge.** The person who arrives here after a low-value first open is at the emotional floor of the whole map, and `B7-3` records the one voice in the corpus that criticises the consolation frame itself. **An empty inventory answered with an offer to open again is that pattern with a different label.**

**The withdrawal entry is absent rather than disabled**, which is `D-58`'s rule arriving at the opposite answer for the opposite reason: there the precondition was one a person could satisfy, here the control has no subject at all.

### One number was rendering two values on adjacent surfaces

The shell's header read **18.60 coins** for the value of items held while this page rendered **130.60**. **Two renderings of one number disagreeing on surfaces a person sees together.**

**Fixed by making the shell read the page rather than by editing both.** A page may declare `WF_SHELL.money`, and the empty state declares `0.00` so the header does not contradict it either. **The sweep now fails a page whose header pair and body pair disagree**, which is a check the other twenty seven signed-in pages inherit for free.

### One CSS defect the measurement found

The summary column and the item grid overflowed by **12px at 900 with the rail open and 95 with it collapsed**. **A bare `1fr` is `minmax(auto, 1fr)` and refuses to shrink below its content.** `minmax(0, 1fr)`, and the three-across grid moved to 1200 where there is room for it.

### The narrow sweep missed what the broad one caught

**The three-page sweep reported clean at 1200 and the forty three page sweep found 15px of overflow there**, on the degraded card, whose caption is longer than the others because it explains why a figure is absent. **A grid item's `min-width` is `auto` and it refuses to go below its content**, the same defect as the bare `1fr` one level up.

**A per-node sweep is a convenience, not a substitute.** The only run that counts is the one over every page, and that is now true twice: the link sweep was found under-reporting the day before.

### Measured

**42 checks over the three pages, seven widths, both rail states: clean**, and 264 over all forty three files. One `H1` each, no wrapped labels, no sideways scroll, no process prose, no delta, two dated figures per item on their own lines, the header pair matching the body pair, and on the empty state no offer, no disabled control and the money still rendering.

---

## 49. `D-72`: node `1.2`, and the page with the form is the one page that never prints a verdict

**Six pages.** Default with the verifier idle, prefilled, checked and matched, proof not available, `1.3` malformed round, and `1.4` our own proof failed.

**Seventeen references from the footer of every page**, and it is the largest single piece of product a person can read without an account. **A login wall in front of a fairness page is also an indexation wall**, and the competitor pattern has one.

### No verdict, anywhere, in any state

`0.14` forbids a verified badge in every variant, and **this is where the temptation is largest because it is the page with the form.** The bank recorded the live anti-pattern: a mock verifier with a fake seed pair printing "Outcome Verified" for a round that never happened.

**The sweep fails any of the six pages whose rendered text contains "verified", "guarantee", "100%", "certified" or "provably safe".**

### Three failures, three states, three owners

**Malformed** is a round we could not read. **Unavailable** is a round we can read and cannot prove yet. **Mismatched** is a round we can read, can prove, and our proof is wrong. **`1.3` never reaches `1.4`**: a round we could not read is not evidence that our proof is wrong, and routing it there would manufacture incidents out of typing errors.

### Four rules on `1.3`, asserted rather than described

Nothing typed is cleared. Every failed field carries its own message attached to it. All failures render at once rather than one per press. **No generic message**, because "Invalid input" is a silent rejection with a sentence on it.

**The sweep fails a page with a cleared failed field, a failed field with no message, or a message matching "invalid", "error" or "incorrect".**

### `1.4` keeps its shape

**Two values, labelled, never one value with a mark on it.** A mark is a verdict rendered as decoration, and this state assigns the fault in words instead. **No claim about the cause**, because a bug, a migration, a rotation or a real failure is unknown at that moment. **One report control, the round attached, no form to fill in.** No route back into spending, and the sweep asserts that too.

### Nothing is drafted with a plausible value

The algorithm block renders **three headings and three absences**. A published algorithm with an invented function in it is **the one artefact a reader would compute against**, which makes it the most dangerous median in this project.

**The version history renders before it has entries**, because a scheme that changes silently invalidates every proof before it, and a list that appears with the first change is a list nobody knew to look for.

**And block 3 carries this node's own finding on the page:** the drop table in force at that round, versioned, is **missing from `0.14`'s field set**, and a round cannot be fully recomputed without it. It renders as an absence in the field list, in front of the reader who would need it.

### And the row this page exists to receive had never pointed at it

`F3`, the post-reveal verification link, pointed at `provably-fair.html` on four outcome pages. **That is the IA specification's filename, not the wireframe's. Eleven links, a 404 on every one, since the day the outcome was drawn.**

**It was invisible until this page existed**: a link to an unbuilt screen and a link to a misspelt one are the same 404, and the sweep could not tell them apart while `fair.html` did not exist. **Building the screen is what turned one of them into a defect.**

**Rewired to `fair-prefilled.html`**, because a person arriving from `F3` has a round in hand.

### One inconsistency inside `0.14`, named rather than left

**V3 is a component in `_nav.js` and V4 is markup on this page.** V3 has four consumers and V4 has one, which is the same test that kept the value receipt inside `0.6`. **It is defensible and it is not symmetric**, so: if a second surface ever renders the verifier, V4 moves into the shell before it renders twice.

### Measured

**84 checks over the six pages, seven widths, both rail states: clean.** One `H1` each, the `H2` list matching the block order on all six, the two-part scope statement present, no verdict word anywhere, no process prose, and the state assertions above.

---

## 50. `D-73`: node `5.3`, and the page whose job is not to be fast

**Seven pages.** Before the request, the clock running, and `5.4` to `5.8`.

**Two arrivals, one page, and the first screen belongs to whichever is live.** Before the request it is the record, the limits, the commission line and the one control. After it, the clock takes the first screen and the record moves under it.

### Three real figures and never a fourth invented one

Elapsed in the current state, the published ceiling for it, and **who is being waited on**.

**Never an estimated time remaining**, because an ETA that slips is `B8-2` with a number attached, which is worse than no number. **Never a progress bar**, because a bar implies a rate and nothing here measures one. **Never a spinner**, because every wait in this flow is a named state with a timer.

**Two stages share the owner "us" and they are still two stages.** A single block reading "waiting on us" for forty hours is the unattributed silence again, one label thinner.

### Drawn against a mechanic the whole map does not model

The account capture found that **on the live product withdrawal is a purchase rather than a delivery**: the item is valued at the site price, a real copy costs the market price, and **the difference is charged to the balance at the checkout**. Six times the value of the win in the observed row.

**Every figure here is drawn against the other reading**, that what you win is what you receive, because that is what the node was written against and the node says so. The choice is the founder's, and it is a block and a state rather than a redraw.

### What the sweep asserts rather than trusts

**No verification anywhere in this cluster**, in any state, behind any control: seven pages fail on "verify your identity", "upload", "passport", "id document", "selfie", "kyc" or "document".

**`5.4` offers no substitute.** Converting the item into balance is the out-of-stock substitution barrier arriving at a different door, dressed as helpfulness.

**`5.6` and `5.7` never zero the balance**, and their written ground has to say it can be copied.

**Every stage carries an owner label in text**, asserted per stage rather than per page.

### Three absences rendered rather than filled

The median and p90 are not available, **and one thing about them is not decided either**: whether they measure the whole elapsed time or only the stretches attributed to us. `5.8` is the concrete case, a withdrawal that sat four days on the person and forty minutes on us.

Steam's hold duration and its offer expiry are **Steam's numbers** and neither is printed.

And what happens to a frozen balance after a restriction is upheld is **stated as undecided on the surface**, with the decided half beside it: never silently zeroed.

### And the same filename defect, a second time, found the same way

**The footer's own published figure pointed at `withdrawal.html`** on every page: the IA specification's filename rather than the wireframe's. **A 404 under the middle withdrawal time, on all fifty six pages.**

**Twice in two screens is a pattern rather than a coincidence.** Both were written when the IA node was the only thing that existed, and both survived because the sweep counted them as expected debt. **The check that would have caught either is comparing every `href` against the registry's `file` column rather than against the filesystem.**

### The new check found a third one before it had finished its first run

**`markets.html` is linked from the footer of every page and is not in the registry at all.** It is the IA filename of register `0.12`, and **a register is read rather than visited**.

`0.2` names `2.2` as that row's transition, and `2.2` is a refusal state: **the right destination for a visitor who is refused and nothing at all for a visitor who is not.** So the row keeps its label and loses its href, marked, which is the treatment the feed's avatar already carries.

**Three filename defects in one session, and the third was found by the check written for the first two**, before that check had finished its first full run. Two were misspellings and one is a genuine hole in the map.

### Measured

**98 checks over the seven pages, seven widths, both rail states: clean**, and 342 over all fifty six files, now including one assertion per internal link that it names a file the registry knows.

---

## 51. `D-74`: node `4.1`, the fifth node in a row, and the one screen an unpublished peg empties

**Five pages, 22 August 2026.** `deposit.html`, `deposit-ceiling-reached.html` `4.2`, `deposit-ceiling-pending.html` `4.3`, `deposit-crediting.html` `4.4`, `deposit-declined.html` `4.5`. **Cluster 4 is complete.** 61 of 93.

### The IA was fixed first, and it took eight files

`D-26` had reached three files out of ten. What it left standing:

| File | What it still asserted |
|---|---|
| `deposit.md` | A section titled "Reached through `2.7`", a state table with two identity states, a block 1 promise resting on two parked rows |
| `flows.md` flow 2 | Eight nodes of identity branch, plus the decisions list, the states list and a correction paragraph about a node that had left |
| `sitemap.md` | Four places: the account entity's parts, the pattern-A resolution, the contextual compliance list, the free-entry hole |
| `gate.md` | Section 0 calling this node the cheap half of a two-layer split, six lines under a header that records the split's end |
| `markets.md` | The evidence table rating the identity document as collected before funding |
| `case.md`, `account.md`, `concept-map.html` | One sentence each |

**Two more stale things in `deposit.md` came out with it.** Section 3.1 still carried the pre-`D-28` rule, "a deposit screen that prints two numbers with two units is the defect", while three other sections of the same file carried the post-`D-28` one. And sections 8 and 12 still recorded the `0.11` crediting-window finding as open, which the step 8 audit closed.

### What the page is

**Block order: amount, the two brakes, then the method.** Not the category's, which is method then amount then pay. The ceiling is pre-filled from the amount, so a method chosen first makes the ceiling arrive as an interruption at the end.

**Block 2 is the one block an unpublished peg empties rather than degrades.** Real money in, coins out, rate with its as-of, and all three unknown. **A second gap surfaced with it:** nothing in the repository says which real currency a deposit is taken in, so the unit is marked missing on the field, on the presets and on the total.

**The ceiling refuses rather than dims**, extending `D-58` from the consent gate. Accepting and changing both satisfy it, because the mechanism is one tap on a number they chose themselves.

**The dock is fixed below 900 and sticky above it.** Sticky was measured first: as the only child of its grid item it has zero travel and ended 90px below the fold at 360, crossing the mobile bar. **236px of an 800px viewport** is the price of four figures continuously present.

**`4.2` runs with the live strip off**, declared by the page. Its own forbidden list already says no offer of any kind.

### What the sweep asserts

133 checks over five pages at six widths. No horizontal overflow. One H1 each. **No verification named anywhere in the cluster.** No currency symbol invented on any page. No disabled control and no progress or meter element. The refused press answers, marks the condition on itself and does not navigate; the settled press goes through; typing counts as consent. `4.2` carries no completion mechanic, no countdown, no feed. `4.5` keeps the typed amount and offers no smaller one.

---

## 52. `D-75`: node `6.1`, three files wrong about its own entrances, and a shared rule breaking any long heading

**Five pages, 22 August 2026.** `responsible.html`, `responsible-guest.html`, `responsible-confirm.html` `6.2`, `responsible-in-force.html` `6.3`, `responsible-excluded.html`. **Cluster 6 is complete.** 66 of 93.

### The IA was fixed first

| Finding | What it was |
|---|---|
| **Three files listed the rail as an entry** | `responsible.md`, `footer.md` and `sitemap.md`. `D-29` moved it off the rail on 19 August and `D-40` put it in the account menu on 20 August. **The count stayed three throughout, which is why nobody checked the list** |
| **The ticker refusal had lost its citation** | It cited the sitemap restricting the ticker to `1.0` and `3.3`, and `D-59` put the feed on every page. The refusal itself stands and now cites the register's own rule for the daily ladder, "`6.1` may never render it" |
| **Two open items were already closed** | The ceiling's per-deposit question, answered by `4.1`, and the `0.13` title pattern, which now exists |

### The page

**A limit is a setting and it must look like one.** Grouped rows, one column, the control right-aligned on its row, and **nothing becomes a multi-column dashboard at width**, because a dashboard of limits is a dashboard and a dashboard is a thing to check.

**Block 7 sits above the controls on every page that carries both**, and the sweep asserts the geometry rather than the markup order: a person who does not know that self exclusion leaves the exit open cannot evaluate self exclusion.

**The direction rule renders as two lines on every row**, tighten and loosen, rather than as one sentence somewhere. Collapsing them is how the asymmetry gets read as fine print.

**No primary control**, and the absence is deliberate: four independent boundaries with none promoted is the honest shape, because promoting one is the product choosing which brake a person should want.

**Every period is unknown and none is invented.** The marker sits on each control because it is a property of that control, and the reason is said once under the group rather than four times.

### The behaviour

**The dialog `6.2`** opens from the page and is pinned on its own file. It restates the period, never asks for one, delivers the sentence it exists for, states that it cannot be lifted early, and carries two controls of equal weight. Escape closes it back with nothing recorded.

**Guest and self-excluded controls are live and they answer.** Third application of `D-58` off its own surface, and the sharpest: a person inside a self exclusion who presses a control is owed the reason in words.

### The defect that was not in this node

All five pages scrolled sideways by 3px at 900. `.wf-sec-head` gave the title `flex: 0 0 auto`, so a long H2 could neither shrink nor wrap and pushed the 96px rule past the edge. **Latent on every page with a long heading.** Fixed in the shared rule; 402 checks over all 66 pages confirm nothing regressed.

---

## 53. `D-76`: node `0.10`, nine pages, and the state that earns the node

**Nine pages, 22 August 2026.** `support.html` plus eight states. **75 of 93.**

### The IA was fixed first

| Finding | What it was |
|---|---|
| **`2.9` was one of five live routes in** | `LATER` since 18 August. Kept on every list rather than deleted, and what it takes with it is the only route that would have carried an identity ground into the appeal form |
| **A heading said three and its table held four rows** | `2.2` was registered by `markets.md` rather than by the sitemap's transition column and nobody updated the count |
| **The title follows a pattern `6.1` refuses** | `0.13`'s pattern bakes in `CS2 Clutch`, a working placeholder. Two indexed pages, two answers, and they cannot both ship |

### The page

**Four things, and the fourth is why this is a node rather than a form.** A written ground, a public route to dispute it, a published deadline, and **a state for that deadline being missed**. A success signal with no state for its own failure is a number nobody has to meet.

**Two routes, two headings, two forms, never tabs.** Side by side from 900, stacked below it.

**The deadline is on the first screen of every one of the nine pages** and renders as not published, because the register's value is `[?]`.

**The ground is quoted back into the appeal form and it wraps.** The sweep measures its overflow rather than reading the markup: a ground a person has to scroll inside a box is a ground they will not read.

**The FAQ is built once in `_nav.js`.** Seven sections, each naming the surfaces that own it, every answer in the DOM at every width, and **no questions drawn**: they come from the barrier ledger at stage 05.

### What is asserted rather than trusted

No deadline figure invented on any page. No support address invented. **No identity document asked for anywhere, while the refusal sentence is asserted present.** No escalation authority named on the refused state. The ticket id copyable on all four states that carry one, every wait naming its owner, and the frozen-not-zeroed balance stated on all four.

**245 checks over the nine pages, 456 over all 75.**

---

## 54. `D-77`: node `0.9`, a component put back on nine pages, and the small button that was failing AAA

**Five pages, 22 August 2026.** `legal.html` plus four states. **80 of 93.**

### Two defects found in what shipped hours earlier

**The live strip came off `0.10`'s nine pages with no parent.** `4.2` refuses it by its own forbidden list, `6.1` by the register's own rule, and `0.10` refuses nothing. **A wireframe cannot borrow another node's parent.** Reverted, and the argument for taking it off goes to the founder as an open item.

**`.wf-btn--small` is 32px and three nodes claim AAA at 44.** Sixteen pages carry it. **Fixed as a hit area rather than as a box**, so the target reaches 44 and no layout moves, and the sweep now measures the effective target rather than the element box, which is why this survived four nodes that all state the rule.

### The node

**One template, four documents, only the terms drawn.** Four drawings of one shape would be three copies.

**The version history is the thing no competitor in this category has.** Four versions, seven fields each, and **"requires a new agreement" renders as a trigger rather than a note**, because its yes puts every existing account into the changed state.

**The changed state never blocks reading and never asks for acceptance.** The document informs, the flow asks, and the exit stays open. It is not a toast.

**No legal copy is drafted anywhere.** Every clause renders as not written, and the sweep fails any page that drafts one. The unpublished state says out loud why: **placeholder legal text reads as a document until somebody relies on it.**

**Three things the page will not invent:** the identification values, the supervisory authority, and the middle breadcrumb, which the register writes without a URL to hang it on.

**175 checks over the five pages, 486 over all 80.**

---

## 55. `D-78`: nodes `5.9` and `5.10`, written and drawn on the same day

**Six pages, 22 August 2026**, and **two IA nodes that did not exist that morning**. `history.html`, `-empty`, `-no-seed`, `-mismatch`, `profile.html`, `profile-steam-down.html`. **86 of 99.**

### The IA had to be written, not fixed

`D-36` added `5.9`, `5.10` and `5.11` on 20 August, said "stage 04 owes three more screens", and wrote none of them. **Three registered files, three shell links, and nothing in `ia/docs/pages/`.** A row pointing at a specified page with no drawing is work outstanding; **a row pointing at nothing at all is the dead item defect one level up.**

**`5.11` stays unwritten.** Its round 1 contents are `[?]` by `D-36`'s own words, and asking is the instruction rather than filling it with a median.

### `5.9`

**A row is a roll, not an item.** Seven fields, the cost and the worth both dated to the roll, and no row is ever removed when its item leaves.

**No total of any kind**, and the cost of that is printed: a person cannot learn here whether they are up or down.

**Both readings of `D-C` are drawn.** The no reading gets its own page and the check control is absent rather than present and broken. The degraded row sits beside a normal one in the base page, because "cannot be read now" is not "was never kept".

### `5.10`

**An orphan, and the page enforces that on itself:** every block is a fact the product already holds or a control that exists elsewhere. Six refusals from one rule. **Block 4 states what is public about a person under either resolution of `D-69`**, because a product that has not decided cannot tell them.

### Two defects of my own

**The mismatch control pushed the page sideways at 900, and the first fix let its label wrap**, the defect the sweep has failed since the case screen. Shortened instead. **And the register owes three rows** that this node writes out and does not edit in.

**149 checks over the six pages, 522 over all 86. One dead link left in the product.**

---

## 56. `D-79`: node `0.3`, eight pages, and the citation that was on all ninety four

**Eight pages, 22 August 2026.** `system.html`, `-404-internal`, `-404-retired`, `-404-noresult`, `-500`, `-500-noshell`, `-503-planned`, `-503-unplanned`. **94 of 101**, the total having grown by two.

### The registry had five states and the node had been asking for seven

**Neither extra page is a new idea.** The empty search result has had its own row in section 7 since the node was written, and section 9 has said "stage 04 draws both versions" of the 500 for four days. **A conditional block drawn once is drawn in whichever condition the person drawing it assumed.**

### The response is drawn, and that is the whole shape of the template

A soft 404 is HTTP 200 with a not-found body. Key-Drop's inversion is HTTP 404 with the home page in it. **Both are the status and the body disagreeing, and both are invisible in a wireframe that draws only the body.** So every page carries the status, the address it was served at, and the `Retry-After` where there is one.

### The search is a control, so its empty state exists

It filters the twelve case names `3.1` already draws, hits land on the case screen, **and the empty result sits in the same block with both quick links still under it.** An empty search that clears the page is a second dead end inside the first one.

### The 503 made the node argue with itself

Section 1 says `Retry-After`: Yes for 503. Section 5 says the unplanned window invents no number. **Both cannot hold on the unplanned page.** Resolved by the RFC's own **MAY**: planned sends the header and says the figure in words, unplanned sends none and says so.

### `D-59` had reached three files and left five

Two spec files, two of their pages, and **nineteen wireframes carrying a byte-identical comment that said the ticker was not on a page that was rendering it.** `0.8` now carries the register of every surface that refuses the feed and the parent of each: **fourteen pages refuse it, eighty carry it.**

### And a decision record was printed on every page of the product

The footer's last line read "published wherever money is spent, `D-28`" on all ninety four. **The `D-66` sweep read `main` and the footer is not in `main`**, so the one citation on every page was the one the instrument could not see. The instrument now reads the whole surface with the scaffolding excluded by name.

**80 checks over the eight pages at seven widths, 570 over all 94, 136 over every IA page, prose 0 of 94. One dead link left in the product.**

---

## 57. `D-80`: node `0.4`, eight pages, and cluster 0 closes

**Eight pages, 22 August 2026.** `cookie.html`, `-manage`, `-accepted`, `-rejected`, `-partial`, `-changed`, `-expired`, `-nostore`. **102 of 103, and the only unbuilt page left in the whole product is `settings.html`.**

### The host is Home, and that is the argument

This node fires on arrival and the one property it has to demonstrate is that **it is not a wall**: the page renders, scrolls and can be read with the answer still pending. Drawn over a plain surface that property is a sentence. Drawn over the real Home it is a fact a reviewer can scroll.

### The block the node said it could not place had been placed

Section 8 of `cookie.md` read "**`0.2` does not have one**", and the step 8 audit had already added **Cookie settings** to the footer's Company column quoting Article 7(3) from this node. **The finding was applied and never came back**, so the node described a filled hole for four days.

**And the control did nothing.** A `<button>` with no handler on all ninety four pages, because `0.4` was unbuilt. **The fix for Article 7(3) was itself the defect `D-58` forbids.**

### The count Article 7(3) is about

**Give: one press at every width. Withdraw: one at 1200, two at 360**, because below 900 the footer's link columns are accordions collapsed by default. Printed, and sent back to `0.2` rather than fixed here.

### Symmetry is a construction, not a resemblance

One grid of equal columns: equal width by construction, the same class on both, neither primary, on one line at every width. **The sweep measures all four at seven widths.**

### Two pages, one screenshot, two facts

The manage page and the rejected page look identical: both toggles off. **Off because nothing was chosen, and off because it was refused.** The record line is the only thing that separates them, and that is what Article 7(1) is for.

**107 checks over the eight pages at seven widths, 136 over every IA page.**

---

## 58. `D-81`: node `5.11`, four pages, and stage 04 has no unbuilt page left

**Four pages, 22 August 2026.** `settings.html`, `-no-trade`, `-refused`, `-no-steam`. **106 of 106.**

### The input was never missing

`D-36` said what `5.11` holds in round 1 is `[?]` and that **the node owes that answer.** I read it as a question for the founder and put it to them twice. **The source was already here and was four days old:** `baseline-account.md` section 7, all twenty rows, captured 18 August. **What was missing was the derivation, not the input.**

### Nineteen of twenty rows do not survive

Eleven are `LATER`, five already live somewhere else on our map, three are refused and one is `[?]`. **One survives.**

### The one that survives is why the node exists

**Withdrawal to Steam is round 1, it works by sending a trade offer, a trade offer needs a trade URL, and no node on the map held that field.** `withdrawal.md` names three limits before the request and never names the one precondition the person themselves controls.

**An orphan may not grow, and this is not growth:** the node has no parent in the three legal classes and the field does, rows `G1` and `G5`.

### Two rows refused on a principle rather than on scope

The confirmation switches for selling back and for withdrawing have live subjects. **A switch that removes the confirmation before a value leaves the account removes a risk moment**, design principle 3, and the cost is printed: the answer to daily friction is a faster confirmation, not an absent one.

### The absence is rendered

**Make me Anonymous is stated and not drawn.** `7.1` has carried "whether they can turn it off, which no node says" since 21 August, and the baseline shows where such a control lives. **A control that rewrites two published nodes is not a settings row.**

### And a third AAA link fix becomes one rule

32px on the small button, 23 on the cookie policy link, 16 here. **Three one-off selectors for one rule is how the fourth gets missed.**

**58 checks over the four pages at seven widths, and the field was walked: nothing commits on blur, a value Steam will not accept is refused on the press with which part is wrong named.**

---

## 59. `D-82`: the founder's screen review, one stylesheet that did not parse, and four pages that said too much

**23 August 2026, between step 9's collection and its fixes.** One page deleted, one added, **106 pages still.**

### `_wf.css` had not parsed, and the audit's eight instruments could not see it

**`padding-top` on `.wf-main` computed to `0px` on all 106 pages, at 360, 1024 and 1440.** The first block of every screen touched the header seam and at 360 the last touched the foot.

Lines 460 to 486 held a **superseded draft of the ticker that had lost all five of its selectors**. CSS error recovery reads forward to the next brace looking for a selector, and **the rule it swallowed was `.wf-main { padding-block: var(--wf-s-2) }`**. The live ticker rules are 1900 lines further down and were never touched, which is why nothing looked broken.

**The taxonomy has no class for this.** A value drifted from its token, a state absent from code, a rule violated, a fact without a source: **a file that parses to fewer rules than it contains passes all four**, because every instrument reads CSS as text and only the browser reads it as a grammar. **Added to the contract checklist: brace depth to zero, no declaration at top level.**

**Deliberate value change:** `.wf-main` at 1200 and up, `padding-bottom: var(--wf-s-4)` becomes `padding-block: var(--wf-s-4)`. 16px above against 40px below under a sticky header reads as a mistake. Mobile keeps 16.

### `0.3`: eight pages become seven, and the response leaves the body

**The three response rows are the machine half of a response printed to the human half**, which `D-66` forbids and the 22 August audit raised. Kept as each page's annotation. **The address bar already showed the served address**, so the block was redundant as well as wrong.

**The search is off the 404 and `system-404-noresult.html` is deleted with it.** It worked and its empty result was a real state; neither was the objection. **The two quick-link cards become `Home` primary and `All cases` beside it**, which also answers section 9's open item on a third destination with a no.

**`system-500-noshell.html` keeps the stacked list.** Its subject is a 500 where the carriers do not render, and there the body is the only thing certain to.

### `0.10`: one form instead of two, and the appeal gets the page it never had

Fourteen fields over two side-by-side forms met a person who arrived with a question. **The appeal keeps every field, on `support-appeal.html`. The refusal that mattered is untouched:** a selector that rewrites required fields under a person is still refused, so the subject navigates rather than mutating the form.

**The FAQ moved above the form**, which is the live product's ATTENTION!!! box done without the shout. **The deadline moved under the Send**, still `[?]` and no longer the first thing read.

### `3.1`: section 2 wins its argument back

**Section 2 refused a daily banner because a banner survives every filter and a case does not.** `D-68` overrode it and printed the cost. The founder narrowed the shelf, saw the panel standing over two results, **and the printed cost turned out to be the whole objection.** The panel is scoped to the unfiltered shelf; the jump chip goes with it.

**And a sentence in the SEO prose on all seven catalogue pages was corrected.** It described the design before last and **it survived the full audit of the day before.**

### `0.4`: 240px becomes 141px and the symmetry does not move

One band above 900, words left and decisions right. The reserve on the host page follows the measurement: 160px above 900, 260px below. **Accept and Reject stay one grid of equal columns, the same class on both, neither primary. A shorter band may not be paid for with a smaller refusal**, CNIL, 14 December 2021. **Layer 2's decisions are pinned to the foot of its scrolling region**, closing a 360 finding from the audit.

**106 pages swept at 360 and 1440 after every change: no horizontal scroll, no page with zero top padding, no dead internal link in 22201 links, registry and disk reconciled at 106 each.**

---

## 60. `D-84` and `D-85`: cluster 5 gets the baseline's account band, and the inventory card is rebuilt twice

**23 August 2026.** Thirteen pages of cluster 5 gain a rendered account band. `5.1` is rebuilt on the live product's shape. **106 pages still.**

### The band is a carrier, so it is rendered like one

Artwork slot, avatar slot, name, id, the two money figures, the deposit entry, and four tabs. **`renderAcctHero` in `_nav.js` on all thirteen pages**, each declaring `window.WF_ACCT = { active: ... }`.

**A strip that exists on one of four peers is a dead end on the other three**, and thirteen copies of one band is thirteen places for it to drift. The active tab is a `span`, not a link, `D-58`.

**Two costs printed.** The money renders twice on cluster 5, as chrome in the sticky header and as the page's subject in the band, both reading one source so they cannot disagree. And **the visible breadcrumb contradicts `0.13`'s "breadcrumb: none"**, so it ships with no `BreadcrumbList` schema and `0.13` owes a corrected row.

### The card lost to the baseline on the one thing that mattered

The first rebuild kept our anatomy: two timestamped figures and a holding line on every card. **In a grid of them that is a table with pictures.** The face is five things now, and the receipt moved into the actions panel, where `B7-1` is actually read: at the moment a person decides what to do with the item.

**The whole card is the hover target and hover is never the mechanism.** Selection is, because a touch screen has no hover, which is what the baseline's own "click on the item to select" describes.

### The bar stops hiding, and sorting comes back narrowly

**Hidden until selection, four exits are invisible to anyone who has not guessed that items are selectable.** With nothing ticked the actions are unavailable and the bar says why, which is a state of a working control rather than the dead one `D-58` forbids.

**Sorting is not filtering.** A sort reorders the same set, so it cannot manufacture the second empty state with no parent that section 4 of the node was protecting against. There is still no filter.

### Three defects the browser caught and reading would not have

**The actions panel covered the card's own checkbox.** **`aspect-ratio` with `min-height` resolves by growing the width**, and at 1024 that put a horizontal scrollbar on the page. **The column count was set by the viewport rather than by the card**, so at 900 the receipt clipped inside its own panel. **A card has a width below which its contents stop fitting, and the grid stops before it.**

**Measured after every change: 106 pages at 360 and 1440, no horizontal scroll, no zero top padding, the panel fitting its slot at four widths with the item's name still visible under it.**

---

## 61. `D-86` and `D-87`: cluster 5 finishes on the baseline's own two pages, and one page becomes the first home of a capability

**Nine pages. `settings.html` and its three states, `profile.html` and its two, one new state page, and the four settings pages again for one anchored link.** Source for both nodes is the founder's own capture set of 21 and 22 August 2026, cited by shot: `acct_settings_top_22aug.png`, `acct_settings_linked_22aug.png`, `acct_profile_daily.png`.

### `5.11` settings, and the reversal that came back with three conditions

**The country control is a statement, not the geo control.** `D-81` refused it because a self-declared country a person can change is the geo control handed to the person being controlled. **That reading is still right and it is not what the control is for:** `D-23` decides access and nothing else does, and the declaration adds a statement with the person's name on it. **The selector offers launched markets only, the account holds one answer, and the ban owes a written ground rendered in `0.10`'s appeal form** or `B8-3` is rebuilt with our name on it.

**Two columns from 1000, split by who acts:** what a person sets about themselves on the left, what the product may send them on the right.

**One live switch and one row with no control at all.** The marketing channel earns its switch because a channel that sends promotional messages owes a way to stop them. **System messages take no answer and the row says why**, which is the cookie node's strictly necessary row for the second time.

**The trade URL field is a `textarea`.** The node promises the saved value "wraps rather than truncating" and an `<input>` cannot wrap: at 360 it hid 46% of the URL and the hidden half was the partner and token pair. Raised by the 22 August audit, closed here.

### `5.10` profile, and the sentence the node wrote to make this expensive

**The baseline's Profile tab is two blocks side by side:** the daily card left, a two tab message panel right. Ours is that shape, with the record of who this account is under the daily card. **The DOM order is the mobile order:** what changes today first, what never changes last.

**The messages panel is the first home of a new capability and the node's own rule forbade exactly that.** "Nothing on this page may be the first home of a new capability, because a capability whose only justification is a page that has no parent has no parent either." **It is amended rather than stepped over**, the founder having asked directly, which is the same ground `D-36` put the page on. **The treatment is `D-38`'s: empty parent printed, no backlog row retro-fitted.**

**Half of it does have a parent and the split decides two controls.** `SYSTEM` stands on `B8-2`, six people in the ledger waiting 30 hours to almost three weeks, **and what every one of them describes is silence rather than slowness.** `PROMO` has none. So `Delete all` exists on promo and does not exist on system: **a product that lets you erase its own notice can afterwards say it told you.** And promo never reaches an account with a limit or a cool down in force, `D-25` rule 2 on a different carrier.

**The five tiers do not travel and the absence is rendered.** `D-25` rule 3 says a tier that becomes an identity has stopped describing an entitlement, and this is the page whose whole subject is identity. The count, the wager figure and the control travel; the ladder stays on `1.0` and `3.1`, with the route printed on the card.

### One state page added, and it is the state the source was actually walked in

`profile-quiet.html`. **The capture is of the empty inbox**, so the populated page is the reasoned one. **The two empty tabs say different things:** an empty promo tab is a channel that has not spoken, an empty system tab is the news that nothing has gone wrong with this account's money. **Both action controls are absent rather than disabled**, `D-58`.

### What is owed and was printed rather than drawn

**Nothing outside this panel says a message is waiting.** `0.1` and the tab strip `D-84` are the two carriers that could hold an unread marker and both belong to other nodes. The count on the panel's own tabs is the whole of the signal until `0.1` answers.

**Measured:** three profile pages at 360, 1024 and 1440, no horizontal scroll, no page error, the grid one column below 1000 and two above it, the tab counts falling to zero on `Mark all as read`, the promo list emptying to its empty state on `Delete all`, and `Delete all` absent from the system tab at every width.

---

## 62. `D-88`: node `5.9` gets all four tabs, and the node had been measured against the wrong surface

**Four pages, no new page. 107 still.** `history.html` and its three states, plus the tab strip and three panels built once in `_nav.js`.

### The argument that lost, recorded as put

Stage 04 proposed **three** tabs and refused cash out because it has no subject anywhere on our map. **The founder chose four.** The refusal was right about the fact and wrong about what follows: **a tab with no subject can be rendered honestly, and a tab silently dropped cannot be audited by anyone.**

### The finding that fell out of asking

**The baseline has two history surfaces and this node had been compared against the wrong one.** The **public profile** has four tabs and all four are mode histories, `baseline.md` 9.9. The **account** has five sub-tabs and they are transaction histories, `baseline-account.md` section 4, captured three days earlier. **`5.9` is a private account page and its baseline row cites the public one.**

**Nothing built on the wrong row was wrong, which is why it survived:** both surfaces begin with an inventory history, so the argument that an inventory history is a roll with the roll removed holds against either. **What the wrong row could not show is the three ledgers only the account surface has.**

**And the rule that let it happen: `CLAUDE.md` requires a baseline row and does not say which surface it is about.** Candidate line for the stage close.

### Three of the four have a parent the node had not gone looking for

| Tab | Parent |
|---|---|
| **Rolls** | `F3` and Related Job 3, unchanged |
| **Deposits** | **`B4-3`, money leaves and does not arrive**, pattern of 4 across 3 platforms |
| **Withdrawals** | **`B8-2`, waiting with numbers**, six people with hard figures |
| **Cash out** | **None in any of the three classes** |

**So the three-tab proposal was refusing two capabilities with real barriers behind them.** Neither is new: `4.1` and `5.3` are round 1 nodes with drawn states, and what was missing was the place a person reads their own record of them afterwards.

**Nothing the baseline's first tab holds is lost.** Its cards carry `SOLD` and `PENDING`, and the roll row's seventh field already carries the state of its item.

### The fourth tab is a rendered absence and not a dead item

**Turning coins back into money is not a capability anywhere in `cjm-to-be.md`, and the only capture of that tab is empty**, so the source cannot say what a row would hold. The panel prints both readings, names the one that already exists and where it is recorded. **The baseline prints `History is empty...` on three of its five tabs**, which is the pattern `0.5` and `3.2` both refuse. **The difference from a dead item is that a dead item promises something.**

### What the rename costs

**`/roll-history` becomes `/history`**, and `0.1` row 2, the account strip, four settings route lists and two node files follow. **A destination whose label names one of four things under-describes, which is over-promising with the sign reversed.** `0.13` owes the URL row with the three it already owes.

### Two defects the browser caught and reading would not have

**A skin name rendered in a code face.** `.wf-table td` is 0,1,1 and the class excepting it was 0,1,0, so the exception lost. **`D-62` for the sixth time**, and the first time visible in the render rather than in a measurement.

**At 360 a timestamp was shredded into `14:4` and `0:07`** by `overflow-wrap: anywhere`, which a reference needs and a figure must never have. **The table scrolls inside its own wrapper instead**, which is what the wrapper is for.

**Measured:** four pages at 360, 1024 and 1440, every tab walked on each, no page error, no horizontal scroll on the page at any width or on any tab, one H1 each, the tab strip reading Rolls, Deposits, Withdrawals, Cash out on all twelve combinations, and the empty page showing all four panels empty with four different sentences.

---

## 63. `D-89`: six founder rejections in one sitting, five of them one mistake, and two live defects every instrument passed

**Thirteen pages touched, six created. 113 pages.** `5.1` three pages, `5.9` four rewired and six new, `5.10` three, `5.11` four.

### The through-line, because five of the six are the same mistake

**Nothing was missing on any of these screens. Everything was in the wrong layer.** The item card put a panel over the thing it acts on. The sort put four orders behind a press. History put four tabs inside one page. The profile record repeated the identity the band above already carries. Settings exiled nineteen absences to a block at the end. **Each was defensible in prose and wrong on the screen.**

### The instruments passed all six, and two of them were defects

**Acceptance here is: open it in the browser, walk every state, narrow to 360, then check the published address.** That ran and passed, because the assertions ask about sideways scroll, one H1, a 44 pixel target and a wrapped label. **None of them asks whether the thing looks like something a person would use.**

**`[hidden]` does nothing to an element with a display rule.** It is a UA rule and `.wf-hist { display: flex }` beats it, **so the panel marked hidden went on rendering**: the founder's screenshot shows Deposits selected with the rolls list underneath. **The sweep checked that the selected panel appeared and never that the other one had gone.**

**One account with two names and two ids on one page.** The band read `[captured name]` and `ID [captured id]`, the record card read `nightjar_cs` and `acc-7f3a91c4`. **Third instance of one class**, after the header reading 18.60 while the page read 130.60. **An assertion that reads one element cannot catch a contradiction between two.** `WF_WHO` is the single source now.

### `5.1`, the card and the sort

**The composition is the live product's:** tick and share on the top row, then weapon, skin, wear, price, then the three acts, then the two market figures, **and the artwork behind all of it.**

**The acts reserve their space with `visibility`, not `display`.** A card that grows on hover shoves the row below it and a grid of them ripples. **Measured: 458.28px at rest and 458.28px on hover**, at three widths, on every card. **At rest the reserved band is where the artwork shows through**, which is why the live product's two states are the same size.

**The corner controls are in the flow.** The old build raised them above the panel with a `z-index` because the panel covered the card's own checkbox. **In the flow that cannot recur**, which is a better fix than the one that worked.

**Both sort keys are on the screen with their direction, and the control reorders the grid.** A `select` hides three of its four options behind a press, so the existence of sorting by value was itself hidden. **The direction is a word and never an arrow**, because a caret alone is a state carried by a shape.

### `5.9`, four pages instead of four panels

**A state that lives inside a panel nobody can link to is a state the registry cannot list and the prototype panel cannot show.** Six new pages: deposits and its empty, withdrawals and its empty, **withdrawals past our own published ceiling**, and cash out.

**The overdue state rests on an argument this project has already made.** `0.10` earned its place because a published deadline with no state for its own failure is a number nobody has to meet. **A withdrawal ceiling is the same object**, so the page says we published 48 hours, this row is past it, it is our number and our failure, and it was not the person's job to notice.

### `5.10` and `5.11`

**The band owns identity, the card owns the record**, as rows rather than paragraphs, **and the page gains its main action: see yourself as a stranger does.** It opens one of this account's own results as a signed-out reader sees it, and **it does not settle whether a public profile exists**: the route is right under either answer.

**Settings is a block per section with an icon slot, and the nineteen refusals move into the section they belong to.** The rule is unchanged: **a row whose subject does not exist carries no control at all, never a greyed one.** What changes is where the absence is stated, **so you meet it where you went looking for the control** rather than in a block at the end where a reader has already stopped.

**The icon is a slot and not a placeholder:** the room an icon takes is a layout fact and it is decided at this stage.

---

## 64. `D-90`: node `7.3`, the public profile, four pages built against this project's own argument

**Four pages created. 120 pages.** `player.html` and its three states, and the node is new: it did not exist on the map when this file was written.

### The argument that lost, and it is not deleted anywhere

`D-69` left two carriers holding opposite verdicts on one object for two days.

| Carrier | Verdict |
|---|---|
| `0.8`, the live feed | **Has one.** `D-59` gave the avatar that destination and printed `public profile: no node yet` on every tile of every page |
| `7.1`, block 6 | **Refuses one**, because adding it would rebuild the trophy shelf that node was created to replace |

**The founder chose the first.** `7.1`'s refusal stays in that page's own comment, in the node and in `D-90`, with its reason attached. **It lost, it did not turn out to be wrong**, and the page it warned about is exactly what the baseline's own profile is: an inventory history, priced, with nothing on it a reader can check.

### What answers the refusal is on every card, and it is the only reason this build is defensible

**Every trophy carries a route to its own round proof.** The card is `0.6` with a stranger's field set: the picture, the weapon, the skin, the wear, one value, the case it came from, the date, and `Check this round`. **No tick, no acts, no market foot**, because a stranger owns nothing here and may act on nothing here.

**And there is no total.** No sum, no rank, no tier, no position against anybody. `D-25` rule 3 gives a tier a case and nothing else, and the header money rule says two figures, never summed and never a score. **A shelf with a total at the top is a leaderboard with one row.**

### Four things the baseline's own profile does that this one refuses, each rendered as a sentence

| The baseline | Here |
|---|---|
| Three counters in the banner, two of them reading `N/A` | **One counter.** Two modes that do not exist rendered as empty figures is the dead item defect with a number in it, so the absence of the other modes is a row of prose |
| The display name printed again under the avatar | **Printed once.** Two renderings of one fact is how this project got a profile whose band and card disagreed about whose account it was |
| The account's own six digit id, in public | **A different value, and its format is `[?]`.** The id on `5.10` is what support and an appeal refer to, and a six digit number a reader can decrement makes the registered account total readable from outside. The node recommends opaque |
| Indexable | **`noindex, follow`.** `7.1` is noindex because indexing one object is pointless. **This page is noindex because it is about a person**, and letting a crawler hold a list of what somebody owns is a publication decision nobody made |

### The shelf is not the inventory, and the page says so

**An item sent to Steam or sold back for coins leaves the account and stays on this page**, because what happened happened. A shelf that empties when a person cashes out is a shelf reporting current wealth, which is the score this page has already refused once.

### The open half of `D-69` moved and got sharper, and it is rendered where the person it concerns reads it

`D-69` closed how an account appears and left this: **whether they can turn it off.** That was abstract while the only public surface was a shared result. **It is not abstract now: there is a page listing everything this account has won, it exists for every account, and it cannot be turned off.**

**There is no toggle and there will not be one until it is decided**, `D-58`. So both `7.3` and `5.10` carry the absence as a sentence. On the owner state it is the longer one, because the owner is the person who would look for the setting: it says there is none here, none in Settings, and that none will be drawn until the question is answered. **Owner: the founder.**

### The three states, and what each one is for

| Page | State | What it holds |
|---|---|---|
| `player.html` | **A stranger reading it** | The banner, the shelf, the four limits, the two routes out that `7.1` carries and for the same reason: no account, no age declaration, no market check, so nothing here starts a purchase |
| `player-owner.html` | **The owner reading their own** | The same page plus `Back to your profile`, and the long form of the cannot-be-hidden sentence |
| `player-empty.html` | **Nothing won yet** | A shelf with no rows. The account exists and has opened nothing, which is a different sentence from an account that has won and cashed out |
| `player-gone.html` | **No page to show** | One heading and a way out. It carries no name and no id, because a page that says which account is missing has answered the question it refused |
| `player-hidden.html` | **Hidden, the owner looking at it** | Added 24 August 2026 by `D-93`. The public page unchanged under a band that says nobody can open it, a route to the switch in `5.11`, and the two things hiding does not take back printed above the shelf. **A stranger never sees this state**: they get `player-gone.html`, the same screen an account that never existed gets |

### The orphan cell is printed on the page

**`7.3` has no parent in the three legal classes:** not a barrier from the As-Is map, not a job in `jtbd.md`, not a compliance constraint or a design principle. **The founder asked for it directly**, which is the ground `D-36` put `5.10` and `5.11` on, and the treatment is `D-38`'s: **the empty parent is shown and no backlog row is retro-fitted into `cjm-to-be.md`.**

---

## 65. `D-90`: node `5.10`, two founder corrections, and one of them is a page whose length was set by a list

**Two pages touched, none created.** `profile.html` and its two states read the same rule from `_wf.css`.

### Three buttons go, and the carrier above them already held all three destinations

**Settings, My items and History sat at the foot of the record column.** The account band at the top of the same page renders a tab strip carrying exactly those three. **Two carriers for one set of destinations, ten pixels of scrolling apart**, which is the same defect class as `5.11`'s nineteen refusals in a footnote read from the other end: not a missing thing, a thing in the wrong layer. The founder saw no point in them and there is none.

### The main action is repointed, and the thing it was standing in for now exists

**`See yourself as a stranger does` opened `result-owner.html`.** `D-89` shipped it that way deliberately, because whether a public profile existed was open and the route was right under either answer. **`D-90` answered it**, so the control opens `player-owner.html` and the page's job, letting a person find out what we hold about them by showing rather than telling, is done by the surface that actually holds it.

### The messages list is bounded, and only where the two columns exist

**At 1000 and up this page is two columns:** the daily card and the record on the left, the messages on the right. The left column ends and the right one keeps going, so **an account with twenty messages made a profile page twenty messages long**, with a column of nothing beside the bottom half of it.

**The list scrolls inside itself at that width and nowhere else.** `max-height: 46vh`, `min-height: 240px`, `overscroll-behavior: contain` so the page stays still while the list is being read and moves again the moment the list is at its end. **Below 1000 the rule does not apply**, because the columns are stacked and there is nothing to fix, **and a nested scroll region on a touch screen traps the page's own scroll**: that would be trading a real defect for a tidy one. The bound sits inside the same query that creates the two columns, so the two can never come apart.

---

## 66. `D-90`: node `5.9`, three states added, and every tab now has its own set

**Three pages created.** `history-unfinished.html`, `history-deposits-blocked.html`, `history-withdrawals-restricted.html`.

**`D-89` made the four tabs four pages and gave two of them an empty each.** The founder asked for the rest. **None of the three is a new subject:** each one already existed somewhere in this repository with nowhere to land.

| State | Where it already existed | What the page says |
|---|---|---|
| **An open that did not finish** | `5.10` sends a system message saying exactly this and routes it to `history.html`, which had no state for it | Nothing is half done and nothing needs opening again. **One round, one outcome, and you already have it** |
| **Deposits, a boundary in force** | `6.3` in force, read from the ledger's side rather than from the limit's | The boundary cannot be shortened and extending it takes effect immediately. **Taking what you hold out to Steam stays open under every boundary here** |
| **Withdrawals, account restricted** | `G4`'s written ground and appeal, read from the ledger's side rather than from `5.6`'s | Nothing is taken. **The balance is frozen rather than emptied**, the items are still yours, and what has already been sent to Steam is below and unchanged |

**The unfinished open carries this project's first principle in one sentence:** the round settled before the animation ran, so an animation that stopped part way changed nothing about the outcome. **That is the whole answer to a person who closed the tab mid reveal**, and it is the sentence a support ticket would otherwise have to carry.

**Cash out gains nothing and that is correct.** It is already a rendered absence, and a second empty state for a tab that is entirely empty would be a page about a page.

---

## 67. `D-90`: node `5.1`, the third build of the inventory card, and an MVP row deleted from the surface

**Three pages touched, none created.** The change is in `_wf.css` and lands on `account.html`, `account-empty.html` and `account-degraded.html` at once.

### The two builds before it are both in the record, with what each one cost

| Build | What it did | What it cost |
|---|---|---|
| **One** | A panel floated over the artwork | **It covered the card's own tick**, so a person could open the acts and not be able to deselect the item under them. Raised with a `z-index` |
| **Two** | The acts in the flow, their band reserved with `visibility` | The two states matched in height, and the price was **a rectangle of nothing on the face of every card at rest**, with the skin's picture pushed to a background layer where grey renders it as nothing at all |
| **Three** | The picture in the flow, the acts absolute over the whole card with a dim | Rest and hover are the same height **by construction rather than by measurement** |

### The picture is a defect closed, not a taste served

**Field one of the canonical skin card `0.6` is the image.** The grid had a slot and put it behind the text, **which in a grey wireframe cannot be told apart from having no slot.** It leads the card, directly under the tick and the Share, and the text follows it. **It was below the price for one build and the founder sent it back:** "a big skin picture after the name" was read as after the whole text block, and both his reference and the way a grid of skins is used say the opposite. **A skin is recognised by its finish before it is read by its name**, which is the same sentence `D-59` used to put the image first in the live strip.

### The dim, and why build one's defect cannot come back

**The acts are `position: absolute; inset: 0` with a translucent grey over the card.** The tick, the share and the market foot are raised above the dim, so the overlay darkens what is behind them and never intercepts a press meant for them. **Selection is still a trigger and not only hover**, because hover does not exist on a touch screen: `:hover`, `:focus-within` and `:has(:checked)` all open it.

**And the dim is the fourth scrim in this file rather than a new habit:** the dialog, the drawer and the mobile panel each carry their own. It is not one of the six named greys because it is a translucency and none of them are, and stage 06 owns what it maps to.

### The grid got denser because the thing that limited it went away

**Three columns waited until 1200 and four until 1600**, because the receipt line inside the actions panel wrapped and clipped. With the receipt and the panel both gone, **the remaining floor is the widest label that may not wrap, `Send to Steam`: the label measures 100px, the button with this change's reduced inline padding measures 118px, and the card's inner width at three columns from 1000 is 199px. Measured at a 1000px viewport on 23 August 2026, and the 153px against 206px this paragraph carried first was an estimate written as a measurement.** So the grid is one from 360, two from 600, **three from 1000 and four from 1400.** Measured, not assumed.

### The receipt line is an MVP row, and it was deleted rather than moved

**`Won at 64.80, 17 Aug 2026 22:11` is row `F2`**, the instance value receipt persisting onto the item, and `F2` is an MVP row of `cjm-to-be.md`. **The founder's ground is that the product will not hold that value per item.** It is not a decoration that came off, it is a capability that came off, and this file records the difference rather than the tidier version of it.

**What is not claimed: that `F2` is satisfied somewhere else by accident.** Its one remaining home is `5.9`'s roll row, which records what an open cost and what it returned. **So the question that decides whether the row is moved or dead is narrow and it is still open:** if the refusal is to the per-item copy, `F2` lives on the roll and the card stops repeating it; **if the refusal is to retaining the value at the moment of the win at all, `5.9`'s returned column dies with it and `F2` has no home anywhere.**

**Nothing was retro-fitted.** `cjm-to-be.md` still reads 40 MVP rows over 39 capabilities and `F2` is still one of them, carrying the open question. **The same treatment `D-38` set: the cost is printed, not absorbed.**

---

## 68. `D-90`: the fourth instance of two renderings of one fact, on pages this decision was not about

**Six pages touched, none created.** `result.html` and its five states.

**The result pages called this account `Nightjar`.** Everything else in the prototype calls it `nightjar_cs`: `WF_WHO` in `_nav.js`, the account band on every signed-in page, and now `7.3`. **`result-owner.html` is the owner state of those pages**, so it was the same account with two names, on two surfaces a person reaches from each other.

**Three earlier instances, and the mechanism is identical every time:** the header reading 18.60 for the value of items held while the page read 130.60; the profile band reading `[captured name]` and `ID [captured id]` while its own record card read `nightjar_cs` and `acc-7f3a91c4`; and the deposit figures. **Two renderings of one fact with no shared source, and the second one drifts because nothing makes it move.**

**Fixed by pointing the result pages at the name the rest of the product already uses.** The only occurrences of the old string left in this repository are the two comment lines in `result.html` that record what it was, **because a name that was wrong on a published page is not deleted quietly.**

**And writing the corpus-wide assertion down and running it found a fifth instance, on pages no founder review had reached.** The account menu, rendered from `_nav.js` on **all 72 signed-in pages**, prints `[captured name]` in the menu and `Account, [captured name]` as the control's accessible name, **while `WF_WHO.name` and the account band on the same page read `nightjar_cs`.** `D-89` closed this class by making `WF_WHO` the one source and **the fix reached the band and never reached the menu that hangs off it.** `profile-steam-down.html` gets a third reading, because it overrides `WF_WHO` to `Name unavailable` and its menu goes on naming an account its own card says is unreadable. **Recorded in `critique.md` section 9 as 9.8, and fixed the same day.** The literal is gone from both places and **`window.WF_WHO` is now declared at the top of `_nav.js`, above its first reader**, which is the actual mechanism: **the single source had been declared below the function that renders the menu**, so the menu could not have used the `D-89` fix even if it had been looked at. **A single source declared under one of its own readers is not a single source, it is a second one with a better name.** Verified over all 120 pages: 72 carry the menu, **0 disagree with their own `WF_WHO`**, and `profile-steam-down.html`'s override still resolves, which is the test that the source is single rather than merely uniform. **The cost is not deleted by the fix:** two decisions in a row state this class is shut, and it was live on 72 pages while both were being written.

**Measured after `D-90`:** 120 registry entries against 121 html files in `wireframes/`, the difference being `overview.html`, which is the hub and not a screen. **The 23 pages this decision touched or created were opened at 360 and 1440**, forty six loads: no horizontal scroll, one H1 each, no console error, no element carrying `[hidden]` still rendering, and no occurrence of `Nightjar` in any rendered text on any of them.

---

## 69. `D-91`: the settlement line on the item card, and it is a sentence between two figures the grid already rendered

**Two pages touched, none created.** `account.html` and `account-degraded.html`, node `5.1`.

**Withdrawal on this product is a purchase and not a delivery, and that is the whole of the decision.** What a person wins is credited at the site's own price. Taking the real skin out means the platform buys a real copy at whatever it costs on the market that day, **and the difference settles against the balance in either direction.** Walked and captured by the founder on 18 August 2026, `research/docs/baseline-account.md` section 5, confirmed as a rule in the founder's own words on 23 August, and chosen as option A on the same day: **disclose it before the spend rather than at the till.** `docs/decisions.md` D-91.

### The two figures had been on this card since it was drawn and nothing said what their difference meant

**The card has printed our value and `Starting at` two rows apart for as long as the grid has existed.** Both operands of the settlement were on the face of every card, in the same column, ten pixels apart, **and a person still met the gap at the checkout.** What arrived here is not a third figure. **It is the sentence between the two, and it is the whole of row `A1`, a pattern of 14 and the best-supported row in the backlog.**

**The rule is said once, in words, above the grid, and never six times inside it.** `.wf-inv-limits` carries it: credited at our price, taking the real item out buys a real copy, the difference comes off your balance or goes back on it. **A signed number under two prices with no rule behind it is worse than no number**, and repeating the rule per card would put six copies of one fact in one viewport.

**It is not the peg and the two may not be merged.** The peg is what one coin is worth in real money: one statement for the whole product, `D-28`, and unpublished. This is what taking one particular item out costs: per item, both directions, moving daily. **`D-91` is explicit that the peg alone cannot express the second**, because "one coin is worth X" does not answer "what does it cost to take this item out". The two lines sit one under the other on both pages and say different things.

### The line goes both ways, and a grid that can only print a surcharge is wrong on nearly half its rows

**Four of the nine rows in the 18 August walk had a site price above the market start**, which is money back rather than money owed. So the word carries the sign and the drawn grids carry both.

| Page | More | Back | Absence |
|---|---|---|---|
| `account.html` | 3 | 2 | 1, no copy on sale |
| `account-degraded.html` | 2 | 2 | 2, and the two causes are different |

**Every figure closes against the two prices on its own card.** 21.40 against 18.90 is 2.50 back, 66.05 against 71.20 is 5.15 more, 7.35 against 6.05 is 1.30 back, 29.90 against 34.10 is 4.20 more, 12.05 against 13.60 is 1.55 more. **Nothing is invented: each line is that card's own `Starting at` minus that card's own price.**

**The two absences on the degraded page are two different facts and they say different words.** The Glock has no offers, so there is no copy to buy, nothing to settle and no way out at all: **a fact about the market that would stand with every source healthy.** The AWP has no price of ours, so the subtraction has no left hand side: **our plumbing rather than the world.** One is a state of the item, the other a state of the screen.

**Neither renders a zero.** `0.00` in the first case reads as free and in the second as settled, and both are the opposite of true. Both go through `wf-fig-missing` like every other hole on the page, `0.11` rule 3.

**The rule stays on the degraded page with only four of its six cards able to obey it.** The source is failing, not the rule. **A rule that disappeared whenever a figure did would leave the two cards that cannot print one looking like cards with nothing to settle.**

### Where the line sits, and why it is above the dim

**It is the last row of the card and it is raised above the overlay with the market foot**, `z-index: 3` in `.wf-inv-out`. Those two rows are the same object, the figures and what they cost you, so the dim from `D-90`'s third build darkens what is behind them and never intercepts a press meant for them.

**It is also the row the deleted receipt vacated.** `D-90` took "Won at 64.80, 17 Aug 2026 22:11" off the card by founder decision, and `D-91` settles where that fact lives: **on the round.** So a surface about a round may print it, which is `5.9`'s roll row and `7.1`, and **a surface about the item you hold now may not**, which is `5.1` and every withdrawal page.

### `account-empty.html` carries no settlement line, and the absence is a decision written on the page

**There is no card, no item and no withdrawal to price, so the sentence would have no subject** in exactly the way the sort keys and the selection bar have none on that page. **`D-91` named four sites and two of them sit before a person holds anything**, which is where a disclosure has to land if it is to change a decision. **A fifth copy on the one page whose whole design is a refusal to nudge would answer an empty shelf with a lecture about a cost that cannot yet be incurred**, and `B7-3` is the row that objects to that move in its cheerful form.

**What that page did carry was a promise the full state no longer keeps**, and section 70 of `critique.md` records it as 10.2.

---

## 70. `D-91`: the case page states the rule before the till, and one block stops promising how many figures it will ever hold

**Ten pages touched, none created.** `case.html` and nine states: `case-account`, `case-account-2`, `case-account-5`, `case-open`, `case-open-2`, `case-open-5`, `case-nocounter`, `case-degraded`, `case-interrupted`.

### This is the earliest surface the disclosure can land on, and that is the argument for option A

**The gap is structural rather than a mistake, and the wording carries the reason.** Prices inside a case are frozen at the moment the case was priced, because re-pricing one item re-prices the case and moves **the value of every unwithdrawn copy in every inventory on the platform.** The market moves daily. **The lag is a property of the model, it will not go away, and a thing that will not go away cannot be handled by hiding it.**

### Block 7 gains a fifth figure, and the value is the thing that is missing

**The case owes one figure for how our values across it stand against the market.** We do not hold that number: its method, its cadence and the value itself are open, and the owner is node `0.11`, the published numbers register, which is where the tested return's own hole is owed from too.

**So it renders as an absence and never as a placeholder.** `0.11` rule 3, missing is a state and never a zero, **and a zero here would read as "our values match the market", which is the one claim the two walked captures disprove outright.** The as-of is marked separately, because a price frozen at an unknown moment is half of what the figure would mean. **It is unsigned because it has no value**; when it arrives it carries a sign in both directions.

### The expected value states its denomination in words, and nothing else about it moves

**94.2 percent tested return and 11.68 coins of expected value against a 12.40 entry cost are true inside the coin economy**, and consistent with each other: win at a value, sell back at that value. **A person reading "tested return to player" has no way to know it is a return in coins rather than in items they can hold and sell on, and the distance between those two readings is the whole of `D-91`.**

**The label is not renamed and no second percentage is added.** Whether "tested return" survives the denomination being stated is the founder's call and `D-91` records it as still open. **The caption is the formulation offered for it, not the decision taken for them.**

### The rule goes in block 7 and not on the commit row, and the commit row was the other candidate

**`D-31` cut the commit block to the act and the cost of the act** after the founder read three figures and two explanatory paragraphs in one box as "a page arguing", and this sentence is a third paragraph of exactly that kind. **Block 7 is the block that already carries the derivation, the as-of, the route and the named hole**, which is the treatment the settlement figure needs, and **splitting the two would put the claim in one block and its figure in another.** Block 7 also exists on all ten case states while the commit row exists on six, and the commit row already routes here by name.

**No number is invented in the sentence.** The size of the difference is per item and moves daily, so the sentence carries the direction and never a figure. `case-degraded.html` adds one clause: neither our value nor the market price could be read in that state, **so nothing on the page tells you how large the difference is today.**

### A fixed column count is a promise about how many figures a block will ever hold

**`.wf-figs` was a hard two columns below 900 and a hard four above it.** Block 7 went to five when the settlement figure arrived, **so the fifth figure sat alone on a second row with three empty columns beside it inside a bordered box.**

**No block gets to make that promise.** `repeat(auto-fit, minmax(160px, 1fr))` distributes what is actually there, and the 160px floor is the width below which a mono figure and its caption stop fitting side by side. **The rule is shared: 35 pages carry a `.wf-figs` block**, and every one of them now gets a row that fits its own content rather than the count the author had on the day.

### What is owed on this block and was not drawn

**Block 7 exists on thirteen pages, not ten.** The three outcome states, `case-outcome.html`, `case-outcome-2.html` and `case-outcome-5.html`, carry the same block with **four figures**: no settlement figure and no denomination clause on the expected value. **The three outcome pages carry the per-item settlement instead**, which is section 71, and that is a stronger statement about the same cost. **But the divergence inside one block across thirteen pages is not written down on any of them**, and an unrecorded difference between two renderings of one block is how the fourth and fifth instances of the two-renderings class happened. **Recorded here rather than patched, because the reason for it has to be the founder's or the node's and neither has been asked.** Logged as 10.8 in `critique.md`.

---

## 71. `D-91`: the outcome carries the second number, and `3.7` inherits it rather than being exempt

**Four pages touched, none created.** `case-outcome.html`, `case-outcome-2.html`, `case-outcome-5.html` for node `3.6`, and `case-interrupted.html` for node `3.7`.

### `F1`'s pain, one step further on

**`F1`'s whole point is that the number described a different object than the one received**, a name instead of an instance. **The settlement is that same pain one step on:** the credited value is the site's price for the win, a real copy on the market is a different price again, **so taking the item out is a purchase rather than a delivery and the difference moves the balance.**

**The cost of putting it here is printed rather than absorbed.** Design principle 2 says motion serves emotion, and this line puts a second number on the one surface the reveal owns. **`D-91` accepts that hit in as many words and the line is not softened to protect the principle.** It sits under the receipt and above the two controls, **never inside the reveal and never below the acts.**

### The number that settles is the price of a copy that can actually be bought

**Never the Steam listing.** On the founder's capture of 23 August those two figures were 27 percent apart on one item, `51.33` against `70.26`, **and printing the listing as what a win is worth is the abstraction `B7-1` describes with a bigger number on it.**

### Three states, three cases, and the surface must be able to print all three

| Page | Rolls | What the settlement block shows |
|---|---|---|
| `case-outcome.html` | one | A charge. Credited 12.90, a copy costs 19.60, 6.70 comes off |
| `case-outcome-2.html` | two | **Both directions on one screen.** Glock 12.90 against 19.60, 6.70 off; MP9 7.40 against 5.95, 1.45 back |
| `case-outcome-5.html` | five | **All three cases.** Two charge, two pay back, and the M4A1-S has no copy on sale at all, **so there is nothing to buy, nothing to settle and no way to send it out yet** |

**Each item settles on its own, because each is bought on its own.** No total. **`D-90` refused a sum of what an account has won and a single settlement figure summed over five rolls is that figure with a new name.**

### It is not the sell price and the page may not read as though it were

**Selling back for coins and sending to Steam are two exits with two arithmetics.** The sell exit pays the credited value and stops there; the Steam exit buys a copy and settles the gap. **Every outcome state carries that as its own line**, so the sell control beside it cannot be read as the thing the settlement is about. The open question about whether the sell price carries a spread is about the first exit only and stays where it was.

### `3.7` inherits it, and the reason is about the item rather than the animation

**The decision names `3.6` and not `3.7`, and the agent that built the case pages flagged the gap rather than filling it**, which was right. It is filled here because **everything below the animation on `3.7` is the same object `3.6` carries: a won item, its receipt and the two exits.** A person whose reveal stopped part way reaches the same sell control and the same balance.

**A page that carries a cost on one route and not on the other teaches that the second route is cheaper.** Same figures as `3.6`, because it is the same item on the same round: **if the two pages ever disagree, one of them is describing a different open.**

---

## 72. `D-91`: the withdrawal screen, the baseline's four columns, and a decision on every one of the seven pages

**Seven pages touched, none created.** `withdraw.html` and its six states, node `5.3`.

### The node put the question and the stage drew it against the answer that was not chosen

`ia/docs/pages/withdrawal.md` section 0b.1, written 18 August 2026, marked this **"the largest open item on this node"**, owner the founder, **"before stage 04 draws this node"**. **Stage 04 drew it anyway five days ago and specified every figure against option B**, saying so on the page. The founder chose A on 23 August. **What that costs is one node's worth of figures rewritten**, and it is the cheapest possible version of that cost only because the node said out loud which option it had drawn.

### The shape is the baseline's own and it was walked

**Four columns: skin name, your skin price, market skin price, your balance impact, and the total difference under it.** `research/docs/baseline-account.md` section 5. **Inherited rather than invented because years of people have read it in that order.**

**Your skin price is the worth now figure from the record above, 21.40, and never the worth when won.** A settlement struck against a price we no longer publish is a settlement nobody can check. **The win time value left the record on all seven pages** for the same reason `D-91` gives on the card, and on these pages it was doing no work anyway: **the settlement subtracts our price today from what a copy costs today, 22.15 is neither operand, and a third figure beside two that are being subtracted invites the reader to subtract it instead.**

### Two things the baseline lacks and this product requires

**One, an as-of on the market price.** `A1` is two prices on one item with a live market price **and a timestamp**, and the baseline prints the price with neither the moment nor the route. **The moment is here; the route is drawn as the hole it is**, because the venue is not chosen and a link to nothing is worse than a named absence.

**Two, the float on each copy.** `baseline-account.md` section 5 point 3 records that float is shown at the only moment it decides anything, choosing between several copies at one price. **Field 15 of `0.6` has been carried as an orphan since it was written because no job needed it. This is the job.**

**What the copy picker is not: the baseline's offer market.** No From and To filter, no search field, no delete control, no six card shelf. **That screen is a shop and this page is a record with one decision on it.** Three copies at one price, chosen on float alone. **At one price the choice cannot move the settlement, so the figures hold whichever copy is picked, and the case where copies differ in price is named rather than drawn.** What it costs is printed: the three floats cannot be read side by side at rest, **and if comparing floats turns out to be the act rather than a detail of it, the shelf is what this block becomes.**

### The commission card stopped reading as the whole of what moves

**A commission of zero beside "You receive: The item" said, on its own, that nothing else moves, and something else does.** The figure is not reprinted in the side column: **it is printed once, in the settlement block, where the market price and its as-of stand beside it**, and the card carries a pointer rather than a second copy of the number.

### A decision on every state, and three of the seven carry no table at all

| Page | State | Settlement | The reason, on the page |
|---|---|---|---|
| `withdraw.html` | before the request | **Live quote** in four columns, plus the copy picker and the as-of | This is the moment the choice is made |
| `withdraw-clock.html` | mid flight | **The same four columns as a record.** Struck and not re-quoted, no copy picker | **The one thing a person watching a slow withdrawal needs to be sure of.** Re-offering the picker would suggest the settlement is still open |
| `withdraw-steam-degraded.html` | mid flight, Steam degraded | **Record, plus one sentence: the outage does not re-open it** | The obvious fear is that the price gets read again at a worse moment. **The wait is Steam's; the price is not** |
| `withdraw-offer-expired.html` | offer expired | **The record in past tense, and the second read printed as its own figure with its own moment** | Struck at 58.90 on 19 Aug; read again 21 Aug the same copy is 63.80. **Re-quoting silently is a different number wearing the old one's clothes**, which is the injury `B7-1` describes. **And what happens on resend is not decided, so it says so** |
| `withdraw-not-eligible.html` | a limit bites before the request | **No table.** One sentence that nothing was bought and nothing settled, plus a warning that the old figure is not held | **A four column figure about an act that will not occur is the same defect as printing 0.00 where no copy is on sale.** They saw a settlement one screen back, and a screen that refuses the act while saying nothing about the figure leaves them guessing whether they were charged for a refusal |
| `withdraw-restricted.html` | restricted, clock stops at Our checks | **No table.** Nothing settled against either figure above | **A frozen account is not an emptied one**, and this is the sentence that makes that checkable rather than asserted |
| `withdraw-restriction-upheld.html` | appeal closed, nothing goes out | **No table.** One clause inside the open item about the frozen balance | **The clearest case of the six.** The settlement is the one way this product can take money off a frozen balance, **so a page whose whole promise is that nothing is silently zeroed has to say it did not happen.** It narrows the undecided item rather than answering it |

**No ceiling and no deadline anywhere in any of these blocks.** No such figure exists in this repository and `withdraw-clock.html` renders every ceiling as not published. **The settlement adds none.**

### Measured after `D-91`

**120 registry entries against 121 html files in `wireframes/`, the difference being `overview.html`**, which is the hub and not a screen. **Both counts are unchanged from `D-90`: no page was created and none was deleted this round.**

**23 distinct pages were touched**, and the arithmetic is worth writing out because one page is on two lists: 2 on `5.1`, 10 on `3.3`, 3 on `3.6`, 7 on `5.3`, **and `case-interrupted.html` is node `3.7` and a case state at once, so it is inside the ten and not beside them.** That is 22, **plus `account-empty.html`, which carries no settlement at all and was fixed for a different reason**, and one stylesheet.

**Every settlement figure drawn in this round closes against the two prices printed beside it.** Twenty two signed figures across the card grids, the four outcome states and the four withdrawal tables were recomputed by hand: **twenty two of twenty two close, and none of them is a figure with no operands on the same screen.**

---

## 73. `D-92`: the market foot names the seller, and the `[?]` moves from "which market" to "how far under Steam"

**Sixteen pages touched, none created.** `account.html` and `account-degraded.html` on node `5.1`, `withdraw.html` on node `5.3`, and thirteen case screens carrying block 7 or the outcome, nodes `3.3`, `3.6` and `3.7`.

**No figure on any screen changed.** Every price, as-of, settlement and total is the number it was before this round. **What changed is who the words say the second price belongs to**, and one absence was replaced with a different absence.

### The line above the inventory grid, before and after

| | Wording |
|---|---|
| **Before** | Market figures read **23 Aug 2026 09:31**, the same moment for every card here. **Which market they are read from is not named yet, and a settlement struck against an unnamed source is not checkable.** |
| **After** | Market figures read **23 Aug 2026 09:31**, the same moment for every card here. **A copy comes from us, at our price, and we set our prices against the Steam market.** **How far under Steam we set them is not published yet.** |

**Both halves of that swap are load bearing.** The clause that left named an unknown source. **The clause that arrived names us and then names a number we are not printing**, which is the harder of the two admissions and the one a reader can hold us to.

### The market note on the withdrawal page, before and after

| | Wording |
|---|---|
| **Before** | Market price read 21 Aug 2026 09:31, the same moment as our own price above, and it moves daily. **The venue it is read from is not chosen yet, so there is no listing to check it against here.** |
| **After** | Market price read 21 Aug 2026 09:31, the same moment as our own price above, and it moves daily. **The copy comes from us and the price is ours, set against the Steam market.** **How far under Steam we set it is not published yet.** |

**The sentence under it did not move and it is now doing more work than it was:** the Steam listing for this skin is a different and higher number, and it is not what settles. **Written for `D-91` to keep the Steam listing out of the subtraction, it now also tells a reader that the cheaper of the two prices on their screen is ours.**

### The denomination clause on thirteen case screens

**Before:** in coins, at our values. **What a real copy costs on the market is a different number**, and taking an item out settles the difference.

**After:** in coins, at our values. **What we charge for a real copy is a different number, also ours and also set against Steam**, and taking an item out settles the difference.

**The clause got longer, which needs a reason on a page that fights for room.** The reason is that the short version was doing the thing `B7-1` describes: it named an outside party who does not exist in this transaction, **so a reader could conclude that the size of the gap was somebody else's doing.** It is ours.

### And one clause moved the other way, into the passive, deliberately

**Before:** taking the real thing out to Steam means **we buy** a real copy at whatever it costs on the market that day.

**After:** taking the real thing out to Steam means **a real copy has to be bought** at what it costs that day.

**That reads like a hedge and it is one, and the hedge is written down rather than left to be noticed.** The founder said "in principle". **If the copy is in fact sourced from a third party at the moment of withdrawal, the active version was right and this one is wrong**, so the drawn sentence says a copy has to be bought and does not name who buys from whom. **The two clauses on the same screens therefore say different amounts of the same thing on purpose:** the denomination clause is confident because our own sell price is not in doubt, and the settlement clause is passive because where the copy comes from is. `numbers.md` section 2d, owner the founder.

### What is not drawn, and it is the part that got worse

**The outbound market link on the drop table's top item still points at Steam and its label still reads "Open on the market".** The route is right: Steam is the one number in the chain a stranger can read without us. **The label is wrong and the wireframes were not changed to fix it**, because the fix is a claim about pricing rather than a string.

**The two walked captures put a copy from us 39 percent and 27 percent under the Steam listing.** So a control offered as the cheaper alternative leads to the dearer place while we sell the same copy cheaper. **A concession that costs the reader money is not a concession.** Raised as finding 11.1, owner the founder, and drawn as it is until it is answered.

### Measured after `D-92`

**120 registry entries against 121 html files in `wireframes/`, the difference being `overview.html`.** Unchanged from `D-91`: no page created, none deleted.

**16 distinct pages were touched:** 2 on `5.1`, 1 on `5.3`, and 13 carrying block 7 or the outcome clause across `3.3`, `3.6` and `3.7`.

**No arithmetic was recomputed because no operand moved.** The twenty two signed figures verified after `D-91` are the same twenty two figures, and this round changed only the sentences around them. **Every venue absence was replaced by a margin absence and none was removed**: three of them, across the two surfaces that carried one, since `5.1` renders it in two states.


---

## `D-93`, 24 August 2026. Two pages, and one tab that changed subject

**Founder decision.** The venue is confirmed and seven open points are closed. `docs/decisions.md` `D-93` holds all seven; what follows is only what changed on a screen.

| Page | State | What it holds |
|---|---|---|
| `history-cashout.html` | **Cash out, sold back for coins** | Rewritten from a rendered absence into the **sell-back ledger**: when, what you sold, credited, the roll it came from, our reference. One row, the P250 the Rolls tab marks and `7.3` shows as gone |
| `history-cashout-empty.html` | **Cash out, none yet** | New. The empty of the ledger, **with a route**, because there is now an act that fills it |
| `player-hidden.html` | **Hidden, the owner looking at it** | New. See the `7.3` table above |

**What changed on pages that already existed.**

| Where | What moved |
|---|---|
| `settings.html` and its three states | A **Public profile** switch under Security, default on, with its two exclusions on the row. The anonymity row stays absent and loses one of its two grounds |
| `withdraw-offer-expired.html` | The re-struck settlement, **42.40 against the 37.50 already taken**, rendered above the control instead of a sentence saying the rule was undecided |
| The ten case screens | The gap figure gains its **method and cadence**; the value stays an absence. The tested return keeps its name and the comment says so is now a decision |
| `withdraw-clock.html`, `withdraw-steam-degraded.html` | The stale "venue not chosen" line replaced by the relation to Steam, three days late |
| The nine receipt pages | The **other** venue question, narrowed rather than closed: two named venues, `[?]` which, and **neither of them can be us** |
| `player-owner.html`, `player-gone.html` | A route to the switch, and the note that a hidden page and an absent one render the same |
| `_nav.js` | A third rendering of the winner's name in the strip: **name without a link, and no badge** |

**And the note that belongs to this file rather than to the record.** The sell-back ledger's note and its bar were both wrong on the first render: the panel fell through to the withdrawals copy, and the count read `1 sales`. **Both were found by screenshotting the page that had just been built**, and neither is visible to any instrument that reads the corpus as text.

---

## `D-94`, 25 August 2026. The bonus badge, and the thirteen pages that refuse it

**Founder decision**, reversing `navigation.md` rule 4. `docs/decisions.md` `D-94` holds the reasoning; what follows is what changed on a screen.

| Where | What changed |
|---|---|
| The header `+`, every signed-in page | A `5%` badge on the control, inset so it never crosses the control's right edge. **Its accessible name carries the cap the circle cannot hold:** "Add funds. We add 5.00% in coins on top, up to 100 coins per 24 hours" |
| `deposit.html`, `deposit-ceiling-pending.html`, `deposit-declined.html` | **Block 2b, between the amount and the ceiling.** The rate, the cap, the period, that it applies to every deposit rather than the first, and that it carries no wagering |
| The same three, in the docked summary | **A line in the sum and never a badge on it**, the rule `5.3` runs on a commission of zero. Below the fee, above the ceiling |
| `deposit-ceiling-reached.html`, five `6.1` pages, seven `0.3` pages | **`bonus: false`.** Thirteen pages where the badge does not render |

**One declaration.** `WF_BONUS` sits at the top of `_nav.js`, above every reader, for the reason `WF_WHO` does: this file once declared an account name halfway down, below one of its own readers, and shipped two different names across seventy-two pages.

**Why the opt-out set is what it is.** Node `4.2`'s forbidden list reads "no offer of any kind". **A percentage in the header is an offer of any kind**, and on `4.2` it would sit nine pixels from the figure that refuses the thing it offers. The `6.1` surfaces are the place a person goes to stop. The error pages are not selling surfaces.

**Declared per page and not derived from `feed: false`**, even though the two sets are identical today. **Two rules that happen to agree are not one rule.**

**And the screen now carries two absences side by side**, what the money buys in coins and what the bonus adds in coins, both blocked on the same unpublished peg. **That is the correct rendering and it is the sharpest argument yet for closing it:** a person is being offered something they cannot size.

---

## `D-95`, 25 August 2026. The peg lands, and 79 marked absences become figures

**Founder decision: one coin is $1.00**, a fixed rate. `docs/decisions.md` `D-95` holds the reasoning.

| Where | Count | Before | After |
|---|---|---|---|
| `3.1`, `5.1`, `6.1` and others | **29** | `Peg not available: what one coin is worth in real money is not published yet` | The rate |
| `3.3`, `2.1`, `2.4` | **16** | `1 coin in real money: not published` | The rate |
| `1.0`, `3.3`, `3.6`, `0.4` | **28** | `Not comparable to the value above until the coin peg is published` | **Narrowed, not closed:** the coin is dollars, Steam is euro |
| `4.1`, `4.2`, `4.3`, `4.4`, `6.1` | **6** | `unit not set` | Dollar figures |
| `4.1` block 2 and 2b | **2** | `Cannot be shown` | **40.00 coins** and **2.00 coins** |

**And the presets stopped being slots.** `$5 $10 $20 $50 $100 $200`, the baseline's own six, `acct_deposit_card_form.png`.

**The rate carries no as-of and that is deliberate.** `0.11` rule 2 wants a time on every figure because a figure with no time is read as current forever. **A peg is not a market read**, so what it owes is a promise rather than a timestamp: if it ever changes we say so before you spend against it. **An as-of on a peg would say it moves.**

### The one that could not be seen before today

**`D-94` gave the deposit a bonus and `D-95` gave the coin a price. Together they broke a column neither of them touched.**

A payment of 40 dollars credits 42 coins, so **the money charged and the coins credited stopped being one number**, and `5.9`'s deposit ledger has one amount column and two candidates for it. **With no peg the column had no unit to disagree about. With no bonus the two numbers were the same.**

The panel now prints the question rather than picking an answer and being wrong on every bonused row.

---

## `D-96`, 25 August 2026. Node `4.1` redrawn on the real method list

**Founder decision.** The deposit screen carried two empty slot cards and "which methods this product takes is not decided". **The live product carries thirty five funding routes and the list had been in this repository since 20 August.**

### Four pages created, two rewritten

| Page | What it is |
|---|---|
| `deposit.html` | **Step 1, how you pay.** Promo code empty, the country you are paying from, **27 fiat and 8 crypto** in the baseline's own order and grouping |
| `deposit-card.html` | **Step 2 for the routes that take an amount.** The old single screen with its method block removed, plus a provider sub-choice, a billing email and the terms checkbox |
| `deposit-crypto.html` | **Step 2 with no amount field.** Network, address, code slot, live rate with an as-of, minimum, and the statement that the ceiling cannot bind here |
| `deposit-crypto-nowallet.html` | The baseline's precondition state, inherited whole: the screen with its payload removed and one control, **not an error** |
| `deposit-giftcards.html` | **Six third party resellers**, with the handover stated before any control |
| `deposit-skins.html` | **Skins from the Steam inventory**, ticked, summed and deposited, `D-129`. No parent in the three legal classes, printed in `deposit.md` |

**126 pages, up from 122.**

### The tile grid is data, not markup

`WF_PAY` in `_nav.js` holds the thirty five rows in the baseline's order, each with the step 2 it leads to. **The order is not alphabetical and re-sorting it would silently move the only two pieces of guidance on the screen**, the recommendation on the first tile and the instant mark on the second.

**One tile is not a link.** `CS:GO Skins` has no row in the backlog, no node and no flow, so it carries its orphan on the tile itself and does not open.

### The two defects a screenshot found

**`.wf-steps` was already taken.** The step indicator shipped under that name and rendered as a column with a doubled number, `1 1 How you pay`. **`2.4`'s sign-in dialog has owned `.wf-steps` since `D-54`**, three items, `display: grid`, a counter. **Two rules, one selector, the later one won**, nothing errored and no instrument flagged it. Renamed `.wf-pay-step`.

**And a `flex-basis` set the wrong axis.** `.wf-pay-row` is a column, so `flex: 1 1 200px` on a child set its **height** and the country selector came out 200px tall.

**Sixth round in which the finding came from looking at the screen after building it.**

---

## `D-97`, 25 August 2026. The deposit compressed, measured before and after

**Founder, on the screens `D-96` had just built:** too complex, especially step 2, and step 1 takes too much of the first screen.

| | Before | After |
|---|---|---|
| Step 1, where the tile grid starts | **777px** | **557px** |
| Step 1, page height | 1691px | **1170px** |
| Step 2, sections | **8** | **4** |
| Step 1, first tile row height | 210px, stretched by one orphan | **113px** |

**Step 1:** promo and country share one row from 600px, three paragraphs become one line, the two group headings become labels keeping their `h2` for the outline, and the `CS:GO Skins` orphan keeps a mark on the tile with its reason one line under the grid.

**Step 2:** the provider row moves to the top, where the baseline puts it and where it belongs, because **the provider decides what the form asks for**.

**And the dock became the receipt.** `You will receive 42.00 coins` with the split and the rate under it. **The same arithmetic had been on one screen three times.**

### The finding, and it is not a layout one

**`deposit-ceiling-pending.html` and `deposit-declined.html` were still shipping "which methods this product takes is not decided"** the day after `D-96` removed it from the base page. **They are copies of the base rather than states rendered from it.**

Found by counting `h2` elements across the nine deposit pages: two of them had five where the base had four.

**A correction to a page is not a correction to its states unless the states are rendered from it.**

---

## `D-98`, 25 August 2026. The country control comes off step 1

**The founder pointed at a selector labelled `Paying from` with one option, `Isle of Man`, and asked what it was.**

**Three faults in one control.** It named **our licence direction** as a customer's country, `D-23` part 2, and it was the only place in the corpus that ever rendered that name to a user. It **set a value node `5.11` owns**, which is the defect `baseline-account.md` 5b.6 walked on the live product: two self-declared countries in one account on one day. And **one option is a picture of a choice**, `D-58`.

**The smallest fault is what made the other two visible.**

**What renders instead:** `Ukraine, the country on your account`, with a route to Settings. And the note under the grid now says **no market is open yet**, which is what `D-23` actually decided, rather than a selector implying at least one is.
