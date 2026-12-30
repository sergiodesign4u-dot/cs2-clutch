# Node 0.10. Support and contact

## As it is now

30 December 2026. Questions, appeals and their tickets, without an account. Parents: the contact route the law asks for, `B8-3` for the appeal, `B3-1` for the questions.

### Address and search

| What | Value |
|---|---|
| Address | `/support`. The appeal has a page of its own, with no public address set |
| Index | Support and the appeal: yes. Tickets, answers and the rest: `noindex, follow` |
| Title | Support and appeals - CS2 Clutch, on every state |
| Description | Contact us or appeal a decision, with a published deadline for an answer. Every restriction comes with a written reason and a way to appeal it. |
| H1 | Support; on the appeal, Appeal a decision |
| Breadcrumb and schema | Home, Support, and on the appeal its name; `WebPage` and `ContactPage` |

### What stands on the screen

1. **The head:** the H1 and "Ask a question or appeal a decision. We answer within 72 hours." The 72 hours is a sample.
2. **Questions and answers:** seven topics, each with one sample question, its answer and a link.
3. **Write to us:** What it is about, Email for the answer, Your message, Send the message.
4. **By email:** a sample address.
5. **Your tickets,** for an account only. It says there are none.

On a wide screen the questions stand beside the form.

**The appeal page:** the decision and our reason, the round or transaction, the version of the terms, Your appeal, optional evidence, the email, Send the appeal.

**A ticket** (sent, waiting, answered, late): whose turn it is, the time run beside our deadline, the ID with Copy, then the questions.

### Acts

Steps: `handoff/docs/behaviour.md`, Flow 6, 6.7 to 6.10.

| Act | What it does | When it refuses |
|---|---|---|
| A topic, then its question | Opens the sample answer and its link | Never |
| The address under By email | Starts a letter to it | Never |
| Choose Appeal a decision we took | Opens the appeal page. Another subject changes nothing on the form | Never; no subject is required |
| Send the message | Opens the ticket of a question | No message; no whole email. The reason stands under each field |
| Send the appeal | Opens the ticket of the appeal | The same; for a country, where the person is; for a guest, the decision |
| Choose a file | Names the file chosen | Never: no limit is set |
| Send the reply | Stays on the ticket, turns it to Waiting on us; the deadline still counts from the first send | An empty reply |
| Copy | Copies the ticket ID and says whether it did | Never |

### States

| State | What is particular | Page |
|---|---|---|
| Support | Questions and the form; an account's email is filled in | `support.html?account` |
| Appeal, a restriction | The decision, reason, transaction and terms filled in | `support-appeal.html?account` |
| Appeal, a country closed by mistake | The check's decision and reason; asks where the person is (`D-358`) | `support-appeal.html?d=region` |
| Appeal, any decision, no account | The person names the decision | `support-appeal.html?d=other` |
| Sent | Waiting on us; the balance frozen, not reduced | `support-submitted.html?account` |
| Sent, about a country or another decision | No line about a balance | `support-submitted.html?d=region` |
| A question sent; a round reported | Its own ID; a report names the round and links the verifier | `support-submitted.html?q=1`, `support-submitted.html?r=mp9n` |
| Waiting on you | What we asked for, and Send the reply | `support-waiting.html` |
| Answered | Our answer with its reason, kept 12 months, a sample | `support-answered.html` |
| Past our deadline | How late we are; the clock runs on | `support-deadline.html` |
| Appeal refused | The restriction stays, with its reason and terms | `support-refused.html` |
| Restriction lifted | Balance, value held, nothing frozen; Send to Steam, Cases | `support-upheld.html` |
| Nothing to appeal | Says no decision stands on this account; the form | `support-nodispute.html` |
| No such ticket | The ID may be mistyped or belong to another email; the form | `support-notfound.html` |

### Ways in and out

- **In:** the footer; Appeal this on a closed country or a pause; Report this round on a proof that does not match; Support on Home, Add funds, Send to Steam, Responsible play, a refused Steam sign in, a late withdrawal, the 500 and Profile with Steam unreadable; Ask us on the documents.
- **Out:** Sign in, Provably fair, History, My items, Responsible play, the documents, the restriction, the closed country page, the cases.

### Rules it keeps

- **No account and no identity document** to ask or to appeal.
- **The deadline counts from the send;** a missed one stays on screen.
- **The form never changes under a person.**
- **A question is never an appeal.**
- **No limit closes Support.**

### Open

- **To be repaired:** on the ticket of a question, a round report, or an appeal about a country or another named decision, My items in the answers leads to the page of paused withdrawals.
- **To be repaired:** the appeal is indexed with the title and description of Support and has no row in the URL map.
- **The deadline, and whether it runs on non-working days:** the founder.
- **After a refused appeal:** `handoff/docs/behaviour.md`, row 18. **An upheld restriction:** row 1.
- **Evidence size and kind, and how long a ticket is kept:** production and a lawyer.
- **A list holding a ticket** is not drawn.

---

**Below is the record, to 30 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** page. **Group:** `global`. **Scope:** MVP. **Cluster:** 0, global shell.

**Purpose.** Carry the contact route the law asks for and the appeal route row `G4` requires, with a published response deadline, so that a restriction, a failed check or a broken proof has somewhere to go that answers inside a stated time.

**Jobs served.** None of its own. It serves the failure branch of every job. **Parent class, per route rather than for the node as a whole:**

