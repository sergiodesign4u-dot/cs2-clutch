# Node 0.14. Canonical round proof block

## As it is now

30 December 2026. The evidence of one round: what was published before the press, what was drawn, and the way to work it out again. It serves Related Job 3 and design principle 1.

### Where it stands

| Screen | Form | What it shows |
|---|---|---|
| `3.3`, the case screen, before the press | The hash | Signed in: server seed hash, or hashes, one for each case: the first and last eight characters |
| `3.3`, the outcome and the interrupted reveal | The link | Check this round, or Check each of the rounds |
| `5.9`, History, Rounds | The hash and the link | The first eight characters and Check it |
| `5.10`, Profile, an open that did not finish | The hash and the link | The first eight characters and Check the round |
| `0.10`, a report's ticket | The link | The round |
| `7.1`, the public result | The panel | Every field, with Copy on the long ones |
| `1.2`, Provably fair | The list and the form | What each field is; four of them as fields to fill |
| `1.0`, Home, Every round | The hash and a link | A sample round's hash, Recomputed: matches with a tick, and Check |

On the stand: `design/kit/proof-block.html`, `design/kit/proof-fields.html`, `design/kit/verify-form.html`.

### What stands on the screen

The fields, in one order. The list on Provably fair names the last two Ticket range and The drop table in force at that round, versioned.

| Field | On the panel | In the form |
|---|---|---|
| Server seed hash, published before the round | Yes, with Copy | Yes |
| Server seed, revealed on rotation | Yes, with Copy | Yes |
| Client seed | Yes | Yes |
| Nonce | Yes | Yes |
| Settled result | Yes | No: it is what the form works out |
| Ticket range it landed in, with the item | Yes | No: shown with a match |
| Drop table version | Yes | No |

A mismatch adds the recomputed result to the panel.

**The scope line** stands on the settled panel: "Proves the round was fixed before the click. Whether the chances hold is on the case screen, published against observed." Provably fair says both halves at its head.

### Acts

| Act | What it does | When it refuses |
|---|---|---|
| Check this round, Check it | On the case screen, History Rounds and Profile, opens the verifier with the round filled in; nothing is computed. In History Items and on a public profile, opens the public result | A History round with no proof, or whose proof does not match, has no Check it |
| Recompute it yourself | On the panel, opens the verifier; in the form, runs the recount | The form's refusals: `1.2`, Provably fair |
| Copy | Copies the whole value | When the browser refuses, it says Not copied. Select the address and copy it |
| published against observed | The case's table of both rates | Never |
| Report this round | Sends the report and opens its ticket; stands where our proof failed | Never |

### States

| State | What is particular | Page |
|---|---|---|
| Before the press | The hash alone, no result | `case.html?account` |
| Settled | Every field, Settled, the scope line | `result.html` |
| Matches | The two numbers agree | `result-checked.html`, `fair-matched.html` |
| Does not match | Said as our failure, with Report this round | `result-mismatched.html`, `fair-proof-failed.html` |
| Not revealed yet | The seed has not rotated | `fair-unavailable.html` |
| No proof was kept | A result says the round is older than the ledger, with its date; History says no seed or nonce was kept | `result-noproof.html`, `history-no-seed.html` |
| Cannot be read this minute | The proofs are kept; Try again | `history-unreadable.html` |
| Malformed | Each wrong field says why | `fair-malformed.html` |

### Ways in and out

- **In:** it travels with a round: the case screen, History, a public result, Profile, a report's ticket.
- **Out:** the verifier, the public result, the case's table of rates, Support.

### Rules it keeps

- **The hash is printed before the press and the result is already fixed** (`D-327`). The reveal shows it and computes nothing.
- **It proves the round, not the chances.** No form of it says more.
- **No verified mark:** no tick and no word verified on the panel or the form. A state is said in words.
- **No account** to read a panel or to check a round.
- **Always text,** never a picture, so it can be pasted into another tool.
- **No counter of checks,** no streak, no score.
- **Every round, seed and hash is a sample** (`D-124`); a real one answers the published recipe.

