# Rollout: the estimate, the batches, the contract, the journal

Stage 12, step 2, 22 December 2026 (`D-312`). One text for every builder, so that twenty builders do not make twenty products. Its visible place is the section "Rollout" on `design/overview.html`, which reads this file and holds no copy of it.

## Estimate

The whole product, not only what is left. The column "Node" is the one readable place that ties a screen to its IA node; stage 13 reads it too. The count comes from `wireframes/_nav.js` and `design/_nav.js`.

| Screen | Node (states with a node of their own) | Its spec | Grey page | Flow | Scope | Pages | State |
|---|---|---|---|---|---|---|---|
| System pages | 0.3 | `ia/docs/pages/system.md` | `system.html` | 6 | MVP | 7 | in colour since batch 3, `D-318` |
| Cookie consent | 0.4 | `ia/docs/pages/cookie.md` | `cookie.html` | 6 | MVP | 8 | in colour since batch 3, `D-318` |
| Legal and policy | 0.9 | `ia/docs/pages/legal.md` | `legal.html` | 6 | MVP | 6 | in colour since batch 4, `D-320` |
| Support and contact | 0.10 | `ia/docs/pages/support.md` | `support.html` | 6 | MVP | 10 | in colour since batch 4, `D-320` |
| Home | 1.0 (1.1) | `ia/docs/pages/home.md` | `index.html` | 1 | MVP | 2 | in colour |
| Provably fair | 1.2 (1.3, 1.4) | `ia/docs/pages/provably-fair.md` | `fair.html` | 4 | MVP | 6 | in colour |
| Geo gate | 2.1 (2.2) | `ia/docs/pages/gate.md` | `gate.html` | 1 | MVP | 5 | in colour since batch 3, `D-318` |
| Sign in with Steam | 2.4 (2.5, 2.6) | `ia/docs/pages/signin.md` | `signin-dialog.html` | 1 | MVP | 7 | in colour |
| Case catalogue | 3.1 (3.2) | `ia/docs/pages/catalogue.md` | `catalogue.html` | 1a | MVP | 7 | in colour |
| Case screen | 3.3 (3.5, 3.6, 3.7) | `ia/docs/pages/case.md` | `case.html` | 1 | MVP | 13 | in colour |
| Deposit | 4.1 (4.2, 4.3, 4.4, 4.5) | `ia/docs/pages/deposit.md` | `deposit-dialog.html` | 2 | MVP | 11 | in colour |
| Account and inventory | 5.1 (5.2) | `ia/docs/pages/account.md` | `account.html` | 3 | MVP | 4 | in colour |
| Withdrawal | 5.3 (5.4, 5.5, 5.6, 5.7, 5.8) | `ia/docs/pages/withdrawal.md` | `withdraw.html` | 3 | MVP | 8 | in colour |
| History | 5.9 | `ia/docs/pages/history.md` | `history.html` | 5 | MVP | 16 | in colour since batch 2, `D-316` |
| Profile | 5.10 | `ia/docs/pages/profile.md` | `profile.html` | 5 | MVP | 3 | in colour since batch 1, `D-314` |
| Settings | 5.11 | `ia/docs/pages/settings.md` | `settings.html` | 5 | MVP | 4 | in colour since batch 1, `D-314` |
| Responsible play | 6.1 (6.2, 6.3) | `ia/docs/pages/responsible.md` | `responsible.html` | 2a | MVP | 5 | in colour |
| Public result | 7.1 (7.2) | `ia/docs/pages/public-result.md` | `result.html` | 4 | MVP | 6 | in colour since batch 2, `D-316` |
| Public profile | 7.3 | `ia/docs/pages/public-profile.md` | `player.html` | 5 | MVP | 5 | in colour since batch 1, `D-314` |

- **Screens left:** 0 of 19 (10 before batch 1).
- **Pages left, states included:** 0 of 133 (70 before batch 1).
- **Of them MVP:** all of them, so there is one round.
- **Five grey pages of the Case screen** (the open on one, two and five cases, the outcome of two and of five) are one address in colour that plays when Open is pressed. Played and tied to their addresses at this step.

