# Node 5.11. Settings

## As it is now

30 December 2026. The account's switches, trade URL and linked accounts. No parent: a founder decision (`D-36`). The trade URL serves Send to Steam (`B8-2`, `B8-3`), the email for a late withdrawal `B8-2` (`D-354`).

### Address and search

| What | Value |
|---|---|
| Address | `/settings`, signed in; no state has its own |
| Index | `noindex, follow` on every state |
| Title | Settings \| CS2 Clutch |
| Description | None |
| H1 | Settings, read out and not drawn |
| Breadcrumb and schema | Home, My account, Settings; no schema |

### What stands on the screen

The account head and the four tabs, as on `5.10`, Profile. Then four groups, in one column, or two on a wide screen.

1. **General:** Steam trade URL, with where to get it, Save trade URL and the date of the last change; Username, from the sign in account and not editable; Country with Save country; Language; Sound.
2. **Security:** Your limits with Set limits; Public profile; Make me anonymous; Sign out.
3. **Linked accounts:** Steam, Discord, X and Google, each Linked or Not linked. Only Steam has an act, Link Steam, while it is not linked.
4. **Notifications:** the switch for promotions with Read your messages; messages about the person's own account, always on; Email, optional, with Save email; Confirmations, which says when a press is asked twice.

The countries offered, Ukraine and Poland, are samples. So are the live drops, which hold no round of this account.

### Acts

Steps: `handoff/docs/behaviour.md`, Flow 5, 5.7.

| Act | What it does | When it refuses |
|---|---|---|
| Save trade URL, or Enter | Saves and moves the date. After a refused Send it adds Back to the items you chose (`D-342`). The button lights after a change | Empty; not Steam's trade offer address; no partner number; no token. The line names all that is missing |
| Save country | Saves it, for Add funds too, and says Saved with the date | Never |
| Language | Lists nine; English is live | The other eight leave English chosen, and the line beside answers |
| Sound | One setting with the rail's | Never |
| Public profile | Off: a stranger gets the page that is not available, the owner the hidden view | While Make me anonymous is on: it stays off and the line says why (`D-366`) |
| Make me anonymous | Shows Anonymous for the name in live drops, Best drops and public results, without the profile link. The owner still sees the name. It switches the public profile off too, and the choice made there comes back with the name (`D-366`) | Never |
| Link Steam, with no Steam linked | Opens Steam and comes back; what is still missing is the trade URL (`D-366`) | Steam does not answer: it says so, and that it is on Steam's side |
| Promotions | Off: Profile lists none | Never |
| Save email, or Enter | Saves the address; an emptied field removes a saved one | Nothing saved and nothing typed; not a whole address |
| Set limits; Sign out | Responsible play; Home as a guest | Never |

A switch acts at once. Sound, Public profile and Make me anonymous say in words what they now do.

### States

| State | What is particular | Page |
|---|---|---|
| Everything set | The saved trade URL and Steam linked | `settings.html` |
| No trade URL | Never set, and a notice: nothing can be sent to Steam, everything else works | `settings-no-trade.html` |
| Trade URL refused | The field is marked; the line under it says what is missing | `settings-refused.html` |
| No Steam account | The head says none is linked. No trade URL field: a notice, Go to My items and Link Steam. The sample signs in with Google | `settings-no-steam.html` |

### Ways in and out

- **In:** the Account menu; the account tabs; the Steam account in the account head; the Steam state on My items; Check your settings on the case screen; Profile; the owner's views of the public profile; a Send to Steam refused for want of a trade URL.
- **Out:** Responsible play, the public profile, the messages in Profile, Steam's page for the trade URL, Home by Sign out, My items, Send to Steam.

### Rules it keeps

- **Nothing typed is saved without a press.**
- **The country opens and closes nothing.** Where a person is at sign in decides what is open (`D-348`); the ways to pay are the same for every country (`D-364`).
- **Messages about the person's own account cannot be switched off.**
- **No switch removes a confirmation before money moves.**
- **The email is for one letter,** about a late withdrawal. Without one here, the address given for a receipt or to Support is used (`D-354`).

### Open

- **May a receipt address serve for the letter, and is an address confirmed first:** `handoff/docs/behaviour.md`, row 22. The prototype sends nothing.
- **May a linked Steam open a Google account:** row 23. **A Steam account already linked to another account:** no answer is drawn; the engineer and the founder.
- **The country and the check:** a lawyer reads it before release, row 17.

---

**Below is the record, to 30 December 2026.** It is not edited any more. Where it differs from the block above, the block is right.

**Type:** page. **Group:** `account`. **Scope:** MVP. **Cluster:** 5, take out what I earned.

**Purpose.** Hold the one thing a person has to set about their own account that is not held anywhere else on the map, and say plainly where everything else lives. **In round 1 that is one field: the Steam trade URL, without which the exit does not work.**

**Jobs served.** None directly. **Parent class: none in the three legal classes, and the cell is printed rather than filled.** `5.11` arrived on the map by founder decision `D-36` of 20 August 2026, together with `5.10`, so that the account menu could carry live rows instead of dead ones. That is a legitimate reason and it is not a barrier code, a job or a named compliance constraint.

**But the one block it holds does have a parent, and that is the difference between this node and `5.10`.** The Steam trade URL is not a new capability: it is the precondition of a capability that already has one. Withdrawal to Steam is round 1, rows `G1` and `G5` at `cjm-to-be.md`, on barriers `B8-2` and `B8-3`. **An orphan may not grow, `D-78`, and this is not growth: it is a field a live row already requires and no node holds.**

**Entered from:** the account menu on `0.1`, row 5 of seven. Also from `5.3` when the exit cannot proceed, section 3.

**Transitions:** `5.3` withdrawal, `6.1` responsible play, `0.10` support.

**Baseline row, `5.11`.** The rule in `CLAUDE.md`: every node carries one baseline row, what the live product does, what we keep, what we change and why.

