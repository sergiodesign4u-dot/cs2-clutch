# Node 2.1. Geo gate

## As it is now

30 December 2026. The country check before sign in. It asks nothing: it answers whether we serve the place the person is in. Parents: the closed by default allowlist in `CLAUDE.md` (`D-23`) and barrier `B8-4`.

### Address and search

| What | Value |
|---|---|
| Address | None: a layer over the page the person is on |
| Index | Nothing of its own. The five drawn pages are a case screen with the layer open, `noindex, follow` |
| Title, description and H1 | None of its own |
| Breadcrumb and schema | None |

### What stands on the screen

One dialog over the dimmed page, in one of three forms.

1. **The check:** one line, Checking whether we serve your country. No control.
2. **Open with one cap:** the cap in words, then Continue to sign in and Not now, two buttons of equal weight.
3. **A refusal:** a heading that says which case it is, one reason, You can still browse, and three ways on.

Two refusals, closed by law and not launched, also say that the check goes by where the person is now and that the country in Settings does not change it. The one closed by law adds its ground in one sentence and how to say the check is wrong.

No form has a close button or shows a balance. The capped one adds that sending to Steam is available.

### Acts

Steps: `handoff/docs/behaviour.md`, Flow 1, 1.3.

| Act | What it does | When it refuses |
|---|---|---|
| Any press that opens sign in | Runs the check. An open country goes on to sign in with no press | A country that is closed or not launched, or a check that failed |
| A provider on `/signin`, after the two declarations | Runs the check, then leaves for the provider | The same |
| Escape, a press outside | Closes the layer. Nothing is remembered and the next press checks again. Closed during the check, nothing follows | Never |
| Continue to sign in | Opens sign in | Never |
| Not now | Closes the layer | Never |
| Appeal this, on the refusal by law | Opens the appeal of Support with this decision filled in; no account is needed | Never |
| Support, on the two other refusals | Opens Support | Never |
| Provably fair, Keep browsing | Open the verifier and the cases | Never |

### States

| State | What is particular | Page |
|---|---|---|
| The check runs | No control | `gate.html` |
| Open, no limit | Nothing more is drawn; sign in follows | `case.html`, press Sign in |
| Open with one cap | Available here, with one cap: a weekly deposit cap, the sum a sample | `gate-staged.html` |
| `2.2`, closed by law | We cannot serve this region. Appeal this, answered within 72 hours, a sample | `gate-blocked.html` |
| Not launched yet | We do not serve this country yet: every country with no signed row. Our fact, not a verdict on the law | `gate-notlaunched.html` |
| The check failed | We could not check your country. Not a refusal of the country; closed until we can | `gate-unavailable.html` |

In the prototype every check answers open; the other answers are these pages. On a refusal page, Sign in brings the same refusal back.

### Ways in and out

- **In:** every control that opens sign in.
- **Out:** sign in, `2.4`; the appeal or Support; Provably fair; the cases.

### Rules it keeps

- **Closed by default:** a country with no signed row is not launched, and a failed check is closed too (`D-23`, `D-138`).
- **Never on arrival.** Every public page reads without the check.
- **The check decides, not Settings:** the country there changes nothing about what is open (`D-348`), and the ways to pay are the same for every country (`D-364`).
- **No age is asked here:** the 18+ declaration is in sign in (`D-26`).
- **For the build:** a refusal is an ordinary page and never an error, and the server checks once more when Open is pressed (`D-331`). An account's Open shows no layer.

### Open

- **No country is signed,** so every one is closed by default. A lawyer decides: `handoff/docs/behaviour.md`, row 8.
- **Samples:** the cap, the 72 hours, and the ground on `gate-blocked.html`, which is one row of the register, `0.12`. No verdict there is signed.
- **A market that closes on a person with an account:** every sign in passes the check, the record says this person does not meet it, and `0.12` keeps Send to Steam open. No page draws how they get in. The founder and a lawyer.

---

**Below is the record, to 30 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** dialog. **Group:** `pages`. **Scope:** MVP. **Cluster:** 2, get through the door. **Alias:** `S-B1`.

**Rescoped on 18 August 2026 by `D-26`. The 18+ declaration left this node.** It now lives in the consent gate of `2.4`, as two separate checkboxes with ~~the provider control inert until both are set~~ **no press going through until both are set, the controls live since `D-58` so the refusal can say what is missing**. **What this node keeps is the market question**, which `D-23` requires a surface for, and the reasoning below is unchanged for that half. The paragraphs that argued the two questions belong together are kept and marked, because the argument was sound and the founder overrode it knowingly, and a deleted argument cannot be reread when the decision is revisited.