- **The contact route:** a named legal requirement, Directive 2000/31/EC Article 5(1)(c), opened live in `0.2` section 1 and re-opened in this session, which asks by name for details "including his electronic mail address, which allow him to be **contacted rapidly** and communicated with in a direct and effective manner". Constraint class, standing on the compliance constraint in `CLAUDE.md`.
- **The appeal route:** barrier `B8-3`, winning treated as suspicious behaviour, pattern of 3, by way of row `G4`: "A restriction produces written notice with a stated ground, a frozen rather than zeroed balance, and an appeal with a published response deadline." Barrier class.
- **The FAQ:** barrier `B3-1`, the unreadable Steam login failure, by way of row `B5`, "Readable Steam login failure states", **one signal and marked as one signal**. Barrier class. `B5` is a component state rather than a feature, and this page is where its terminal branch lands: the failure a person cannot fix by reading it.

**Routes in, four live and one parked, and only one of the four is a person browsing:** `0.2` support button on every screen, `5.6` account restricted, `1.4` our own proof failed, `2.2` geo blocked. **`2.9` identity failed is the fifth and it is `LATER` with `2.7` since `D-26`**, kept on every list in this node rather than deleted, so the route exists on the map the day the layer returns. **Routes out:** `0.9`, `5.3`, and the surface that owns whatever rule the question was about.

**What the deferral does to this node, which is less than it looks and more than nothing.** Three of the four `G4` cases still route here, so the appeal form, the deadline and the six appeal states all keep their subjects. **What is gone is the one route that would have carried an identity ground into the form**, which is why section 3's refusal of identity documents is now a rule with no live case rather than a rule holding one back. It stays written, because a rule that only exists while its case does is a rule that will be missing on the day the case returns.

**Not a policy page.** `0.9` holds documents. This page has a function and a service level, and `G4` is what makes the service level testable rather than a promise.

**Baseline row, `0.10`.** The rule in `CLAUDE.md`: every node carries one baseline row, what the live product does, what we keep, what we change and why.

| What the live product does | What we keep | What we change, and why |
|---|---|---|
| A ticket form of three fields, Subject defaulting to Deposits, Email and Message, under an ATTENTION block pushing the FAQ first. `baseline.md` section 9.5. | The three field shape and the deflection to articles, which is reasonable and cheap. | **The submit button reads SIGN IN.** A guest can fill the form and cannot send it, so **a person locked out of their account cannot use the product's own support channel to say so.** That is the strongest single argument in this repository for the appeal route `G4` and its published deadline, and it is now a walked fact rather than an inference. |


## Amended 4 October 2026 by `D-164`. The headings in their order

**Why.** Round 17 re-read twelve lower rows round 16 carried, against the render; seven still held, and Codex found six stale IA lines.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Support and contact | Section 8B's list | **Questions and answers, Write to us, By email, Your tickets**, as section 8B orders them |

---

## Amended 4 October 2026 by `D-163`. A reply stays on its ticket, and a question is never an appeal

**Why.** Round 17 found a reply opening a different ticket answered before it was sent, the submitted appeal's "The ticket" opening another ticket, the forms on two states landing as appeals, and an answer that lifts a restriction above a line saying the balance is frozen.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Support tickets | Seven states | **A reply is added to its own ticket in place**, now waiting on us, and the deadline still counts from the send. **The submitted page is the ticket** and links to none. **A message from the states with no dispute is a question**, `?q=1`. **The answered ticket drops the frozen line** |

---

## Amended 4 October 2026 by `D-156`. Each appeal state is a moment before now, and the answer meets its ground

**Why.** Round 16 found every ticket dated 22 or 23 Aug, after the prototype's now; the answer addressing a trade-activity ground the restriction never gave; the waiting state asking for a trade offer id where no offer existed; an empty Reply going through; two email addresses for one account.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Support tickets and appeals | The seven states and their 72 hour deadline | **Each state is the account at now with its appeal sent at a different moment**: submitted at 09:31, waiting since 05:19, answered at 08:04 after 22 h 33 m, past the deadline since 17 Aug; references follow their dates. **The ground quoted back is the restriction's own sentence**, and the answer, the refusal and the question asked all address it. **An empty reply is refused in place.** **One address**, `nightjar_cs@example.com`, from `WF_WHO`. A refused appeal's way back is "The restriction", not Send to Steam |

**Samples, `D-124`, marked here:** the references and times of each state

---

## Amended 4 October 2026 by `D-155`. A round that did not verify is its own ticket

**Why.** Round 16 found Report on a failed proof opening the restriction appeal with an empty round field.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Support with a ticket per request | The submitted ticket's shape | **`?r=` renders the round report**: its own reference, "Round reported", the round attached with its item, time and nonce, and a way to the round. Report this round on the failed proof and the history row both open it; the failed proof's round is the one history marks, MP9 Rose Iron |

**Samples, `D-124`, marked here:** the reference rp-2026-08-21-0041 and its time

---

## Amended 3 October 2026 by `D-146`. The appeal carries its evidence field

**Why.** Step 6 of round 15 found section 3's optional evidence field specified and never drawn, and the founder chose on 3 October 2026 to draw it.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A support form | The appeal's four prefilled fields | **An optional evidence field**, a file control labelled Evidence, optional. Its size and type limits are `[?]`, so none is printed |

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** Eight states with the appeal; blocks in the rendered order with Your tickets in its empty state; the cross-links struck; the H2 list follows the render; the evidence field is recorded as not drawn.

