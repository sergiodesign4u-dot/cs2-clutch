# How the product behaves

Stage 13, step 2, 23 December 2026. What happens when a person presses, waits, refuses or loses the connection. All eight flows of `ia/docs/flows.md`, in one form.

Its visible place is `handoff/handoff.html`, which reads this file.

## How to read it

- **Every row names its source.** A page in `design/`, `ia/docs/flows.md`, a node in `ia/docs/pages/`, or a script in `design/system/js/` that the page runs. What has no source is not a rule: it stands in "Not decided" or "Decided for the build".
- **"Drawn" and "for the build" are different words here.** Drawn: the prototype does it, open the page and see. For the build: the node asks for it and a page without a server cannot show it.
- **Texts are named by their key** in `voice/docs/microcopy.md`, for example `3.3-60`. Take the column "Now"; where it says "kept", take "String". A row whose key starts with `D327` or `D329` is newer and wins.
- **Looks are named by the component**, its variant and its state; the component's page stands in `design/kit/`. No value is repeated here.
- **Where the screen and its node disagree, the screen is described and the difference is said.** The screens are newer.
- **A step is numbered by its flow:** 3.6 is the sixth step of Flow 3. A screen's number in the site map is always called a node.
- **`?account` in an address means signed in.** It stands for the session; the build has a real one.

## Flow 1: open a case and see the result

The main job. It starts on Home and ends when the person has the item, has sold it, or has opened again. Source of the route: `ia/docs/flows.md`, Flow 1, and its door, Sign in.

### The steps

| Step | What the person does | What happens | Where it leads | Source |
|---|---|---|---|---|
| 1.1 | Opens Home or Cases, presses a case tile | Nothing is asked. Every public page is readable without an account and without the country check | The case screen of that case, named in the address by `?case=` | `index.html`, `catalogue.html`; `gate.md` section 1 |
| 1.2 | Reads the case: chances, values, the return, best drops | Nothing is spent. A guest sees the price and Sign in in the Commit block | Stays | `case.html`; `case.md` section 12 |
| 1.3 | A guest presses Sign in in the Commit block, or any other control that opens sign in: the header, the heart, a link into an account | A Dialog opens and checks the country, `2.1-16`. An open country passes on by itself, with no press | Step 1.4, or a refusal below | `case.html`, `kit.js`, which adds the check on a page that does not draw it; `gate.md` section 1, `D-342` |
| 1.4 | Makes the two declarations and chooses Steam, Google, Discord or X | The provider's button is live from the start. A press with a declaration missing signs nobody in: see "Checks" | The provider | `signin-dialog.html`, `signin.html`; `signin.md` section 0.10.6 |
| 1.5 | Confirms at the provider and returns | The session starts. It returns to the page the sign in was opened over, with its address: the same case, the same round. A sign in opened by its own address lands on Home. | The case screen, signed in | `signin.md`, amendments `D-138` and `D-161` |
| 1.6 | Chooses how many to open, one to five | The Segmented control moves; the stage shows as many cases; the total on the button, the balance after the open, the expected value and the number of hashes follow | Stays | `case.html?account`, `stage.js` |
| 1.7 | Reads the hash under the button | The result is already fixed and its hash printed before the press. Changing the count keeps the hashes already printed and adds to them | Stays | `stage.js`; `D-327` |
| 1.8 | Presses Open | In this order: the limits are asked, then the balance. If both pass, the full total leaves the balance at once and the reveal starts | Step 1.9, or a refusal below | `stage.js` |
| 1.9 | Watches | The button says it is rolling, `3.3-67`, and takes no second press; the count is locked. Several cases stop one after another. There is no skip and no faster mode, on purpose | Step 1.10 | `stage.js`; `case.md` sections 7.3 and 7.4 |
| 1.10 | Sees what came out | One Outcome card for each case opened. The gain is printed only when there is one; what was spent and what the items are worth stand always, `3.3-68`. The items already belong to the person; the header's value of items grows | Step 1.11 | `case.html?account&land=8`, `stage.js`; `D-221` |
| 1.11 | Does nothing | The item is kept. Keeping needs no press | My items, whenever they like | `case.md` section 8; `3.3-73` |
| 1.12 | Presses Sell, or Sell on one card of several | Sold at once, with no second question; the line beside it says it cannot be undone. The button turns into the sum received, `3.3-69`, and the balance grows | Stays | `stage.js`; `D-219` |
| 1.13 | Presses Open again | Spends nothing. The case returns to rest with the same count and new hashes; the price must be pressed again | Step 1.6 | `stage.js`; `D-219` |
| 1.14 | Presses Check this round | The verifier opens with this round's fields filled in and nothing computed yet. With several cases the link opens the list of rounds, each with its own link | Provably fair, Flow 4 | `stage.js`, `fair-prefilled.html`; `case.md` section 8.2 |
| 1.15 | Presses Share this round | Opens the page of that round as its owner sees it, with Copy the link and the take down (`D-361`). With several cases it is the round of the dearest item | Step 1.16 | `stage.js`, `result-owner.html` |
| 1.16 | The owner copies the link or takes the page down | Copy answers in words under the button, also when the browser refuses. A take down is for good, `D366-3`, and the line beside it says so before the press: every copy of the link then opens the page of `7.1-19` | `result-gone.html` | `result-owner.html`, `result.js`; `public-result.md` section 4 |

Sending to Steam is not on the outcome. It left in `D-219`; the saved line, `3.3-73`, leads to My items, where Flow 3 starts. Section 8 of `case.md` still lists it.

### The states of each step

Every page of the four nodes of this flow, 29 in all.