**Purpose.** Resolve one question once, at the first case interaction: is this market open. Nothing else is asked here, and the word only in "the 18+ declaration only" is about scope rather than about the number.

**Jobs served.** None of its own. **Parent class:** the compliance constraint in `CLAUDE.md`, quoted, **"a market allowlist closed by default, so a market with no row is `not launched`"**, `D-23`, by way of row `B3`, whose own parent cell also names barrier `B8-4`; and the compliance constraints ~~"geo blocking informed by cited legal research" and~~ "staged regional rollout resting on cited law", by way of row `B4`. **The struck quote is no longer in `CLAUDE.md`**; the compliance paragraph there now carries the allowlist clause quoted above and "staged regional rollout resting on cited law", both word for word. Constraint class throughout, and that is the third of the three legal classes rather than an absence of a parent.

**URL.** None. It is a dialog and it renders at the URL the person is already on, which is `0.13` section 2's rule: a state has no URL of its own unless a person can arrive at it from outside, and nobody arrives at a gate from outside.

**States:** `2.2` geo blocked, specified below under its own anchor. **`2.3` under age was dissolved by `D-26` and its section is kept below, marked, rather than deleted.**

**Transitions:** `2.2`, back into `3.3`, **and `2.4` sign in since `D-136`: the guest `Sign in` press passes through the check state on its way to `2.4`, and the staged verdict's Continue opens sign in. Added in round 16 by `D-158`.**

**Reads `0.12` rather than holding its own constants:** the verdict, the ground, the minimum age and the age method all come from the market row. Three of those four are values this node would otherwise have hard-coded, and `markets.md` section 2 records what that costs.

**Cluster 2 is three screens nobody chooses to visit.** This is the one that arrives uninvited, in the middle of somebody else's intention.


## Amended 24 December 2026 by `D-348`. The refusal says which country it means

**Why.** `D-333` settled that the check decides, and a person with another country in Settings could not know it.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A self-selected country | Nothing | **Blocked and not launched both say that the check goes by where the person is now and that Settings does not change it.** A lawyer reads this before release |

---

## Amended 23 December 2026 by `D-331`. Every sign in passes the check

**Why.** The behaviour spec of stage 13 found the check on one door only: Sign in on the case screen. Sign in in the header led past it, and an account's Open asks nothing, because `D-146` item 7 assumed the door had asked.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| One sentence in the terms and a self-selected country | The check before sign in, `D-136` | **Every control that opens sign in passes the check, wherever it stands, and the server checks once more when Open is pressed.** Section 1's table reads "any Sign in press". Drawn since `D-342`; the server's check at Open is the build's |

---
## Amended 4 October 2026 by `D-164`. The two controls stack at 360

**Why.** Round 17 re-read twelve lower rows round 16 carried, against the render; seven still held, and Codex found six stale IA lines.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A staged market layer | Equal weight, `D-157` | **Below 600 Continue and Not now stack, each the full width**, section 10 |

---

## Amended 4 October 2026 by `D-158`. Stale lines struck in place

**Why.** Round 16 of the critique, step 6, found lines in this node that later decisions had reversed and nobody had struck, read by a Claude subagent in Codex's place. They are struck in place, each followed by the line that replaces it and the decision behind it.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| As in the node's own baseline row | Everything the node decided | The transitions include 2.4, D-136; the sentence about a trigger table naming the open control is struck, D-149 |

---

## Amended 4 October 2026 by `D-157`. Continue and Not now at equal weight, as drawn

**Why.** Round 16 found the staged gate rendering Continue as the main action beside a plain Not now, against section 4.2 block 3.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A staged market layer | Its three blocks | **Both controls are drawn at the same weight** |

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** The parent quote that left CLAUDE.md is struck and the current clauses quoted; the blocked layer prints its ground from the register row, a sample; the 72 hour answer is marked as a sample.

---

## Amended 29 September 2026 by `D-138`. A failed check is not a verdict, and a guest is not told about a balance

**Why.** Round 14 of the critique found the unavailable state headlined "We do not serve this market yet" over "we could not work out where you are"; every refusal telling a guest that their balance and items stay theirs; and the blocked state offering support twice.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| One sentence in the terms and a self-selected country | Ours, the gate | **Unavailable says "We could not check your market"**; not launched keeps its verdict. The line about balance, items and withdrawal is said to an account only. The blocked state points to the Support button instead of a second link. Staged's Continue opens sign in |

**Samples, `D-124`, marked here:** the 72 hour answer on `gate-blocked.html`, "we answer within 72 hours", standing in for the published response deadline `0.10` owns, section 12; and the blocked market's ground, which `gate-blocked.html` prints from one row of the register in `markets.md` while every verdict there is `[?]` until counsel signs it.