---

## Amended 30 September 2026 by `D-141`. A question is not an appeal, and a paused withdrawal is not called open

**Why.** Round 15 of the critique found an ordinary question landing on an appeal ticket, an empty appeal sent, Copy with nothing to copy, six states still drawing the cross-link row this node removed, and the appeal states telling a restricted person that sending to Steam stays open.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A ticket per message | The ticket, its clock and its owner | **The entry form's Send lands on a question ticket**, `sp-`, and only the appeal lands on `ap-`. **Both forms refuse an empty message and an address that cannot be reached.** The appeal states say the balance is frozen and no longer that withdrawal is open, because withdrawal is what the restriction paused. The cross-link row leaves the six states, as the amendment of 27 September says. Every state carries the strip under the header, as the entry page does |

**Samples, `D-124`, marked here:** the question ticket `sp-2026-08-22-0032` and the unmatched id `ap-2026-08-02-0031` on the not found state.

---

## Amended 29 September 2026 by `D-137`. Every support state is the entry page with its notice on top

**Why.** Round 14 of the critique found two states still in the shape `D-82` replaced, two forms side by side and an appeal form under "there is no decision here to appeal", the deadline said four times on the entry page, and Send going through with an empty message.

**Baseline row for this amendment.**

| The live product, `walk4_support_1440_26sep.png` | What we keep | What we change, and why |
|---|---|---|
| The FAQ, then one form | **Ours since `D-82`** | **No dispute and ticket not found render the entry page with their notice on top.** The deadline is said once in the lead and once on a ticket; Send with an empty message refuses in place |

---

## Amended 27 September 2026 by `D-130`. 0.10 Support stops explaining itself

**Why.** The baseline distance round, `wireframes/docs/critique.md` section 13, compared against `walk4_support_1440_26sep.png`. What left the screen is kept in this node, not deleted, and every sample value is marked as one here.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Breadcrumb, H1, deflection box, three-field form | **Breadcrumb, H1, the form** | The breadcrumb was missing. **The FAQ carries one sample question per section**, and the case screen's "what if a win cannot be sent" answer lives here |
| Nothing |  | The deadline is a sample, 72 hours, on every support state; the email is a sample address; the 12 months an answer stays is a sample, and ticket retention stays open in section 9 |

---

## 0.5 Amended 23 August 2026 by `D-82`, the founder's screen review

**The founder called this page overloaded on 23 August 2026 and they were right.** Two forms side by side carried fourteen fields between them, and a person who arrived with a question met an appeal they had not made. **Nothing the node argued for is given up.** The appeal keeps every field, on a page of its own.

| What changed | Why |
|---|---|
| **The two forms become one, and the appeal moves to `support-appeal.html`** | The entry page carries one form: what it is about, where to send the answer, the message. **The refusal of a selector that rewrites required fields under a person is untouched.** The subject navigates, it does not mutate the form, so a prefill that is never carried across a state change cannot be lost in one |
| **The FAQ moves above the form**, section 4 | The live product shouts ATTENTION!!! above its form telling a person to read the articles first. The instinct is right and the execution is a shout. The cheapest resolution is now the block a person meets, not one they are told off for skipping |
| **The deadline moves from the first screen to under the Send**, section 2 | It is still the entire difference between this page and a help page, it is still a deadline for an answer rather than for a resolution, and it is still `[?]`. What changed is that a figure nobody has yet is no longer the first thing a person reads |
| **The three cross-link buttons go** | The footer carries Provably fair, Responsible play and the legal documents in its own columns, on this page as on every other. A row repeating three footer destinations is furniture |
| **One state page is added, not removed:** Appeal a decision | The appeal was only ever visible crammed onto the entry page. It now has a page in the states table, which is where a state belongs |

---

## 0. The one thing that separates this from a help page

`B8-3` is three reviews, and the second one names the defect exactly: **"My account was suddenly banned, excluded from the Rain system, and my balance of over 160 coins was completely wiped out... they refused to provide any specific explanation."** The other two are the same shape: "as soon as I tried to withdraw my winnings, the site permanently banned me", and "banning a user just to avoid paying out a small $80 prize".

**Not one of those three is a complaint about slow support.** They are complaints about a decision with no ground and no route. So the answer this node ships is not a help centre with a contact form at the bottom. It is:

1. **A written ground**, produced by the surface that took the decision, `G4`.
2. **A route to dispute it**, public, on this page.
3. **A published deadline for an answer**, and `0.11` already holds the row.
4. **A state for the deadline being missed**, section 5, because a success signal with no failure state is a metric nobody has to meet.

**`blocks.md` section 8 takes Hellcase's public FAQ structure and refuses its placement**, and the refusal is the other half of this node: their FAQ holds real product rules, the thirty day holding deadline and the crediting window, which a person meets in the product and reads about afterwards. **The FAQ repeats a rule, it never owns one**, section 6.

---

## 1. The channels, and which one is authoritative