| What the live product does | What we keep | What we change, and why |
|---|---|---|
| A two column settings tab with **twenty rows** in four groups: `GENERAL` five, `SECURITY` three, `LINKED PROFILES` four, `NOTIFICATIONS` eight. Founder captures of 18 August 2026, `baseline-account.md` section 7, and of 22 August 2026, `research/screens/baseline-account/acct_settings_top_22aug.png` and `acct_settings_linked_22aug.png`. | **One row: the Steam trade URL**, with its helper line, because the exit needs it and nothing else on the map holds it. | ~~**Nineteen of twenty do not survive, and almost none of them for a reason about settings.** Eleven configure modes that are `LATER` or channels that have no backlog row at all. Five already live somewhere else on our map and would be second homes. Two are refused on a rule. One is `[?]` and belongs to the founder.~~ **As first derived. Today, `D-150`: fifteen of the twenty are on the page, five are `LATER`, and none is refused whole; section 1's current table gives every row.** **Section 1 gives the verdict on every row with its reason, because a settings page that quietly drops nineteen rows is a settings page nobody can audit against its own baseline.** **Since `D-86`, `D-89`, `D-93` and `D-124` the page renders four groups and sixteen rows**, the baseline's shape, and section 1 is the record of the first derivation |


## Amended 24 December 2026 by `D-354`. An optional address for one letter

**Why.** A late withdrawal is told by e-mail (`D-331`), and Sign in with Steam gives us no address.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Channel switches in `NOTIFICATIONS`, behind a login | The group and its rows | **One optional field, Email, for the letter about a late withdrawal and nothing else.** Its parent is `B8-2`, a wait nobody owns. Emptying it removes the address. A lawyer reads this before release |

---

## Amended 24 December 2026 by `D-350`. The switches do what they say

**Why.** Public profile and the promotions switch changed their own words and nothing else.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Switches behind a login | Both switches, the trade URL and its Save | **Public profile decides which page answers: off, a stranger gets the page that says there is none, and the owner the hidden one.** Promotions off empties the Promo tab. The trade URL stands first, before a name that cannot be changed, and Save lights up only after a change |

---

## Amended 24 December 2026 by `D-348`. The country says what it decides

**Why.** `D-333` settled which country counts and no text said it.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| `Your Selected Country`, the whole market control | The selector and its Save | **The line under it says that it sets the payment methods, and that what is open is decided by where the person is at sign in.** A lawyer reads this before release |

---

## Amended 24 December 2026 by `D-343`. Make me anonymous does what it says

**Why.** The switch of `D-124` moved its own line and nothing else.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| `Make me Anonymous`, `OFF` / `ON` | The switch, off by default | **Its choice is kept and read by the best drops and the public result.** The public profile keeps a switch of its own |

---

## Amended 4 October 2026 by `D-158`. Stale lines struck in place

**Why.** Round 16 of the critique, step 6, found lines in this node that later decisions had reversed and nobody had struck, read by a Claude subagent in Codex's place. They are struck in place, each followed by the line that replaces it and the decision behind it.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| As in the node's own baseline row | Everything the node decided | "0.13 has no row" is struck, D-150 |

---

## Amended 4 October 2026 by `D-157`. With no Steam account linked, the band says so

**Why.** Round 16 found the no-Steam state's account band naming nightjar_cs as the linked Steam account.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Settings with a linked Steam account | The band naming the linked account, `D-150` | **On the no-Steam state the band reads "No Steam account linked"**, as a missing value, linking to the field |

---

## Amended 3 October 2026 by `D-145`. The node catches up with its render

**Why.** Round 15 of the critique found this node describing pages that rounds 13 and 14 had redrawn. The founder approved on 3 October 2026 that the nodes catch up with the render, where the render carries the later decisions; stale lines are struck in place with the decision that replaced them.

**What changed.** The baseline shots point at the real files; the sample values are marked; the public page row prints both exclusions; the meta is noindex, follow with a self canonical.

---

## Amended 2 October 2026 by `D-143`. The confirmation the row promises exists

**Why.** Round 15 of the critique found the Confirmations row promising that selling back always asks first while every sale went through on the first press.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| Confirmation switches | No switch, section 4.2 | **Every sale now asks**: the first press turns the control into its question, the second sells. Sending to Steam and cashing out confirm on their review screens. **The country saved here is the one the deposit lists methods for** |

**Samples, `D-124`, marked here:** the saved trade URL, `https://steamcommunity.com/tradeoffer/new/?partner=104518222&token=xJ2n-Qf7`; "Last changed 14 Aug 2026" under it; and "Last changed 11 Aug 2026" under where you live.

---

## Amended 29 September 2026 by `D-137`. Where you live lists only markets we could open, and saves

**Why.** Round 14 of the critique found Germany in a list headed "markets we operate in", which `markets.md` blocks, and a Save with no handler on a compliance control.

**Baseline row for this amendment.**

| The live product, `acct_settings_linked_22aug.png` | What we keep | What we change, and why |
|---|---|---|
| A country selector | **The selector** | **Ukraine and Poland, samples by `D-124`**; Germany left, it is Blocked in `markets.md`. Save answers and moves the date |
| LINKED PROFILES with a link button per provider | **The rows** | **No link control in round 1.** Sign in offers Google, Discord and X to enter; linking a second provider to an account is not in round 1, so the rows state which one is connected. Named here, `D-130` had called the group unchanged |
| Notification rows | The rows | "Always on" where the row read "No switch"; the sign out row loses its sentence |

---

## Amended 27 September 2026 by `D-130`. 5.11 Settings stops explaining itself

**Why.** The baseline distance round, `wireframes/docs/critique.md` section 13, compared against `acct_settings_full.png`. What left the screen is kept in this node, not deleted, and every sample value is marked as one here.

**Baseline row for this amendment.**

| The live product | What we keep | What we change, and why |
|---|---|---|
| GENERAL, SECURITY, LINKED PROFILES, NOTIFICATIONS | **The four groups** | Unchanged |
| "Make me Anonymous", a toggle | **A working toggle** | It was a refusal in 55 words. **Founder decision of 27 September 2026, `D-124`.** Its value line says what it moves: your name in live drops and on shared results. The public profile switch above stays a different subject |
| Short helper lines | **Their length** | Username "From Steam", trade URL "Steam needs this link to send you skins", country one clause |
| Switches for battles, gunfights, upgrades, giveaways, partner games | Nothing | **Six "not switchable yet" rows go**: switches for modes that do not exist are the dead item defect. The two principle rows and cash out are one row, "Confirmations", after `D-118` made cash out round 1 and the old row still said money never leaves as money |
| No route list |  | "Things people look for here" goes |

---

## 0.4 Amended 23 August 2026 by `D-86`, and the sharpest refusal on this page is reversed with its reason corrected