---

## Amended 27 September 2026 by `D-130`. 2.1 Geo gate stops explaining itself

**Why.** The baseline distance round, `wireframes/docs/critique.md` section 13, compared against no gate on the baseline. What left the screen is kept in this node, not deleted, and every sample value is marked as one here.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Nothing |  | Each verdict is a headline, one reason, one line of what still works and two buttons. The staged cap is a sample, $100 a week. ~~The legal ground and the register mechanics are here and on Where we operate, not in the layer~~ **Superseded in round 15:** `D-136` took Where we operate out of the footer, which left the ground with no place. **The layer prints it**, one sentence from the market's register row under "The law where you are does not allow what this site does", section 7.2. The register mechanics stay here |

---

## 0. The one thing this node is not

**Identity verification.** `D-17` split age and identity into two layers: an 18+ self-declaration and identity verification before funding at `2.7`. The declaration is cheap on purpose and it meets every visitor at the door, where conversion is most fragile. The expensive check meets the person at the money moment, where they are already committed and where the law actually attaches.

**Both halves of that sentence have moved and the paragraph above is kept as the argument rather than as the rule.** `D-26` took the declaration off this node and put it in the consent gate of `2.4`, which the header records. **The same decision took layer 2 out of round 1 and moved it from before funding to before withdrawal**, `identity.md`. So this node is not the cheap half of a two-layer split any more: it is the market question, and round 1 has exactly one age control and no identity control at all.

**And the split has a second consequence that is measured rather than argued.** `sitemap.md` section "Depth to the main job, counted" puts the main job at three taps and the gate is one of them. **The compliance layer eats a third of the budget for the main job.** If identity verification sat at this tap the main job would be unreachable inside budget for a first-time visitor, which is why `D-19` records the two-layer split and the tap count as one decision rather than two.

**The honest limit, stated here rather than left for an audit to find.** A self-declaration is not verification. `aarrr.md` Activation already discarded soft and optional age gating standing alone, and `research.md` section 7 records that a UK licence asks for verified identity before a customer may gamble, condition 17.1.1. The UK is blocked at launch, so nothing is broken today. **What breaks is the day a market opens whose age method field forbids a declaration**, and that is exactly why age method is a field in `0.12` rather than a constant in this node. `markets.md` section 2 states the same finding from the register's side.

---

## 1. When it fires, and why never on arrival

**At the first case interaction. Never on arrival.** Row `B3` says "before any case interaction", not before any interaction, and the difference is the whole pre-login argument: rows `A1` to `A5` exist so a visitor who arrives pre-suspected, barrier `B1-1`, can read the product before it starts asking for things. A gate on arrival blocks that evaluation and costs the same tap.

**The category does the opposite, and it was opened live.** `blocks.md` section 6 records Hellcase serving a **sign-in modal on arrival**, before any content, carrying Steam, Google and Telegram, a terms agreement, and **"I'm at the age of legal capacity (usually, 18 years) or older" as a checkbox inside it**. That is two barriers in one component: the trust evaluation cannot happen at all, and the age declaration is demoted to a line in a signup form. The bank's verdict is LEAVE, against `B3` and `D-17`.

**What counts as a first case interaction**, because the phrase decides where this dialog is wired:

| Fires | Does not fire |
|---|---|
| ~~The open control on `3.3`~~ **The guest `Sign in` press, `D-136`; the account `Open` passes no gate, because the gate was passed at sign in, `D-146` item 7** | Opening a case page to read its drop table, its chances and its published RTP |
| ~~Claiming the daily free case~~ **Moot: the daily case is claimed signed in, so the gate was passed, `D-146` item 7** | Browsing `3.1`, filtering it, searching it |
| ~~Accepting the starter credit offer `I1`~~ **Moot: the starter credit left the address with `D-130`, and any offer is taken signed in** | Reading `1.2` and using the verifier |
| ~~Any control that commits the person to a roll~~ **Every roll is committed signed in, so the gate sits at the one door every committing control passes, sign in** | Reading `7.1`, `0.9`, `0.10`, `6.1` |

**Reading is never gated.** This is not a courtesy, it is architecture: `0.13` section 4.3 records that because the gate fires here rather than on arrival, every public surface stays readable by anyone from anywhere, crawler included, **without serving a crawler anything different from a person**. The competitor pattern of a login wall in front of the provably fair page is also an indexation wall. Ours does not exist, so cloaking is not needed and is not used.

**It never contends with the cookie banner.** `sitemap.md` records this under the global sweep: `0.4` fires on arrival, `2.1` fires at first case interaction, so the two interrupts never want the same moment. Recorded there and repeated here so nobody derives it a third time.