| Channel | Ships in round 1 | What it is for | Rule |
|---|---|---|---|
| **The form on this page** | Yes | Everything. It is the route the interface points at | **It creates a ticket with an id and starts the clock.** A contact route that produces no record cannot have a deadline |
| **An email address, printed** | Yes | Article 5(1)(c) asks for an electronic mail address by name | **Mail to that address enters the same queue, with the same kind of id and the same clock.** Two channels with two service levels is one channel plus a decoy |
| **The appeal form** | Yes | A decision, not a question. Section 3 | Public, and it needs no account |
| **Live chat** | **No** | Immediate contact | **No parent and no backlog row today.** Named here rather than left to be reported later as a discovery, the treatment the multi-open orphan got in `sitemap.md`. If it ever ships it ships with a published availability window, because an unstaffed chat control promises an immediacy the deadline does not back |
| **Social channels** | **Never a support route** | Reach, not support | The canonical social set is `[?]` in `0.2`. **An account, a balance and an appeal are not discussed in public, and a direct message produces no ticket and no clock** |
| **A floating headset control** | **No** | The baseline runs one | Already decided in `0.2` section 3 by `D-22`: at 360px it sits on top of the mobile bar, and a support affordance that covers a navigation destination is worse than none |

**And one thing this node does not refuse, having briefly refused it by accident.** The live drop strip `0.8` renders here, because `D-59` puts it on every page and **this node has no rule of its own that it contradicts.** It was drawn without the strip on 22 August 2026 on the strength of the argument `4.2` and `6.1` use, and neither of those is available here: `4.2` forbids an offer of any kind by its own list, and `6.1` is refused by the register itself. **A wireframe cannot borrow another node's parent**, and a component the founder placed everywhere does not come off a surface because the surface felt wrong to a reader. Reverted the same day.

**The argument for taking it off is real and it goes to the founder rather than into the page.** Three of the four routes in are a person whose account was restricted, whose check failed, or who was refused a market, and the appeal states are read by exactly those people. **A run of other people's wins beside "your appeal was refused" is the shape `4.2` names.** What makes it a question rather than a rule is the entry state, which is also reached by a person with an ordinary question, and **splitting the strip across nine pages of one node is worse than either answer.** Open item, section 9, owner `0.8` and the founder.

**The authoritative object is the ticket, not the channel.** Whichever route opened it, the ticket id is the thing both sides cite, and it is what the deadline is measured against.

**Whether the printed email address alone satisfies Article 5(1)(c) is counsel's, and `0.2` section 8 already carries that open item.** This node's resolution survives either answer: **print the address and run the form.** The address satisfies the Article by its own words. The form is what produces the id, the clock and the record.

---

## 2. The service level, which is one number and four rules

**The number is not decided here.** `0.11` section 2 already holds the row: **Published appeal response deadline**, parent `G4` on `B8-3` pattern of 3, read on `5.3`, `2.9` and `0.10`, refresh class "static until republished", and **its value is `[?]`**. This node specifies everything around it.

1. **One number, one unit, everywhere it is rendered.** `5.6`, `1.4`, `2.2` and this page all print the same figure from the same row, and `2.9` will when it returns. A deadline restated per surface is a deadline that will disagree with itself, which is the whole argument for `0.11` existing.
2. **It counts from ticket creation, not from the first time a human reads it.** A clock that starts when we pick the ticket up is a clock we control.
3. **It is a deadline for an answer, not for a resolution, and the difference is printed.** An answer is substantive: what we decided, on what ground, and what happens next. **"We are looking into it" does not stop the clock**, because an autoresponder that satisfies the deadline reproduces the exact sentence `B8-3` records, they refused to provide any specific explanation.
4. **If no deadline is published, the page says so.** `0.11` rule 3: missing is a state, never a zero, and never a plausible placeholder. Nobody will ship that sentence, which is precisely why the rule is worth writing.

**One number is proposed and not asserted:** our own median time to answer, published from our own logs, which is the `A4` and `G3` treatment applied to support. **It is not a backlog row today**, and it is recorded here in the treatment `0.11` section 4 gives every proposal, so nobody later ships it as though it had been approved.

---

## 3. The appeal form, and what it must capture

`G4` requires an appeal. An appeal against a ground the person has to remember is an appeal against a memory, so the form's first job is to carry the decision into itself.

| Field | Filled by | Why it is required |
|---|---|---|
| **The decision being appealed** | The product, from the route in | Never typed by a person when the product already knows it. Prefilled from `5.6`, `1.4` or `2.2`, and from `2.9` when it returns |
| **The ground we gave** | The product, read-only, quoted back | `G4` says a restriction produces written notice with a stated ground. **This field is what makes that testable: if the product cannot render the ground here, the ground was never written** |
| **The round id or the transaction id** | The product where the route carries it, pasteable where it does not | The object under dispute. A round id comes from `0.14`, a transaction id from the deposit or withdrawal record. **A stranger arriving from a shared `7.1` link has neither prefilled and must be able to paste one** |
| **The version of the document the decision was taken under** | The product, linked into `0.9` | **A restriction taken under version 3 of the terms is not answered by version 4.** This is the join between the two nodes and it is why `0.9`'s version history is not decorative |
| **What the person says** | The person | The only field they have to write |
| **Evidence, optional** | The person | Attachment limits and accepted types are `[?]`, section 9. ~~**Not drawn in the wireframe:** `support-appeal.html` renders no file control,~~ **Drawn since `D-146`: a file control labelled Evidence, optional, with no size or type printed**, and the one line that described one, "Images or PDF, up to 10 MB", left with `D-141` because it printed a limit this node holds as `[?]` |
| **Where to send the answer** | The account's address, or one the person gives | **A geo-blocked person has no account.** The form cannot assume one exists |