**The founder answered section 1.4 in one sentence: the declaration is our lever, and a false one is a ban.** That is not a smaller version of the objection, it is a different reading of what the control is.

| What changed | Why |
|---|---|
| **The country control comes back**, as a statement rather than as the geo control | Section 1.4 refused it because a self-declared country a person can change is the geo control handed to the person being controlled. **That is still true and it is not what the control is for.** `D-23` decides access and nothing else does. The declaration adds a statement with the person's name on it, which turns a false one into a breach of terms and a ground for closing the account |
| **The selector offers launched markets only** | If it can name a market with no row, the declaration opens access and section 1.4's objection returns intact. Declaring one we have not opened lands on `2.1`'s `not launched` |
| **The account holds one answer and `4.1` reads this one** | `baseline-account.md` 5b.6 walked two self-declared countries in one live account that disagree. **With a ban on the other end of a false declaration, a product with two answers bans people over its own contradiction** |
| **The ban owes a named ground, and `0.10` renders it** | `B8-3` is three accounts banned with no explanation. "The country you declared does not match where you are" has to appear in the appeal form's quoted-back field, **or this is the barrier we are designing against with our own name on it** |
| **Two columns from 1000**, the account on the left and what the product may send on the right | The split is by who acts, not by topic |
| **One live switch in Notifications**, and its parent is the marketing channel itself | Six of the baseline's eight are over `LATER` capabilities. The two with live subjects are the confirmations before selling and withdrawing, **still refused on design principle 3**. A channel that sends promotional messages owes a way to stop them, which is `0.4`'s own finding |
| **System messages take no switch and the row says why** | The cookie node's strictly necessary row a second time: a disabled control is theatre. **A person cannot opt out of being told what happened to their own money** |
| **Linked profiles is a statement, not four controls** | Linking a second provider to one account has no row in `cjm-to-be.md` and no node on the map, so three of the four rows would be controls over nothing |
| **The trade URL field is a `textarea`** | Section 1 promises the saved value "wraps rather than truncating" and an `<input>` cannot wrap. At 360 it hid 46% of the URL and the hidden half was the partner and token pair, **the only part worth comparing against what Steam shows** |

---

## 0.5 Amended again, 23 August 2026, by `D-89`. A block per section, and the refusals move into the section they belong to

**The founder asked for the live product's shape in as many words: a block per section, an icon beside the section name, and every option that section holds inside it, the social providers and the one the account signed in through included.**

### What changes, and what does not

**The rule does not change and it is the one that matters: a row whose subject does not exist carries no control at all, never a greyed one.** A control that cannot move is a picture of a control, and the cookie node's strictly necessary row settled that for the whole project.

**What changes is where the absence is stated.** `D-81` refused nineteen of the baseline's twenty rows and `D-86` collected them in one block at the end of the page. **That block is where a reader stops reading.** Every refused row now takes row position inside its own section with its reason on it, **so you meet the absence where you went looking for the control.**

| Block | What is live | What is present as an absence |
|---|---|---|
| **General** | Where you live, the Steam trade URL, language, sound | **Username**, because it comes from Steam and a name that can drift from Steam is two names for one person |
| **Security** | Take a break, which routes to `6.1`, and sign out | ~~**Make me anonymous**, because turning it on rewrites what `0.8` and `7.1` render and `D-69` is open: a switch here would settle two questions by being pressed~~ **Live since `D-124`**, a working switch, off by default |
| **Linked profiles** | Which provider carried you in | **The other three**, because linking a second provider to one account has no row in `cjm-to-be.md` and no node on the map |
| **Notifications** | The marketing channel | ~~**Six over `LATER` capabilities**, and~~ **the six went with `D-130`, dead items a carrier may not hold;** **two whose subject is live and whose refusal is a principle**, one "Confirmations" row since `D-130`: a switch that removes the confirmation before value leaves the account removes a risk moment, and it is set once in a calm minute and met months later at the worst one |

**The icon is a slot and that is not a placeholder.** This stage draws no icons and **the room one takes is a layout fact decided here**, so the slot is drawn at its size and stage 06 puts something in it.

---

## 0.6 Amended again, 24 August 2026, by `D-93`. One row of the twenty gains a live switch, and the row under it keeps its absence with one ground gone

**Founder decision, 24 August 2026.** Security gains a **Public profile** row with a real switch, default on.

**It is the smaller half of "Make me anonymous" rather than that row arriving.** Section 1 refused the baseline's anonymity toggle on two open questions: whether a public page of ours exists at all, and what the running strip and a shared result render about a person. **`D-90` answered the first and `D-93` says what to do about it.** The second is untouched.

**Why they are not one control.** They are different subjects. One is a page about you; the other is your name on a round, in a strip and on a page built to be shared. **Merging them would let a person press one control and be surprised by half of what it did**, and `7.1`'s whole argument is that a shared result is about the round rather than about the person.

~~**So the anonymity row stays absent and its `why` is rewritten rather than shortened.** It now names the one question it is still blocked on instead of two, which is the difference between an absence that is waiting on something and an absence nobody has looked at since.~~ **Superseded by `D-124`:** the anonymity row is a working switch, the row under this one.

**The switch is real and it moves something, `D-58`.** It decides which of two built pages a stranger gets at the address, and whether `0.8` renders the winner's name as a link.

**And the row states its own limit in the same breath.** Hiding the page does not retract a round already shared and does not take the name out of the strip. **A switch trusted for more than it does is worse than no switch**, so the two exclusions are on the row rather than only in `7.3`. **Both render on the row since round 15**, "Pages for rounds you already shared stay up, and your name stays in the live drops." The name leaves the strip only by Make me anonymous, the row under it since `D-124`, and `player-hidden.html` says so.

**The row carries a route and not a preview:** "See what is on it right now" opens `7.3`'s owner view. A settings page that rendered the public page inside itself would be a second copy of a screen that already exists.

---

## 0.7 Amended 1 September 2026 by `D-107`. Every row keeps its answer and loses our half of it

**Founder, on the built page:** the text for the user and the text that is a decision are mixed together, and the second kind should not be on the wireframe at all.

**This page is the densest case in the stage**, because a settings row that refuses has to say why, and `D-86` is the decision that put a written reason under every refusal. **The reasons were right and half of each one was addressed to us.**