**Amended 1 September 2026 by `D-105`. The built prototype wired this node to a control the table above excludes, and to none of the ones it names.** The one live trigger was the guest sign-in press on `3.3`, **and signing in commits nobody to a roll**, which is the phrase in the right hand column. The `Open` control on the three account states, which the left hand column names first, carried no trigger at all. **The table is unchanged and it was always right. What was wrong was the wiring.**

**The wrong wire is out and the right one is not in**, and the reason is this node's own check state: it renders a spinner carrying a note that its own threshold is not set, and **nothing behind it resolves it**. Putting that in front of `Open` would turn the one control that commits a person to a roll into a dead end, which is a worse defect than the one being repaired. ~~**So `2.1` now renders only on its five pinned pages and fires nowhere.**~~ **Superseded by `D-136`:** the guest `Sign in` press on the case screen passes through `2.1`'s check state on its way to `2.4`, and the staged verdict's Continue opens sign in; the verdict states keep their pinned pages.

**Two questions this leaves, and both are here rather than on `3.3`:**

~~**Where it fires in the prototype**, which needs the check state to resolve before any wire is honest.~~ **Answered by `D-136` and `D-146`:** on the guest `Sign in` press, and **the `Open` control on the account states passes no gate because the gate was passed at sign in.** ~~That leaves the table above naming the open control as a trigger the render does not wire, and it is printed here rather than smoothed.~~ **The table above no longer names it: round 15, step 8b, `D-149`, struck the open control and put the guest `Sign in` press in its place, so table and render agree. Struck in round 16 by `D-158`.** **And whether it should render at all on an open market**: it renders nothing there today, which is the rule that lets the guest press go straight through to `2.4`, and it also means **this node has no observable behaviour on the happy path.** A layer that is invisible when the answer is yes is correct for the person and unreviewable for us.

---

## 2. The order of the two checks, and why the market runs first

**Market first, then age. **The second half left with `D-26` and the argument is kept**.** Two reasons and both are structural rather than aesthetic.

1. **The minimum age is a property of the market row.** `0.12` section 1 makes minimum age and age method fields precisely because they are not universal: Belgium is 21 from 1 September 2024. We cannot ask the correct question before we know which row applies.
2. **Asking a person to declare their age and then refusing them the market spends their statement for nothing**, and collects a declaration we have no basis to hold. A refusal that arrives after a person has answered reads as a bait, which is the shape of barrier `B8-4` at a smaller scale.

**Precedence is not decided here.** `markets.md` section 5 fixes it once for the whole product: the strongest evidence available wins and later evidence overrides earlier. This node sees the weakest evidence, the IP address, and it says so rather than presenting a guess as a fact. The payment instrument at `4.1` and the identity document at `2.7` are stronger and they arrive later.

---

## 3. What this node reads, and what it must never hold

| Field read from `0.12` | What the gate does with it | If it is missing |
|---|---|---|
| **Verdict** | Decides which of the four person-facing paths runs, section 5 | Under `D-23` an allowlist denies. No row is `not launched` |
| **Minimum age** | ~~Sets the number in the declaration~~ **No declaration here since `D-26`**: the field only keeps a market from opening without it | The market cannot be open, because `markets.md` section 3.7 keeps a row without it at `under review` |
| **Age method** | ~~Decides whether a declaration is lawful here at all~~ **No declaration here since `D-26`**: whether `2.4`'s self-declaration is lawful in the market, the break section 0 names | Same as above |
| **Ground** | Becomes the readable sentence in `2.2` | A blocked row with no ground violates `B4`'s own success signal |

**This node holds no market list, no legal citation and no age constant.** A constant here is a second register that will disagree with the first one. `markets.md` section 12 closes with the same sentence from the other direction: what the gate asks is node `2.1`, which reads three fields from the register rather than holding its own.

---

## 4. Blocks, mobile first. **Rewritten 21 August 2026 by `D-70`, because `D-26` had reached this node's header and not its body**

**What `D-26` did on 18 August 2026:** the 18+ declaration left this node for the consent gate of `2.4`. **The header said so and this section did not**, and it went on listing the declaration, its decline control and its recording line as blocks 2, 3 and 4. **Three days of this node specifying a control that had been moved.**

**What is left when the declaration goes is smaller than a dialog.** On an open market this node **renders nothing at all**: it resolves a lookup and the person continues into what they were doing. **The interrupt only exists when the answer is no, or when the answer comes with a limit.**

### 4.1 Open market: no blocks, and that is the specification

**Nothing renders.** The market lookup resolves, the verdict is `open`, and the case interaction proceeds. **The only thing this node may put on screen is the loading state of section 6, and its one hard rule is that it must not flash.**

