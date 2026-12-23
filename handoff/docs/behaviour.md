# How the product behaves

Stage 13, step 2, 23 December 2026. What happens when a person presses, waits, refuses or loses the connection. One flow is described in full so the form can be accepted; the others follow in the same form.

Its visible place is `handoff/handoff.html`, which reads this file.

## How to read it

- **Every row names its source.** A page in `design/`, `ia/docs/flows.md`, a node in `ia/docs/pages/`, or a script in `design/system/js/` that the page runs. What has no source is not a rule: it stands in "Not decided" or "Decided for the build".
- **"Drawn" and "for the build" are different words here.** Drawn: the prototype does it, open the page and see. For the build: the node asks for it and a page without a server cannot show it.
- **Texts are named by their key** in `voice/docs/microcopy.md`, for example `3.3-60`. Take the column "Now"; where it says "kept", take "String". A row whose key starts with `D327` or `D329` is newer and wins.
- **Looks are named by the component**, its variant and its state; the component's page stands in `design/kit/`. No value is repeated here.
- **Where the screen and its node disagree, the screen is described and the difference is said.** The screens are newer.
- **`?account` in an address means signed in.** It stands for the session; the build has a real one.

## Flow 1: open a case and see the result

The main job. It starts on Home and ends when the person has the item, has sold it, or has opened again. Source of the route: `ia/docs/flows.md`, Flow 1, with its amendments of 23 December.

### The steps

| Step | What the person does | What happens | Where it leads | Source |
|---|---|---|---|---|
| 1.1 | Opens Home or Cases, presses a case tile | Nothing is asked. Every public page is readable without an account and without the country check | The case screen of that case, named in the address by `?case=` | `index.html`, `catalogue.html`; `gate.md` section 1 |
| 1.2 | Reads the case: chances, values, tested return, best drops | Nothing is spent. A guest sees the price and Sign in in the Commit block | Stays | `case.html`; `case.md` section 12 |
| 1.3 | A guest presses Sign in in the Commit block | A Dialog opens and checks the country, `2.1-16`. An open country passes on by itself, with no press | Step 1.4, or a refusal below | `case.html`, `kit.js`; `gate.md` section 1 |
| 1.4 | Makes the two declarations and chooses Steam, Google, Discord or X | The provider's button is live from the start. A press with a declaration missing signs nobody in: see "Checks" | The provider | `signin-dialog.html`, `signin.html`; `signin.md` section 0.10.6 |
| 1.5 | Confirms at the provider and returns | The session starts. It returns to the page the sign in was opened over, with its address: the same case, the same round. A sign in opened by its own address lands on Home. **The prototype loses the address: from any case it returns to Ironbound, from a result to Provably fair, backlog 43** | The case screen, signed in | `signin.md`, amendments `D-138` and `D-161` |
| 1.6 | Chooses how many to open, one to five | The Segmented control moves; the stage shows as many cases; the total on the button, the balance after the open, the expected value and the number of hashes follow | Stays | `case.html?account`, `stage.js` |
| 1.7 | Reads the hash under the button | The result is already fixed and its hash printed before the press. Changing the count keeps the hashes already printed and adds to them | Stays | `stage.js`; `D-327` |
| 1.8 | Presses Open | In this order: the limits are asked, then the balance. If both pass, the full total leaves the balance at once and the reveal starts | Step 1.9, or a refusal below | `stage.js` |
| 1.9 | Watches | The button says it is rolling, `3.3-67`, and takes no second press; the count is locked. Several cases stop one after another. There is no skip and no faster mode, on purpose | Step 1.10 | `stage.js`; `case.md` sections 7.3 and 7.4 |
| 1.10 | Sees what came out | One Outcome card for each case opened. The gain is printed only when there is one; what was spent and what the items are worth stand always, `3.3-68`. The items already belong to the person; the header's value of items grows | Step 1.11 | `case.html?account&land=8`, `stage.js`; `D-221` |
| 1.11 | Does nothing | The item is kept. Keeping needs no press | My items, whenever they like | `case.md` section 8; `3.3-73` |
| 1.12 | Presses Sell, or Sell on one card of several | Sold at once, with no second question; the line beside it says it cannot be undone. The button turns into the sum received, `3.3-69`, and the balance grows | Stays | `stage.js`; `D-219` |
| 1.13 | Presses Open again | Spends nothing. The case returns to rest with the same count and new hashes; the price must be pressed again | Step 1.6 | `stage.js`; `D-219` |
| 1.14 | Presses Check this round | The verifier opens with this round's fields filled in and nothing computed yet. With several cases the link opens the list of rounds, each with its own link | Provably fair, Flow 4 | `stage.js`, `fair-prefilled.html`; `case.md` section 8.2 |
| 1.15 | Presses Share this round | Opens the public page of that round. With several cases it is the round of the dearest item | The public result | `stage.js`, `result.html` |
| 1.16 | The owner copies the link or takes the page down | Copy answers in words under the button, also when the browser refuses. After a take down every copy of the link opens the page "not available"; publishing again restores the same address | `result-gone.html` | `result-owner.html`, `result.js`; `public-result.md` section 4 |