| Row | What stayed | What left |
|---|---|---|
| Username | Your name and picture come from Steam, and a product that lets them drift has two names for one person | ~~Changing it here is not a setting, it is a capability nothing has asked for yet~~ |
| Where you live | Only markets we have opened are listed, and a false statement is grounds to close the account | ~~Which markets are open is not settled: the register is closed by default and every row needs its own legal work~~ |
| Name on a shared round | ~~It is on, and there is no switch for it yet~~ **A switch since `D-124`, Make me anonymous** | ~~What a shared round renders is not decided, and a switch here would settle it by being pressed~~ |
| Linked profiles | Linking a second way to sign in is not something this product does yet | ~~has no row in the backlog and no place on the map~~ |
| ~~Five notification rows~~ | ~~Not here yet, and what each one waits on~~ **Gone with `D-130`**: switches for modes that do not exist are the dead item defect | ~~not in round 1~~, five times |
| Confirm before selling back, confirm before withdrawing | There is no switch, and every one is confirmed because value leaves the account | ~~the one preference you set once in a calm minute and meet months later at the worst one~~ |

**`round 1` is the sharpest case and it appeared five times here.** It was on twenty three other surfaces too, which `D-107` carries. It is this project's own roadmap vocabulary. **A person reading it learns that we have a plan with numbered rounds and nothing about their own product**, so the rows say `not here yet` and the roadmap stays in this file.

**No refusal became softer and none lost its ground.** What each row lost is the sentence explaining the refusal to us. **The arguments are not deleted:** section 1's table of twenty rows holds every one of them, which is why they could leave the screen at all.

---

## 0. The input for this node was never missing, and the `[?]` was on the wrong thing

**`D-36` wrote that what `5.11` holds in round 1 is `[?]` and that the node owes that answer before it can be drawn.** For two days stage 04 read that as a question for the founder and said so twice. **It is not one.** The record says *the node* owes the answer, and the answer is derived the way every other node's is: take the baseline row, apply the round 1 scope list, apply the three legal parent classes, and print what does not survive.

**The source was already in the repository and it was four days old.** `research/docs/baseline-account.md` section 7 has carried this screen since the founder's capture of 18 August 2026, with all twenty rows written out. **What was missing was the derivation, not the input**, and the input gate exists to tell those two apart.

**The founder supplied the captures again on 22 August 2026 and they are filed** in `research/screens/baseline-account/`, dated, as `CLAUDE.md` requires. They confirm section 7 and they contradict it in one place, section 1.5.

---

## 1. The baseline's twenty rows, and the verdict on each

**Rewritten 3 October 2026 by `D-150` item 9.** For six weeks this section read as its first derivation while `D-86`, `D-89`, `D-124`, `D-130`, `D-136` and `D-143` reversed most of it. The verdicts as they stand come first. The first derivation follows under its own heading, kept as history, every superseded verdict struck in place beside the decision that replaced it.

**Five verdicts, and they are not the same kind of thing.** `KEEP` means the row renders here with its control. `KEEP as a statement` means the row renders here and states a fact with no control, or with the control that would change it refused. `ELSEWHERE` means the capability is ours and already has a home, and the row here is at most a route to it. `REFUSED` means a thing we choose not to build, with a rule behind the choice. `LATER` means the row configures something round 1 does not ship.

**Sources.** The twenty rows are `research/docs/baseline-account.md` section 7, the founder capture of 18 August 2026 (`acct_settings_top.png`, `acct_settings_full.png`, `acct_settings_security_linked.png`), recaptured 22 August 2026 (`acct_settings_top_22aug.png`, `acct_settings_linked_22aug.png`), all in `research/screens/baseline-account/`.

### The verdicts as they stand, 3 October 2026

**Twenty rows: five `KEEP`, nine `KEEP as a statement`, one `ELSEWHERE`, five `LATER`, and none `REFUSED` whole.** What is refused is four controls inside rows that survive: the username's `EDIT` and the three confirmation switches. **Fifteen of the twenty are on the page; the five that are not are the `LATER` rows.**