### Three things the form must not do

- **It must not require an account.** `2.2` has none, and `1.4` can be a stranger holding a public result link. **The appeal route is public for the same reason `1.2` and `7.1` are public**, and the reason is design principle 1: evidence a stranger cannot check is not evidence.
- **It must not ask for identity documents.** `2.7` owns identity, and capability `B2` on barrier `B8-4` says the withdrawal route contains no verification branch at all. **An appeal form that asks for a passport has moved the exit ambush to the complaints desk.**
- **It must not be one form with a dropdown.** Contact and appeal are two entry points into one queue. The appeal carries four prefilled fields that a general question does not have, and a type selector that rewrites the required fields under a person is how the prefill gets lost.

---

## 4. The FAQ, and the rule the bank demands of it

**Structure taken from Hellcase, opened live 12 August 2026, `blocks.md` section 8: sectioned accordions.** Their sections are general, events, Case Battle, keeping your account safe, affiliate. Half of that list is LATER here, so the sections are ours and each one names the surface that owns it.

| Section | Owning surfaces | Barrier it serves |
|---|---|---|
| Getting in | `2.4`, `2.5`, `2.6`, `2.1` | `B3-1` by way of `B5`, and `B3-2` by way of `B6` |
| Opening a case | `3.3`, `1.2`, `0.14` | `B7-2`, `B6-2` |
| Putting money in | `4.1`, `4.4`, `4.5` | `B4-3`, `B4-1` |
| Getting your items out | `5.3`, `5.4`, `5.5`, `5.8` | `B8-2`, `B8-1` |
| Limits and self exclusion | `6.1`, `6.2`, `6.3` | `B7-4`, and the compliance constraint |
| Your account and your data | `0.9`, `5.1`. **`2.7` is `LATER`**, so this section has no identity questions in round 1 and the absence is the honest state of it | `B8-4` |
| When something goes wrong | This page, `5.6`, `2.9`, `1.4` | `B8-3` |

**Four rules, and the first is the whole difference from the source it was taken from.**

1. **The FAQ holds no number of its own.** Every figure in an answer is read from `0.11`, or the answer links to the surface and prints none. Hellcase's FAQ carries the thirty day holding deadline and the crediting window as facts, and `blocks.md` section 5 records both as real product rules living in a document.
2. **No answer is the only place a rule appears.** If it is, the rule is missing from the product and that FAQ entry is a bug report. **This is a mechanical acceptance criterion for stage 04**, not a sentiment.
3. **The FAQ is below the substance, never instead of it.** Refero Ableton, TAKE, in `blocks.md` section 8. The contact route, the appeal route and the deadline come first. **The FAQ is not the page**, and `sitemap.md` records why: the baseline's FAQ was the whole of its age control and the whole of its geo statement, both of those jobs moved to `2.1` and `6.1`, and what arrived here is the residue.
4. **Every accordion is a `<button>` with `aria-expanded` and `aria-controls`, and every answer is in the DOM at every width.** Same rule as `0.2` and `0.1`. Collapsed for reading, never for existence.

**Which questions exist is not written here.** They are derived at stage 05 from the As-Is barrier ledger, one question per documented barrier that survives its surface. This node fixes the sections and the four rules.

---

## 5. States

Eight, and the last one is the reason this is a node rather than a form. **The appeal form is the second row**: `D-82` gave it a page of its own and this table did not get the row until round 15.

| State | What the page shows | Route out |
|---|---|---|
| **Entry** | ~~The two routes, the printed email address, the published deadline above the fold, the FAQ below~~ **Since `D-82`:** the deadline in the lead under the H1, the FAQ first, one form whose subject "Appeal a decision we took" opens the appeal page, the printed email address, and for an account, its tickets | The form, the appeal page, or the surface that owns the rule |
| **Appeal a decision**, `support-appeal.html` | The decision, the ground we gave quoted back, the round or transaction, the version of the terms it was taken under, then what the person says, **the optional evidence field since `D-146`,** and where to send the answer. The deadline under the Send | Appeal submitted |
| **Appeal submitted** | The ticket id, copyable. The clock started. The deadline as **both** the published duration and this ticket's own date. ~~**What is still open, in the same breath:** withdrawal stays open under every boundary, `6.3`~~ **Since `D-141`:** the balance is frozen and not reduced, and the page no longer says withdrawal is open, because withdrawal is what the restriction paused | `5.3`, which stays reachable and says it is paused |
| **Waiting, with attribution** | Whose turn it is: **waiting on us, waiting on you, or waiting on Steam.** The same three-way attribution `G1` puts on the withdrawal clock, because a wait with no owner is the silence `B8-2` records | Back to the ticket, or the thing we asked for |
| **Appeal answered** | The answer, with its ground, on the record and retrievable. **Not only an email**, which vanishes into a mailbox the product cannot cite | Upheld or refused |
| **Appeal upheld** | The decision reversed. The restriction lifts and **the frozen balance unfreezes**, which is only possible because `G4` froze it rather than zeroing it. The route back into the flow the person was ejected from | `5.3`, `4.1`, or `3.3` |
| **Appeal refused** | The ground stays on the record. **A dead end, and a different dead end from silence.** `5.7` restriction upheld is its sibling on the withdrawal side | **Dead end in product, by design.** What lies beyond it is a regulator, and naming one depends on the licence, `[?]`, section 8 |
| **Deadline missed** | **That the deadline passed, by how long, and what that means.** Our own published number failing in front of the person it was published to | The ticket stays open and the clock keeps running visibly |

