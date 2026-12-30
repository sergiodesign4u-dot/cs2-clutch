# Node 0.2. Footer

## As it is now

30 December 2026. The band at the foot of every coloured screen: what the product has done, who runs it, where to go, and the legal lines. It serves barriers `B1-1` and `B8-3`, row `G4` and the compliance lines of `CLAUDE.md`.

### Where it stands

Every coloured screen, the gate and system pages included. It is the same for a guest and an account, and stays dark. On the stand: `design/kit/footer.html`.

### What stands on the screen

In order:

1. **Three counters:** Cases opened, leading to the catalogue; Total users; Online now. All are samples (`D-124`).
2. **Help:** the logo, leading Home; the operating company, its registration number and address, as placeholders; Need help? with Support; seven social marks (Discord, Telegram, X, YouTube, TikTok, Instagram, Facebook).
3. **Links.** **Play:** Cases. **Platform,** under it: Provably fair, Support, Responsible play. **Cases:** All cases, Daily cases, Featured cases. **Company:** Terms of use, Privacy policy, Cookie policy, Refund and payments policy, Cookie settings.
4. **Two plates:** **18+ Play responsibly,** for people 18 or over; **Every round,** checkable without an account.
5. **Six payment marks:** Visa, Mastercard, Google Pay, Bitcoin, Ethereum, Tether.
6. **Legal lines:** for people 18 or over; opening a case is a paid chance, never an investment; set a deposit or session limit before you start. Then: available only in the countries we have cleared, and anywhere else the site says so before anything can be paid. The language control stands beside them, on a row of its own on a phone.
7. **Last row:** the rights line, and Prices are in coins, 1 coin = $1.00.

### Acts

| Act | What it does | When it refuses |
|---|---|---|
| Support, the column links, the plates | Open their pages | Never |
| Cookie settings | Opens the cookie purposes on the same page | Never |
| A payment mark | Signed in, each of the six opens Add funds at its list of ways to pay. Under a deposit limit used up, a self exclusion, a cool down or a session that has ended, it leads to what is in force | A guest is asked to sign in first |
| The language control | Opens nine languages; English is the live one and the list says so (`D-42`) | The other eight choose nothing |
| A social mark | Nothing opens yet | Always: a line under the marks says we have no page there yet (`D-366`) |

### States

| State | What is particular | Page |
|---|---|---|
| Standard | All the parts above | `index.html` |
| The figures cannot be read | Each counter says Not available, with when it was last read | `system-500.html`, `system-503-unplanned.html` |

**Widths.** The columns follow the footer's own width: the counters and the strip stack as it narrows, the links stand in two columns on a phone. No accordion at any width, so every link is one press.

### Ways in and out

- **In:** it is on the page.
- **Out:** Home, the catalogue, Provably fair, Responsible play, Support, the four legal pages, Add funds, sign in.

### Rules it keeps

- **The 18+ line, the market line and the responsible play route are on every page,** the country refusal included. The market line reads the same there; the ground of a refusal stands in the refusal itself.
- **A counter that cannot be read says so** and shows no figure.
- **No verified mark** on the Every round plate.
- **No subscription form and no promotion.**

### Open

- **The company's identification block:** the founder and counsel.
- **The figures of the counters** need a live source before launch, and **the social addresses** do not exist. `handoff/docs/behaviour.md`, Decided for the build, row 3.
- **The payment providers** behind the six marks: the contract.

---

**Below is the record, to 30 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** global element. **Group:** `global`. **Scope:** MVP. **Cluster:** 0, global shell.

**Purpose.** Carry the product's proof of scale, its legal identity, its compliance statements, its support route and its second interlinking plane on every screen, in one account state, at two widths.

**Jobs served.** No job of its own: like 0.1 it is a carrier. **Parent class:** barrier `B1-1`, the visitor arrives pre-suspected, for the statistics strip; the compliance constraints in `CLAUDE.md`, age verification, geo blocking and responsible play tooling, for the compliance line; barrier `B8-3` by way of row `G4` for the support and appeal route; a named legal requirement, quoted below and opened live, for the identification block. All legal parents under the three class rule.

**Sitemap transitions:** 1.0, 1.2, 3.1, 6.1, ~~2.2,~~ 0.4, 0.9, 0.10. **2.2 left with Where we operate, `D-136`.**

**This node grew the map.** A carrier may not promise a destination the map does not hold, and this one promised six. **`0.9` Legal and policy pages** and **`0.10` Support and contact** were registered before this specification was written. ~~The map is 66 nodes, 53 MVP, after the global sweep at step 3 added four more.~~ **A dated count: the map's count is listed once, in `sitemap.md` section "Counts, and the one the base layer got wrong", `D-147`.**

**Baseline row, `0.2`.** The rule in `CLAUDE.md`: every node carries one baseline row, what the live product does, what we keep, what we change and why.

| What the live product does | What we keep | What we change, and why |
|---|---|---|
| A statistics strip of four counters above four link columns, an identification line naming the operating company, a copyright range and three payment marks. `baseline.md` section 9.7. | The strip and the four column shape, and the identification line, which is the one piece of institutional evidence the footer already carries. | **Three absences, all re-checked on 18 August 2026: no 18+ mark, no responsible play route, no licence statement anywhere in the footer.** Ours carries all three, and that is the compliance constraint in `CLAUDE.md` rather than a preference. |
| Three links with no verdict until 29 September 2026: **Contacts & Corporate Information, Counter-Strike Guides, Marketing Assets**. Named in the second pass of round 13, `D-131` | The job of the first: the identification line and Contact support already carry who we are and how to reach us | **Not drawn.** Guides and marketing assets are content pages with no node in round 1, and a link to them is a carrier promising a destination the map does not hold. They arrive with a content round, not before |
| The floating headset control, bottom right, **at every width** | Nothing | Refused at 360 by `D-22`, section 3. **Above 900 the reason is different and it is named now, `D-131`:** our support is a form answered within 72 hours, **a sample by `D-124` as `0.10` marks it, marked here in round 16 by `D-158`**, `0.10`, and a floating headset reads as live help. A control that promises an immediacy we do not have is worse than the Support button in band 2 |