| # | Group | Baseline row | Verdict now | Where, or why | Parent | Set by |
|---|---|---|---|---|---|---|
| 1 | General | **Username**, `EDIT` | **KEEP as a statement**; the `EDIT` is **REFUSED** | The name shows with "From Steam" and nothing here changes it. `5.10` refuses a name change: no row in `cjm-to-be.md`, and a name that drifts from Steam is two names for one person | `B6` | `D-81` refused the row; `D-89` printed it in its section; `D-130` cut its line to "From Steam" |
| 2 | General | **Your Selected Country**, `CHANGE` | **KEEP as a statement** | A declaration with its own Save, offering launched markets only; a false one can close the account. One answer per account, and the deposit lists methods for it. The refusal's argument is section 1.4 | Compliance constraint, the market allowlist closed by default, `D-23` | `D-86`; `D-137` (launched markets only, Save answers); `D-143` (the deposit reads it) |
| 3 | General | **Steam trade URL**, `EDIT` | **KEEP** | A `textarea` with Save and a link to Steam's own page. Section 2.1 | Rows `G1` and `G5` at `cjm-to-be.md`, barriers `B8-2` and `B8-3` | `D-81`; `D-86` made it a `textarea` |
| 4 | General | **Language**, dropdown `EN` | **KEEP** | One setting, read and written by this row and by the switcher at the foot of the rail; one live option | The locked Language decision, `D-41` | `D-89`; `D-136` |
| 5 | General | **Sound**, `OFF` / `ON` | **KEEP** | One setting, read and written by this row and by the foot of the rail | Design principle 2, read as covering the reveal's sound, `D-150` item 2 | `D-89`; `D-136` |
| 6 | Security | **Make me Anonymous**, `OFF` / `ON` | **KEEP** | A working switch, off by default, moving the name in live drops and on shared results. Section 3.2 | `7.1`'s open item, block B2 | `D-124` |
| 7 | Security | **Deposit restriction or full account restriction**, `TAKE A BREAK` | **ELSEWHERE**, `6.1` | The row here is a route to `6.1`'s four tools and holds none of them | Compliance constraint, responsible play tooling | `D-81`; the route row since `D-89` |
| 8 | Security | **Account Control**, `LOGOUT` | **KEEP** | Sign out here and as row seven of the account menu on `0.1` | `0.1`'s account menu | `D-89` |
| 9 | Linked profiles | **Steam**, linked | **KEEP as a statement** | "Connected. This is how you sign in." No link control | `D-55`'s sign in set; section 1.3 | `D-86`; `D-89`; `D-137` |
| 10 | Linked profiles | **Discord**, unlinked (Facebook on 18 August, section 1.5) | **KEEP as a statement**; no link control | "Not connected". Linking a second provider to one account has no row in `cjm-to-be.md` and no node on the map | `D-55`'s sign in set; section 1.3 | `D-86`; `D-89`; `D-137` |
| 11 | Linked profiles | **Twitter**, as the X mark, unlinked | **KEEP as a statement**; no link control | As row 10 | `D-55`'s sign in set; section 1.3 | `D-86`; `D-89`; `D-137` |
| 12 | Linked profiles | **Google**, unlinked | **KEEP as a statement**; no link control | As row 10 | `D-55`'s sign in set; section 1.3 | `D-86`; `D-89`; `D-137` |
| 13 | Notifications, game | **Sponsored games from my partner** | **LATER**, and on neither list | Not on the page. A partner programme has no row anywhere in this repository. Section 4.1 | None | `D-81`; row removed by `D-130` |
| 14 | Notifications, game | **Giveaway results** | **LATER** | Not on the page. Giveaways are on the `LATER` list | The `LATER` list | `D-81`; row removed by `D-130` |
| 15 | Notifications, confirmation | **Joining bots to case battles** | **LATER** | Not on the page. Case battles are on the `LATER` list | The `LATER` list | `D-81`; row removed by `D-130` |
| 16 | Notifications, confirmation | **Joining bots to gunfights** | **LATER** | Not on the page. Showdowns are on the `LATER` list | The `LATER` list | `D-81`; row removed by `D-130` |
| 17 | Notifications, confirmation | **Upgrade** | **LATER** | Not on the page. Upgrades are on the `LATER` list | The `LATER` list | `D-81`; row removed by `D-130` |
| 18 | Notifications, confirmation | **Crypto withdrawal** | **KEEP as a statement**; the switch is **REFUSED** | Inside the one "Confirmations" row: cashing out always asks first, on its review screen. Section 4.2 | Design principle 3 | `D-118` made cash out round 1; `D-130` folded it into Confirmations; `D-143` |
| 19 | Notifications, confirmation | **Skins selling** | **KEEP as a statement**; the switch is **REFUSED** | Inside "Confirmations": every sale asks, the first press turns the control into its question. Section 4.2 | Design principle 3 | `D-81` refused the switch; `D-89` printed the row; `D-130` one row; `D-143` the sale asks |
| 20 | Notifications, confirmation | **Skins withdrawal** | **KEEP as a statement**; the switch is **REFUSED** | Inside "Confirmations": sending to Steam asks on its review screen. Section 4.2 | Design principle 3 | `D-81` refused the switch; `D-89` printed the row; `D-130` one row; `D-143` |

**Checked against `wireframes/settings.html` on 3 October 2026:** it renders four groups and sixteen rows, General five, Security four, Linked profiles four and Notifications three, which is the fifteen baseline rows above on thirteen rendered rows, rows 18 to 20 sharing one Confirmations row, plus three rows with no baseline row, Public profile by `D-93` and the offers switch and Messages about your own account by `D-86`, and every verdict above matches what it draws.

**Against the first derivation, thirteen verdicts moved and seven held.** Moved: Username and the country from `REFUSED`, language, sound and sign out from `ELSEWHERE`, anonymity from `[?]`, the four linked profiles from "another node's debt", crypto withdrawal from `LATER`, and the selling and withdrawal confirmations from `REFUSED`, the last two keeping their switch refused. Held: the trade URL `KEEP`, the break tool `ELSEWHERE`, and five `LATER` rows.

### As first derived, 11 to 22 August 2026

**`D-81`'s verdicts, written on 22 August 2026 from the walk of 11 August and the captures of 18 and 22 August.** Kept as the record, not as the answer: every verdict that moved is struck in place with the decision that moved it, and the reasons stay readable because several still argue for the verdict that replaced them. The subsections keep their numbers because sections 0.4, 3 and 7 cite 1.3, 1.4 and 1.5, and the arguments in those three still stand.

~~**Four verdicts and they are not the same kind of thing.** `LATER` means the row configures something round 1 does not ship. `ELSEWHERE` means the capability is ours and already has a home, so a control here would be a second one. `REFUSED` means the row is a thing we are choosing not to build, with a rule behind the choice. `KEEP` and `[?]` are what is left.~~ **Superseded by the five verdicts above, `D-150`.**


#### 1.1 `GENERAL`, five rows, ~~one survives~~ **four survive since `D-86` and `D-89`; Username is shown, not editable**

| Row | Verdict | Reason |
|---|---|---|
| **Username**, with `EDIT` | ~~**REFUSED**~~ **KEEP as a statement since `D-89`; the `EDIT` stays refused** | `5.10` already refuses a name change in as many words: it is a new capability with no row in `cjm-to-be.md`, the name and the avatar come from Steam under `B6`, and **a product that lets them diverge from Steam has two names for one person.** That node also states the route if it is ever wanted: a backlog row first and a block second, never the other way round. **`5.11` may not re-home a control another node refused**, and doing so would be exactly how a refusal gets reversed without a decision |
| **Your Selected Country**, with `CHANGE` | ~~**REFUSED, and it is the sharpest refusal on the page**~~ **KEEP, as a statement, since `D-86`** | Section 1.4 holds the refusal's argument, section 0.4 the reversal |
| **Steam trade URL**, with `EDIT` | **KEEP** | Section 2. ~~The only surviving row~~ **One of fifteen baseline rows on the page since `D-89`** |
| **Language**, a dropdown reading `EN` | ~~**ELSEWHERE**~~ **KEEP since `D-89`**, and **one setting read and written by both carriers since `D-136`** | One language is a locked stage 01 decision. `D-41` drew the switcher, and it lives at the foot of the rail with one live option and the absent ones named. A second control for one setting is two places to change one thing |
| **Sound**, `OFF` / `ON` | ~~**ELSEWHERE**~~ **KEEP since `D-89`**, and **one setting read and written by both carriers since `D-136`** | `D-29` put it at the foot of the rail on 19 August 2026, which is where the baseline keeps it too. Same argument |

#### 1.2 `SECURITY`, three rows, ~~none survives and one becomes an open item~~ **all three render since `D-89` and `D-124`**