### The state that earns the node

**Deadline missed**, and it is the same argument `0.14` makes about its mismatch state, in a different place. `G4`'s success signal is that response time stays inside the published deadline. **A signal with no state for its own failure is a number nobody has to meet**, and the failure would then be met as an incident with no interface, which is exactly the sentence in `B8-3`: they refused to provide any specific explanation.

### Transient behaviours

| Situation | What the page does | Why |
|---|---|---|
| **The appeal route reached with no decision to appeal** | Routes into the contact form rather than presenting required fields nothing can fill | An empty required field is not an empty state |
| **Ticket id not found** | Says so, and offers the contact route. Never a 404 | `0.3`: never a dead end |
| **Geo blocked**, `2.2` | Renders in full. `markets.md` section 6 routes a wrongly blocked person here by name | A dead end that also removes the route to complain about the dead end |
| **Boundary in force**, `6.3` | Unchanged, and the page does not editorialise about it | Same rule `0.2` applies to the footer |
| **404 and 500**, `0.3` | The footer's support button reaches this page from both | `0.3` says never a dead end |

---

## 6. The four nodes that route here, three of them live, and what each one must carry

**The heading said three and the table has four rows.** It was written when `2.2` was registered by `markets.md` rather than by the sitemap's transition column, and the count was never updated. **Now three of the four are live and the fourth is parked**, so the two numbers finally mean different things and both are printed.

| Route in | What it is | What it hands over | What must be true |
|---|---|---|---|
| **`5.6` Account restricted, notice and appeal** | The `G4` case in full: a written ground, the balance frozen and never zeroed, an appeal with a published deadline | The restriction id, the ground text, the account, the balance state | The frozen balance is stated in the appeal, not only on `5.3`. **`5.7` restriction upheld is state ~~6~~ 7 here**, Appeal refused, renumbered when the appeal page took row 2, and the two are one object seen from two surfaces rather than two decisions |
| **`2.9` Identity failed, appeal and exit.** **`LATER` since `D-26`, and the row is kept rather than deleted** | An appeal with a stated ground and a published deadline **mirroring `G4`**, plus the withdrawal route that was open the whole time | The check id and the ground. **Not the documents** | The appeal form asks for no identity document, section 3. `2.7` owns that surface, and `B2` on `B8-4` is why the exit never acquires a verification branch while the appeal runs. **None of this is drawn in round 1 and all of it is specified**, which is the difference between a parked route and a missing one |
| **`1.4` Verifier, our own proof failed** | The deliberate dead end for the job. `flows.md`: nothing can close it while the proof is wrong | The round id, our published value and the recomputed value, **both, automatically**. `0.14`'s mismatch state already says "Reported automatically, with the round attached" | **The person adds nothing.** The ticket exists before they reach the form, and the form is public because a stranger holding a `7.1` link can reach this state |
| **`2.2` Geo blocked** | A dead end by design, and wrong in both directions, `markets.md` section 6 | The market, the verdict and the ground in readable words | The person has no account, so the form takes an address for the answer. Registered by `markets.md`, not by the sitemap's own transition column |

---

## 7. Blocks, adaptive behaviour and accessibility

**Blocks in mobile-first priority order**, composition from `blocks.md` section 8:

**Head. H1 and the deadline**, on the first screen, the deadline in the lead: "Ask a question or appeal a decision. We answer within 72 hours." The number is above the fold because it is the entire difference between this page and a help page.

1. **The FAQ**, sectioned accordions. ~~below the substance~~ **First since `D-82`**, the founder's screen review: the cheapest resolution is the block a person meets.
2. **Write to us**, one form: what it is about, where to send the answer, the message. ~~Two routes: contact, and appeal a decision.~~ **Since `D-82` the subject "Appeal a decision we took" opens the appeal on its own page**, `support-appeal.html`, rather than a second form beside this one.
3. **The email address**, printed as text and as a `mailto:` link, Article 5(1)(c).
4. **Your tickets**, account only. Without a record, "answered" is an email. **At the prototype's now this account has sent nothing**, so the signed-in entry draws the empty state: "None yet. A message you send here gets a ticket, and its answer and its deadline stay on it." The ticket `ap-2026-08-22-0031` belongs to the later states.
5. ~~**Cross-links** to `0.9` and to the surfaces that own the rules.~~ **Removed by `D-82`, and from the six states by `D-141`**: the footer carries the same destinations on every page.

**Mobile, base, 360px.** One column throughout. The accordion is the FAQ's natural mobile shape and needs no second treatment.