---

## Updated after publication, 19 October 2026. The footer's words, by stage 05

**Why.** Stage 05 step 7 rewrote the footer's global strings by voice.md. The words are owned by voice/docs/microcopy.md, rows G54, G60, G63 and G65; this section records what the node quoted that no longer reads so.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A column headed PLATFORM holding Provably Fair among others; "NEED HELP?" over a SUPPORT button, `baseline.md` "The footer" | **The column and its two rows, and the brand block's "Need help?" over Support** | **The column's heading reads Platform**, the baseline's own word, where it read Help: glossary C6 keeps "Help" off headings. **Its link reads Support**, where it read Contact support. **The age line reads "For people 18 or over."**, where "Over 18 only" left out an 18-year-old and the consent says "18 or over". **The market line reads "Available only in the countries we have cleared."**, glossary C3 and C9 |

Where section 3 below quotes "Help", "Contact support", "Over 18 only" or "Open only in the markets we have cleared", it is the text before stage 05; the current words are the rows above.

---

## Amended 17 October 2026 by `D-170`. One list of cases, and one row on a desktop

**Why.** The founder read the footer on screen at stage 05: on a desktop window with the screens panel open the column grid folded into a stack and read as scattered, and cases were listed twice, in the Cases column and in the Popular cases row.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Three link columns, no interlinking row | The column shape of band 2 | **The Cases column carries `3.1`'s sections:** All cases, Daily cases, Featured cases, Community cases, Classic cases. **The interlinking row is gone.** This node had already said the two "may turn out to be one list, in which case the row goes and the column stays", and the founder chose the list. The four named cases leave the column, which also closes this node's open merchandising item about which four deserved the slot |
| One row of columns on a desktop | **One row on every desktop window** | From a 600px content column in a 900px window, the brand block and the four link tracks hold one row; the brand art slot still waits for 1180px. Below a 900px window the footer is the accordion stack it was. Measured on 17 October 2026 at 915, 1024, 1180, 1280, 1440 and 1920px: one row at all six |

**Extended the same day:** band 3, the trust row, folded the same way, the 18+ statement on a row of its own with the socials and the language under it, and the founder read it as the same scattering. **From a 700px content column in a 900px window its three cells share one row** and the statement takes what is left, never under 260px.

**What it costs.** No named case is put in front of a person from every page any more. The crawler job the row did is kept, because the same section links now sit in the column.

---

## Amended 4 October 2026 by `D-158`. Stale lines struck in place

**Why.** Round 16 of the critique, step 6, found lines in this node that later decisions had reversed and nobody had struck, read by a Claude subagent in Codex's place. They are struck in place, each followed by the line that replaces it and the decision behind it.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| As in the node's own baseline row | Everything the node decided | Support's 72 hours is marked as a sample, D-124, as 0.10 marks it |

---

## Amended 4 October 2026 by `D-155`. The refund policy link opens its page

**Why.** The refund and payments policy is drawn since `D-152` answer 5.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| COMPANY: Terms, Privacy, Cookie, Refund | The four | ~~Refund and payments policy opens its own state, `legal-unpublished.html`~~ **It opens `legal-refund.html`**; privacy and cookies keep the unpublished state. The Cases column's Warsteel, Coldfront and Nightfall open their own case, `?case=` |

---

## Amended 3 October 2026 by `D-146`. One line says where we serve

**Why.** Step 6 of round 15 found that with Where we operate gone, `D-136`, nothing public stated the market position before the gate; the founder chose on 3 October 2026 to restore a statement.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| A footer with legal lines | No Where we operate row: a row with no destination is a dead item | **One compliance line under the 18+ statement**: Open only in the markets we have cleared. Anywhere else, this site says so before anything can be paid. **No link**, because the register is an IA node and not a page of the product |

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** `D-136`'s removals are struck: the about line, Where we operate and the money control as a carrier; the switcher paragraph is superseded by `D-45`; the matrix and the bottom order follow the render; the rail carries one destination.

---

## Amended 29 September 2026 by `D-137`. The rest of the baseline's footer, named

**Why.** Round 14 of the critique found four more baseline footer items with no verdict here.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| ADDITIONAL: Gift cards, CS2 Pickems; PLATFORM: Partnership, FAQ | Nothing | **Not drawn.** Gift cards are a route inside `4.1`; Pickems and Partnership are LATER content with no node; FAQ lives in `0.10`, section 3. A carrier may not promise a destination the map does not hold |
| "Online users" | The cell | **"Online now"**: the figure is the live count, and the label says its tense, `D-120` |

---

## Amended 29 September 2026 by `D-136`. Three rows of the footer stop saying what they cannot do

**Why.** Round 14 of the critique followed every footer link.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| COMPANY: Terms, Privacy, Cookie, Refund | **The four** | ~~**Refund and payments policy opens its own state**, `legal-unpublished.html`, as the legal pages' own links do;~~ **it opens `legal-refund.html` since `D-155`;** it opened the Terms |
| No interlinking row | Ours | **Headed "Popular cases"**: it read "Links to priority indexed pages", an SEO term shown to players |
| NEED HELP? with the Support button and the identification line | **Both** | **No tagline.** The brand block's sentence about chances and checkable rounds was the third copy on Home and the baseline has none |
| Nothing | | **Where we operate is not drawn.** A row with no destination is the dead item a carrier may not hold; the map has no page for a visitor who is not refused. ~~It stays an open item here~~ **Closed by `D-146`: one line under the 18+ statement says where we serve, with no link** |

---

## 0.1 Amended 2 September 2026 by `D-121`. The strip fills, two verdicts of section 2 are reversed, and the losing ground is kept

Founder, with the live strip beside ours: **"давай в футере сделаем как на продукте, все показатели которые на продукте. Да, у нас типа нет этих данных, но есть зато на продукте, и тут будем симулировать их наличие."**

### What he is correcting is real, and this build caused it

**Two of four slots rendered `Not available` on every page in the product.** That reads as **the product cannot do this.**