| Row | Verdict | Reason |
|---|---|---|
| **Make me Anonymous**, `OFF` / `ON` | ~~**`[?]`, and it is the founder's**~~ **KEEP, closed by `D-124`** | Section 3.2. It has a live subject and it changes what two other nodes render, which is why this node does not decide it. **Answered by the founder, `D-124`: a working switch, off by default, block B2** |
| **Deposit restriction or full account restriction**, `TAKE A BREAK` | **ELSEWHERE**, held; the row here is a route to `6.1` since `D-89` | This is `6.1`, an entire surface with four tools, and the account menu already carries a row to it. **The baseline's version of this row is the strongest argument node `6.1` has:** `baseline-account.md` section 7.1 records that the tool exists, has no route to it from anywhere, and is filed under Security beside Logout and an anonymity toggle, which is the vocabulary of account protection rather than of self protection |
| **Account Control**, `LOGOUT` | ~~**ELSEWHERE**~~ **KEEP since `D-89`**, beside the account menu's row | `0.1` carries Sign out as row seven of the account menu, and `navigation.md` states it there as a control rather than a destination |

#### 1.3 `LINKED PROFILES`, four rows, and they are another node's unbuilt debt; **the rows render as statements since `D-86`, `D-89` and `D-137`**

**Steam shown linked, then three unlinked.** Round 1 has four sign-in providers since `D-55`, and only one of them can receive a skin.

**This is not a block for this node and it is not nothing either.** `D-55` printed three states as debt on 21 August 2026 and none of them is built: **no Steam linked** on `5.3`, **Link Steam** on `5.1`, and somebody with no Steam linked about to spend on `4.1`. **This capture adds a fourth surface that debt reaches**, because the one field this node holds cannot be filled by an account that has no Steam identity at all. ~~Section 3.4~~ **Section 3, row "No Steam account linked",** draws that state and section 7 sends the finding back to `D-55`'s three owners rather than absorbing it here.

#### 1.4 The country control, and why refusing it is a compliance decision rather than a scope one

**Reversed by `D-86`, section 0.4: the control came back as a statement.** The argument below is kept because the reversal corrected its reason rather than its facts.

**`Your Selected Country: United States`, with a `CHANGE` button.** `baseline-account.md` section 7.2 walked it and stated what it is: together with the terms clause "services exclusively to residents of countries where such activities are not prohibited", **this is the entire market control of the live product. The person declares their own country and can change it at any time.**

**`D-23` chose the opposite and this node is where the distance is paid.** The allowlist is closed by default, a market with no row is `not launched` rather than open, and `2.1` is designed around that state. **A self-declared country that the person can change is the geo control handed to the person being controlled**, which is not a stricter version of our rule, it is the absence of one.

**And the baseline already demonstrates the failure mode on itself.** `baseline-account.md` section 5b.6: **two self-declared countries in one account, and they disagree**, because the deposit step carries its own country field beside this one. A product with two answers to the same question has none.

**Quoted parent:** the compliance constraint in `CLAUDE.md`, "a market allowlist closed by default, so a market with no row is `not launched` rather than open and that is the state the geo layer is designed around, `D-23`".

#### 1.5 The capture of 22 August contradicts the record of 18 August in one place

| Record | Providers in `LINKED PROFILES` |
|---|---|
| `baseline.md`, second walk of 18 August 2026, from the sign-in modal | Steam, **Facebook**, X, Google |
| `baseline-account.md` section 7, founder capture of 18 August 2026 | Steam, **Facebook**, Twitter, Google |
| **Founder capture of 22 August 2026**, `acct_settings_linked_22aug.png` | Steam, **Discord**, Twitter as the X mark, Google |

**This is not a misreading and it did not have to be guessed at, because both shots are in the repository.** `acct_settings_security_linked.png` of 18 August labels the row **Facebook** with the Facebook mark, and `acct_settings_linked_22aug.png` of 22 August labels the same row **Discord** with the Discord mark. **The live product changed between the two dates**, and both records were correct when they were written.

**So neither record is corrected and both are dated.** That is the whole point of the rule that a screenshot without a date is model memory with a picture attached: a source with a date survives the thing it describes changing, and a source without one becomes wrong silently.

**And `D-55` shipped the newer set four days before it appeared in the baseline.** It chose **Steam, Google, Discord and X** on 21 August, from three competitor modals beside the node rather than from the baseline. **What was a divergence from the baseline on 21 August is a match to it on 22 August.** That is a coincidence and it is recorded as one: nothing in the decision claims the baseline as its source, and nothing built changes either way.

#### 1.6 `NOTIFICATIONS`, eight rows, ~~and none of them has a subject in round 1~~ **and three have one since `D-118`, stated as one Confirmations row since `D-130`**

| Group | Rows | Verdict |
|---|---|---|
| **Game notifications** | Notify about sponsored games from my partner; notify about giveaway results | **LATER, and worse than LATER for one of them**, held; both rows left the page with `D-130`. Giveaways are on the `LATER` list. **A partner programme is not on either list**, so the first row configures something with no row anywhere in this repository |
| **Confirmation messages** | Joining bots to case battles; joining bots to gunfights; upgrade; crypto withdrawal | **LATER**, held for three, which left the page with `D-130`. Case battles, showdowns and upgrades are all on the `LATER` list, ~~and withdrawal in round 1 is to Steam and nothing else~~ **and crypto is round 1 since `D-118`, cash out, so its confirmation joined the one "Confirmations" row, `D-130`** |
| **Confirmation messages** | Skins selling; skins withdrawal | ~~**REFUSED, and on a principle rather than on scope**~~ **The switch stays REFUSED on a principle, section 4.2; the row is stated since `D-89`, one Confirmations row since `D-130`, and every sale asks since `D-143`** |

**And there is a hole under the whole group that this node did not open.** **There is no notification, email or push row anywhere in `cjm-to-be.md`**, recorded by the global sweep as a gap with no parent and printed again by `0.3` when it found that nobody can learn about a planned maintenance window before arriving at it. **A toggle that turns a channel off is a control over a channel**, so even the rows whose subjects arrive later cannot be built until that row exists.

---

## 2. The blocks