- **The prefilled ground wraps and never truncates**, and never sits in a fixed-height scroller. A ground a person has to scroll inside a box is a ground they will not read, and `G4` exists so it gets read.
- **The ticket id follows `0.14` section 5**: monospace, always text and never an image, copy as a first-class control rather than a hover affordance, truncated in the middle if it must truncate at all. It exists to be pasted somewhere else, exactly like a hash.
- **The deadline is text with the unit attached**, `0.11` section 8: "72" is not a figure, "an answer within 72 hours" is. The unit and the as-of belong to the accessible name, not only to the visual.
- **Every target at least 44 by 44 CSS pixels**, matching `0.1`.
- **The form's errors name the field and the fix**, `B5`'s rule for readable failure states applied to our own form. A support form that fails unreadably is the barrier arriving on the page built to answer it.
- ~~**The two entry points are two headings and two forms**, not tabs.~~ **Since `D-82` the entry page carries one form and the appeal has its own page**, which keeps the rule's point: no tab hides one of two routes from a person who arrived needing the other.

**Desktop, from 900px.** ~~The two routes sit side by side~~ **One form since `D-82`**, the FAQ stays one column with the section list beside it, per the Refero WhatsApp row in the bank. The deadline stays with the H1 and never moves into a margin.

---

## 8. SEO block, A to E

Inherited from `0.13` section 3: `/support`, **indexed, canonical self, `WebPage` and `ContactPage`, breadcrumb Home > Support.**

### A. Meta tags, ready copy

- **Title, <= 60:** `Support and appeals - CS2 Clutch`. **This follows the `0.13` pattern and node `6.1` refuses to**, section 9. Two indexed pages, two answers, one pattern, and the difference is that `CS2 Clutch` is a working placeholder. **Neither node is wrong on its own reasoning and they cannot both ship.** Printed rather than quietly reconciled
- **Description, <= 155:** `Contact us or appeal a decision, with a published deadline for an answer. Every restriction comes with a written reason and a way to appeal it.`
- **Canonical:** self. **Robots:** `index, follow`. **No hreflang**, `0.13` section 1.
- **OG and Twitter:** the same title and description. No per-ticket card: a ticket is private and has no public URL.

### B. Headings

**H1: Support.** It matches the footer's button label exactly, `0.1`'s rule that one destination carries one label in every carrier, applied to the heading and the address bar together. The title tag carries the longer form because a title is not a carrier label.

**H2 order, matching the block order in section 7**, as the entry page renders it since `D-82`. ~~Contact us, Appeal a decision, When you get an answer, Your tickets, Questions and answers.~~ The appeal is the H1 of its own page, and the deadline is in the lead rather than under a heading.

1. Questions and answers
2. Write to us
3. By email
4. Your tickets

The seven FAQ sections in section 4 are H3s under heading 1.

### C. Ready page text

- **Lead.** ~~"Two routes: ask us something, or appeal a decision we took. Both go to the same queue, both get an id, and both are answered inside the deadline below."~~ **As rendered since `D-130`:** "Ask a question or appeal a decision. We answer within 72 hours." The appeal page's lead is "The decision and its ground are filled in for you."
- **Above the deadline.** "We answer every ticket within {deadline}. That is a deadline for an answer with a reason in it, not for a resolution, and it starts when the ticket is created."
- **Above the appeal form.** "If we restricted your account, refused a check, or our own proof did not match, this is where you dispute it. We carry the decision and the ground we gave into the form, so you do not have to remember either."
- **Above the FAQ.** "Answers to the questions people ask most. Every rule here also lives on the screen where you meet it, and that screen is the one that governs."

**`{deadline}` is a slot read from `0.11`, and its value is `[?]`.** It is written as a slot rather than filled with a plausible number, which is the failure this project's rules exist to prevent. Stage 05 owns the final wording, and interface strings move to `voice/docs/microcopy.md` after it.

### D. Structured data

`WebPage` and `ContactPage`, exactly as `0.13` section 7 assigns them, and **nothing added here**.

**`FAQPage` is deliberately not added**, and the reason is procedural rather than aesthetic: `0.13` exists so that twenty two nodes do not each derive their own schema, and a node that adds a type its register did not assign has done the thing the register was built to stop. If `FAQPage` is wanted it is a change to `0.13`. Whether rich results are available to this category at all is already `[?]` there, section 4.6.

**No `Organization`**: Home carries it, `0.13` section 7.

### E. Optimisation checklist

1. Exactly one H1, and it is the page's job in words.
2. The H2s exist in block order and match list B.
3. A visible breadcrumb is drawn and its markup matches it.
4. The email address is a crawlable `mailto:` link and is also selectable text.
5. Canonical self, no hreflang.
6. **No text in images**, the deadline above all: it is the page's one published number.
7. Every FAQ answer is in the DOM at every width, collapsed rather than absent.
8. The page renders without script. A support route behind a client-side renderer is unreachable exactly when the product is failing.

---

## The pages that draw this node, and the registry is where the list comes from

**Added 2 September 2026 by `D-122`.** Founder: actualise every IA node against the wireframes. **The check could not be written, because nothing joined a node to the screens that draw it except prose.** This table is that join, taken from `/_nav.js`, which is the one registry every page in the project already renders from.

**It is a contract, not a listing.** A page in the registry with no row here is a state nobody specified. A row here with no page is a specification nobody drew.

| Page | What it draws | Node |
|---|---|---|
| `support.html` | Entry | `0.10` |
| `support-appeal.html` | Appeal a decision | `0.10` |
| `support-submitted.html` | Appeal submitted | `0.10` |
| `support-waiting.html` | Waiting, with attribution | `0.10` |
| `support-answered.html` | Appeal answered | `0.10` |
| `support-upheld.html` | Appeal upheld | `0.10` |
| `support-refused.html` | Appeal refused | `0.10` |
| `support-deadline.html` | Deadline missed | `0.10` |
| `support-nodispute.html` | No dispute to appeal | `0.10` |
| `support-notfound.html` | Ticket id not found | `0.10` |