**What section 2 actually decided is narrower.** Online users ships *only if it can count humans in real time*, and **the live product counts them.** The condition was met and the slot was rendering a refusal instead of the figure. **`D-107` again, from the other side:** our side of an unknown is that we have not decided, and this was a decision that had been taken, rendered as an absence.

### What is reversed, and the ground that loses is struck rather than deleted

| Slot | Section 2's verdict | Now |
|---|---|---|
| **Cases opened** | Keep, checkable per case | **Unchanged**, and it now increments, which `baseline.md` recorded and this build never drew |
| **Upgrades** | ~~Cut. "A counter for a mode that does not exist advertises absence with a number, which is `D-19`'s rail defect in a different costume"~~ | **Drawn, by founder decision.** Upgrades is still `LATER`. **The ground above is still true and it is the cost of this cell** |
| **Total users** | ~~Cut as drawn. "Not checkable by anyone outside the company, and it is the category's classic inflated figure"~~ | **Drawn, by founder decision. It is the one figure in this strip nobody outside the company can check**, and `competitors.md` 3.1 and `research.md` 3 both record the bot-count reading it invites |
| **Online users** | Carried with a condition: ships only if it counts humans in real time | **Drawn, and the condition is met**, and it drifts both ways rather than standing still |

### What is kept against the baseline, and what it costs

~~**The middle withdrawal time stays, and the baseline has no such cell.** Section 2 calls it the strongest trust signal the product owns, checkable in the only way that matters, by the person who withdraws. **It is now fifth of five, and being fifth is what this decision costs it:** the four the founder asked for come first, in his order, which is the live product's order.~~

**Removed the same day by `D-123`, founder's call.** The strip is the baseline's four and nothing else.

**What that costs is exact, and section 2 already stated the rule:** every number here either reconciles against something a stranger can open, or it is decoration that looks like evidence. **Four cells, and one of them is checkable.** Cases opened, against the observed rate on each case screen. **The other three are the second kind.**

**What it does not cost is the capability.** Rows `A4` and `G3` are one feature on two surfaces, the entry surface and the withdrawal surface, and the figure is already rendered on `1.0` and on every page of `0.4`. **The footer was a third surface, not one of the two**, so nothing the backlog requires moved.

**The aggregate tested RTP cell is dropped from the strip and not from this node.** It was a proposal with no backlog row, it rendered `Not available` on every page, and section 2 still holds it as a proposal for the founder.

### Two of the ~~five~~ four move, and ~~three~~ two do not, and that difference is now drawn

**Counts corrected for `D-123`, which removed the fifth cell the same day.** `baseline.md` records cases opened moving across three reads minutes apart, +30 then +48, **and total users standing still across all three.** So the strip holds one cumulative counter that only ever rises, one headcount that moves both ways, and ~~three figures~~ **two figures, upgrades and total users,** that do not move in a session.

**A counter that never moves is a picture of a counter**, and an online count frozen for a whole session is precisely the unverifiable claim our own research names, rendered as a still image. **Cases opened rises by one or two every few seconds. Online now drifts both ways and is bounded**, so a page left open for an hour does not end on a number nobody wrote.

**Motion with an informational job, which is the only kind design principle 2 keeps.** `prefers-reduced-motion` stops the ticking and keeps the figure: the value is the information and the movement is the emphasis.

### The figures, and where they come from

**Founder capture of 2 September 2026:** 367 013 504 cases opened, 3 349 339 upgrades, 1 864 228 total users, 882 online.

**`baseline.md` owes a dated row for this read.** Its own walk of 22 August recorded 363 775 507, 3 330 137, 1 863 286 and 659, and the strip has been rendering 363 777 660, which matches neither. **Recorded as a finding against `baseline.md` rather than fixed here**, `CLAUDE.md`: a node returns a contradiction against a source it consumes instead of editing it. **And the capture itself is owed a dated file in `research/screens/`:** a screenshot with no date is model memory with a picture attached, and this one has a date only because it arrived in a conversation.

### What the strip still is not

**Not a badge row.** No trust seals, no "100% secure", no invented certifications. `D-14` names what answers the recorded doubt: published chance, current value and tested RTP. **A seal answers none of it, and neither does a user count.** Section 2's rule is unchanged by this decision: **every number here either reconciles against something a stranger can open, or it is decoration that looks like evidence. ~~Two of the five~~ Three of the four, since `D-123`, are now the second kind, by decision, and this section is where that is written down.**

---

## 0. Rebuilt on 11 August 2026, and the input was the problem

The first version of this node was built against `baseline.md`, which recorded the baseline footer as **"thirteen links"** and nothing else. The founder supplied a screenshot of the real thing, and it is four bands: a statistics strip, a four column footer whose first column is brand plus a support button plus the legal identification line, a bottom row with payment marks, and a floating support control beside it.

**So the footer was re-walked live** on 11 August 2026, `https://the baseline site`, public and pre-login, proof at `research/screens/baseline/walk_footer_1440.png`. `baseline.md` now carries the full record with the correction visible rather than smoothed.

**The lesson is about the input, not the footer.** A list of thirteen links read as a complete footer record for three steps, and it was a list of one band out of four. The link inventory was correct and the structural record was absent, which is the hardest kind of gap to notice: nothing in it was wrong.

---

## 1. The legal ground, opened live rather than recalled

Both quotes from EUR-Lex, opened 11 August 2026, `https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32000L0031`, Directive 2000/31/EC on electronic commerce.

### Article 5(1), general information to be provided

> "Member States shall ensure that the service provider shall render **easily, directly and permanently accessible** to the recipients of the service and competent authorities, at least the following information:
> (a) the name of the service provider;
> (b) the geographic address at which the service provider is established;
> (c) the details of the service provider, including his electronic mail address, which allow him to be **contacted rapidly** and communicated with in a direct and effective manner;
> (d) where the service provider is registered in a trade or similar public register, the trade register in which the service provider is entered and his registration number;
> (e) **where the activity is subject to an authorisation scheme, the particulars of the relevant supervisory authority**;
> (g) where the service provider undertakes an activity that is subject to VAT, the identification number."