| Block | Parent | Notes |
|---|---|---|
| **B1. The Steam trade URL** | Rows `G1` and `G5` at `cjm-to-be.md`, on barriers `B8-2` and `B8-3`, by way of node `5.3` | Section 2.1 |
| **B2. Make me anonymous** | `7.1`'s own open item, quoted in section 3.2 | ~~**Not drawn. Rendered as a stated absence with its owner**, because drawing the control would decide a question two other nodes are waiting on~~ **Superseded by `D-124`: a working switch, off by default**, whose value line says what it moves, the name in live drops and on shared results |
| ~~**B3. Where the rest of it lives**~~ | ~~The account menu on `0.1` and the map's transitions~~ | ~~Section 2.2~~ **Removed by `D-130`**: "Things people look for here" went, and its rows are live controls or the account menu's own |

~~**Three blocks, and one of them is a list of things that are not here.** That is unusual and it is deliberate: this page's baseline has twenty rows and ours has one, so a person arriving from a product where sound, language and the break tool are all in settings will look for them here.~~ **Superseded by `D-89` and `D-130`:** sound, language and the break tool are rows in their own groups, so the list of things that are not here has nothing left to list.

### 2.1 The trade URL, and why this node exists at all

**Withdrawal to Steam is round 1 and it works by sending a trade offer.** A trade offer needs a trade URL, which carries a token the person gets from Steam and gives to us. **No node on the map holds that field.** `withdrawal.md` names three limits before the request, blocked countries, Steam trade holds and Steam-side bans, and it never names the one precondition the person themselves controls.

**So the exit has a missing input and the map did not know.** That is the whole justification for this page in round 1, and it is a better one than the row in the account menu that put it there.

**Two homes, and it is not a duplicate.** `5.3` states the requirement **before the request**, which is its own rule, row `G5`: the person meets the limit before the first withdrawal rather than inside it. **This node is where the field is set and changed**, outside the flow, on a day when nobody is withdrawing anything. **That is the same shape responsible play already has in three carriers**, and `navigation.md` states the principle: each answers a different moment.

**The helper line is inherited.** The baseline prints "Here you can get your trade URL" with a link, because the token is not something a person can invent. Ours does the same and the destination is Steam's own page.

**What is refused inside this block.** No masking of the saved value, because a person needs to compare it with the one Steam shows them. No silent trimming or rewriting of what was pasted. **And no acceptance of a value we have not checked**, section 3.3: a field that saves anything and fails at the exit is the rising-threshold defect with a text input in front of it.

### 2.2 ~~Where the rest of it lives, as routes rather than as controls~~ **Removed by `D-130`, kept as the argument**

**A list of destinations, not a second set of switches.** Sound and language at the foot of the rail, the break tool on `6.1`, sign out in the account menu, items on `5.1`, rolls on `5.9`, the account's own record on `5.10`, the documents on `0.9`, the cookie answer through the footer control that `0.4` reopens.

**This block is a route list and never a control list.** A control here would make this page the second home for something that already has one, which is the defect the whole node is built to avoid.

---

## 3. States

| State | What renders | Route out |
|---|---|---|
| **Trade URL set** | The field with the saved value, the helper line, and the moment it was last changed | `5.3`, and the field itself |
| **Trade URL not set** | The field empty, and **what it costs stated in the same block**: a withdrawal cannot be sent until it is filled | The field. **And `5.3` routes here rather than the other way round**, because `G5` says the limit is met before the first withdrawal |
| **Saved value refused** | The value is rejected on saving, with the cause in one voice and the route to Steam's own page | The field, and `0.10` |
| **No Steam account linked** | The field cannot be filled at all and the act is to link a Steam account. **`D-55`'s debt, reaching a fourth surface**, section 1.3 | `5.1`, which owes the Link Steam act |
| **Boundary in force**, `6.3` | Unchanged. A settings page does not editorialise about a limit | Same as its base state |
| **Self excluded**, `6.3` | Unchanged. The trade URL is not a spend control and nothing here is | Same as its base state |
| **Guest** | This page does not exist for a guest. The account menu that carries it does not render | `2.4` |

### 3.2 ~~The anonymity block is stated and not drawn, and the reason is in another node~~ **Closed by `D-124`, kept as the argument**

**Decided 27 September 2026, `D-124`:** Make me anonymous is a working switch, off by default, and its value line says what it moves, your name in live drops and on shared results.

`public-result.md` carries this open item in its own words, and it has carried it since 21 August 2026: **"What remains open is whether they can turn it off, which no node says."** Owner: the founder.

**The baseline answers where such a control would live and it does not answer whether ours has one.** `Make me Anonymous` sits in the `SECURITY` group of this screen, `OFF` / `ON`, and if we ship one this is where it goes, because nowhere else on the map is a place a person manages what is true about their own account.

~~**Why this node will not decide it.** The toggle changes what `0.8` renders in every tile and what `7.1` renders in block 6, and `D-69` already left two of our own decisions pointing opposite ways about a public profile. **A control that rewrites two published nodes is not a settings row, it is a decision with a settings row attached.**~~

~~**And the cost of leaving it out is printed rather than absorbed:** until it is decided, the product publishes a person's display name on every win in the live feed and on every shared result, and that person has no way to stop it. `public-result.md` already names that as a publication decision made by omission.~~ **The switch stops it since `D-124`.**

### 3.3 Refusing a value is a state, not an error message

**A trade URL is either one Steam will accept or it is not, and we can tell before the exit.** So the saving act checks it, and a value that does not check is refused **at the moment it is offered** with the cause in words, `B5`.

**What it may never do:** accept the value, look saved, and fail three days later inside a withdrawal. That is barrier `B8-3`'s shape, a requirement that arrives after the commitment, and `C4` already fixed the general rule that what is required to withdraw is stated before the money moves.

---

## 4. What this page refuses, and each refusal has a live parent

### 4.1 No preference this product cannot honour

Nothing here configures a channel, a mode or a surface that does not exist. **A toggle over nothing is the dead item defect with a switch on it**, and eleven of the baseline's twenty rows are exactly that for us: they configure case battles, gunfights, upgrades, crypto withdrawal, giveaways, a partner programme, and notification channels with no backlog row.

### 4.2 No switch that turns off a confirmation before money moves

**The baseline has two whose subjects are live for us**, confirmation on selling a skin back and confirmation on withdrawing one. Selling back is round 1 since `D-38` and withdrawal is round 1, so scope does not refuse these.