### Open

- **To be repaired:** the case screen cuts the hash, has no Copy and carries no scope line beside it. The whole value shows only under a pointer, so on a phone it cannot be kept before the press.
- **To be repaired:** Home shows Recomputed: matches with a tick, the mark that `D-245` leaves off Provably fair, and its Check opens the verifier without that round.
- **The scheme and who sets the client seed** are not decided; `1.2`, Open. No row in `handoff/docs/behaviour.md` yet.
- **A round names no algorithm version.** One version is published; a second one needs the field.

---

**Below is the record, to 30 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** component. **Group:** `global`. **Scope:** MVP. **Cluster:** 0, global shell.

**Purpose.** One rendering of one object, the round proof, in four variants across ~~four sites~~ **five sites, `5.9` the fifth, struck in round 16 by `D-158`**, so that the thing the product offers as evidence looks and behaves identically everywhere it appears.

**Jobs served.** Related Job 3, verify the outcome, and Core Job 1 before login. **Parent class:** job, by rows `E4`, `F3` and `H1`. Design principle 1 in `CLAUDE.md` is what makes it canonical rather than three separate renderings: **the one thing that must never look different in two places is the evidence.**

**Used by:** `1.2` Provably fair with its verifier, `3.3` at phase 2 the spin trigger and phase 3 the outcome, `7.1` Public result, **and `5.9` History, V1 in every row and V3 on demand, `history.md` sections 3 and 5. Added in round 16 by `D-158`.**

**Not a page.** It has no URL of its own. It renders inside nodes that do.

---

## Amended 4 October 2026 by `D-158`. Stale lines struck in place

**Why.** Round 16 of the critique, step 6, found lines in this node that later decisions had reversed and nobody had struck, read by a Claude subagent in Codex's place. They are struck in place, each followed by the line that replaces it and the decision behind it.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| As in the node's own baseline row | Everything the node decided | 5.9 joins the sites that render the proof, V1 in every row and V3 on demand |

---

## Amended 4 October 2026 by `D-157`. The proof panel copies its values

**Why.** Round 16 found the full proof panel printing the server seed hash and the server seed whole with no copy control, against section 5.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A proof panel | The values printed whole | **The hash and the seed each carry a Copy control**, and a refused copy says so, as everywhere |

---

## Amended 3 October 2026 by `D-146`. V2 opens the verifier, decided

**Why.** Step 6 of round 15 found V2 navigating to the verifier while this node said in place, with no decision behind the change.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A proof link | One tap to check this round | **V2 opens 1.2's verifier with the round's fields filled in**, founder decision of 3 October 2026: the check happens where the scheme is explained |

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** V1 names its field Server seed hash, as V3 and V4 do; V2 opens the verifier prefilled and computes nothing, and whether it should open in place again is carried to the founder.

---

## Amended 29 September 2026 by `D-138`. The baseline row this node never had

**Why.** Round 14's source audit found no baseline row on this node.

**Baseline row for this amendment.**

| The live product, `walk4_fair-redirects-login_1440_26sep.png` | What we keep | What we change, and why |
|---|---|---|
| Provably fair behind a sign in; no proof panel on a public page | Seeds, nonce and hash as the proof's inputs | **Public, with no account**, the four variants of this node, and the scope line: the proof shows the round was fixed before the click, not that the chances held. Since `D-132` every surface reads one record per round |

---

## 0. What this component proves, and what it does not

**This is the spine of the node, and it is not mine.** `cjm-to-be.md` records it as the most important rejection on the whole map:

> "A commit-reveal scheme proves the outcome was not altered after the click. It says nothing about whether the weight table is the one we published, and the weight table is what users actually dispute."

The same passage rejects the obvious version of this component, auto-publishing the seed pair, recomputing in the browser and showing a verified badge, **because automating a proof of the wrong proposition produces exactly the reaction already in the evidence**: they market the sentence Provably Fair which is totally fake.

**So this component carries a scope line, and the scope line is part of the component rather than a footnote on one page.**