**"Easily, directly and permanently accessible" is the footer's legal job description.** Permanently accessible is what makes it a global element rather than an About page.

**The baseline already satisfies (a), (b) and (d) and the re-walk proves it**: "MIXABIT LTD, ΗΕ 470887, Elettherias, 19 Lakatamia, 2312, Nicosia, Cyprus". Registered name, Cyprus registrar number, geographic address, in small muted text under the tagline. **What it does not print anywhere is an email address**, which is what (c) asks for by name; the support button stands in its place. Whether a route to a form satisfies "contacted rapidly and communicated with in a direct and effective manner" is a question for counsel, not for this node, and it is carried rather than answered.

**None of those values crosses.** The operating entity for this product is a founder decision and every field is `[?]`. What crosses is the proof that the block fits and where it goes.

### Article 1(5)(d), the exclusion, and why it does not change the answer

> "This Directive shall not apply to: ... **gambling activities which involve wagering a stake with monetary value in games of chance**, including lotteries and betting transactions."

`CLAUDE.md` records that whether this category counts as gambling is unsettled and varies by jurisdiction. That question is open, has an owner, and is not this node's to answer.

- **If the product is not gambling**, Article 5 applies in full and the footer carries the identification block.
- **If the product is gambling**, this Directive does not apply, but then an authorisation regime does, and Article 5(e) already names the shape that regime demands.

**Both readings land on the same block in the same place.** The structure is decided; only its contents wait.

---

## 2. The statistics strip, and the question it forces

The founder asked for the baseline's strip. It is inherited as a band and its contents are decided here, because **a counter is a claim and this product has a rule about claims.**

### What the baseline runs, read live

| Figure | Caption |
|---|---|
| 363 010 503 | Cases opened |
| 3 328 108 | Upgrades |
| 1 862 837 | Total users |
| 905 | Online users |

**Each statistic carries a reserved icon zone, founder decision `D-31`, 19 August 2026.** It is a zone and not a glyph: stage 04 draws no icons, `0.11` rule 8 keeps every figure as crawlable text, and **a slot that is already the right size means the icon arrives as an asset in a place rather than as a new element in a finished row.** The zone is `aria-hidden`, because an empty box announces nothing the caption has not already said, and **it never becomes the figure**: an icon beside a number is decoration, an icon carrying a number is `0.11` rule 8 broken.

**Cases opened increments continuously.** Three reads minutes apart returned 363 010 473, 363 010 503, 363 010 551. Total users did not move across the three.

### The rule the strip has to meet

`D-14` states the limit this project put on the word brand: it means **the product is built so that its own numbers are checkable**, not that a verifier is what persuades a sceptic. A strip of four large numbers is the single densest concentration of claims in the product. **Every number in it either reconciles against something a stranger can open, or it is decoration that looks like evidence.**

And the risk is documented rather than hypothetical: the bot-name concern recorded at `competitors.md` "3.1 Three Common Patterns Across Competitors" and `research.md` "3 Common Patterns" is precisely the reading that an unverifiable user count invites.

### Verdict per slot

| Slot | Verdict | Reasoning |
|---|---|---|
| **Cases opened** | **Keep, and make it checkable, and the route is narrower than this cell first claimed** | It is the product's real volume and it answers `B1-1` directly, the visitor arriving pre-suspected. **Corrected by the global sweep on 12 August 2026:** the first version of this cell reconciled the figure against a published round ledger on `1.2`, and no such object exists. `cjm-to-be.md` uses the word ledger four times and every one is the internal settlement ledger, and node `1.2` publishes no rounds in bulk. The route that does exist is the observed rate counter, row `D3`, whose N comes from that same settlement ledger. It reconciles **per case rather than as one auditable total** and it is conditional on `D-B`. If `D-B` fails the figure loses its route and the slot goes to a number that has one |
| **Upgrades** | ~~**Cut**~~ **Reversed 2 September 2026 by `D-121`, section 0.1** | Upgrades is a LATER mode. A counter for a mode that does not exist advertises absence with a number, which is `D-19`'s rail defect in a different costume. **The reasoning stands and the founder drew the cell anyway. It is the cost of that cell, not an argument that was answered** |
| **Total users** | ~~**Cut as drawn, replacement needed**~~ **Reversed 2 September 2026 by `D-121`, section 0.1** | Not checkable by anyone outside the company, and it is the category's classic inflated figure. Keeping it would put the least verifiable number in the product next to the most verifiable one and teach a reader that neither can be trusted. **Still true, and still the cost** |
| **Online users** | **Carried with a condition, and the condition is met since 2 September 2026** | Same problem, and worse: a live human count on a platform where the drop feed's authenticity is already questioned in our own research. It ships only if it counts humans in real time. **If it cannot, it does not ship.** `D-121`: the live product counts them, so it ships, and it drifts both ways rather than standing still |

### The two empty slots, and the recommendation

~~**Slot 2, recommended: the rolling median and p90 withdrawal time from our own logs.**~~ **Shipped 22 August 2026 and removed 2 September 2026 by `D-123`, section 0.1. The recommendation is kept because it was the right one and it lost to a founder decision rather than to an argument.**  Rows `A4` and `G3`, already MVP, already required to be visible before login. It is the strongest trust signal the product owns and it is checkable in the only way that matters, by the person who withdraws.

**This is the same question the first version of this node handed to the founder and it now has a better answer.** Both rows say "same feature as A4, two surfaces", and those two are the entry surface and the withdrawal surface, so the footer is a third. **The founder's own request created the surface that wants it.** The ask is no longer "add a band", it is "fill a slot that would otherwise hold a number nobody can check". ~~**Owner: the founder. Cost: one line in the backlog.**~~ **Answered by `D-121` then `D-123`: the founder took the baseline's four, and the slot holds Upgrades.**