| Step | State | What stands on the screen | The way on | Page |
|---|---|---|---|---|
| 1.2 | Guest | Price, risk, Sign in | Step 1.3 | `case.html` |
| 1.2 | Another case | The same screen with its own table and rounds | The same | `case.html?case=warsteel` |
| 1.2 | A daily case | The same screen with no price: the wager that opens it, one open a day, `D344-2` to `D344-9`. A guest sees all of it | Sign in | `case.html?case=nova`, one address for each of the five tiers; `samples.js` |
| 1.2 | A daily case, signed in | Reached: Open, nothing is spent, and there is no Open again. Not reached: the wager it opens at and no Open. Opened: until when. With any limit in force the page does not say what was wagered | Open, or the ladder | `case.html?account&case=nova`, `case=guardian`, `case=silver`; `stage.js`, `KitDaily` in `kit.js` |
| 1.2 | Values cannot be read | A Note line says when they were last read, `3.3-11`; the value column shows no old figure. Opening stays possible. No expected value is printed. An open says what was spent and what came out, each prize reads "Not available", and there is no Sell until values can be read, `D343-7` | Open, or wait | `case-degraded.html`; `case.md` section 12 |
| 1.2 | No observed rate | The block of observed rates is replaced by one line with a link, `3.3-25` | Open, or Provably fair | `case-nocounter.html` |
| 1.3 | The check runs | One line, no control. Escape closes it and nothing follows. In the build it must not flash when the answer is instant | Waits for the answer | `gate.html`; `gate.md` section 6 |
| 1.3 | Open, with a cap | The cap in words, Continue and Not now at equal weight | Sign in, or back to reading | `gate-staged.html` |
| 1.3 | Closed by law | The refusal, its ground in one sentence, how to say the check is wrong, `2.1-1` to `2.1-3`, `D358-4` | Appeal, Provably fair, Keep browsing | `gate-blocked.html` |
| 1.3 | Not launched | The default for every country with no signed row. It is our fact, not a verdict on the law, `2.1-7` | The same three | `gate-notlaunched.html`; `gate.md` section 7.1 |
| 1.3 | The check failed | Says we could not check, not that the country is refused, `2.1-14`. Closed until the check works | The same three | `gate-unavailable.html`; `D-138` |
| 1.4 | Dialog over the case | The Sign in block in a Dialog | Declarations | `signin-dialog.html` |
| 1.4 | Its own page | The same block at its address, with a link to the cases | Declarations | `signin.html` |
| 1.4 | Pressed with nothing declared | Both Checkboxes marked, the line names both, `2.4-10` | The first Checkbox has the keyboard | `signin-blocked.html` |
| 1.4 | One declared | The line names the missing one, `2.4-20` | The missing Checkbox | `signin-consent-partial.html` |
| 1.4 | Both declared | The line says so, `2.4-19`; nothing else moves | Any provider | `signin-consent-given.html` |
| 1.4 | On the way to the provider | The pressed button is busy, a line says the person comes back, `D357-4`, `D357-5` | None until the provider opens; closing the layer stays here. Past 10 seconds: Steam is down, below | `case.html`; `?steam=down` plays a Steam that does not answer; `kit.js`, `D-357` |
| 1.5 | Steam answered and we could not confirm | Status notice, whose side it is on, a reference for support, `2.4-21` to `2.4-23` | Try again starts from the declarations; never a password field | `signin-steam-refused.html`; `signin.md` section 5 |
| 1.5 | Steam is down | Status notice, no promised time, no spinner, no automatic retry, `2.4-24`, `2.4-25` | The cases, still readable | `signin-steam-unavailable.html`; `signin.md` section 6 |
| 1.5 | Google, Discord or X is down, or its answer could not be confirmed | The same two pages with its name, `D358-1` to `D358-3` | Try again: an account opens by the way it was made | `signin-steam-unavailable.html?by=google`, `signin-steam-refused.html?by=google`; `?google=down` on a page with sign in plays the wait; `kit.js`, `D-358` |
| 1.6 | Signed in, enough money | Commit block, state funded | Open | `case.html?account` |
| 1.6 | Several chosen | The total for all, one hash for each | Open | `case.html?account&count=2`, `case.html?account&count=5` |
| 1.6 | Open is off the screen, on a phone | A bar above the Bottom bar: the count, RTP, the total and the same act, `D357-1` to `D357-3` | A press brings the page to the stage and opens; a refusal goes to its reason | `case.html?account`, scrolled; `stage.js`, `D-357` |
| 1.6 | Not enough money | Commit block, state short: both sums and Add funds beside the button, `3.3-71` | Flow 2, in a layer over this case | `case.html?case=nightfall&account&count=3`, `stage.js` |
| 1.8 | A limit the person set is in force | Nothing is spent. The line under the button names the limit and its end, `D329-7` | The block of `6.1-54` on Responsible play | `case.html?account&session=over`, `kit.js` |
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
| The country | At every sign in, the sign in page included; in the build once more on the server at Open (row 10 below). A country with no row is not launched, and a check that failed is closed too | One of the four pages above. The answer to the server is an ordinary page, never an error code | `gate.md` sections 7.1 and 7.4 |
| A limit in force: self exclusion, then a cool down, then a session limit | On the press of Open, before the balance | Refused beside the button. The first that applies is the one named | `kit.js`, `stage.js` |
| The balance covers the total | When the count changes, and again on the press | The button stays live and spends nothing; the keyboard moves to Add funds | `stage.js`; `D-219` |
| The round in the address of a result | On load | An unknown one opens the page of `7.1-19`, with the server's not found code in the build | `result.html?round=`; `public-result.md` section 6 |

### Edge cases

| What can go wrong | What must happen | Drawn? | Source |
|---|---|---|---|
| Open is pressed twice | One round, one charge | drawn | `stage.js` |
| The connection drops, or the page is reloaded, during the reveal | The round is settled and the item is credited. The person meets the interrupted page with the result, and finds the item in My items | the page is drawn. A reload in the prototype returns the case to rest; the spend, the round and the item are kept from the press, `D-345` | `case-interrupted.html`; `case.md` section 9 |
| The person asks the system for less motion | The same result in the same order with the run stilled. Price, chances and result do not change | drawn | `stage.js`; `case.md` section 7.3; `design/kit/docs/motion.md` |
| Escape | Closes an open layer. On an outcome with no layer open it returns the case to rest; the items stay | drawn | `kit.js`, `stage.js` |
| The country check is closed before it answers | Nothing follows, nothing is remembered, and the next press checks again | drawn | `kit.js`; `gate.md` section 4 |
| The person turns back at Steam | They return where they were. Nothing failed, so nothing says it did | for the build | `signin.md` section 4 |
| A signed in person opens the sign in address | They are sent on, not asked again | for the build | `signin.md` section 4 |
| Some of several items were sold | Sell all counts only what is left. When all are sold it says so | drawn | `stage.js`; `3.3-69` |
| An outcome is opened again after a sale or a send | Each item says what became of it | for the build | `case.md`, amendment `D-161` |
| A session limit runs out while the case is open | The next press of Open is refused; a round already running finishes | drawn | `kit.js`, `stage.js` |
| The run before the result | Nothing rarer and nothing dearer may pass the line, or stand next to the result, while the run slows. A near miss is forbidden | drawn | `case.md` section 7.1; `D-253` |

### The keyboard and what is read aloud

| Moment | What happens | Source |
|---|---|---|
| A layer opens | The keyboard goes into it, and back to the button that opened it on closing | `kit.js` |
| Open is pressed | The keyboard stays in the Commit block; the start is said aloud | `stage.js`; `D-329` |
| The reveal ends | The keyboard stands on Sell | `stage.js` |
| A refusal | It is said aloud and stands beside the button | `stage.js`, `kit.js` |

## Flow 1a: browse the catalogue

It starts on Cases and ends on a case screen, where Flow 1 takes over. Source of the route: `ia/docs/flows.md`, Flow 1a.

### The steps

| Step | What the person does | What happens | Where it leads | Source |
|---|---|---|---|---|
| 1a.1 | Opens Home or Cases | The shelf stands in sections, and Daily is the first. Nothing asks for an account | Stays | `index.html`, `catalogue.html`; `catalogue.md` section 1 |
| 1a.1a | Presses a tier of the Daily ladder, its name or Open case | The tier's own case screen: items, chances, and the open if it is reached | Flow 1, step 1.2 | `catalogue.html`, `index.html`; `D344-1` |
| 1a.2 | Presses a category in the bar | The page moves to that section. The bar is a jump list: it never hides a case | Stays | `catalogue.js`; `catalogue.md` section 4 |
| 1a.3 | Presses Search or Filters | One Filter drawer opens for both. Search puts the keyboard on the case name | Step 1a.4 | `catalogue-filter.html`, `catalogue.js` |
| 1a.4 | Changes something in the drawer | Only the drawer's button changes: it says how many cases would be shown. The shelf stands still | Stays | `catalogue.js` |
| 1a.5 | Presses that button | The shelf narrows. Every filter in force stands above it as a Chip with its own way off, and the address keeps the filter, so the link can be sent | Stays | `catalogue-filtered.html`, `catalogue.js` |
| 1a.6 | A guest presses the heart on a case | Sign in opens over the shelf | Flow 1, step 1.4 | `catalogue.html`, `kit.js` |
| 1a.7 | A signed in person presses the heart | The case joins the favorites, on the shelf, on Home and on its own screen alike, and the drawer can show favorites alone | Stays | `catalogue-account.html`, `catalogue.js`, `kit.js` |
| 1a.8 | Presses a tile | The case opens | Flow 1, step 1.2 | `catalogue.html` |

### The states of each step

Seven pages of nodes 3.1 and 3.2, and the two of Home.

| Step | State | What stands on the screen | The way on | Page |
|---|---|---|---|---|
| 1a.1 | Home, a guest | What the place is, featured cases, live drops | A case, or Cases | `index.html` |
| 1a.1 | Home, signed in | The same page; the header holds the balance and the value of items | The same | `index.html?account` |
| 1a.1 | The shelf, a guest | Every case with its price and risk; the daily tiers ask to sign in | A tile, Search, Filters | `catalogue.html` |
| 1a.1 | The shelf, signed in | The daily tiers say which is opened, which is open now and what the others need | The same | `catalogue-account.html` |
| 1a.1 | Part of the data is still being read | The shelf is readable; a line says what is being read | Waits, or opens a case | `catalogue-loading.html` |
| 1a.1 | A figure cannot be read | The tile says which figure is not available, `3.1-18`, `3.1-19`. The case still opens | A tile | `catalogue-degraded.html` |
| 1a.4 | The drawer is open | A draft of the filter | Apply, clear, or close | `catalogue-filter.html` |
| 1a.5 | Filtered | How many match out of how many, and the Chips. Daily and emptied sections leave with their categories | A tile, or a Chip off | `catalogue-filtered.html` |
| 1a.5 | Nothing matches | What met nowhere, `3.1-26`, `3.1-27`, and the ways to widen, `3.1-28`, `3.1-30`. Never an offer to add funds | A way to widen, or the whole shelf | `catalogue-empty.html`; `catalogue.md` section 7 |