**This is the whole of the change `D-26` made to the main job.** The gate is still one of the three taps in `sitemap.md`'s count, because the person still waits on it, but on an open market it costs a moment rather than a decision.

### 4.2 Staged market: three blocks

| # | Block | Traces to |
|---|---|---|
| 1 | **What this is and why now**, one line naming the case interaction that triggered it, so the interrupt is legible as a consequence of what the person just did | `B3`. Design principle 3, clarity at every risk moment |
| 2 | **The named limit in words, and what changes it.** From the market row, never invented here | `markets.md` section 11, the `staged` verdict, and `B4` |
| 3 | **Continue, and a decline at equal weight.** Declining returns the person to what they were reading and records nothing | `0.4` in `sitemap.md`, "reject as easy as accept" |

### 4.3 Blocked or not launched: section 7

**No block for:** sign in, a case image, a balance, a bonus, a countdown, or anything that makes the interrupt feel like an offer. **Merging sign in into this dialog is the Hellcase pattern**, section 1, and it is the single most concrete LEAVE in the whole block bank.

**Dismissal is not a declaration.** Escape closes the dialog and returns the person to what they were reading. Nothing is recorded, and the gate fires again at the next case interaction.

### 4.4 Kept, unedited, as the record of what this node used to hold

**The five blocks below were this node's specification until `D-70`.** Blocks 2 to 5 are `2.4`'s now. The section is kept rather than deleted for the same reason section 8 is: the argument for putting the two questions in one place was sound, the founder overrode it knowingly, and **a deleted argument cannot be reread when the decision is revisited.**

---

A dialog gets a short list on purpose. Ordered as they stack at 360px.

| # | Block | Traces to |
|---|---|---|
| 1 | **What this is and why now**, one line. It names the case interaction that triggered it, so the interrupt is legible as a consequence of what the person just did | `B3`. Design principle 3 in `CLAUDE.md`, clarity at every risk moment |
| 2 | **The declaration**, one explicit control carrying the market's minimum age. Never pre-ticked, never implied by a Continue | `B3`, and `0.4`'s prior-consent rule read across: an interrupt that answers itself has not asked |
| 3 | **The decline control, at equal weight** | `0.4` in `sitemap.md`, "reject as easy as accept", which is a rule this product already applied to its other interrupt |
| 4 | **What happens with the answer**, one line: the declaration and its date are recorded, and no date of birth is collected here | `D-17`, layer 1 is a declaration. Collecting a birth date here would be layer 2 wearing layer 1's costume |
| 5 | **The 18+ statement and the route to `6.1`**, plus the age section of `0.9` | The compliance constraint, responsible play tooling. `0.2` already carries the same two in the trust strip and this is the moment they are relevant |

---

## 5. States

Four verdicts reach this node, and two of the six in `markets.md` section 11 do not.

| Verdict | What the gate does | Where it is specified |
|---|---|---|
| **Open** | ~~Runs the declaration. The normal case~~ **Renders nothing since `D-26` and `D-70`**: the lookup resolves and the case interaction proceeds. The normal case | Section 4.1 |
| **Staged** | ~~Runs the declaration, plus~~ **Three blocks since `D-70`:** the named limit in words and what changes it, then Continue and a decline at equal weight | Section 4.2 |
| **Blocked** | `2.2`, narrower message | Section 7 |
| **Not launched** | `2.2`, default message | Section 7 |
| **Under review** | Behaves as its previous verdict and the person sees nothing new | `markets.md` section 11. Nothing renders |
| **Closing** | Not met here. A person in a closing market has money inside, and section 7 of `markets.md` routes the notice through the surfaces that hold it, `4.1`, `5.3` and the account. A person with no account in a closing market meets `blocked` | `markets.md` section 7 |

**The parent's own states**, none of which are numbered nodes in the map:

| State | Behaviour |
|---|---|
| **Default** | ~~The declaration, unanswered, no control preselected.~~ **Void since `D-26`, carried through on 21 August 2026 by `D-70`.** On an open market the default state of this node is **nothing on screen** |
| **Checking the market** | See section 6. It is a sixth internal loading state and it is declared rather than smuggled in |
| **Detection unavailable** | The geolocation lookup failed or returned nothing. **Under an allowlist a missing row denies**, `D-23`, so this renders the `not launched` message. Naming it matters: the tempting default is to fail open, and failing open is precisely the property `D-23` chose the allowlist to eliminate |
| **Declined** | The person chose the decline control, or pressed Escape. Returns them to what they were reading, records nothing, and is not a dead end. **It survives `D-26` and its subject changed:** what is declined is a staged market's limit, not an age declaration |