Sending to Steam is not on the outcome. It left in `D-219`; the saved line, `3.3-73`, leads to My items, where Flow 3 starts. Section 8 of `case.md` still lists it.

### The states of each step

Every page of the four nodes of this flow, 29 in all.

| Step | State | What stands on the screen | The way on | Page |
|---|---|---|---|---|
| 1.2 | Guest | Price, risk, Sign in | Step 1.3 | `case.html` |
| 1.2 | Another case | The same screen with its own table and rounds | The same | `case.html?case=warsteel` |
| 1.2 | Values cannot be read | A Note line says when they were last read, `3.3-11`; the value column shows no old figure. Opening stays possible. The expected value must not be printed: **signed in, the prototype prints it as zero, backlog 44** | Open, or wait | `case-degraded.html`; `case.md` section 12 |
| 1.2 | No observed rate | The block of observed rates is replaced by one line with a link, `3.3-25` | Open, or Provably fair | `case-nocounter.html` |
| 1.3 | The check runs | One line, no control. Escape closes it and nothing follows. In the build it must not flash when the answer is instant | Waits for the answer | `gate.html`; `gate.md` section 6 |
| 1.3 | Open, with a cap | The cap in words, Continue and Not now at equal weight | Sign in, or back to reading | `gate-staged.html` |
| 1.3 | Closed by law | The refusal, its ground in one sentence, how to say the check is wrong, `2.1-1` to `2.1-4` | Support, Provably fair, Keep browsing | `gate-blocked.html` |
| 1.3 | Not launched | The default for every country with no signed row. It is our fact, not a verdict on the law, `2.1-7` | The same three | `gate-notlaunched.html`; `gate.md` section 7.1 |
| 1.3 | The check failed | Says we could not check, not that the country is refused, `2.1-14`. Closed until the check works | The same three | `gate-unavailable.html`; `D-138` |
| 1.4 | Dialog over the case | The Sign in block in a Dialog | Declarations | `signin-dialog.html` |
| 1.4 | Its own page | The same block at its address, with a link to the cases | Declarations | `signin.html` |
| 1.4 | Pressed with nothing declared | Both Checkboxes marked, the line names both, `2.4-10` | The first Checkbox has the keyboard | `signin-blocked.html` |
| 1.4 | One declared | The line names the missing one, `2.4-20` | The missing Checkbox | `signin-consent-partial.html` |
| 1.4 | Both declared | The line says so, `2.4-19`; nothing else moves | Any provider | `signin-consent-given.html` |
| 1.5 | Steam answered and we could not confirm | Status notice, whose side it is on, a reference for support, `2.4-21` to `2.4-23` | Try again starts from the declarations; never a password field | `signin-steam-refused.html`; `signin.md` section 5 |
| 1.5 | Steam is down | Status notice, no promised time, no spinner, no automatic retry, `2.4-24`, `2.4-25` | The cases, still readable | `signin-steam-unavailable.html`; `signin.md` section 6 |
| 1.6 | Signed in, enough money | Commit block, state funded | Open | `case.html?account` |
| 1.6 | Several chosen | The total for all, one hash for each | Open | `case.html?account&count=2`, `case.html?account&count=5` |
| 1.6 | Not enough money | Commit block, state short: both sums and Add funds beside the button, `3.3-71` | Flow 2, in a layer over this case | `case.html?case=nightfall&account&count=3`, `stage.js` |
| 1.8 | A limit the person set is in force | Nothing is spent. The line under the button names the limit and its end, `D329-7` | "What is in force" on Responsible play | `case.html?account&session=over`, `kit.js` |
| 1.9 | The reveal | Commit block, state open; the case, then the run of items | None until it stops | `stage.js` |
| 1.10 | A gain | The gain above the two sums | Sell, Open again | `case.html?case=nightfall&account&land=k` |
| 1.10 | A loss | The two sums, no minus and no red | The same | `case.html?account&land=8` |
| 1.10 | The reveal did not finish on this device | The outcome in full and one line on why, `3.3-13`. The animation is not played again | The same as an outcome | `case-interrupted.html`; `case.md` section 9 |
| 1.15 | A stranger looks at a result | The item, its value then and now, the Proof block | Check it, or the case | `result.html`, `result.html?round=fawp` |
| 1.15 | The stranger recounted it and it matches | The Proof block, state checked | Reading on | `result-checked.html` |
| 1.15 | It does not match | Said as our failure, `7.1-25` | Report it | `result-mismatched.html` |
| 1.15 | No proof was kept | Why, and what is still true, `7.1-29`, `7.1-30` | What a proof covers | `result-noproof.html` |
| 1.16 | The owner looks | Copy the link, take the page down, `7.1-33` to `7.1-35` | Stays | `result-owner.html` |
| 1.16 | Not available | One text for "taken down", "account closed" and "never existed": telling them apart would give a person away | The verifier | `result-gone.html`; `public-result.md` section 6 |