### Checks

| What is checked | When | What a failure does | Source |
|---|---|---|---|
| A figure that is missing | When a filter or a sort uses it | It is never read as zero: the case matches no filter on that figure and stands last in the sort | `catalogue.js` |
| The filter in the address | On load | A value outside the list is ignored; a price is held inside the range | `catalogue.js` |
| Favorites, and the filter by balance, `R64` | On load | They work for an account only; for a guest the address does not switch them on | `catalogue.js` |

### Edge cases

| What can go wrong | What must happen | Drawn? | Source |
|---|---|---|---|
| The drawer is closed without its button | The shelf stays as it was | drawn | `catalogue.js` |
| A Chip is taken off | The keyboard goes to Filters, because the Chip is gone | drawn | `catalogue.js` |
| A case was retired | Its address answers with the retired page, Flow 6 | drawn | `system-404-retired.html` |
| A daily case is opened while a limit is in force | Refused, as a paid one, `D329-7` | drawn | `kit.js` |

## Flow 2: add funds inside the limit

It starts at Add funds in the header or at a balance that is too small, and ends when the coins are on the balance. Source of the route: `ia/docs/flows.md`, Flow 2.

### The steps

| Step | What the person does | What happens | Where it leads | Source |
|---|---|---|---|---|
| 2.1 | Presses Add funds | A Dialog opens over the page they are on; the same list has its own address. With the deposit limit used up, every way in leads to the page that says so, `D-364` | Step 2.2 | `deposit-dialog.html`, `deposit.html`; `deposit.md` |
| 2.2 | Chooses the country | The choice is saved, and Settings keeps the same country. The answer says that the ways to pay are the same for every country, `D364-1`: nobody has set which methods a country has | Stays | `pay.js`, `settings.js` |
| 2.3 | Types a promo or partner code | An empty field is refused beside the button. No code exists yet, so every code answers that it was not issued | Stays | `deposit.html`, `pay.js` |
| 2.4 | Chooses a method | Its form replaces the list in the same place, with a way back | One of 2.5 to 2.8 | `pay.js` |
| 2.5 | By card or wallet: provider, amount, email, one declaration, then Pay | Coins, bonus and the charge follow the amount. One payment is from $5 to $1,000, `D-362`; a lower deposit limit answers first. After Pay the button waits, names the provider and locks the fields, `4.1-106` | Step 2.9 | `deposit-card.html`, `pay.js` |
| 2.6 | By crypto: chooses the network, copies the address, sends from their own wallet | Nothing is paid here. The coin changes the networks, the rate and the minimum; the network changes the address and the warning. The bonus is counted when the coins arrive | Step 2.9 | `deposit-crypto.html`, `pay.js` |
| 2.7 | By gift card: buys a code from a reseller, types it here | The reseller is an outside page. The code is redeemed here | Step 2.9 | `deposit-giftcards.html`, `pay.js` |
| 2.8 | By skins: ticks items from their Steam inventory | The sum follows the ticks. Each item is credited at our value once Steam completes the trade. The amount on Crediting and in History is the value of the skins; the bonus is said beside it | Step 2.9 | `deposit-skins.html`, `pay.js` |
| 2.9 | Waits | The deposit is listed with its amount, its method and who the wait is on: the provider, the network, the reseller or Steam. Skins, crypto and gift cards stand in History, Deposits, from the press on, as Crediting; a card payment stands there once it lands, as Complete. A sum nobody knows yet reads `D361-2`. A payment the deposit limit refused has a row too, `D364-5`. A second press while the page leaves adds nothing | Step 2.10 | `deposit-crediting.html`, `pay.js`, `session.js` |
| 2.10 | The coins arrive | The same page says so and shows the balance, `4.1-107` | Cases, Send to Steam | `deposit-crediting.html?landed`, `pay.js` |

### The states of each step

Eleven pages of node 4.

| Step | State | What stands on the screen | The way on | Page |
|---|---|---|---|---|
| 2.1 | The layer | Methods, bonus, promo code, country | A method, or close | `deposit-dialog.html` |
| 2.1 | Its own page | The same | The same | `deposit.html` |
| 2.1 | The deposit limit is used up | The person's own limit, what counts toward it, a raise that waits, `D364-2` to `D364-4`; when the period resets, and what still works, `4.1-45` to `4.1-49` | Open from the balance, Send to Steam, lower the limit | `deposit-ceiling-reached.html` |
| 2.5 | Card and wallets | The form and the sum | Pay | `deposit-card.html` |
| 2.5 | A raise of the limit is waiting | Both limits and the moment the higher one starts, `4.1-37`. Paying inside the present limit stays open | Pay, or cancel the raise at once | `deposit-ceiling-pending.html` |
| 2.5 | Declined | Nothing left the account, no reason was given, the limit is unchanged, `4.1-76` to `4.1-78`. The form keeps what was typed | Try again, or another method | `deposit-declined.html` |
| 2.6 | Crypto | Network, address, minimum, rate, and that a limit cannot stop a transfer, `4.1-66`, `4.1-71`, `4.1-72` | Copy, then Done | `deposit-crypto.html` |
| 2.6 | No address on this network yet | The same without an address, `4.1-67` | Create my address | `deposit-crypto-nowallet.html` |
| 2.7 | Gift cards | Resellers and the code field | Redeem | `deposit-giftcards.html` |
| 2.8 | Skins | The items and the sum | Add the ticked | `deposit-skins.html` |
| 2.9 | Crediting | The record and who it waits on, `4.1-57`. Nothing is lost | Cases, Send to Steam, Support | `deposit-crediting.html` |

### Checks

| What is checked | When | What a failure does | Source |
|---|---|---|---|
| A limit that closes adding funds: self exclusion, cool down, session | On every route's act | Nothing goes through; the line names the limit and its end, `D329-7` | `pay.js`, `kit.js` |
| Card: the declaration, then the smallest deposit, then the limit used up, then the largest payment, `D-362`, then the amount over what the limit leaves, then the email | On Pay, in this order, one at a time | The reason stands above the button, the field is marked invalid and has the keyboard | `pay.js` |
| The amount as typed | While typing | Digits and one point; a comma becomes a point | `pay.js` |
| Gift card: the code is empty, too short, or the limit is used up | On Redeem | Said beside the button | `pay.js` |
| Skins: something is ticked, and the sum fits the limit | On the act | Said beside the button | `pay.js` |
| A crypto transfer below the minimum or on another network | It cannot be checked before it is sent | The warning stands beside the address, before the copy | `deposit-crypto.html` |

### Edge cases

| What can go wrong | What must happen | Drawn? | Source |
|---|---|---|---|
| Pay is pressed twice | One payment: the button takes no second press while it waits | drawn | `pay.js` |
| The deposit takes longer than it should | It keeps its line and its state; Support answers, `4.1-64` | drawn | `deposit-crediting.html` |
| A person closes the page while it is credited | The record stays in History, Deposits | for the build | `history-deposits.html`; `deposit.md` section 7 |
| Money arrives from a wallet during a limit or an exclusion | It cannot be stopped, so it is credited and counts toward the limit, `D327-4`, `D329-5` | said on the page | `responsible.html`, `deposit-crypto.html` |
| Copy is refused by the browser | The button says so in words | drawn | `pay.js` |
| A payment method in another person's name | The rule is said before Pay, `D329-2`. It can pause withdrawals, Flow 3 | drawn | `deposit-card.html` |

## Flow 2a: set a limit and stop

It starts in the footer or in the account menu and ends when the limit is in force. Source of the route: `ia/docs/flows.md`, Flow 2a. **No celebration, no count of days, no score: a limit is not a game** (`responsible.md` section 5).

### The steps