**Declined and `2.3` were not the same event**, and the distinction is the whole reason `2.3` was a node. **`2.3` is dissolved**, section 8, and this paragraph is kept with it. Declining to answer is a refusal to state anything. Declaring under age is a statement, and a statement we act on.

---

## 6. The state this node adds to the map, named rather than smuggled in

`sitemap.md` lists **five** loading states specified inside their parents: the Steam redirect, the reveal, the catalogue load, the payment in progress and the verifier recomputation. **This node needs a sixth and it was not on that list:** the market lookup between the case interaction and the dialog rendering.

It is declared here rather than added quietly, because the map's own rule is that a count grows on the record. It is **not** a numbered node: it has no copy of its own and no route out that differs from its parent, which is the map's stated test.

**Its one hard rule: it must not flash.** A gate that renders a spinner for a lookup that resolves in milliseconds has invented an interruption inside an interruption. The threshold below which it never renders is `[?]` and belongs to stage 04 with production timings, not to a guess here.

---

## 7. State 2.2. Geo blocked

**Type:** state. **Scope:** MVP. **Parent:** `2.1`. **Transitions:** none onward. **Dead end, by design.**

**Two messages, and `not launched` is the default.** `D-23` chose an allowlist, and its consequence lands on a state rather than on a paragraph: under a blocklist the person most likely to meet a refusal meets `blocked`; under an allowlist they meet `not launched`. `markets.md` sections 4 and 11 separate the two verdicts, and **merging them would state a legal verdict we do not hold**, in a product whose first design principle is that its claims are checkable.

### 7.1 The default: `not launched`

> **We do not serve this market yet.**
>
> Opening cases is not available where you are. We open a market only after a lawyer has reviewed it and signed the row, and nobody has reviewed this one yet. **That is a statement about us, not a legal verdict about your country.**
>
> You can still read every page here, including how each drop is proven. If you already have an account, your balance and your items stay yours, and withdrawal stays open. **Said to an account only since `D-138`:** a guest is not told about a balance.
>
> [Support] [How drops are proven]

### 7.2 The narrower case: `blocked`

> **We cannot serve this market.**
>
> The law where you are does not allow what this site does. `<the ground, in one readable sentence, from the row's Ground field>`
>
> The instrument and its source are on file. **If you are not in that market, support will look at it and answer inside `<published deadline>`.**
>
> You can still read every page here. If you already have an account, your balance and your items stay yours, and withdrawal stays open. **Said to an account only since `D-138`.**
>
> [Support] [How drops are proven]

**The ground sentence is per market and comes from the register.** `gate-blocked.html` prints it as the register row's Ground field, one readable sentence under the law line, and it is the only place a blocked person reads it since `D-136` removed Where we operate from the footer. Where the row's ground is `[?]`, the row is not `blocked`, because `B4`'s success signal is that every blocked market carries a citation. A blocked row with no ground is a defect in the register, not a copy problem here.

### 7.3 The four rules this state obeys

From `markets.md` section 9, and they are the register's rules rather than this node's inventions:

1. **A reason, always.** "Not available in your country" with no ground reads as arbitrary because it is indistinguishable from arbitrary.
2. **Readable words, not a citation dump.** The instrument lives in the register. The person gets one sentence they can act on.
3. **What is still open, stated in the same breath.** Reading the site, the legal pages, support, and, where an account exists, the withdrawal. **A blocked market is a restriction on service, not an ejection from the building.**
4. **Never a soft 404 and never an error.** `0.3` holds the error surfaces and this is not one of them.

### 7.4 The response, and it is an HTTP fact rather than a preference

**200 with content. Never 404, never 403, never a redirect to an error page.** `markets.md` section 10 and `0.13` section 4.4 both hold this, and the reason is doubled: it is an answer rather than a missing page, and because the block is a state at the URL the person is already on, **there is nothing for a crawler to index and no market from which a crawler can be served the blocked page instead of the real one.**

`0.3` records the inverse failure live: Key-Drop returns HTTP 404 with the home page rendered in the body, so the person never learns the URL was wrong and the crawler drops the page. Both readers misled by one response. A geo block dressed as a 403 is the same defect pointed at a different audience.

### 7.5 A dead end for the right person is a success. For the wrong person it is a defect

`markets.md` section 6 states it and this node is where it becomes an interface. A geo verdict is a probabilistic guess presented as a fact and it will be wrong in both directions.

**Wrongly blocked** gets the route to `0.10`, which carries row `G4`'s pattern: a stated ground, and an appeal with a **published response deadline**. The deadline is `[?]` and it is owned by `0.10`, not invented here. A person genuinely inside an open market gets an answer inside it, not a form that goes nowhere.