**Slot 4, if online-users cannot be made honest: published aggregate tested RTP.** **The condition is met since `D-121`, so this stays a fallback proposal and nothing waits on it.** `aarrr.md` "Key hypotheses" makes matching or beating the tested category figures, Hellcase 82.1 percent and DatDrop 80.6 percent, both a trust position and a regulatory hedge, and `D4` already publishes RTP per case. An aggregate is adjacent to `D4` rather than inside it, so **it needs its own backlog row before it can ship.** Marked as a proposal, not asserted as a capability.

**What the strip is not.** Not a badge row. No trust seals, no "100% secure", no invented certifications. `D-14` names what answers the recorded doubt: published chance, current value and tested RTP. A seal answers none of it.

---

## 3. Anatomy, band by band

**Three bands since 20 August 2026, `D-43`, and they were four.** The interlinking block stopped being a band of its own and became the last row of the main band, because it is one hairline and one sentence and a band is a promise of weight. Nothing left the footer in the change.

**Every band paints edge to edge and its content sits at the page measure.** That is the rule the whole shell now follows: the header, the main column and every footer band share one `padding-inline: max(gutter, (100% - 1220px) / 2)` declaration, so a band can carry its own surface across the full screen while its content still lines up with the columns above it. **Before `D-43` the cap sat on the app box with no auto margin**, so a wide monitor got the page pinned to the left with a dead strip on the right, and no band could reach either edge. `wireframes/docs/conventions.md` section 8.

### Band 1: the statistics strip

Full width, its own surface, four cells, each an icon zone plus a figure plus a caption. Contents per section 2. **Every figure that claims to be checkable carries its route:** cases opened links to the case screens carrying the observed rate counters `D3`~~, the withdrawal figure links to `5.3`~~. **The withdrawal cell left the strip with `D-123`, and its route with it.** The route for cases opened is per case rather than one total, per the correction in section 2.

**The figure never breaks across lines.** A number read down two lines is a different number, so the type steps down when the column narrows instead of wrapping.

### Band 2: the main band, the brand block, five link columns and one reserved slot

**Five link columns since `D-44`, and they were three.** The founder read the drawn band and asked for the shape the category actually uses: one game in Play, a Cases column, and a Help column.

| Column | Contents | Leads to |
|---|---|---|
| **Brand and help** | **The logo slot**, at the size the live product gives a footer logo. ~~Then the **about line**, one sentence.~~ **No about line since `D-136`.** Then the **identification block** in small text. Then a "Need help?" label over a **Support button**, an outlined pill rather than a text link | 1.0, 0.10 |
| **Play** | Cases, and nothing else. **One game, because the product has one** | 3.1 |
| **Cases** | ~~All cases, then the four cases this prototype holds: Ironbound, Warsteel, Coldfront, Nightfall. **Which cases belong here is a merchandising decision and it is `[?]`**, carried in this node and **not printed in the column since `D-124`**~~ **Since `D-170`: All cases, then `3.1`'s sections, Daily, Featured, Community and Classic** | 3.1 |
| **Company** | Terms of use, Privacy policy, Cookie policy, Refund and payments policy, **Cookie settings** | 0.9, and dialog 0.4 links the cookie policy. **Cookie settings added by the step 8 audit:** GDPR Article 7(3), quoted in node `0.4`, says "It shall be as easy to withdraw as to give consent", and a banner shown once is not a route back. It is a control rather than a link and the only control in this column. **And it opened nothing until 22 August 2026, `D-80`:** `0.4` was unbuilt, so the control shipped as a button with no handler on all ninety four pages, which is the defect `D-58` forbids. **The fix for Article 7(3) was itself a picture of a control**, and it was invisible to both nodes because this one owns the carrier and `0.4` owns what it carries. **One thing is still not equal and it is printed here rather than in the other file:** below 900 this column is an accordion collapsed by default, so the route back is two presses while giving was one, and Article 7(3) is a rule about that count |
| **Help**, and **Play responsibly under it in the same track**, `D-45` | Help: Provably fair, Contact support. **No FAQ row**, and since `D-124` the absence is recorded here rather than printed. Then Play responsibly: Responsible play~~, Where we operate~~. **Where we operate left the column by `D-136`**: a row with no destination is the dead item a carrier may not hold~~, and it stays an open item here~~. **Closed by `D-146`: the market position is one line in band 3, with no link** | 1.2, 0.10, then 6.1 ~~, 2.2~~ |
| **Brand art** | **A reserved slot, founder request of 20 August 2026, `D-43`.** Same kind of object as the logo slot: an area whose content arrives at stage 06 | Nothing. It is not a route |

**Play holds one game because the product has one.** The column is inherited and filled with what is live, and the LATER modes enter it as they ship, exactly as they enter the rail. **A short column is the truth about the round**, and padding it with a route the map does not hold would be the dead item defect one carrier down, which is the rule that took the rail from nine to one.

**Resolved by `D-170`: they were one list, the row went and the column stays with the sections.** The paragraph is kept as the reasoning it records.

~~**The Cases column is the curated few, and it is not the interlinking row.** The row below it points a crawler at the priority indexed set; this column points a person at the cases we are putting forward. **They are different jobs and they may turn out to be one list**, in which case the row goes and the column stays. `3.1` decides that. **The four names are the ones this prototype already draws** on Home and on `3.3` rather than four plausible-sounding new ones, and **which four deserve the slot is a merchandising decision that is not made**, recorded in this node and, since `D-124`, not printed inside the column.~~

**Provably fair moved from Play into Help, `D-44`.** A person looking for the proof is checking us, not choosing a mode. **`CLAUDE.md`'s rule is untouched:** "Provably fair and Responsible play are carried by the footer, which holds each in its own column." Each still has one. They are not the same two columns as before.

**There is no FAQ row and that is not an oversight.** `sitemap.md`, section on what was cut from the baseline's footer, cut the FAQ **on an argument rather than on scope**: its two load bearing jobs on the baseline are the whole of the age control and the whole of the geo statement, both of which move to real surfaces here, `2.1` and `6.1`, **and since `D-26` the age half sits in the sign-in consent gate on `2.4`, with `2.1` keeping the geo half**, and the residue goes to `0.10`. **A row for it would be a carrier promising a destination the map does not hold.** ~~The absence is printed in the column in the smallest type in this footer, so the founder can reverse it deliberately rather than discover it missing.~~ **Not printed since `D-124`:** `D-107`'s test puts our side of an unknown in the node, and this paragraph is where the founder reads it.