### Checks

| What is checked | When | What a failure does | Source |
|---|---|---|---|
| Both declarations: the terms, and 18 or over | On the press of a provider, never before | The missing ones are marked invalid and tied to the line that names them; the keyboard goes to the first. Making one updates the line at once | `kit.js`, `signin-blocked.html`; `signin.md` section 0.10.6 |
| A link inside a declaration | On its press | Opens the document and does not make the declaration | `signin.md` section 0.10.6 |
| The country | On Sign in from the case; in the build at every sign in, and on the server at Open (row 10 below). A country with no row is not launched, and a check that failed is closed too | One of the four pages above. The answer to the server is an ordinary page, never an error code | `gate.md` sections 7.1 and 7.4 |
| A limit in force: self exclusion, then a cool down, then a session limit | On the press of Open, before the balance | Refused beside the button. The first that applies is the one named | `kit.js`, `stage.js` |
| The balance covers the total | When the count changes, and again on the press | The button stays live and spends nothing; the keyboard moves to Add funds | `stage.js`; `D-219` |
| The round in the address of a result | On load | An unknown one opens "not available", with the server's not found code in the build | `result.html?round=`; `public-result.md` section 6 |

### Edge cases

| What can go wrong | What must happen | Drawn? | Source |
|---|---|---|---|
| Open is pressed twice | One round, one charge | drawn | `stage.js` |
| The connection drops, or the page is reloaded, during the reveal | The round is settled and the item is credited. The person meets the interrupted page with the result, and finds the item in My items | the page is drawn. A reload in the prototype returns the case to rest, because nothing is stored | `case-interrupted.html`; `case.md` section 9 |
| The person asks the system for less motion | The same result in the same order with the run stilled. Price, chances and result do not change | drawn | `stage.js`; `case.md` section 7.3; `design/kit/docs/motion.md` |
| Escape | Closes an open layer. On an outcome with no layer open it returns the case to rest; the items stay | drawn | `kit.js`, `stage.js` |
| The country check is closed before it answers | Nothing follows, nothing is remembered, and the next press checks again | drawn | `kit.js`; `gate.md` section 4 |
| The person turns back at Steam | They return where they were. Nothing failed, so nothing says it did | for the build | `signin.md` section 4 |
| A signed in person opens the sign in address | They are sent on, not asked again | for the build | `signin.md` section 4 |
| Some of several items were sold | Sell all counts only what is left. When all are sold it says so | drawn | `stage.js`; `3.3-69` |
| An outcome is opened again after a sale or a send | Each item says what became of it | for the build | `case.md`, amendment `D-161` |
| A session limit runs out while the case is open | The next press of Open is refused; a round already running finishes | drawn | `kit.js`, `stage.js` |
| The run before the result | No dearer item may pass the line while the run slows. A near miss is forbidden | drawn | `case.md` section 7.1; `D-253` |

### The keyboard and what is read aloud

| Moment | What happens | Source |
|---|---|---|
| A layer opens | The keyboard goes into it, and back to the button that opened it on closing | `kit.js` |
| Open is pressed | The keyboard stays in the Commit block; the start is said aloud | `stage.js`; `D-329` |
| The reveal ends | The keyboard stands on Sell | `stage.js` |
| A refusal | It is said aloud and stands beside the button | `stage.js`, `kit.js` |

## What travels between the pages

The prototype has no server. What it remembers lives in the browser tab and is gone when the tab closes. The build keeps all of this on the account.