- **What it proves:** this round's outcome was fixed before you clicked and was not altered afterwards.
- **What it does not prove:** that the published chances are the chances used. **That question has a different answer in this product**, the observed rate counter `D3`, and the block links to it rather than pretending to cover it.

**No verified badge, anywhere, in any variant.** A badge asserts the proposition the scheme does not prove. `D-14` bounded the claim and this node is where the bound becomes markup.

---

## 1. The object it renders

From the Round proof entity in `ia/docs/sitemap.md`:

| Field | What it is | When it exists |
|---|---|---|
| **Server seed hash** | Published **before** the roll. The commitment | From the moment the round is offered |
| **Client seed** | The other half of the pair | Before the roll. Whether the person controls it is open, section 6 |
| **Nonce** | Which roll in the sequence | Before the roll |
| **Settled result** | The roll, and the drop table entry it landed on | After the roll |
| **Ticket range** | The interval the entry occupies, which is what the result resolves against | With the case, and the baseline prints one on every item, `baseline.md` section 4 |
| **Recomputation** | The route by which a person gets from the fields to the result themselves | Always, section 4 |

**Server seed itself is revealed on rotation, not per round**, which is the standard commit-reveal shape. The exact scheme is `[?]`, section 6: the category standard is HMAC-SHA256 over server seed, client seed and nonce, `research.md` section 5b, and ours is not chosen.

---

## 2. Four variants, one field set

| Variant | Where | Shows | Must not |
|---|---|---|---|
| **V1, the hash chip** | `3.3` phase 2, at the spin trigger, row `E4`; **and every row of `5.9`, `D-158`** | Server seed hash, truncated, plus the scope line in one short clause. **Labelled `Server seed hash`, the name V3 and V4 use, and `N server seed hashes` on a multi-roll open, one value and one copy per roll since `D-142`.** It read `Round hash`, which is the field named differently that the rule under this table forbids | **Interrupt the reveal.** `research.md` section 6 specifies a small persistent element that does not stop the animation. It never blocks, never modals, never asks |
| **V2, the verification link** | `3.3` phase 3, the outcome, row `F3`, and `3.7` | One tap to check this round: `Check this round`, and on a batch `Check all N rolls` plus one `check this roll` per receipt line | ~~**Take the person out of the flow.** It opens the proof in place. The outcome screen is where the win is, and the win is not interrupted for paperwork~~ **Caught up with the render in round 15: it opens `1.2`'s verifier, V4, with this round's fields filled in and nothing computed**, while the win stays in My items. No decision records the move away from "in place", so whether V2 should open in place again is carried to the founder. **What it still must not do is compute for the person**: the press is theirs |
| **V3, the full proof panel** | `7.1` Public result; **and `5.9` on demand, `D-158`** | Every field, the result, the ticket range, the recompute route, the scope line in full | **Require an account.** A stranger holds this link and can check it. That is the whole reason `1.2` and `7.1` are public |
| **V4, the verifier form** | `1.2` Provably fair | The same fields as inputs, plus the explanation the page opens with | **Ask for a seed before it has explained anything.** The node's own INCLUDES says the page opens and explains first |

**One field set, four densities.** A variant may show fewer fields. **No variant may show a field the others do not have, name a field differently, or order them differently.** That rule is the reason this is a node and not three implementations.

---

## 3. States

Seven in the object, and **no site renders all seven**. **Corrected by the step 8 audit:** this line claimed universal inheritance and its own table contradicts it, since gone or private exists on `7.1` only and pre-roll has no moment on a verifier. Each variant inherits the states its own moment can reach, and the table's scope column is what decides.