| Step | What the person does | What happens | Where it leads | Source |
|---|---|---|---|---|
| 2a.1 | Opens Responsible play | The page reads in full without an account | Stays | `responsible.html` |
| 2a.2 | Sets a deposit limit or a session limit and presses Save | A first or a tighter limit applies at once. A looser one waits a day and the present one holds until then, `D329-6` | Stays; the line answers under its own row | `rp.js`; `responsible.md` section 3 |
| 2a.3 | Starts a cool down | It applies at once. It can be made longer and never shorter, `6.1-25` | Step 2a.6 | `rp.js` |
| 2a.4 | Presses Self exclude | A Dialog asks once: when it ends, what closes, what stays open, that nobody can end it early, `6.1-40`, `6.1-44` | Step 2a.5, or back with nothing changed | `responsible-confirm.html`; `responsible.md` section 4 |
| 2a.5 | Starts the self exclusion | It applies at once, and a raise of a limit that was waiting for its day falls away (`D-361`) | Step 2a.6 | `rp.js` |
| 2a.6 | Reads what is in force | Each limit with its end as a date. Nothing counts down | Send to Steam, Support, reading | `responsible-in-force.html`; `responsible.md` section 5 |

### The states of each step

Six pages of node 6.

| Step | State | What stands on the screen | The way on | Page |
|---|---|---|---|---|
| 2a.1 | A guest | The whole page; setting a limit needs an account, `6.1-57` | Sign in, or reading | `responsible.html` |
| 2a.1 | Signed in, nothing set | The four limits | Any of them | `responsible.html?account` |
| 2a.4 | The question before a self exclusion | Both lists and the end date | Cancel, or start | `responsible-confirm.html` |
| 2a.6 | A cool down runs | Its end; the other limits can still be tightened | Send to Steam | `responsible-in-force.html` |
| 2a.6 | The session has ended | That it was reached and until when opening and adding funds are closed, `D329-4` | Send to Steam, Support | `responsible-session.html` |
| 2a.6 | Self excluded | Its end; only tightening is possible, `6.1-53` | Send to Steam, Support | `responsible-excluded.html` |

### What each limit closes

The same table for the whole product: the case screen, a daily case and every way to add funds ask it.

| Limit | Opening a case | Adding funds | Send to Steam, Support, reading | Ends |
|---|---|---|---|---|
| Deposit limit | open | closed when it is used up | open | When the period resets |
| Session limit | closed when it is reached | closed when it is reached | open | On the date the page prints |
| Cool down | closed | closed | open | On its date |
| Self exclusion | closed | closed | open | On its date; not earlier, by anyone |

Source: `kit.js`, `rp.js`; `6.1-8`, `6.1-10`; `D-327`, `D-329`. Whether selling an item and Cash out stay open is not said anywhere: row 16 below.

### Checks

| What is checked | When | What a failure does | Source |
|---|---|---|---|
| Somebody is signed in | On every act | Nothing is set; the line says a limit belongs to an account | `responsible.html`, `rp.js` |
| The amount is there and above zero | On Save | Nothing is set; the line asks for an amount | `rp.js` |
| Tighter or looser | On Save, against the limit in force | Looser waits a day; under a self exclusion looser is refused, `D329-6` | `rp.js` |
| A self exclusion already runs | On Self exclude and on a cool down | Refused: it is never doubled, shortened or lifted | `rp.js` |

### Edge cases

| What can go wrong | What must happen | Drawn? | Source |
|---|---|---|---|
| The question is left with Escape, the close or Cancel | Nothing is set and the keyboard returns to Self exclude | drawn | `rp.js`; `responsible.md` section 4 |
| The session limit is saved again while it runs | The clock runs from the first Save and is not restarted | drawn | `rp.js` |
| A limit is in force and a promotion was to be sent | It is not sent, `D329-8`, and the daily case leaves the profile | drawn | `profile.js` |
| The limit cannot be saved | The page must say it was not set. A brake that failed in silence is the worst case here | for the build | `ia/docs/flows.md`, Flow 2a, says a limit cannot fail; with a server it can |

## Flow 3: send an item to Steam, or cash it out

It starts in My items and ends when the item is in the Steam inventory, sold or on its way to a wallet. Source of the route: `ia/docs/flows.md`, Flow 3. Cash out is `D-118`.

### The steps

| Step | What the person does | What happens | Where it leads | Source |
|---|---|---|---|---|
| 3.1 | Opens My items | Every item with its value and the price of a copy on sale | Stays | `account.html`; `account.md` section 1 |
| 3.2 | Presses a card, or its tick, or Select all | The bar counts them and adds their value. On a phone it is one row until then, and it alone holds the acts, `D-350` | One of 3.3 to 3.5 | `items.js` |
| 3.3 | Presses Sell for coins | The first press asks and names the count and the sum, `D350-1`; the second within a few seconds sells. A change of the selection or another act takes the question back. This differs from the outcome, where one press sells | Stays; the items leave, the balance grows, `D329-9` | `items.js`; `settings.md`, Confirmation switches |
| 3.4 | Presses Cash out | A Dialog: the network, the address, the fee, what arrives. The request takes the items out of the grid | History, Cash out | `cashout-dialog.html`, `items.js` |
| 3.5 | Presses Send to Steam | Each item is matched with its cheapest copy on sale. Sending means buying a real copy | Step 3.6 | `withdraw.html`, `copy-picker.js`; `withdrawal.md` section 1 |
| 3.6 | Changes the copy, or takes an item out | The shelf of copies can be narrowed by float and stickers. The difference between the item's value and the copy's price goes onto the balance or is taken from it, and the sum follows | Stays | `copy-picker.js` |
| 3.7 | Presses Send | The sum is settled now and does not move again unless the person cancels, `D343-2` | Step 3.8, at Our checks | `copy-picker.js`, `withdraw-checks.html` |
| 3.8 | Watches the record | Five steps; each says who it waits on: us, the person or Steam. While our checks run no copy is bought, and Cancel this withdrawal stands under the steps | Step 3.9, or 3.8a | `withdraw-checks.html`, `withdraw-clock.html`; `withdrawal.md` section 2 |
| 3.8a | Presses Cancel this withdrawal | The record says Canceled by you, the difference goes back, the items are in My items again, `D343-3`. One press, no question: nothing is lost by it. Once the copy is bought there is no button and the page says why, `D343-5` | Send to Steam again, or My items; History, Withdrawals keeps the record | `copy-picker.js`, `withdraw-checks.html` |
| 3.9 | Accepts the trade offer in Steam | The item is delivered. The record stays in History, Withdrawals | The end | `withdraw-clock.html`, `history-withdrawals.html` |

### The states of each step

Twelve pages of node 5.

| Step | State | What stands on the screen | The way on | Page |
|---|---|---|---|---|
| 3.1 | Items held | The grid and the bar | Tick, or sort | `account.html` |
| 3.1 | Some values cannot be read | That line, `5.1-10`; the item says so and shows no figure. It is not sold, cashed out or sent while its value is unknown | Everything else | `account-degraded.html` |
| 3.1 | Withdrawals are paused | The reason in words the person can copy. Send to Steam and Cash out refuse and say why, `D348-3`; the balance is frozen, `D348-1` | Appeal, or sell for coins, `D348-2` | `account-restricted.html` |
| 3.1 | Nothing held | Why it is empty, `5.1-36` | The cases | `account-empty.html` |
| 3.4 | The Cash out layer | Networks, address, sums, what happens after, `5.1-60` | Request, or close | `cashout-dialog.html` |
| 3.6 | One item | The copy, the sum, what can stop it, `5.3-49` | Send, or cancel | `withdraw.html` |
| 3.6 | Several items | A row for each and one sum. An item with no copy on sale stays behind and does not hold the others, `5.3-39` to `5.3-41` | Send the rest, sell that one, or keep it | `withdraw-many.html` |
| 3.8 | Our checks | The steps, what was settled, until when it can be canceled | Cancel, or wait | `withdraw-checks.html` |
| 3.8 | On its way | The steps and what was settled; it can no longer be canceled | Open the offer in Steam | `withdraw-clock.html` |
| 3.6 | Not eligible | Whose limit it is and that nothing was bought or settled | My items | `withdraw-not-eligible.html` |
| 3.8 | Steam is not working | The withdrawal keeps its place, the wait is Steam's, our time limit is off meanwhile, `5.3-95`, `5.3-97` | Waits | `withdraw-steam-degraded.html` |
| 3.8 | Withdrawals are paused | The reason in words the person can copy; the balance is frozen and not reduced, `5.3-87` | Appeal, Flow 6 | `withdraw-restricted.html` |
| 3.8 | The restriction stays | The appeal and its answer on the record | Support. What happens to the money: row 1 below | `withdraw-restriction-upheld.html` |
| 3.9 | The trade offer expired | The item is still theirs. Sending again settles again at today's price, and the difference is said before the press, `5.3-65`, `5.3-67`. It is sent once: an item already on its way is refused beside the button, `5.3-110` | Send again, in the same record | `withdraw-offer-expired.html` |