---

## 9. What this node does not decide

| Open item | What is missing | Owner |
|---|---|---|
| **The deadline value** | `0.11` holds the row and its value is `[?]`. **Everything in section 2 is specified around a number that does not exist yet**, which is the correct order: the rules do not change when the number arrives | Founder, with whoever staffs the queue, before stage 04 |
| **Whether the clock runs on non-working days** | A deadline in hours means two different things with and without weekend cover, and the difference is larger than most arguments about the number itself | Founder. **It changes the meaning of the published figure, not only its size** |
| **The email address, and whether it alone satisfies Article 5(1)(c)** | The address depends on the operating entity, `D-A` and `D-23`. Whether a form discharges the Article is counsel's, and `0.2` section 8 already carries that question | Founder for the address, counsel for the reading |
| **The escalation route past a refused appeal** | State ~~6~~ 7, Appeal refused, is a dead end in product. What lies beyond it is a regulator or an ombudsman, and which one depends on the licence. `D-23` chose the Isle of Man **as a direction and not as a filing**, so there is no authority to name yet | Counsel, once the licence is more than a direction |
| **Live chat** | No parent, no backlog row. Named as a candidate rather than left to be discovered later | Founder. One backlog row if yes |
| **Publishing our own response performance** | The `A4` and `G3` treatment applied to support. **Adjacent to `G4` rather than inside it, so it needs its own backlog row before it can ship** | Founder |
| **Attachment limits and accepted evidence** | Types, sizes, and what happens to a file after the ticket closes. The last part is a privacy fact, so it lands in `0.9` | Production, then counsel |
| **Ticket retention** | How long a ticket and its answer stay retrievable. State ~~4~~ 5, Appeal answered, requires that they do | Counsel, in the privacy document |
| **The FAQ question list** | Sections and rules are fixed here. The questions are derived at stage 05 from the As-Is barrier ledger, one per documented barrier that survives its surface | Stage 05 |
| **Staffing and hours** | A published deadline is a commitment about people. One language is locked by `CLAUDE.md`, so there is no language axis, and everything else is `[?]` | Founder |
| **Whether the live strip renders on this node** | It does today, by `D-59`. **The argument for taking it off is the appeal states**, and the argument against is that this node holds no rule the strip contradicts and a surface may not borrow another node's parent. **It was taken off by accident on 22 August and put back the same day** | Node `0.8`, then the founder |
| **Whether an indexed title carries the placeholder brand** | `0.13` writes the pattern with `CS2 Clutch` in it. **This node follows it and `6.1` refuses it**, on the ground that a title is the one string that reaches search results and browser history before anyone reviews it. **Two indexed surfaces cannot answer this differently**, and the answer is the naming decision rather than a copy preference | Founder, with the product name |

**And what belongs elsewhere.** The words of every interface string: stage 05, which syncs the voice-aligned version back. How the page looks: stages 06 and 07. The written ground itself: the surface that takes the decision, `5.6`, `2.9`, `1.4` and `2.2`, each under `G4`. The documents a question might be about: `0.9`. Indexation and URL: `0.13`.

## Updated after publication, 19 October 2026. Words by stage 05

**Why.** Stage 05 step 7 rewrote this screen's words by `voice/docs/voice.md`. Interface strings are owned by `voice/docs/microcopy.md`, and the rows named below carry them there; SEO lines stay owned by this node and block C holds the aligned line. Where an earlier section quotes the text in the Was column, it is the text before stage 05.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Its own voice, the foundation of ours by `D-166`, `research/docs/baseline.md` section 11 | **That voice, and every block, state and requirement of this node** | **The words in the table below**, each by the `voice.md` rule named on its row |

| Row | Was | Now | Rule |
|---|---|---|---|
| `0.10-2` | Contact us or appeal a decision, with a published deadline for an answer. Every restriction carries a written ground and a route to dispute it. | Contact us or appeal a decision, with a published deadline for an answer. Every restriction comes with a written reason and a way to appeal it. | Glossary N4: appeal, not dispute; principle 1, plain words: reason, not ground |
| `0.10-43` | The decision and its ground are filled in for you. | The decision and its reason are filled in for you. | Principle 1, plain words: reason, not the IA's ground |
| `0.10-46` | The ground we gave, quoted back | Our reason, as we gave it | Field label as a noun; reason, not ground |
| `0.10-63` | The answer still comes with its ground. | The answer still comes with its reason. | Principle 1, reason not ground |
| `0.10-106` | None yet. A message you send here gets a ticket, and its answer and its deadline stay on it. | No tickets yet. Write to us above and the ticket is listed here, with its answer and its deadline. | Empty state: why it is empty, then what to do next, in the form of 'No rounds yet. Open a case and it is listed here.' |

**Updated 24 December 2026, `D-358`:** the appeal of section 3 speaks of the decision it was opened from. The restriction stays as written. A country closed by mistake, `2.2`, comes with the gate's own reason and asks where the person is. A guest who comes by themselves names the decision, since we do not know them; section 5's "nothing to appeal" stays for an account we do know. The decision is set as the page opens and never under a person's hands. The answer to a guest goes to their address: the pages of an answer speak of a restriction only.