| State | What the block shows | Route out |
|---|---|---|
| **Pre-roll** | The hash and the nonce. **No result, and no space reserved that implies one** | Into the roll |
| **Settled** | Every field, the result, the ticket range it fell in | The recompute route |
| **Checked and matched** | The recomputation and its inputs, plainly. **Not a badge**, section 0 | Back, or to `D3` for the other question |
| **Checked and mismatched** | The two values side by side, ours and the recomputation, and **a report route with a published response deadline** | `1.4`, which `flows.md` marks a deliberate dead end for the job: nothing can close it while the proof is wrong |
| **Malformed input** | Which part is missing or unreadable, and the input again | `1.3`, back to the form rather than a silent rejection |
| **Proof unavailable** | That this round has no published proof, and why. **Rounds predating the published ledger are the real case**, and whether earlier history is publishable at all is `D-B` | The explanation on `1.2` |
| **Gone or private** | On `7.1` only: the result is no longer public. **The round can still be checked without the page**, so it routes into the verifier | `7.2`, then `1.2` |

**The mismatch state is the one that earns the node.** A component built only for the happy path would meet its first real failure as an incident with no interface, and it is the failure this product least wants to improvise: our own proof failing in front of the person it was shown to.

---

## 4. Three rules that are not styling

### 4.1 A verifier that only works on our page is not proof

**The algorithm is published**, so a person can recompute with any third-party tool and never take our word for the recomputation either. `research.md` section 5b records the category's split precisely: CSGORoll publishes full per-game documentation publicly, Hellcase buries verification in a modal, and "the gap between we have PF and you can verify before you deposit is wide."

**A recomputation that only our code can perform reproduces the black box one level up.** So the published scheme is a hard requirement of this component rather than documentation somebody writes later.

### 4.2 The hash is published before the roll and never changes

Row `E4` puts it at the spin trigger, and `E1` makes the reveal render the settled roll rather than compute anything. **The block never computes an outcome, in any variant.** Recomputation is verification of a settled fact, and the two must not share a code path, which is a note for stage 04 to carry into implementation rather than a visual instruction.

### 4.3 Nothing here is a badge, a score, or a streak

Same rule as `0.11` rule 7 and the limits rule in `6.1`: a proof that acquires a counter becomes a thing to engage with. **A person who verifies once is not rewarded for verifying twice.**

---

## 5. The 64-character problem, and it is a real layout problem

A server seed hash is a long hex string. At 360px it does not fit, and it is the field people actually compare.

- **Truncate in the middle, never at the end.** Head and tail stay visible, because two hashes are compared by their last characters as often as their first.
- **The full value is always retrievable**, by copy control and by selection. A truncated string with no route to the whole is not evidence.
- **Monospace, and always text.** Never an image, per `0.11` rule 8, and here the reason is stronger: a hash in a picture cannot be pasted into anyone's verifier.
- **The accessible name is the field, not the value.** A screen reader announcing sixty four characters of hex has buried the page. The value is available on demand, in a control that says what it is.
- **Copy is a first-class control**, not a hover affordance, because on mobile there is no hover and this string exists to be pasted somewhere else.

---

## 6. What this node does not decide

| Open item | What is missing | Owner |
|---|---|---|
| **Does the person control the client seed** | The entity lists a client seed and nothing anywhere says who sets it. **If both halves are ours, the commitment proves less**, and the category standard is a user-settable or at least user-rotatable client seed. **Recommendation: user-settable, and it needs its own backlog row** because no row covers it today | Founder, one backlog row |
| **The exact scheme** | The category standard is HMAC-SHA256 over server seed, client seed and nonce. Ours is not chosen, and the choice belongs with the people who build the settlement | Production, before stage 04 draws the field list as final |
| **Where the published algorithm lives** | It is a document. `1.2` explains, `0.9` holds documents. A version history is required either way, because a scheme that changes silently invalidates every proof before it | Node `1.2` at step 6 |
| **Rounds before the ledger** | Whether earlier rounds arrive with proofs, which is `D-B`. It decides how common the unavailable state is on day one | Founder, open question of fact |
| **A named third-party auditor** | Row `A5`, and `research.md` section 5b cites a 2026 audit finding that **no operator in the category names one**. We do not have one either, `0.11` | Founder |

**And what belongs elsewhere.** The explanation copy: `1.2`, then stage 05. Where the block sits on each screen: those nodes at steps 5 and 6. How it looks: stages 06 and 07. Indexation: `0.13`, which indexes `1.2` and keeps `7.1` out.