### Checks

| What is checked | When | What a failure does | Source |
|---|---|---|---|
| Something is ticked | On every act of the bar | The bar asks to tick first; nothing opens | `items.js` |
| The value can be read | On Sell, Cash out and Send to Steam | Nothing is sold, cashed out or sent; with several, the line asks to untick that one, `D364-7`, `D366-12`, `D366-13` | `items.js` |
| Cash out: something is ticked, an address is there, it fits the network, the sum reaches the smallest | On Request, in this order | The reason stands in the layer and the address field is marked | `items.js` |
| Something is going out | On Send | Refused, `5.3-110` | `copy-picker.js` |
| The balance covers the difference | On Send | Refused with both sums and two ways out, `D329-1` | `copy-picker.js` |
| One press is one withdrawal | On Send and on Send again | A second press while the page leaves does nothing (`D-361`) | `copy-picker.js` |
| The price of the copy | Read again on Send | What is shown at the press is what settles | `withdraw-offer-expired.html`; `withdrawal.md` section 1 |
| The Steam trade link | Settings says nothing can be sent without it | Send to Steam refuses beside the button and leads to the field; the copies chosen and the items removed are kept for the way back, `D342-1` to `D342-3`. Open `settings-no-trade.html` first to see it | `settings-no-trade.html`, `withdraw.html`, `copy-picker.js`, `settings.js` |

### Edge cases

| What can go wrong | What must happen | Drawn? | Source |
|---|---|---|---|
| The filter hides the chosen copy | The cheapest shown is chosen. When no copy fits, the choice stays, `5.3-109` | drawn | `copy-picker.js` |
| The offer expires more than once | Every attempt stays on the record, nothing is relabeled, `5.3-83` | drawn once | `withdraw-offer-expired.html` |
| The network fee grows above the item's value before a cash out leaves | Nothing is sent, the item returns to My items, the row says why, `5.9-26` | drawn | `history-cashout.html` |
| The withdrawal is late | Our fault is said first, with the reference; Support already has it, `5.9-88`. The e-mail is row 9 below | drawn on the site | `history-withdrawals-overdue.html` |
| A limit or a self exclusion is in force | Send to Steam works as always | drawn | `responsible-in-force.html`, `withdraw.html` |
| Amounts in the Cash out ledger | They are coins, as in every other ledger | drawn | `history-cashout.html`; `design/kit/docs/rollout.md`, question 17 |

## Flow 4: check a round

It starts at a result, in History or outside the site, and ends when the person knows whether the round was changed. Source of the route: `ia/docs/flows.md`, Flow 4. No account at any step.

### The steps

| Step | What the person does | What happens | Where it leads | Source |
|---|---|---|---|---|
| 4.1 | Opens Provably fair, or Check this round on a result | The page says what a proof shows and what it does not, `1.2-6`, `1.2-8`. From a result the four fields are already filled | Step 4.2 | `fair.html`, `fair-prefilled.html?round=`; `provably-fair.md` sections 2 and 3 |
| 4.2 | Pastes the four fields, if they are empty | Nothing is computed while typing | Step 4.3 | `fair.html` |
| 4.3 | Presses Recompute | The fields are checked for shape, then compared with the round that has this hash | A state below | `fair.js` |
| 4.4 | Reads the answer | Our number, the number counted here and the ticket range it fell in | The page of this round, `D366-2`, or the end | `fair-matched.html` |

### The states of each step

Six pages of nodes 1.2 to 1.4. The three answers on a public result, node 7.1, are in Flow 1, step 1.15.

| Step | State | What stands on the screen | The way on | Page |
|---|---|---|---|---|
| 4.1 | Nothing filled | The explanation, then an empty form | Paste, or read the algorithm | `fair.html` |
| 4.1 | Filled from a round | The four fields; nothing computed yet | Recompute | `fair-prefilled.html` |
| 4.3 | The recount runs | Three steps ticked off, the ticket beside the last, `D357-6`, `D357-7`; the button is busy | None until the answer. The product adds no wait of its own | `fair-prefilled.html`, `fair.js`; `D-357` |
| 4.3 | A field has the wrong shape | Each wrong field says what is wrong with it, `1.2-33`, `1.2-35`. Nothing is cleared | Correct it | `fair-malformed.html` |
| 4.4 | The address names a round nobody knows | Empty fields, `D366-1` | Paste the four values | `fair.html?round=zzz` |
| 4.4 | It matches | Both numbers and the range | The result | `fair-matched.html` |
| 4.4 | No proof yet | The seed has not been revealed, and its field is empty and says so, `D366-4`; the round is complete, `1.2-59` | Come back later | `fair-unavailable.html` |
| 4.4 | It does not match | Said as our failure, with a reference, `1.2-56`, `1.2-58` | Report it: a ticket with the round attached, Flow 6 | `fair-proof-failed.html` |

### Checks

| What is checked | When | What a failure does | Source |
|---|---|---|---|
| The shape: the hash and the server seed are complete, the client seed is there, the nonce is a whole number | On Recompute, all four at once | Every bad field is named under itself; the keyboard goes to the first | `fair.js` |
| A published round has this hash | After the shape | The line says none has it and asks whether it was copied whole | `fair.js` |
| The other three belong to that round | After the hash | The ones that differ are named. Nothing is computed from a mix of two rounds | `fair.js` |

### Edge cases

| What can go wrong | What must happen | Drawn? | Source |
|---|---|---|---|
| The round is older than the ledger | No seed was kept, and the page says since when they are, `1.2-20`, `D327-8` | drawn | `result-noproof.html`, `history-no-seed.html` |
| The source of proofs is out of reach for a minute | Different from "never kept": the round still counts, try again later, `5.9-113`. The same round can be readable on another page | drawn, `D364-6` | `history-unreadable.html`; `history.md` section 4 |
| The mismatch is found by us first | It is reported without the person, and stands above their rounds in History, `5.9-65` | drawn | `history-mismatch.html` |
| The person doubts the chances, not the round | The page sends them to the case: published chances beside observed ones | drawn | `fair.html`, `case.html` |

**In the prototype the recount is played.** It compares the fields with the samples and opens the page of the answer. The recipe for a real one is on the page itself, under the algorithm; the build computes it in the browser.

## Flow 5: the account's own pages, and a stranger's view

It starts in the account menu, or with a stranger pressing a winner's name. Source of the route: `ia/docs/flows.md`, Flow 5.

### The steps

| Step | What the person does | What happens | Where it leads | Source |
|---|---|---|---|---|
| 5.1 | Presses their name in the header | The menu: My items, History, Withdrawals, Profile, Settings, Responsible play, Sign out | Any of them | `kit.js`, every signed in page |
| 5.2 | Opens History | Five ledgers: Rounds, Items, Deposits, Withdrawals, Cash out. Each keeps its rows for good | Stays | `history.html`; `history.md` section 2 |
| 5.3 | Narrows Rounds by case, date or still held | The count follows. When nothing is left, one act puts every filter back | Stays | `history.js` |
| 5.4 | Presses Check it on a round | The verifier with that round | Flow 4 | `history.html` |
| 5.5 | Opens Profile | The daily case, two kinds of messages, the public profile | The daily cases, a message's link, step 5.8 | `profile.html` |
| 5.6 | Marks messages read, or deletes them all | Deleting asks once more in the button itself, `D327-6` | Stays | `profile.js` |
| 5.7 | Opens Settings | Country and trade link are saved by their own button; switches act at once and say what they did | Stays | `settings.html`, `settings.js` |
| 5.8 | Opens their public profile | What a stranger sees, with a line that says so, `7.3-24` | Settings, to hide it | `player-owner.html` |
| 5.9 | A stranger presses a winner's name in the live drops or on a result | Every item the account has won, each with a way to its round. No total | Flow 4 | `player.html`; `public-profile.md` section 2 |
| 5.10 | Presses Sign out | The session ends; Home, as a guest. The same from Settings and from the menu | Home | `kit.js`, `settings.html` |