**Asked directly on 20 August: should Help and Play responsibly merge? No. Should Play responsibly sit under Help? Yes, and the difference between those two answers is the whole of `D-45`.**

**Merged, Responsible play becomes a row under a support heading**, and that reframes a compliance instrument as customer service. Three things forbid it:

| | |
|---|---|
| **The rule** | `CLAUDE.md`: "Provably fair and Responsible play are carried by the footer, **which holds each in its own column**." ~~**Responsible play has had no other carrier since `D-40` took it off the rail**~~ **`D-29` took Responsible play off the rail and `D-40` put it in the account menu: the footer is its only public carrier, and the menu its only signed-in one** |
| **The kind** | Help is *I have a problem, help me*. **A limit you set on yourself is not help, it is a boundary** |
| **The divergence** | The compliance section is the whole reason this band diverges from the baseline. `baseline.md` section 6: no responsible play route, no footer link, no age statement anywhere on the live product |

**Stacked, it keeps its own heading, its own accent bar and its own list, and what it shares is a grid track.** That is a layout fact rather than a taxonomy one, and every one of the three objections above is about taxonomy. **The section is still nobody's subheading.**

**The literal wording is bent by this and it is said out loud rather than reasoned away.** "Its own column" is now "its own titled section in a shared track". **What the rule protects is intact; what it happens to say about geometry is not.** If that distinction ever stops being obvious in the drawing, the stack goes back to a column, `D-45`.

**What it fixes:** the two sections hold two rows each, and side by side they read as one half empty block. Stacked, the track fills and **the row of column headings stays a row**.

**Play responsibly keeps its own titled section and that is not negotiable inside this node.** It is the divergence the node is built on: `baseline.md` section 6 records no responsible play route, no footer link and no age statement anywhere on the live product.

**The logo leads the column rather than a wordmark, and that is a change of 20 August 2026.** The column opened with the words "CS2 Clutch" set in bold, which is a placeholder pretending to be finished. **The logo is an asset stage 06 draws, and what this stage owes it is the space it will occupy**, so it arrives as an image in a place rather than as a new element in a finished column. Both references the founder supplied lead with a large logo and so does the baseline.

~~**The about line is one sentence and it is the product's promise, not the category's description.** "Every case shows the chance, the current value and the tested return before you open it. Every round can be checked after it." That is design principle 1 and `D-14`'s stated limit in one line: **what answers the doubt people record is published chance, current value and tested RTP at the moment of spending.**~~ **Removed by `D-136`:** the sentence was the third copy of the same promise after Home, and the baseline's brand block carries none. The column is the logo, the identification line and the support button.

~~**The language switcher moved into this column, `D-43`, and it was in the bottom row for one day.**~~ **Superseded by `D-45`: the switcher sits in band 3, above the payment marks**, the Language row of the trust table below. The paragraph is kept for the reasoning it records. Both supplied references put it here and the reason survives the reference: **it is the only control in the footer that changes how the whole page reads**, so it belongs where the page says who it is, not in a row of fine print. It is drawn wide with the full language name and a caret, while the rail keeps the two character form. **Same control, two labels, written by one function so they cannot disagree.** Nine options, one live, `D-42`.

**The support button is inherited deliberately and it is an upgrade on the first version of this node**, which had support as one link among four in a column. `G4` requires an appeal with a published response deadline and Article 5(c) requires rapid contact. Neither is served well by a link that looks like a policy.

**The compliance column is the one the baseline does not have.** Its three columns are Platform, Company and Additional. There is no compliance column anywhere in its footer, because there is no responsible play page and no age statement anywhere on the product, `baseline.md` section 6. **This column is the divergence.** It carries ~~the two routes~~ **one route, Responsible play, since `D-136` took Where we operate out,** and no longer carries the statements: those are in band 3, see below.

**The brand art slot carries no information and says so.** It is `aria-hidden`, it carries no label since `D-124`, and **because it carries nothing it is the first thing to go**: it leaves when the column can no longer hold five, rather than competing with four columns of real routes. **It is the one element in this footer with no parent in the three legal classes**, and it is carried with that printed rather than argued into one.

**Removed by `D-170`: its four sections are the Cases column now.** ~~**The interlinking row closes the band.** The baseline has none, this one is ours. ~~**The structure is fixed here and the contents are `[?]`, which is correct rather than unfinished:** the natural contents are case categories, node `3.1` decides them, and real query volumes belong to production.~~ **Filled on 26 September 2026 by `D-124`:** `3.1` decided its sections on 21 August, `D-65`, so the row carries them, Daily, Featured, Community and Classic, each linking to its section. **Query volumes still belong to production and may reorder or extend the row**; that is an open item here, not a sentence under the links.~~

**The footer links no private transactional node.** Deposit `4.1`, account `5.1`, withdrawal `5.3`, sign in `2.4` and identity `2.7` are all noindex and none appears here. A global footer is crawled on every page, and pointing it at noindex routes spends crawl budget on pages that decline to be indexed while putting private routes on every screen a stranger sees. **The correct way not to pass a link is not to draw it**, so no `nofollow` is needed anywhere.

### Band 3: the trust row and the fine print