**Outside the rollout:** 16 `LATER` nodes no wireframe was drawn for: `2.7`, `2.8`, `2.9` (identity) and `8.1` to `8.13`. Stage 13 takes the feature of its exam from this list.

## Batches

| Batch | Screens | Flow | Pages | The pattern it leans on |
|---|---|---|---|---|
| 1, tests the contract | Profile 5.10, Settings 5.11, Public profile 7.3 | 5 | 12 | Page head |
| 2 | History 5.9, Public result 7.1 | 5 and 4 | 22 | Page head; the Data table's ledger and the Proof block meet their first screens |
| 3 | System pages 0.3, Cookie consent 0.4, Geo gate 2.1 | 6 and 1 | 20 | none shared: a message, a layer, a dialog |
| 4 | Legal 0.9, Support 0.10 | 6 | 16 | Page head |
| after the four | Send to Steam and Deposit's money states: backlog rows 6, 11 to 13, 19 to 22, 26, 29 | 3 and 2 | screens already in colour | set when it begins |

A gate stands after every batch. A batch enters `design/_nav.js` right after its gate.

### Before batch 1

A builder may not write css, so whatever has no form stops it. All of this is built first, in `design/system/`, and shown to the founder on one page:

- **15 backlog rows:** 1 to 5, 7 to 10, 14, 15, 18, 23, 27, 31.
- **14 blocks the inventory names as one-offs and the system does not draw:** System page block, Toast, Cookie consent (row 31), Legal document, Support form, Support topics, Ticket card, History filters (row 7), History round row, Messages, Case row link, Owner block, Winner line, Profile strip.
- **3 blocks with no row in the inventory:** the settings group (`wf-cfg`), the daily case panel with its ring (`wf-pf-daily`), the result record (`wf-result`).
- **`design/kit/shell.html`:** its links still point at the grey for screens that are in colour. It is brought level with the screens.

### Canonical data

The only source of figures for a builder. Taken from `wireframes/_nav.js` and checked against the coloured screens.

| What | Value |
|---|---|
| Now | 21 Aug 2026 09:31 |
| The account | `nightjar_cs`, ID `acc-7f3a91c4`, since 12 Jan 2026, `nightjar_cs@example.com` |
| Money | Balance 74.20, items held 140.95, in coins; never summed |
| The coin | 1 coin = $1.00 |
| Deposit bonus | +5.00%, up to 100 coins per 24 hours, no conditions |
| Withdrawal times, published | median 1 h 40 m, nine in ten 6 h 15 m |
| Our answer to an appeal | within 72 hours |
| Cases | Ironbound 12.40, Warsteel 4.90, Coldfront 2.10, Nightfall 31.00 |
| Ironbound | RTP 94.2 %, expected value 11.68 coins |
| Held, six items | AWP Asiimov 66.05, M4A1-S Hyper Beast 29.90, AK-47 Redline 21.40, Desert Eagle Blaze 12.05, USP-S Cortex 7.35, Glock-18 Water Elemental 4.20 |
| The round shared on 7.1 | AK-47 Redline, Field-Tested, StatTrak, Covert, from Ironbound, 18 Aug 2026 14:44, won at 47.30, now 46.85 |
| Rarity, `--item-tier: var(--bg-rarity-N)` | Covert 2, Classified 3, Restricted 4, Mil-Spec 5, Consumer Grade 7 |
| Rolls, seeds, hashes, tickets | `WF_ROLLS` and `ROUNDS` in `wireframes/_nav.js`, copied, never retyped |

A figure that belongs to one state (a ticket number, a version of a document) comes from that state's grey page. If a grey page disagrees with this table, the table wins and the builder reports it.

## The builder's contract

*Sent to every builder word for word. The five values at its end are filled in before each launch.*

You dress finished grey screens in a finished system. You decide nothing and draw nothing new. If something is missing, you stop and say so.

**Read first**