### The states of each step

Thirty pages of nodes 5.9, 5.10, 5.11 and 7.3.

| Step | State | What stands on the screen | The way on | Page |
|---|---|---|---|---|
| 5.2 | Rounds | Case, price, item, its chance and value then, its proof. On a phone the item, its figures and Check it; Details or a press on the row opens the rest, `D-350` | Check it, the public page | `history.html` |
| 5.2 | No rounds yet | What will be listed here | The cases | `history-empty.html` |
| 5.2 | One proof does not match | A Status notice above the list: it is our failure and already reported, `5.9-65` | The round | `history-mismatch.html` |
| 5.2 | Proofs that cannot be read right now | A notice; each row says so where its proof stood, `D364-6` | Try again | `history-unreadable.html` |
| 5.2 | Nothing to check | Old rounds without a seed, `5.9-73` | None needed | `history-no-seed.html` |
| 5.2 | An open that did not finish | What it was and what came out, `5.9-81` | Check this round | `history-unfinished.html` |
| 5.2 | Items | Every item won and where it went | Its round | `history-items.html` |
| 5.2 | No items yet | What will be listed | The cases | `history-items-empty.html` |
| 5.2 | Deposits | Every attempt, also the ones that failed or were refused | Add funds | `history-deposits.html` |
| 5.2 | No deposits yet | What will be listed | Add funds | `history-deposits-empty.html` |
| 5.2 | Deposits, a limit in force | Which limit closed it and until when; no payment is tried | Your limits, Send to Steam | `history-deposits-blocked.html` |
| 5.2 | Withdrawals | Each with its state and who it waits on | The record | `history-withdrawals.html` |
| 5.2 | Nothing sent to Steam | What will be listed | My items | `history-withdrawals-empty.html` |
| 5.2 | One is late | That it is ours, and the reference, `5.9-88` | Support | `history-withdrawals-overdue.html` |
| 5.2 | Withdrawals are paused | The reason to copy; the row is held, nothing is lost, `5.9-107`, `5.9-111` | Appeal | `history-withdrawals-restricted.html` |
| 5.2 | Cash out | Network, wallet, amount, state: requested, blocked or sent | None needed | `history-cashout.html` |
| 5.2 | No cash out yet | What will be listed | My items | `history-cashout-empty.html` |
| 5.5 | Messages waiting | Unread ones are marked and counted on their tab; System opens first while it has any. Promotions switched off in Settings are not listed, `D350-9` | Read, delete, follow | `profile.html` |
| 5.5 | No messages | Why it is empty, `5.10-11` | Settings | `profile-quiet.html` |
| 5.5 | Steam cannot be read | The name and picture are missing and everything else works, `5.10-30` | The same | `profile-steam-down.html` |
| 5.7 | Everything set | Trade link, its Save lit after a change, country, language, sound, limits, public profile, linked accounts, messages, an optional e-mail | Any of them | `settings.html` |
| 5.7 | No trade link | What it stops right now, `5.11-58` | Paste it | `settings-no-trade.html` |
| 5.7 | The trade link is refused | What is missing in it, `5.11-60` | A fresh link | `settings-refused.html` |
| 5.7 | No Steam account | Items cannot leave; the rest works, `5.11-13`, `5.11-15`. Link Steam opens Steam and comes back, `D366-5` to `D366-7` | Link Steam, then the trade link | `settings-no-steam.html` |
| 5.9 | A stranger looks | The items won | A round | `player.html`, `player.html?u=kestrel` |
| 5.9 | Nothing opened yet | What will be listed, `7.3-11` | The cases | `player-empty.html` |
| 5.9 | Not available | One text for "never existed" and "hidden", `7.3-14`: telling them apart would give a person away | Home, Provably fair | `player-gone.html` |
| 5.8 | The owner looks | A line says it is their page and that it is on | Settings | `player-owner.html` |
| 5.8 | The owner hid it | Only they can open it, and what still shows elsewhere, `7.3-16` to `7.3-19` | Settings | `player-hidden.html` |

### Checks

| What is checked | When | What a failure does | Source |
|---|---|---|---|
| The trade link: Steam's address, the partner number, the token | On Save, never while typing | Not saved; the line names everything missing; the field is marked and has the keyboard | `settings.js` |
| The e-mail for a late withdrawal: a whole address, or an empty field to remove a saved one | On Save email or Enter | Not saved; the line says why, `D354-14`, `D354-15`; the field is marked and has the keyboard | `settings.js` |
| The language | On choosing | English is the only live one; the choice stays and the line beside it says why | `settings.js` |
| The name in the address of a public profile | On load | An unknown one opens the page of `7.3-13` | `player-gone.html`; `public-profile.md` section 6 |

### Edge cases

| What can go wrong | What must happen | Drawn? | Source |
|---|---|---|---|
| The profile is hidden | A stranger gets the page that says there is none, its owner the hidden one, for the visit in the prototype, `D-350`. Rounds already shared stay up, and the name stays in the live drops until Make me anonymous is on, `5.11-33`. Make me anonymous hides the profile too, `D-366`, and its switch says why it stays off, `D366-9` | drawn | `settings.html`, `player-hidden.html` |
| Sound is switched in the rail and in Settings | One setting: either moves the other, and the next page keeps it | drawn | `settings.js` |
| Delete all is pressed once and left | The question is taken back | drawn | `profile.js` |
| The filters of Rounds and the length of the list | Paging is not drawn; no size is set | for the build | `history.md` section 9 |

## Flow 6: a wrong address, a document, a person to ask

It starts with any address and ends back in the product, in a document or with a ticket. Source of the route: `ia/docs/flows.md`, Flow 6.

### The steps

| Step | What the person does | What happens | Where it leads | Source |
|---|---|---|---|---|
| 6.1 | Arrives for the first time | A band asks what may be stored. Nothing beyond the necessary is stored before the answer. The page under it can be read and used | Step 6.2, or reading on | `cookie.html`; `cookie.md` section 2 |
| 6.2 | Accepts all, rejects all, or chooses | Accepting and rejecting are the same size and one press each. The answer is said aloud and the keyboard returns to the page | The page | `kit.js` |
| 6.3 | Changes the answer later | Cookie settings in the footer opens the purposes on any page | The page | `kit.js` |
| 6.4 | Opens an address that has nothing | The page says whether the link was wrong, was ours or the case is retired | Home, all cases | `system.html`; `system.md` section 3 |
| 6.5 | Meets our failure or a stop | Whose fault it is and who it waits on. Nothing reloads by itself | Try again, Support | `system-500.html`, `system-503-planned.html` |
| 6.6 | Opens a document | The short version, then the full text, then every earlier version | Stays | `legal.html`; `legal.md` section 3 |
| 6.7 | Opens Support | Questions, a form, an address. No account is needed | Step 6.8 | `support.html` |
| 6.8 | Sends a question | A ticket with a number and our deadline | `support-submitted.html?q=1` | `support.js` |
| 6.9 | Appeals a decision | Choosing that subject opens the appeal, with the decision and its reason filled in, `0.10-43`. **It needs no account:** a person who is locked out is the one who needs it | The ticket | `support-appeal.html`; `support.md` section 3; `D-319` |
| 6.10 | Follows the ticket | Waiting on us, waiting on the person, answered | Its end below | `support-waiting.html`; `support.md` section 5 |

### The states of each step

Thirty three pages of nodes 0.3, 0.4, 0.9 and 0.10.