| Element | Content | Status |
|---|---|---|
| **Social links** | The canonical set. **This node owns it**, and the rail's drawer renders it from here rather than keeping a second list | The set is `[?]`, owner founder. Drawn as a reserved row of six slots, **and the hole is not printed since `D-124`** |
| **Language** | The switcher, **above the payment marks since `D-45`** | Its third address in two days: band 4 by `D-42`, the brand column by `D-43`, here now. **What settles it is that this cell is already the page's meta corner**, what we accept as payment and now what language you are reading. The brand column says who we are, and a preference of the session is not part of that answer. Nine options, one live, `D-42` |
| **The age mark and the compliance statements** | An 18+ mark and **one** age and limits statement since `D-124`: "Over 18 only. Opening a case is a paid chance, never an investment. Set a deposit or session limit before you start." ~~The allowlist statement left the footer: it belongs to Where we operate~~ **The market line came back by `D-146`, under the age statement: "Open only in the markets we have cleared. Anywhere else, this site says so before anything can be paid."**, and the streak clause is a rule for us, not a statement to a player | **A mark and not a gate.** The gate is two checkboxes at sign in, `D-26`. Anything pressable here would be a second age gate that lets a person past |
| Payment and provider marks | The baseline runs three, ZEN, Visa and Mastercard, read live | **Structure fixed, contents `[?]`.** Which providers we run is a contract, and a payment mark is a claim about one. **Drawn as Card, Wallet, Crypto with no printed hole since `D-124`** |
| Copyright | Year and the operating entity name | Entity name `[?]`, Article 5(a). **Drawn as "© 2026 CS2 Clutch"**, the working name standing in the entity's place, and the identification line above it drawn as its three fields, `D-124` |
| The coin note | "Prices are in coins. 1 coin = $1.00" | `D-28`, and the rate published at one to one by `D-95`. **It read `[?]` here until `D-124`** |

**The compliance statements are in this band and not in a column, which is what this node has said since it was written.** Its own words: "the compliance line moved out of its own band and into the bottom row, and that is a promotion rather than a demotion. It now sits beside the legal identity and the copyright, which is where a compliance statement belongs and where a regulated operator puts it." **The render had them stacked inside column 4 instead**, where they made that column three times the height of every other one. **This is a render catching up with the node rather than a decision**, and it was found by looking at the drawing rather than by either instrument.

**Its rule is unchanged and it is the one rule in this node that holds at every width: the compliance statement never becomes an accordion.** A compliance statement a person has to open is not a statement.

**Responsible play loses nothing by any of this.** ~~It has three entries: **this band, the money control, and the account menu**.~~ **It has two carriers since `D-136`: the Play responsibly section of band 2, and the account menu.** The entry inside the money control was struck by `D-136` as never rendered; under a boundary the header's + opens the limits page instead of the deposit layer, which routes a refusal rather than adding a carrier. **The rail is not one of them and this sentence said it was until 22 August 2026:** `D-29` moved it off the rail on 19 August and `D-40` put it in the account menu on 20 August, and the `D-45` table in section 3 of this same file said "Responsible play has had no other carrier since `D-40` took it off the rail". **One file, two counts.** **That table row was itself wrong about which decision did what, and is struck in this pass.**

**The three cells of the trust row are three different kinds on purpose:** a way to reach us, a statement about who may be here, a claim about what we accept. They share one row because **a stranger checks all three in one look**, which is what the row is for. **The statement takes the whole row before it takes a column**: two paragraphs in a third of a narrow column became a ribbon eleven lines tall, so one row of three happens only where the middle cell can hold 420px.

### Not inherited: the floating support control

The baseline runs a fixed circular headset button, bottom right, above the footer. **It does not cross, and the reason is `D-22`.** Round 1 ships a bottom navigation bar on mobile, and a floating control anchored bottom right sits on top of it at 360px. A support affordance that covers a navigation destination is worse than no floating affordance. The support route is the button in band 2 and node `0.10`.

---

## 4. State matrix

| Zone | Guest, desktop | Guest, mobile | Account, desktop | Account, mobile |
|---|---|---|---|---|
| **Statistics strip** | Four cells in one row | **Two by two grid**, never a horizontal scroll | Same | Same |
| **Brand and help** | First column: logo, identification, then "Need help?" over the support button. ~~tagline~~ None since `D-136` | First block, full width | Same | Same |
| **Link columns** | ~~Three columns~~ **Five groups in four tracks since `D-44` and `D-45`**, Play, Cases, Company, then Help with Play responsibly stacked under it, beside the brand column, all expanded, the brand art slot last where it fits | Five accordions, **collapsed by default and present in the DOM** | Same | Same |
| **Interlinking block** | Flat list, expanded | One accordion, collapsed by default, present in the DOM | Same | Same |
| **Bottom row** | ~~Compliance line, copyright, payment marks in one row~~ **Two rows as rendered:** the trust row, social slots, the 18+ mark with its statement **and the market line, `D-146`**, then the language switcher over the payment marks; then the fine print, copyright and the coin note. The statement takes a row of its own above the other two cells until the middle cell can hold 420px | Stacked: social slots, the 18+ statement **and the market line**, the language switcher and the marks, then copyright and the coin note | Same | Same |

**No account dimension.** The footer is identical in both account states. Everything in it is public: proof of scale, legal identity, compliance statements, support, and indexed routes. **A footer that changed on login would mean it held something private**, which the rule above forbids.

### Transient states

| State | What the footer does | Why |
|---|---|---|
| **A statistic is unavailable** | The cell states that the figure is unavailable with its last-known timestamp. It never renders a stale number as current, and never renders zero for unknown | Same rule as the two money figures in 0.1. `[?]` is a legal value in this project and a wrong number is not |
| **Geo blocked**, `2.2` | Renders in full, and the market statement carries the cited ground for this visitor's market | `2.2` is a dead end by design. A dead end that also removes the legal identity and the support route is how a person with a legitimate complaint loses the ability to make it |
| **Gate open**, `2.1` | Inert behind the gate layer, not removed | Same rule as 0.1 |
| **Cookie consent pending**, `0.4` | The cookie policy link works before consent is given | A consent dialog that links to a policy the consent gate blocks is circular |
| **Boundary in force**, `6.3` | Unchanged. The responsible play link keeps its place and its label | A boundary is not an error state and the footer does not editorialise about it |
| **404, 500 and 503**, `0.3` | The full footer renders on all three, **statistics strip included**, and on 500 and 503 the two live figures render in the unavailable state of the row above rather than being removed | `0.3` says never a dead end. The footer is what makes that true on an error page: proof the place is real, legal identity, support, and a route back. **On 500 it is the only route out that is certainly not broken by the same failure. The third surface was added 22 August 2026, `D-79`:** this row named 404 and 500 because 503 was not drawn yet, `0.3` had already inherited the same treatment and named the extension in its own file, and a row that stops one short of the set reads as a deliberate exclusion |