- Your grey pages, `wireframes/<page>.html`: the blocks, their order, every state. Also the functions of `wireframes/_nav.js` your page calls: many blocks are rendered there and are not in the html.
- Your rows in `wireframes/docs/screens.md`, and `wireframes/docs/conventions.md`, sections 1.6, 2 and 4.
- `voice/docs/microcopy.md`: section 1, Global, and the section of your node. **Take the column "Now". Where it says "kept", take the column "String".**
- Your node, `ia/docs/pages/<node>.md`: title, description, H1, the text of block C. A page that is not indexed has no block C.
- Your screen's row in `design/kit/docs/responsive.md`, part B, and in `design/kit/docs/motion.md`, "Screens to moments".
- `design/kit/docs/architecture.md`, "Rules of use", and `design/system/CLAUDE.md`.
- `design/kit/inventory.md`, "The rename map": which class stands for which grey `wf-*`.
- The page `design/kit/<name>.html` of every component and pattern on your screen: when to use it, its constraints, its markup.
- The example screen named below, whole.

**Your file is there before you start.** The parent makes it with the head, the side panel, the rail, header, ticker, footer, bottom bar, the layers and the scripts already in it. You write inside `<main id="screen">` and nowhere else. If the shell looks wrong for your state, report it.

**You write** only the pages named below. **You never write** `design/_nav.js`, `design/system/`, `design/kit/`, `voice/`, `ia/`, `wireframes/`, or another builder's page.

**Forbidden in a screen's file**

- `<style>`, `@media`, `@container`, `transition`, `animation`, `@keyframes`.
- A hex colour, a `px` value, a font name.
- A class the system does not have. A class the component's page shows in its markup is allowed even if no rule reads it.
- The attribute `style`, with one exception: a custom property that the component's page names as its data, such as `--item-tier` or `--case-art`, set to a token or an asset.
- A new script, inline or in a file. Behaviour the system lacks is an order.

**How you build**