**Design principle 3 does, quoted:** "Where money is about to be spent, odds, cost and expected value are visible and legible. Cost never hides inside excitement." **A switch that removes the confirmation before a value leaves the account is a switch that removes a risk moment**, and it is the one preference in this list a person sets once, in a calm minute, and meets months later at the worst one.

**The cost is printed rather than absorbed.** Somebody who withdraws every day will confirm every day, and that is friction we are choosing. **The answer to it is a faster confirmation, not an absent one.**

### 4.3 No limit that acquires completion mechanics

`CLAUDE.md`, quoted: "A limit never acquires completion mechanics, streaks, status or a session score." **Nothing on this page counts anything**, and that is the rule this page would be the easiest place in the product to break, because a settings page is where a profile completeness meter goes.

### 4.4 No second home for anything

Sound, language, the break tool and sign out are all somewhere already. ~~**They appear here as routes and never as controls**, section 2.2.~~ **Superseded by `D-89` and `D-136`:** sound, language and sign out are controls here too, and sound and language are **one setting each, read and written by both carriers**, so there is no second value to drift. The break tool stays a route to `6.1`.

---

## 5. SEO and indexation

**Not indexed, ~~no canonical~~, no schema, no breadcrumb**, and it carries `noindex, follow` as a meta tag with a canonical to itself, round 15, the treatment every private page renders. This is a private account surface and `0.13`'s register treats the whole `5.x` group that way.

~~**It owes `0.13` a row and does not have one.** `D-78` already recorded that the register has no row for `5.9`, `5.10` or `5.11`, and its closing count of nine indexed against six not indexed was taken before those three nodes existed. **This node repeats that finding rather than editing another node's register.**~~ **Struck in round 16 by `D-158`: `D-150` gave `0.13` this node's row, `noindex, follow` with a self canonical, the values above, and the register's count now reads nine indexed and ten not.**

**URL:** `/settings`, derived from the register's own rules, no language prefix, and one destination carrying one label in every carrier.

---

## 6. Adaptive behaviour and accessibility

**Mobile, base, 360px.** One column. ~~The trade URL field at full width with the helper line under it, then the stated absence, then the route list as a stacked list.~~ **The four groups in order since `D-89`**, the trade URL field at full width with the helper line under it. **The saved value wraps rather than truncating at the end**, because a trade URL a person cannot read in full is a trade URL they cannot compare with the one Steam shows them.

**Desktop, from 900px.** ~~The same single column at a readable measure. **Never two columns.** The baseline runs two and it is what lets twenty rows look like a small page; ours has one block and a list, and putting them side by side would be a dashboard made of nothing.~~ **Superseded by `D-86` and rewritten by `D-89`, struck rather than deleted because the reason is the record of what changed under it.** It was true of a page holding one block and a list. **The page holds four blocks and ~~fifteen~~ sixteen rows now, as rendered since `D-130`**, which is the shape the baseline has and the shape the founder asked for, and four blocks in one column is a scroll rather than a page. **Two columns from 1000, one below it.**

- **Exactly one H1**, and it is the page name.
- **The field is a real `<textarea>` with a real `<label>`**, never a placeholder doing the label's job: a placeholder disappears the moment somebody types, which is the moment they most need to know what the field is. **It said `<input>` until `D-86` and that contradicted section 1 of this same file**, which promises the saved value "wraps rather than truncating": an `<input>` cannot wrap, and at 360 it hid 46% of the URL including the partner and token pair.
- **The helper line is beside the field and not behind an icon.** A link a person needs in order to complete the field is part of the field.
- **The refusal message is text, in the same block, associated with the input**, and never colour alone.
- **Every target at least 44 by 44 CSS pixels**, matching `0.1`'s AAA choice.
- **Nothing on this page saves without a press.** An account setting that commits on blur is one a person changes by scrolling past it.

---

## The pages that draw this node, and the registry is where the list comes from

**Added 2 September 2026 by `D-122`.** Founder: actualise every IA node against the wireframes. **The check could not be written, because nothing joined a node to the screens that draw it except prose.** This table is that join, taken from `/_nav.js`, which is the one registry every page in the project already renders from.

**It is a contract, not a listing.** A page in the registry with no row here is a state nobody specified. A row here with no page is a specification nobody drew.

| Page | What it draws | Node |
|---|---|---|
| `settings.html` | The trade URL is set | `5.11` |
| `settings-no-trade.html` | Trade URL not set | `5.11` |
| `settings-refused.html` | Saved value refused | `5.11` |
| `settings-no-steam.html` | No Steam account linked | `5.11` |

---

## 7. What this node does not decide

| Open item | What is missing | Owner |
|---|---|---|
| **Whether `5.11` survives at all** | ~~It holds one block.~~ **It holds four groups since `D-89`, and the trade URL is still the one field no other node holds.** **If the founder would rather the trade URL live only on `5.3`, this node is cut and the account menu loses a row**, and the rule that put the row there applies again in the other direction. Recommended: keep it, because a field that only exists inside a flow can only be corrected by re-entering the flow | Founder |
| ~~**Whether a person can turn off their public appearance**~~ | ~~Section 3.2. `7.1` has carried this open since 21 August 2026 and the baseline shows the control exists in the live product~~ **Closed by `D-124`**: Make me anonymous is a working switch | Closed |
| **What a refused trade URL says** | The cause is stated in one voice, `B5`, but the actual failure classes are Steam's and no page has been opened for them | Production, one sourced check |
| **Whether the trade URL can be checked before the exit at all** | Section 3.3 assumes it can. If Steam offers no way to validate one without sending an offer, the refused state moves to the exit and `5.3` gains it | Production |
| **The fourth surface `D-55`'s debt reaches** | Section 1.3. That record printed three unbuilt states and this node adds a fourth | The owners `D-55` named, `5.1`, `5.3` and `4.1` |
| **Which provider set the baseline actually has** | Section 1.5. Two dated records say Facebook and one says Discord | One more dated capture |
| **The `0.13` row** | Section 5, and it is the third of three that record has owed since `D-36` | Node `0.13` |

**And what belongs elsewhere.** The words on this page: stage 05. How it looks: stages 06 and 07. Whether a name change is ever added: `5.10`, which already refused it and named the route. The market control: `0.12` and `2.1`. The break tool: `6.1`.

**Updated 23 December 2026, `D-327`:** Sell on the outcome sells on one press, and the page says so; Save country answers.