---

## 5. SEO and accessibility

**This is the second interlinking plane, and it is the one that carries the long tail.** ~~The rail carries three or four destinations.~~ **The rail carries one destination, Cases, in both states since `D-40`.** The footer carries every indexed node the rail cannot hold, plus the legal set. Together they mean **every indexed page is reachable from every other page in at most two hops.**

**No H1.** A global element is not a page. **`<footer>` with `<nav>` around each link column, each with an accessible name.** ~~Four~~ **Five, since `D-44`,** unnamed navigation landmarks in one region is worse than none.

**The accordions are collapsed for reading, never for existence.** Every link is in the DOM at every width and the accordion toggles visibility. **This is the same rule 0.1 applies to the mobile drawer, and it is stated twice on purpose:** it is the single most common way both patterns are shipped wrong.

- Each accordion header is a `<button>` with `aria-expanded` and `aria-controls`, not a styled `<div>`
- Every target at least **44 by 44 CSS pixels**, matching 0.1's AAA choice. The support button is a real `<a>` styled as a button, not a `<div>` with a click handler
- **The statistics are text, and the figure is not an image.** A number in a graphic cannot be read aloud, cannot be selected, and cannot be checked
- Each statistic pairs its figure with its caption programmatically, so a screen reader never reads "363010503" with no idea what it counts
- **Live figures do not announce themselves.** A counter that increments is not an `aria-live` region: an assistive technology user does not need the number read out every second. It updates silently and is read on demand
- The identification block is text, not an image. A registered address in a graphic satisfies nobody, including Article 5's "easily, directly and permanently accessible"
- Link text is descriptive on its own: "Refund and payments policy", never "read more" or "here"
- The compliance line is not `aria-hidden` and not decorative. It carries the age statement, which is a compliance statement and not ornament

**Indexation of what it points at.** `0.9` and `0.10` are indexed and carry schema. The private nodes are absent entirely.

---

## 6. Adaptive behaviour

**Mobile, base, 360px.** Statistics as a two by two grid, never a horizontal scroll and never a carousel: four numbers a person cannot see at once are four numbers that prove nothing. Then the brand block, full width, with the support button at full width under it. Then ~~three~~ **five** accordions, collapsed. ~~Then the interlinking accordion, collapsed.~~ Then the bottom row stacked ~~, compliance line first, then copyright, then the marks~~ **as the render draws it: social slots, the 18+ statement and the market line, the language switcher over the marks, then copyright and the coin note.**

**Desktop, from 900px.** Statistics as one row of four. Brand column plus ~~three link columns~~ **four link tracks, the last holding Help and Play responsibly, and the brand art slot where the width holds it**. ~~Interlinking block as a flat list below them.~~ **One row from a 600px content column, `D-170`.** Bottom row as ~~one line~~ **the trust row of three cells, then the fine print**.

**The compliance line never becomes an accordion at any width.** The one rule in this node that holds everywhere.

---

## 7. The two nodes this node created

| Node | What it is | Why it is its own node |
|---|---|---|
| **`0.9` Legal and policy pages** | Terms of use, Privacy policy, Cookie policy, Refund and payments policy. Four documents, one template: last updated date, a plain-language summary above the document, the document, the version history | They are one node because they are one template. Four specifications of the same page shape would be three copies. Each keeps its own URL and its own indexation |
| **`0.10` Support and contact** | The contact route Article 5(c) requires, plus the appeal route row `G4` requires, with its published response deadline | Not a policy page. It has a function and a service-level commitment, and `G4` makes the deadline a testable acceptance criterion rather than a promise |

---

## 8. What this node does not decide

| Open item | What is missing | Owner |
|---|---|---|
| ~~**Statistics slots 2 and 4**~~ | ~~Slot 2 recommended: median and p90 withdrawal time, `A4` and `G3`, which needs a yes because the footer is a third surface. Slot 4: online users ships only if it counts humans in real time, otherwise aggregate RTP, which needs its own backlog row~~ | **Closed by the founder, `D-121` then `D-123`:** the strip is the baseline's four, Upgrades in slot 2 and Online now in slot 4, its condition met; the withdrawal cell was drawn and removed |
| **Whether cases opened keeps its route at all** | Added by the global sweep, 12 August 2026. Its reconciliation runs through `D3` and therefore through `D-B`, whether earlier roll history exists in a publishable form. A browsable public round ledger would restore a single auditable total and it is not a backlog row today | Node `0.11`, then the founder |
| The identification block contents | Operating entity, registered address, register and number, VAT number, supervisory authority. Structure fixed, every value unresolved | Founder with counsel, on the same answer as `D-A` |
| Whether a support form satisfies Article 5(c) | The Article asks for an email address by name. The baseline prints none | Counsel |
| The interlinking block contents | ~~The catalogue's category structure~~ **Filled by `D-124` from `3.1`'s sections, `D-65`**; query volumes may reorder or extend it | ~~Node `3.1`, then~~ production for the queries |
| Payment and provider marks | Which providers we run is a contract | Founder |
| The canonical social set | Seven icons on the baseline; which are ours in round 1 is not decided | ~~Founder, before stage 04~~ ~~**Founder, at stage 06, `D-150`: six reserved slots stay until then**~~ **Answered by the founder on 22 October 2026, `D-198`: The baseline's seven, Facebook, X, YouTube, Instagram, TikTok, Telegram, Discord, in its order. Seven slots, drawn with their marks in the rail on the coloured Home; not links until the accounts exist** |

**And what belongs elsewhere.** The text of any legal document: `0.9` specifies the page shape, counsel drafts the documents. Visual treatment: monochrome wireframes only, and column widths, type scale and the treatment of the statistics strip are stage 06 and 07. Microcopy: labels here are structural, stage 05 owns the final strings and syncs them back.

**Updated 23 December 2026, `D-327`:** three counters, Upgrades left while the mode is not launched.