**Wrongly allowed** is the expensive one and it is not this node's: later evidence at `4.1` or `2.7` moves the account to `closing`, and `markets.md` section 7 holds the procedure, including that **withdrawal stays open and the balance is frozen rather than zeroed.**

### 7.6 What this state must never say

- **"Blocked"** when the row is `not launched`. That is a legal verdict we do not hold.
- **A statute number as the whole message.** It is the ground's source, not the ground.
- **"Temporarily unavailable"** when nothing about it is temporary.
- **An error code**, a stack trace, or the word error.
- **A list of the markets that are open.** ~~The footer's market statement is the public face of the register, `0.2`, and it is crawlable everywhere.~~ **The footer carries no market statement since `D-136`**, which removed its Where we operate row for having no destination. This dialog answers one person's question, it does not publish the register.

---

## 8. State 2.3. Under age. **Dissolved by `D-26`, 18 August 2026, and kept for the argument**

**Why it is gone.** The age control is now two checkboxes on `2.4` that a person either ticks or does not. **A declaration you decline to make is not a refusal that can be recorded**, so there is no under-age event, nothing to store and no screen to draw. What replaces it is `2.4`'s own state, consent not given, where ~~the provider controls stay inert~~ **a press is refused and says what is missing, `D-58`,** and nothing is written.

**Why the section stays.** The distinction it drew, between declining to answer and declaring under 18, is the reason this node existed at all, and it is the first thing anyone will re-derive if the decision is revisited. **A deleted argument cannot be reread.**

### 8.1 The original specification, no longer built

**Type:** state. **Scope:** MVP. **Parent:** `2.1`. **Transitions:** none onward. **Dead end, by design, and no retry loop.**

**What it shows.** That the declaration closes case interaction on this device, what remains open, and the route to a person. Nothing else.

> **You told us you are under `<minimum age>`.**
>
> Opening cases is closed here from now on. We are not going to ask you again.
>
> Support is still there if you got here by mistake. So is our page on playing safely.
>
> [Support] [Playing safely]

**No route onward, and the loop is what the design is against.** A gate that can be re-answered by reloading is a gate that teaches the answer, and the second attempt is the one that gets it right. So the decline persists rather than resetting with the dialog. **How long it persists and what it is keyed to are `[?]`**, because both are production and privacy questions this repository has not researched. What is fixed here is that it is not one dialog dismissal.

**Never, and each has a reason rather than a preference:**

- **No "are you sure".** A confirmation on a refusal is a second attempt with better manners.
- **No countdown to eligibility, no "come back on your birthday", no saved date.** `CLAUDE.md`: a limit never acquires completion mechanics, streaks, status or a session score, and that rule binds this stage as much as 04, 07 and 11. A boundary with a timer on it is a scheduled invitation.
- **No date of birth field, here or in this state.** `D-17` made layer 1 a declaration. A birth date is layer 2 data collected at layer 1 prices.
- **No blame and no lecture.** `B8-3`'s evidence is what a person remembers about being refused, and its injury is not the refusal, it is "they refused to provide any specific explanation".

**What stays open, and why it is not everything.** Reading a public page is not a case interaction, so `1.2`, `0.9`, `6.1` and `0.10` remain reachable. Every case control does not. `6.1` and `0.10` are named in the copy because the one thing a person in this state might actually need is a route to a human.

**And a contrast that is load bearing for stage 04:** `2.5` Steam refused allows a retry and this state does not. A failed sign in is a fact about an identity provider. An under-age declaration is a statement the person made about themselves, and re-asking it is not a retry, it is coaching.

---

## 9. Components, and the one that is not a node

**Used:** nothing from the canonical set. This dialog renders no skin card `0.6`, no case tile `0.7`, no ticker `0.8` and no round proof `0.14`.

**The dialog shell itself is not an IA node**, and that was settled at the global sweep: the set the pack imagines, sign in plus confirm plus pick a place, is three dialogs in this product and each already has a home, `0.4`, `2.1` and `6.2` inside `6.1`. Whether `0.4` and `2.1` share one shell component is a stage 07 inventory question, not a map question. Named here so it is not rediscovered as a gap.

**Nothing from the emotional and social table lives on this node.** Checked against `sitemap.md` section "Emotional and social jobs: what carries them" rather than assumed: all four mechanisms sit on `S-A1`, `S-C2` and `S-G1`.

---

## 10. Adaptive behaviour

**360px is the base.** The dialog is a sheet rather than a centred card at this width, and the two controls stack. **They never differ in visual weight**, which is `0.4`'s reject-as-easy-as-accept rule applied to the second interrupt, and stacking is what stops the decline control from landing under a thumb that is already moving.