- A sample page the founder has accepted (named in the batch's values) wins over the grey page on how blocks are placed. It never wins on words or figures.
- Structure and order from the grey page, look from the system's classes, words from `microcopy.md`, headings and SEO text from the node.
- A pattern is connected, never rebuilt from its parts.
- Width and motion are not yours to decide: the component carries them. A component with no motion is not an invitation to add some.
- A link keeps the person's state: from a signed-in page it goes to the signed-in address of a screen (`index.html?account`, `catalogue-account.html`, `case.html?account`, `responsible.html?account`). Sign out goes where the shell's own goes.
- A link to an anchor uses the anchor of the page in colour; if the grey's name is not there, take the section with the same heading and report it (`fair.html#h2-how` is `fair.html#h2-fixed`).
- A link to another winner's page, `player.html?u=`, stays on the grey.
- A link goes to `design/<page>.html` if that page is in colour or in your batch. Otherwise it goes to `../wireframes/<page>.html`, the same file name, and the parent turns it when the page lands.
- A state's page keeps the grey file's name, exactly.
- One filled act in view at most, except the pairs R1 names; keep a component's own act as its page draws it, and every refusal has its reason beside it.
- Every state, not only the first.
- No em dash. If a source has one, copy the text as it is and report it.

**When something is missing,** a component, a variant, a state, a token, a string: do not draw it, do not take something similar, do not leave a gap. Put that page back as you found it, finish the pages that do not need it, and hand in an order: *what is missing, on which page, in which zone, what the grey shows there*. When the grey page and `microcopy.md` or the node say different things, that is a question, not a choice.

**Before you hand in,** search your own files for everything under "Forbidden" and for classes that are not in `design/system/`. The browser, 360px, both themes and the critique are the parent's.

**You hand in**

1. The files you made.
2. The roll call: pages asked, pages done, pages stopped.
3. Orders on the system.
4. **Every question you had to ask, or answered yourself by guessing.** A silent guess costs more than a question.
5. Strings you did not find.

**The five values**

1. The pages and their states, and for each whether it is seen signed in or by a guest.
2. The node of each screen and its file.
3. The canonical data: the table above, word for word.
4. The example screen: `design/fair.html`, one for the whole stage.
5. The language: `lang="en"`.

### Values for batch 1

| Screen | Node | Pages | Seen by |
|---|---|---|---|
| Profile | 5.10, `ia/docs/pages/profile.md` | `profile.html`, `profile-quiet.html`, `profile-steam-down.html` | signed in |
| Settings | 5.11, `ia/docs/pages/settings.md` | `settings.html`, `settings-no-trade.html`, `settings-refused.html`, `settings-no-steam.html` | signed in |
| Public profile | 7.3, `ia/docs/pages/public-profile.md` | `player.html`, `player-empty.html`, `player-gone.html` | a guest |
| Public profile | 7.3 | `player-owner.html`, `player-hidden.html` | signed in |

**What was drawn for these screens** (`D-313`): the settings groups, the daily case, the messages, the public head, the owner's line, each live with its markup on `design/kit/batch-1.html`; their css and the notes at its head in `design/system/screens/profile.css`, `settings.css`, `player.css`; the hooks at the head of `design/system/js/profile.js` and `settings.js`, which the parent has already linked. That page is a sample of forms: where its words or figures differ from the grey page and `microcopy.md`, those two win.

One builder takes Profile and Settings, a second takes Public profile. One batch, two readers of the contract: what both misread is the contract's fault.

### Values for batch 2

| Screen | Node | Pages | Seen by |
|---|---|---|---|
| History, rounds | 5.9, `ia/docs/pages/history.md` | `history.html`, `history-empty.html`, `history-mismatch.html`, `history-no-seed.html`, `history-unfinished.html` | signed in |
| History, items and ledgers | 5.9 | `history-items.html`, `history-items-empty.html`, `history-deposits.html`, `history-deposits-empty.html`, `history-deposits-blocked.html`, `history-withdrawals.html`, `history-withdrawals-empty.html`, `history-withdrawals-overdue.html`, `history-withdrawals-restricted.html`, `history-cashout.html`, `history-cashout-empty.html` | signed in |
| Public result | 7.1, `ia/docs/pages/public-result.md` | `result.html`, `result-checked.html`, `result-gone.html`, `result-mismatched.html`, `result-noproof.html` | a guest |
| Public result | 7.1 | `result-owner.html` | signed in |

**What was drawn for these screens** (`D-315`): the filters and the round row in `design/system/screens/history.css`; the prize, the line of the case and of the winner, the owner's acts in `screens/result.css`; the hooks at the head of `design/system/js/history.js` and `result.js`. All live with their markup on `design/kit/batch-2.html`, a sample of forms: the grey page and `microcopy.md` win on words and figures.

**Links of this batch.** The coloured result page draws one round, AK-47 Redline StatTrak from Ironbound (`4f2a91c7`, the grey's key `ak`): its "Public page" goes to `result.html`. Every other round goes to `../wireframes/result.html?round=<key>`, the grey's own key. "Check it" goes to `fair-prefilled.html?round=<key>` in colour, without the query for `ak`. Ironbound goes to `case.html?account` (a guest: `case.html`), the other three cases to `../wireframes/case.html?case=<name>`. Two rows are Ironbound: only the AK is `ak`.

**Filled acts.** On Public result the proof's own act is the filled one, "Check a round" on the gone page, beside a guest's header Sign in: R1, exception (b). On the owner's page Copy the link is a ghost.

Three builders: the rounds and the items of History (7 pages), its ledgers (9), Public result (6).

### Values for batch 3

| Screen | Node | Pages | Seen by |
|---|---|---|---|
| System pages | 0.3, `ia/docs/pages/system.md` | `system.html`, `system-404-internal.html`, `system-404-retired.html`, `system-500.html`, `system-500-noshell.html`, `system-503-planned.html`, `system-503-unplanned.html` | signed in |
| Cookie consent | 0.4, `ia/docs/pages/cookie.md` | `cookie.html`, `cookie-manage.html`, `cookie-accepted.html`, `cookie-rejected.html`, `cookie-partial.html`, `cookie-changed.html`, `cookie-expired.html`, `cookie-nostore.html` | a guest |
| Geo gate | 2.1, `ia/docs/pages/gate.md` | `gate.html`, `gate-staged.html`, `gate-blocked.html`, `gate-notlaunched.html`, `gate-unavailable.html` | a guest |

**What was drawn for these screens** (`D-317`): the failure card `.sys` in `design/system/screens/system.css`; the header's and the footer's figure that cannot be read; the component Cookie consent; the Dialog's wait and cap. All live on `design/kit/batch-3.html`.

**Cookie consent has no builder.** Its eight pages are Home with one word on the body, `data-cookie`, and `kit.js` draws the rest: the parent makes them. **Geo gate** is the case screen with its layer open: the parent makes the five pages, and puts the check before Sign in on `case.html`, `case-degraded.html` and `case-nocounter.html`, as the grey does. **System pages** go to one builder; `system-500-noshell.html` has no Rail, Header or Bottom bar, and keeps the Footer as the grey does.

### Values for batch 4

| Screen | Node | Pages | Seen by |
|---|---|---|---|
| Legal and policy | 0.9, `ia/docs/pages/legal.md` | `legal.html`, `legal-refund.html`, `legal-superseded.html`, `legal-unpublished.html`; `legal-changed.html` | a guest, and signed in with `?account`; the last one signed in only. The grey `legal-guest.html` is `legal.html`, its other face is `legal.html?account`, as on Responsible play |
| Support and contact | 0.10, `ia/docs/pages/support.md` | `support.html`, `support-appeal.html`, `support-submitted.html`, `support-waiting.html`, `support-answered.html`, `support-deadline.html`, `support-refused.html`, `support-upheld.html`, `support-nodispute.html`, `support-notfound.html` | `support.html`, `support-submitted.html` and `support-notfound.html`: a guest, and signed in with `?account`; the others signed in only |

**What was drawn for these screens** (`D-319`): `design/system/screens/legal.css` and `support.css`, the component File picker, the Field's roomy label. All live on `design/kit/batch-4.html`; a builder copies the markup from there. **An email filled in from the account** carries `data-mine`: `support.js` empties it for a guest. **A link inside `<main>`** is written with no `?account`: `kit.js` adds it for a person who is signed in. **Scripts:** `legal.js` reads `data-legal`, which the parent puts on `<main>`; `support.js` reads `data-support` on `.sup`, or on the appeal's `.sup-form`. `support-submitted.html` loads `fair.js` before `support.js`: the round of a reported proof comes from there.

### Where this contract departs from the course's text, and why

- **The parent makes the shell, not the builder.** The shell stands on 52 pages and already differs between them in small ways; a builder who copies it adds one more version.
- **The font link stays in the head.** `design/system/base.css` leaves loading the font to each page.
- **The one exception for `style`** is the system's own: nine custom properties carry data on the screens today.
- **A link to a page not yet in colour goes to the grey.** The batches are published one by one, and a dead link on a live page is worse than a grey one. No such link to a screen of round 1 is left at step 6.

## Acceptance, by the parent

On every page: the searches of "Forbidden"; the words against `microcopy.md`; the rules of use by name; every state in the browser; a measured 360 (`clientWidth` 360, no sideways scroll) and 1440; Chromium and WebKit; the dark theme as the product, the light one as the stress test; `design/kit/tools/less-motion.js`; `/impeccable critique`. Then two roll calls by number: screens, and components that met their first screen in this batch.

## Journal of additions

What the system gained during the rollout, and why the inventory of stage 07 did not see it. The last column is worth more than the component.

| # | What was added | Ordered by | Level | Why the inventory did not see it |
|---|---|---|---|---|
| 1 | Acts row | backlog 14 | atom | it counted what buttons are, not what stands them side by side; every organism carried its own row |
| 2 | Figure group | backlog 15 | molecule | the grey's `wf-figs` was read as Figures; the rule between two of them was nobody's |
| 3 | Settings group | Settings | one screen | its rows were counted as Fields, their group and the saved form were not |
| 4 | Daily case, now | Profile | one screen | read as the Daily ladder, which shows tiers and not what is open now |
| 5 | Messages, player head, owner's line | Profile, Public profile | one screen | seen, and left undrawn as one-offs of grey screens |
| 6 | The glyph `mail` | Profile, Settings | icon | the grey draws no icon on these heads |
| 7 | The tabs open on the current one | Profile, Settings | behaviour, `kit.js` | My items, the first tab, was the only account page in colour |
| 8 | Avatar, unreadable | `profile-steam-down.html`, stopped by the builder | variant of an atom | the grey drew an empty slot, and the count read it as the picture |
| 9 | The Account head keeps its money on one line from an 830px column | `player-owner.html` at 1440 | rule of an organism | the plain form had been measured alone, not on a screen |
| 10 | A language that is not live leaves English chosen | Settings | behaviour, `settings.js` | the rail's list has the same answer and nobody wrote it down |
| 11 | Button, one key that stays pressed | backlog 7 | variant of an atom | the grey's toggle was counted as a Button, its pressed face was not |
| 12 | The round row and its filters | History | one screen | seen, and left undrawn as one-offs of grey screens |
| 13 | The prize, the line of the case and the winner, the owner's acts | Public result | one screen | the last three were seen; the prize was read as the Outcome card, which carries the acts of a player |
| 14 | A list opens on a page with no rail | the stand's own page | behaviour, `kit.js` | every coloured screen has the rail, so nobody met it |
| 15 | Hidden H1 of Public result, `.result__sr` | five result pages, stopped by the builder | one screen | the sample page has no H1 of its own, so nobody saw it was missing |
| 16 | A page drawn signed in keeps the person signed in on every link | `result-owner.html` | behaviour, `kit.js` | the rule read the address only, and these pages have no query |
| 17 | Seven more rounds in the verifier | History's Check it | data, `fair.js` | only the case screen's rounds led there |
| 18 | Cookie consent | backlog 31 | organism | read as a one-off of its node; the Footer's button on every page was never followed to what it opens |
| 19 | The Dialog's wait and cap | backlog 27, Geo gate | two parts of the Dialog | the gate was counted as a Dialog and its two states of its own were not listed |
| 20 | A figure that cannot be read, in the Header and in the Footer | the failure pages | a form of each | the Figure had the form, the two places that shrink it did not |
| 21 | The failure card, `.sys` | System pages | one screen | in the inventory as a one-off |
| 22 | The shell without its carriers, `.shell--bare` | `system-500-noshell.html` | one modifier in `layout.css` | every other page has the shell whole |
| 23 | File picker | backlog 1 and 2, the appeal | molecule | in the inventory with no form: no coloured screen asked for it |
| 24 | The roomy label of a stacked Field | backlog 3, Support | a size | the same |
| 25 | Legal's and Support's own blocks, `legal.css` and `support.css` | backlog 4 and both nodes | one screen each | in the inventory as one-offs |
| 26 | A notice's act may take two lines on a phone | the refused appeal | one rule of the Status notice | every act before it was short |
| 27 | Wear scale, Copy card, Copy picker, Settlement | backlog 6, 11 to 13, 19 to 22, Send to Steam | an atom, two molecules, an organism by `inventory.md` | the grey drew them as tables, so they were counted as a Data table |
| 28 | Page title | the third census | atom | six heads each wrote their own type, so it was counted six times as a part of something else |
| 29 | Every case, round and winner by its address, `samples.js` | the links into `wireframes/` | data and behaviour | the coloured screens drew one sample each, and nobody pressed another case |
| 30 | The Consumer Grade rung on Published against observed and on the ruler | Warsteel | a rung of two ladders | Ironbound holds no item of that rarity |

## Questions of the builders

Stage 13 takes this section as the first half of its onboarding gaps.

| # | Question or guess | Page | Batch | Which document should have answered | Answer |
|---|---|---|---|---|---|
| 1 | The sample and the grey place the blocks differently: which wins? | Settings, Profile | 1 | the contract | the accepted sample, on placing only; Profile's order on a phone went back to the grey's |
| 2 | Two filled acts: Add funds in the head and the page's own | Profile, Settings | 1 | R1 | named as exception (d) |
| 3 | No block C in the node | Public profile | 1 | the contract | a page that is not indexed has none |
| 4 | Which address keeps a person signed in? | all | 1 | the contract | written into the contract |
| 5 | Which rung is which rarity? | Public profile | 1 | canonical data | a row in the table |
| 6 | An anchor the coloured page does not have | Public profile | 1 | the contract | the same section under its own anchor |
| 7 | A class in the documented markup with no rule | all account pages | 1 | the contract | allowed |
| 8 | A visible H1 on the account pages: the grey has one, the head does not | Profile, Settings | 1 | `account-head.html` | hidden, as on My items |
| 9 | Two cards across at 360 in the node and the width audit, one in the system | Public profile | 1 | `responsive.md`, node 7.3 | one, the founder's pick `D-232` |
| 10 | Other winners' pages | Public profile | 1 | none | closed by `D-325`: `player.html?u=` |
| 11 | The filled act on a page that is not there | `player-gone.html` | 1 | `empty-state.html`, R1 | none filled: a guest's Sign in is already filled |
| 12 | The deposit layer does not follow a saved country (`D-143`) | Settings | 1 | none | closed by `D-324`: Save country keeps it, Add funds reads it, and the other way round |
| 13 | A hidden H1 where the page has no head: which class? | Public result | 2 | the contract | the parent draws one before the launch, or names it |
| 14 | An empty state's act beside the head's filled Add funds | History, 5 pages | 2 | R1, `empty-state.html` | a ghost, as the grey's plain button; two builders answered it differently |
| 15 | A form a coloured screen already gave to the same words | `history-withdrawals-restricted.html` | 2 | the contract | the same form: the text to copy is a Copyable value |
| 16 | The shell of a state with a boundary | `history-deposits-blocked.html` | 2 | the contract, "report it" | the parent's miss: `boundary: true` of the grey decides the header |
| 17 | A bare `12.90` in Cash out | `history-cashout.html` | 2 | node 5.9 against glossary C11 | coins, as the node says and the other ledgers show |
| 18 | "Everything you have already sent to Steam is below" over a row that was never sent | `history-withdrawals-restricted.html` | 2 | `microcopy.md` 5.9-105 | open, for the critique of step 7 |
| 19 | The same Glock's proof unreadable on one page and checkable on two | History | 2 | the grey | each page as its grey: a proof can be out of reach for a minute |
| 20 | Rounds opened in this visit are not added to History | History | 2 | none | backlog 32: the coloured screens keep no money or rounds between pages |
| 21 | No unfurl picture for a shared result | Public result | 2 | node 7.1, block A | title, description and type are in; the picture has no artwork yet, for stage 13 |
| 22 | The planned 503 comes back at 03:20 in the node and at 10:11 on the grey page | `system-503-planned.html` | 3 | node 0.3, "Samples" | 10:11: the grey, `microcopy.md` and the data's own 09:31 agree; the node's line is stale |
| 23 | A page without its Rail and Header: what holds its column? | `system-500-noshell.html` | 3 | the parent, before the launch | `.shell--bare` in `layout.css` |
| 24 | Node 0.9 asks for "This document has changed N times" above the version history; the grey and `microcopy.md` have no such line | the four documents | 1 | node 0.9, block C | left out, as on the grey; for the critique at step 7 |
| 25 | The appeal needs no account by its node, but the grey draws it signed in | `support-appeal.html` | 1 | node 0.10 | open to a guest, with an empty address; signed in with `?account` |
| 26 | "Your tickets" is for an account by the node; the grey draws it for everyone | `support.html` | 1 | node 0.10, section 7 | the node: a guest does not see it |
| 27 | Where the page's title stands on a ticket and an answer: the sample drew the blocks alone | Support's states | 2 | the parent's stand | the head of Support with no lead |
| 28 | `[hidden]` does not hide a Button | `legal-unpublished.html` | 3 | `base.css` | closed by `D-324`: one rule in `base.css` for all |

## Known before the start

- **Three cases have no coloured page.** Warsteel, Coldfront and Nightfall are linked from the feed to `wireframes/case.html?case=`, because `design/case.html` draws Ironbound alone. Closed at step 6, `D-325`: `design/case.html?case=` answers for every case.
- **The width audit counts fewer pages than the grey holds** for 2.1 (3 against 5) and 7.1 (5 against 6). Its ruling is per screen, so nothing changes for a builder.

## Step 7: the critique, corrected

`D-326`. Ten answers and twenty-five corrections, each with its status in `critique.md`, "Stage 12, step 7", and on `design/kit/critique-12.html`. What a builder must know: a page's first element is the skip link of `design/kit/shell.html`; the figures of a case and a round come from `design/system/js/samples.js` alone, and `design/kit/tools/samples-check.js` recounts them; the cookie and gate pages are copies of Home and the case screen and take every change with them.

`D-327`. The audit of everything before the close: eleven answers and twenty-five corrections, statuses in `critique.md`, "Stage 12, before the close", and on `design/kit/audit-12.html`. What a builder must know: a case's risk is counted from its table, never typed; every date carries its year; wear stands without brackets; a price is gold with the coin; the limits are read from `window.KitLimits`.

## The stage contract, line by line

What the stage promised, not its defects. Read against the pack's gates and its "ready when" list on 23 December 2026.

| Contract | Answer | Proof or reason |
|---|---|---|
| The estimate in numbers before any building | done | 19 screens, 133 pages, 70 of them left; 16 nodes with no grey page listed apart |
| Three debts closed before the builders start | not done in full | each batch's rows were closed before that batch, not all before the first: 15 before their batches, 11 after the four |
| Batches by flow, canonical data named once | done | four batches; one table in this file |
| The contract in a file, five values put in by the parent | done | sections above |
| One screen, one builder | skipped on purpose | a builder took two small screens or one; History's 16 pages went to two; the parent built the cookie and gate pages, copies of Home and the case screen |
| No half built file left behind | done | the two builders that stopped ordered the missing part; the pages were finished once the system had it |
| The first batch tests the contract | done | eight lines of its wording corrected after batch 1 |
| No @media, motion, style block in a screen file | done | 0 of 122 files, searched at the close |
| No style attribute | skipped on purpose | nine custom properties carry data, named in the contract |
| No class outside the system, no value past a token | done | the only hex is inside one inline icon, the named exception |
| Every new component by the five steps | done | nine: css, page, record, inventory row, import in its level |
| The journal says why the inventory missed it | done | 30 rows |
| Every screen accepted as new work, all states, 360 measured | done | 132 addresses at six widths in Chromium, three in WebKit |
| Both themes | not done in full | contrast was measured on samples, not every page; the light theme, a test and not a product, keeps one tab at 4.03 |
| /impeccable critique on every batch | not done in full | it ran once, over the whole product at step 7, and not after each batch |
| Roll call by number on every round | done | 12, 22, 20 and 16; 19 of 19 screens |
| The third census, no control without a form | done | census.md |
| Classes no one wears are decided | done | ten deleted, two kept as states |
| The coverage map walked by a tool | done | 19 screens, 132 records, 132 opened, 220 more addresses opened |
| A state page is not indexed | done | three pages of the case screen lacked it, found and corrected at the close |
| No link into wireframes/, the folder untouched | done | 0 links; git shows no change |
| The builders' questions collected | done | 28, for stage 13 |
| Two instruments, checked before a correction | done | Codex and three readers, twice; six and three groups withdrawn |
| No stage marked done without a page | done | the root registry searched |
| A real iPhone, Firefox, a screen reader | not done | never opened in this stage |
| The stage closed by the ritual | done | D-328 |