| What | Where it is kept | Source |
|---|---|---|
| Signed in | The address, `?account` | `kit.js` |
| The limits the person set | `cs2-limits` | `kit.js`, `rp.js` |
| What was paid in this visit, so the deposit limit counts it | `cs2-paid` | `kit.js`, `pay.js` |
| The cookie answer | `cs2-cookie` | `kit.js` |
| The number of the next round, so two opens never share a proof | `cs2-seq` | `stage.js` |
| The country chosen in Settings | `wf-country` | `settings.js` |
| The item just sent to Steam | `wd-struck` | `copy-picker.js` |

**What does not travel:** the balance after an open, the items won and the rounds opened. Each page shows its own sample. In the build one open changes the header, My items and History together (backlog 32).

## Figures that are samples

A figure on a screen is not a promise. These stand in for numbers nobody has set, by `D-124`. Do not build them in as rules.

| What the screen says | Where | What is real |
|---|---|---|
| How fast we answer someone who says the country check is wrong, or appeals | `2.1-4`; Support; an upheld restriction | No deadline is set. Owner: `ia/docs/pages/support.md` |
| The weekly cap in a country that is open with a limit | `2.1-11` | Comes from the country's row, once a lawyer signs it |
| The law quoted on the closed page | `2.1-3` | One row of `ia/docs/pages/markets.md`; no verdict there is signed |
| The tested return of a case | every case, Home | Nobody has tested it: row 2 of "Not decided" |
| Prices, chances, values, observed rates, rounds, seeds, balances, names of winners | `design/system/js/samples.js` | The build's data |
| The support reference | `2.4-23` | The format is the build's |
| The figures and the rating in the footer | every page | Row 3 of "Decided for the build" |

## Not decided

Nothing here may be guessed by the person who builds. The founder accepted the direction of each on 23 December 2026 (`D-331`); what is missing stands in its row. "Meanwhile" is what the screens do today. Numbers do not change when a row moves to the next table.

| # | Question | Meanwhile | Who closes it | The direction |
|---|---|---|---|---|
| 1 | What happens to money and items when a restriction is upheld? | The page says the check is over and that both stay the person's, and shows no way to take them out | the founder and a lawyer | Everything not in dispute can be withdrawn; no release before this is written |
| 2 | Who tests the return of the cases, and when? | Every page says it is tested | the founder | Name the tester and the date beside the figure, or drop the word "tested" |
| 8 | Which countries are open? | None is signed, so every one is closed by default | a lawyer | Keep it closed by default |
| 11 | How is an interrupted reveal noticed? | A page by its address | the engineer | The server knows the round was not seen to its end; show it on the next visit |
| 13 | What does the address of a result look like? | A short word | the engineer | A random one: a running number tells a stranger how many rounds were played |

## Decided for the build

Answers the screens do not show yet, `D-331`. The product's code was closed when they were given.

| # | Question | What the prototype does | The answer |
|---|---|---|---|
| 3 | The source of the footer's figures, the domain, the social addresses | Samples and links that lead nowhere | Do not show a figure without a live source |
| 4 | What is inside the ten daily cases? | A tier opens; its contents and chances are not shown | Publish the same table as a paid case before release |
| 5 | What does the event banner say after the event? | The countdown never ends | The banner leaves when the event ends |
| 6 | Several items to Steam: one trade offer or one each? Does one item without a copy hold the others? | One offer for all | One offer; an item without a copy is left out and stays in My items |
| 7 | How long may each step of a withdrawal take, and what does the published time measure? | Samples | Publish nothing until there are real withdrawals to measure |
| 9 | Is a person told outside the site that a withdrawal is late? | Only on the site | An e-mail, if the person gave one |
| 10 | **Which doors to an account check the country?** Only Sign in on the case screen does. Sign in in the header, on every page, does not, and an account's Open does not check again because the node assumes the door did. So a person in a closed country signs in from the header and can open a case | Two presses past the check, seen in the browser on 23 December | Check at every sign in, and once more on the server when Open is pressed |
| 12 | Which rounds get a public page, and may an owner hide their name? | Every round in the feed has one, with the name | A page for every round; the name is hidden by a switch in Settings |

## Roll call

`ia/docs/flows.md` holds 8 flows. Described: 1. To come in this form: 7. Left out on purpose: 0.

| Flow | What it is | Here |
|---|---|---|
| 1 | Open a case and see the result | described |
| 1a | Browse the catalogue | to come |
| 2 | Add funds inside the limit | to come |
| 2a | Set a limit and stop | to come |
| 3 | Send an item to Steam | to come |
| 4 | Check a round | to come |
| 5 | The account's own pages, and a stranger's view | to come |
| 6 | A wrong address, a document, a person to ask | to come |