**The whole of blocks 1 to 3 fits above the fold at 360px without scrolling**, because ~~a declaration~~ **a question** a person has to scroll to find has been designed as an obstacle rather than a question. ~~If it does not fit, block 5 moves below the fold, never block 3.~~ **Since `D-70` the staged layer has three blocks and no block 5**, so all three stay above the fold and none moves below it.

**Desktop** is the same order in a centred dialog, focus trapped, Escape closing it, and the page behind it dimmed rather than removed: what the person was reading is the context for why they are being asked.

`2.2` is not a dialog at 360px. They replace the dialog's content in place, because there is nothing to return to behind them.

---

## 11. SEO and accessibility

**No A to E block, and the reason is structural rather than an omission.** This node has no URL, so it has no row in `0.13` section 3, no canonical, no schema and nothing to index. What it owes SEO is three properties, and all three are already fixed elsewhere:

- **It does not fire on arrival**, so no public surface is gated for a person or a crawler, `0.13` section 4.3.
- **`2.2` returns 200 at the URL the person is already on**, so the block cannot be indexed and cannot be served in place of a real page, `0.13` section 4.4.
- **One language**, so no hreflang anywhere, `0.13` section 1.

**Accessibility, and two of these are compliance rather than craft:**

- **The ground is text**, never an image and never colour alone, `markets.md` section 10. A screen reader reads the reason and not only the refusal.
- ~~**The declaration is a real control with an accessible name that states the age**, not a styled div and not a label the control does not carry.~~ **The declaration left for `2.4` with `D-26`**, and the rule travels with it.
- **Focus moves into the dialog on open and is trapped**, and returns to the control that triggered it on dismissal.
- **Escape closes it**, and closing records nothing.
- **The route out of `2.2` is a crawlable `<a href>`**, `0.13` section 8. A destination reachable only by script does not exist for a keyboard either.

---

## The pages that draw this node, and the registry is where the list comes from

**Added 2 September 2026 by `D-122`.** Founder: actualise every IA node against the wireframes. **The check could not be written, because nothing joined a node to the screens that draw it except prose.** This table is that join, taken from `/_nav.js`, which is the one registry every page in the project already renders from.

**It is a contract, not a listing.** A page in the registry with no row here is a state nobody specified. A row here with no page is a specification nobody drew.

| Page | What it draws | Node |
|---|---|---|
| `gate.html` | Checking the market | `2.1` |
| `gate-staged.html` | Staged market, one limit | `2.1` |
| `gate-notlaunched.html` | Not launched, the default | `2.2` |
| `gate-blocked.html` | Blocked, with the ground | `2.2` |
| `gate-unavailable.html` | Detection unavailable | `2.1` |

---

## 12. What this node does not decide

| Open item | What is missing | Owner |
|---|---|---|
| **Every market verdict** | Each one is `[?]` until re-verified against current law. This node renders a verdict, it never takes one | Counsel, under `D-A`. `0.12` |
| **The published response deadline** | The number in `2.2`'s appeal sentence and in `2.9`'s. It is `G4`'s requirement and nothing in this repository sets the figure. **The render prints 72 hours as a sample**, `D-124` | `0.10`, then `0.11` if it becomes a published number |
| ~~**How long the `2.3` decline persists, and what it is keyed to**~~ | ~~Session, device or account, and for how long. Both are production and privacy questions with no researched answer here~~ **Closed by `D-26`:** `2.3` is dissolved, section 8, so there is no under-age decline to persist | ~~Production, with counsel on the privacy half~~ |
| **The geolocation provider and its accuracy** | Detection quality decides how often the wrongly-blocked route in section 7.5 runs | Production. `[?]`, and `markets.md` section 12 already carries it |
| **The flash threshold for the market lookup** | Section 6. It needs a real timing, not a guess | Stage 04, with production timings |
| **Minimum age and age method per open market** | No market is open yet, so the first open row is the first one that needs them | Counsel, as each market opens |
| **The conversion cost of the gate** | Row `B3` says compliance rather than conversion, and the cost is measured separately with **target `[?]`**. It has had no target since the backlog was written | Founder. Carried in `CLAUDE.md` as one of the marks that travel with the backlog |

**And what belongs elsewhere.** The wording of every message: stage 05, which takes the drafts in sections 7 and 8 as a requirement of what information must be present rather than as final copy. How the dialog looks: stages 06 and 07. ~~Where the market statement sits in the footer: `0.2`, already specified.~~ **The footer holds no market statement since `D-136`.** The register itself: `0.12`.

**Updated 24 December 2026, `D-358`:** section 7.5 is wired: the blocked state's first button opens the appeal with this decision filled in, where it opened Support.