| Step | State | What stands on the screen | The way on | Page |
|---|---|---|---|---|
| 6.1 | No answer yet | The question, `0.4-57` | Accept, reject, choose | `cookie.html` |
| 6.1 | The answer ran out | Why we ask again, `0.4-51` | The same | `cookie-expired.html` |
| 6.1 | The answer could not be saved | That this browser keeps nothing, `0.4-55` | The same | `cookie-nostore.html` |
| 6.2 | Choosing | The purposes, all off, and that nothing is recorded yet | Save | `cookie-manage.html` |
| 6.3 | Accepted, rejected, or one of the two | The answer as we have it, and when it was given | Change it | `cookie-accepted.html`, `cookie-rejected.html`, `cookie-partial.html` |
| 6.3 | Just changed | The new answer applies from now and undoes nothing before, `0.4-48` | The page | `cookie-changed.html` |
| 6.4 | A wrong address | Nothing is broken, `0.3-21` | Home, all cases | `system.html` |
| 6.4 | A link of ours was wrong | It is our mistake, `0.3-3` | The same | `system-404-internal.html` |
| 6.4 | A retired case | The address was right, `0.3-5` | The same | `system-404-retired.html` |
| 6.5 | Our failure | We know, `0.3-8`, and a reference to quote | Home, all cases, Support | `system-500.html` |
| 6.5 | Our failure, and the shell cannot load | The same without menu and header | Home, all cases | `system-500-noshell.html` |
| 6.5 | Planned work | When it comes back, `0.3-17` | Try again | `system-503-planned.html` |
| 6.5 | Overloaded | That there is no end time yet, `0.3-20` | Try again, Support | `system-503-unplanned.html` |
| 6.6 | Terms of use | Version, dates, short version, clauses | Another document | `legal.html`, `legal.html?account` |
| 6.6 | Privacy, cookies, refund and payments | The same frame | The same | `legal-privacy.html`, `legal-cookie.html`, `legal-refund.html` |
| 6.6 | Changed since you agreed | What changed; nothing is blocked now, and we ask at the next act that depends on it, `0.9-11`, `0.9-13` | Read both, Send to Steam | `legal-changed.html` |
| 6.6 | An earlier version | From when until when it governed, `0.9-87` | The current one | `legal-superseded.html` |
| 6.6 | Not published yet | That there is nothing to read and nothing was agreed, `0.9-90`. Never placeholder law | Ask us | `legal-unpublished.html` |
| 6.7 | Support | Questions and the form. **The list of the person's tickets, `0.10-105`, is shown to an account only** | Send | `support.html`; `support.md` section 7 |
| 6.9 | The appeal | The decision, our reason, the terms it was taken under, the person's words, evidence | Send | `support-appeal.html` |
| 6.9 | The appeal, a country closed by mistake | The gate's decision and reason; where the person is, `D358-5`, `D358-6` | Send; an empty field is refused in place | `support-appeal.html?d=region`, `support.js`, `D-358` |
| 6.9 | The appeal, any decision | A guest names the decision, `D358-7`, `D358-8` | The same | `support-appeal.html` without an account |
| 6.8 | Sent, about a country or another decision | The number, the deadline, `D358-9`; nothing about a balance | Waits for the answer by e-mail | `support-submitted.html?d=region`, `?d=other` |
| 6.8 | Sent | The number to copy and the deadline | Waits | `support-submitted.html` |
| 6.10 | Waiting on the person | What we asked for | Reply; the turn passes to us | `support-waiting.html` |
| 6.10 | Answered | The answer with its reason | The account | `support-answered.html` |
| 6.10 | Past our deadline | That we are late and by how much; the clock is not reset, `0.10-61` | Waits | `support-deadline.html` |
| 6.10 | The appeal was refused | The restriction stays, with its reason, `0.10-82` | The terms. What comes next: row 18 below | `support-refused.html` |
| 6.10 | The restriction is lifted | What was frozen is free and was never reduced, `0.10-94` | Send to Steam, cases | `support-upheld.html` |
| 6.9 | Nothing to appeal | No decision exists, `0.10-64`, `0.10-65` | The form | `support-nodispute.html` |
| 6.10 | No such ticket | The number may be mistyped or belong to another address, `0.10-79` | The form | `support-notfound.html` |

### Checks

| What is checked | When | What a failure does | Source |
|---|---|---|---|
| The message is there, the email can be reached | On Send, both at once | Nothing is sent; each field has its reason, `0.10-110`, `0.10-111`; the keyboard goes to the first on the page | `support.js` |
| The reply is there | On Send the reply | The same | `support.js` |
| The browser can keep the answer about storage | On the answer | It is never told that the answer was saved, `0.4-58`; only the necessary runs | `kit.js` |

### Edge cases

| What can go wrong | What must happen | Drawn? | Source |
|---|---|---|---|
| Escape on the cookie band | Before an answer it is not one: the band stays. Once an answer exists, Escape and Close shut the purposes and change nothing, `D-366` | drawn | `kit.js` |
| Try again is pressed and nothing changed | The line says it asked just now and that it is still us. No loop | drawn | `system-503-planned.html`, `kit.js` |
| The end of planned work | The page prints the hour and how far it is, and the server sends the same moment. The hour in the node, section 0.6, is older than the page: the page wins | drawn | `system-503-planned.html`; `system.md` section 5; `design/kit/docs/rollout.md`, question 22 |
| The reply arrives after a break | The deadline counts from when the ticket was sent, not from the reply | drawn | `support.js` |
| A failed proof is reported | The ticket carries the round | drawn | `support-submitted.html?r=mp9n` |
| The file added as evidence is too large or of a wrong kind | No limit is set: `support.md` section 9 leaves it open | not drawn | `support-appeal.html` |

## What travels between the pages

The prototype has no server. What it remembers lives in the browser tab and is gone when the tab closes. The build keeps all of this on the account.

| What | Where it is kept | Source |
|---|---|---|
| Signed in | The address, `?account` | `kit.js` |
| The limits the person set | `cs2-limits` | `kit.js`, `rp.js` |
| What was paid in this visit, so the deposit limit counts it | `cs2-paid` | `kit.js`, `pay.js` |
| The cookie answer | `cs2-cookie` | `kit.js` |
| The rail open or closed above 1440 px | `cs2-rail` | `kit.js` |
| The number of the next round, so two opens never share a proof | `cs2-seq` | `stage.js` |
| The country chosen in Settings | `wf-country` | `settings.js` |
| Whether there is a trade URL, as the last Settings page seen showed it | `cs2-trade` | `settings.js` |
| What was chosen on Send to Steam when it refused for want of a trade URL | `wd-kept` | `copy-picker.js` |
| Everything the account did in this visit: the balance and the value held, the rounds opened, what was sold, sent and cashed out, withdrawals with a cancel, payments, the wager of the day | `cs2-visit`, read and written through `KitSession` | `kit.js`; `stage.js`, `items.js`, `copy-picker.js`, `pay.js` write it, `session.js` puts it into the lists; `D-345` |
| The daily cases opened today | `cs2-daily` | `kit.js`, `stage.js` |
| The e-mail for a late withdrawal | `cs2-mail` | `settings.js` |
| Make me anonymous | `cs2-anon` | `settings.js`, `samples.js`, `kit.js` |
| Public profile off | `cs2-public` | `settings.js`, `kit.js`, `samples.js` |
| Round pages taken down | `cs2-revoked` | `samples.js` |

**What does not travel:** a page drawn at a state of its own, such as an empty list, a declined payment or the interrupted open, prints its own figures. The public profile does not follow the visit. In the build one open changes the header, My items and History together, as it does here.

## Figures that are samples

A figure on a screen is not a promise. These stand in for numbers nobody has set, by `D-124`. Do not build them in as rules.

| What the screen says | Where | What is real |
|---|---|---|
| How fast we answer someone who says the country check is wrong, or appeals | `2.1-4`; Support; an upheld restriction | No deadline is set. Owner: `ia/docs/pages/support.md` |
| The weekly cap in a country that is open with a limit | `2.1-11` | Comes from the country's row, once a lawyer signs it |
| The law quoted on the closed page | `2.1-3` | One row of `ia/docs/pages/markets.md`; no verdict there is signed |
| The return of a case | every case, Home | Counted from the chances and values of its table, 94.2 % of the price in every paid case; `samples-check.js` recounts it. No outside test, and no page claims one, `D-355` |
| Prices, chances, values, observed rates, rounds, seeds, balances, names of winners | `design/system/js/samples.js` | The build's data |
| The support reference | `2.4-23` | The format is the build's |
| Deposit minimum, bonus, crediting time, cash out fees, rates and minimums, the smallest sum for Steam | Flow 2, Flow 3 | `ia/docs/pages/deposit.md` section 12, `account.md` section 8 |
| The times of a withdrawal | `5.3-4`, History | Row 7 of "Decided for the build" |
| The lengths of the limits | Flow 2a | `ia/docs/pages/responsible.md` section 9 |
| How long a ticket and a cookie answer are kept | `0.10-9`, `0.4-51` | A lawyer: `support.md` section 9, `cookie.md` section 9 |
| The figures and the rating in the footer | every page | Row 3 of "Decided for the build" |

## Not decided

Nothing here may be guessed by the person who builds. The founder accepted the direction of each on 23 December 2026 (`D-331`); what is missing stands in its row. Row 18 was found with the other seven flows, `D-333`. Row 22 came with the letter, `D-354`. Row 24 came with the audit of 29 December 2026, `D-361`, and was answered the same day, `D-362`. Row 19 was found by the first exam, `D-337`, and no direction is accepted for it. "Meanwhile" is what the screens do today. Numbers do not change when a row moves to the next table.

| # | Question | Meanwhile | Who closes it | The direction |
|---|---|---|---|---|
| 1 | What happens to money and items when a restriction is upheld? May a case be opened from a frozen balance while the review runs? | The page says the check is over and that both stay the person's, and shows no way to take them out | the founder and a lawyer | Everything not in dispute can be withdrawn; no release before this is written |
| 8 | Which countries are open? | None is signed, so every one is closed by default | a lawyer | Keep it closed by default |
| 11 | How is an interrupted reveal noticed? | A page by its address | the engineer | The server knows the round was not seen to its end; show it on the next visit |
| 13 | What does the address of a result look like? | A short word | the engineer | A random one: a running number tells a stranger how many rounds were played |
| 18 | Where does a person go after a refused appeal? | The terms and our reason; the way ends | a lawyer | Name the outside body once the licence exists; until then say that none is named |
| 19 | When is identity checked, from which page does a person enter the check, and what closes while it runs? With it: the method, how long the documents are kept, the time for an answer, a second attempt | No page asks for identity: the nodes 2.7 to 2.9 are `LATER` | the founder and a lawyer | None accepted. `D-26` puts it before the first withdrawal, and row `B2` of node 2.7 forbids it as a step of that withdrawal; both must hold |
| 20 | What happens to an upgrade on a restricted account? The rest is answered, `D-366`: a return of 94.2%, a chance from 1% to 75%, nothing back on a miss, one item and no coins, only what can be sent to Steam | Nothing: node 8.3 is described and not built, `ia/docs/pages/upgrade.md` | a lawyer | Closed until the answer |
| 21 | How does rakeback work: the rate, what it is counted from, the rounding, the start, the end? Is it a sum owed or a bonus, which node 4.1 may not show as a total built up? Does a limit or a restriction stop its move to the balance? Is the rate shown before a deposit? What is loyalty in the same node? | Nothing: node 8.5 is `LATER` | the founder; the restriction, a lawyer | None accepted. `research/docs/aarrr.md` holds competitors' rates only; `research/docs/personas.md` wants the rate before a deposit |
| 22 | May the address given for a receipt or to Support be used for the letter about a late withdrawal? Must an address be confirmed by a link before we write to it? | Settings saves an address without confirming it; its line says which address is used, `D354-12` | a lawyer; the confirmation, the engineer | If the answer to the first is no, only the address in Settings is used and the second sentence of `D354-12` goes |
| 23 | A person made an account with Google and linked Steam. May they sign in with Steam? | The pages say an account opens by the way it was made; no second way in is drawn, `D-137` | the founder, with the engineer | Yes for a linked Steam, once the build can prove it is the same person; then `D358-2` names it as the other way |

## Decided for the build

Answers the screens do not show yet, `D-331`; rows 14 to 17, `D-333`. The product's code was closed when they were given.

| # | Question | What the prototype does | The answer |
|---|---|---|---|
| 2 | Who tests the return of the cases, and when? | No page says it is tested, `D-355` | Nobody yet. The word may come back only with the tester's name and the date beside the figure |
| 3 | The source of the footer's figures, the domain, the social addresses | Samples; a social mark in the footer says we have no page there yet, `D366-17` | Do not show a figure without a live source |
| 4 | What is inside the five daily cases? | As decided, since `D-344`: each tier has its own case screen with items, chances and values. The tables are samples | Publish the same table as a paid case before release. A tier and those under it together give back less than the wager that opens it costs on average |
| 5 | What does the event banner say after the event? | As decided, since `D-348`: `index.html?event=ended` has no banner; `?event=ending` shows an event ending in front of a person: Ended, the time and the link stay until the next visit | The banner leaves when the event ends |
| 6 | Several items to Steam: one trade offer or one each? Does one item without a copy hold the others? | One offer for all | One offer; an item without a copy is left out and stays in My items |
| 7 | How long may each step of a withdrawal take, and what does the published time measure? | Samples | Publish nothing until there are real withdrawals to measure |
| 9 | Is a person told outside the site that a withdrawal is late? | Only on the site. The letter is drawn in `design/kit/late-letter.html`, and Settings takes an address, `D-354` | One e-mail, `D354-1` to `D354-10`: after 24 hours, later after the published time; hours waiting for the person do not count. None when the offer waits for the person, or is canceled, expired or held by a restriction. To the address in Settings, or else the one given for a receipt or to Support |
| 10 | **Which doors to an account check the country?** Only Sign in on the case screen did, until `D-342` | Every sign in checks. An account's Open does not check again: that is the server's | Check at every sign in, and once more on the server when Open is pressed |
| 12 | Which rounds get a public page, and may an owner hide their name? | As decided, since `D-343`: Make me anonymous in Settings hides the name in best drops and on the public result, and takes the link to the profile away. The owner still sees it. Since `D-366` it hides the public profile too | A page for every round; the name is hidden by a switch in Settings |
| 14 | **What does Send to Steam do without a trade link?** It sent, until `D-342` | It refuses, as decided | Refuse beside the button and lead to the trade link in Settings, keeping the chosen items |
| 15 | May a person cancel a withdrawal that is on its way? | As decided, since `D-343`: the button stands while our checks run and is gone after | Yes, until the copy is bought; after that, no |
| 16 | What does a restriction, or a limit, do to selling and Cash out? | As decided, since `D-348`: `account-restricted.html` refuses Send to Steam and Cash out with the reason, and sells | A limit closes neither. A restriction closes Cash out and holds the balance; selling for coins may stay. A lawyer reads it before release |
| 17 | Which country counts when the one in Settings differs from the one the check found? | As decided, since `D-348`: Settings and both refusals of the check say it | The check decides what is open; the choice in Settings is only the country Add funds shows, `D366-10`. A lawyer reads it before release |
| 24 | What is the largest deposit by card or wallet in one payment? | As decided, since `D-362`: the line under the amount says it, and Pay refuses more, `D362-1`, `D362-2`. The figure is one attribute, `data-max` on the Payment panel | $1,000 in one payment, and a person may pay again. It is ours and provisional: if the payment provider's own ceiling is lower, the lower one stands in both places |

## Roll call

`ia/docs/flows.md` holds 8 flows. Described: 8. To come: 0. Left out on purpose: 0. The registry `design/_nav.js` holds 149 states. Each stands in a flow above, by its own page or as the guest, signed-in or limited view of a page that does.

| Flow | What it is | Here |
|---|---|---|
| 1 | Open a case and see the result | described |
| 1a | Browse the catalogue | described |
| 2 | Add funds inside the limit | described |
| 2a | Set a limit and stop | described |
| 3 | Send an item to Steam | described |
| 4 | Check a round | described |
| 5 | The account's own pages, and a stranger's view | described |
| 6 | A wrong address, a document, a person to ask | described |
