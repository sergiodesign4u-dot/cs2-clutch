# Node 8.3: Upgrade

## As it is now

**Planned, not built.** Written 30 December 2026 from the accepted brief, `docs/brief-upgrade.md` (`D-366`). The product shows Upgrade as a row and a card marked Not launched yet. The grey flow is `wireframes/upgrade.html`; nothing is in colour. Figures are samples.

Upgrade: a person puts in one item they hold, chooses a dearer one, sees the chance, and presses once. A hit gives the chosen item. On a miss the item put in is gone. Parent: Related Job 4.

### Address and search

| What | Value |
|---|---|
| Address | `/upgrade`. An item chosen elsewhere comes with it: `/upgrade?item=` |
| Title | Upgrade CS2 Skins: See the Chance First |
| Description | Put in a skin you hold, choose a dearer one and see the exact chance before you press. A miss takes your item, and the page says so. |
| H1 | Upgrade a skin |
| Breadcrumb and schema | Home, Upgrade; BreadcrumbList |
| Index | Yes, the page without an item. A chosen item has no address of its own in search |

### What stands on the screen

In this order. On a phone the two items stand side by side over the dial, and the shelves are two tabs. On a wide screen the dial stands between the items, the shelves side by side under them.

1. The breadcrumb, the H1.
2. **The pair:** Your item, with its value; The item you want, with its value. An empty side says what to choose.
3. **The dial:** a ring of 100,000 tickets, the winning part filled. In it the chance, two decimals, the largest figure, and **Upgrade,** the one main act.
4. **What a miss costs:** "If it misses, your {item} is gone and nothing comes back." Right under the dial.
5. A line: the winning tickets, the return, the date of the values, the server seed hash with Copy.
6. **Your items:** what the person holds, dearest first. One that cannot be put in stays, with its reason. Each shelf has a search, a price from and to, a type and a sort, folded on a phone; only its list scrolls.
7. **Items you can get:** x1.5, x2, x5, x10 narrow it to about that many times the value put in. Each shows its value and, once an item of yours is chosen, its chance. Until then the shelf holds everything with a copy on sale and no chance.
8. **Published against observed:** the hits seen beside the chances printed, once there are rounds to count. Until then one line says so.

### Acts

| Act | What it does | When it refuses |
|---|---|---|
| Choose your item | Puts it in the pair; the other shelf shows what it can reach. Another press changes it | Its value cannot be read; it is on its way to Steam |
| Choose the item you want | Puts it in the pair and prints the chance | No item of yours is chosen: it asks for that first |
| Search, price, type | Narrow the shelf; Clear filters | Never. With nothing left it offers ways to widen |
| x1.5, x2, x5, x10 | Narrow it to about that many times your item's value | No item of yours is chosen: it asks for that first |
| Upgrade | Settles the round at the press: the item leaves My items, then the movement shows the result. On a hit the new item is in My items | Beside the button, one reason at a time, in this order: a limit in force with its end, withdrawals paused, a side not chosen, a value that cannot be read, no copy on sale any more, a value that has moved. A guest has Sign in here instead |
| Copy | Takes the whole hash | The browser refuses: Not copied, select it by hand |
| Check this round | The verifier with that round filled in | Never |
| Share this round, on a hit | The owner's page of the round | Never |
| Back to the pair | In a line with the pair and its chance, once the dial is off the screen | Never |
| Upgrade another | Empties the pair. It never repeats the round and never stands where Upgrade stood | Never |

When a value has moved, the new chance replaces the old and the person presses again. Nothing is settled at a chance they did not see.

### States

Grey pages: 8.3 in `wireframes/overview.html`.

| State | What is particular |
|---|---|
| Guest | A sample pair, marked as a sample, with its chance; Sign in in the place of Upgrade |
| Nothing held | Says so and leads to the cases; the shelf of wanted items still reads |
| Nothing chosen, one side chosen | What to choose next |
| Ready | The pair, the chance, what a miss costs, Upgrade |
| No item fits | The search left nothing, or nothing on sale lies inside the bounds: widen, or put in another item |
| A limit in force | A cool down, a self exclusion or an ended session: which one, its end, Responsible play |
| Withdrawals paused | The reason and the appeal. Closed until a lawyer answers |
| Values cannot be read | When they were last read; no chance and no Upgrade. If one item alone cannot be read, another can be put in; else My items |
| A value moved | The new chance, and the press asked again |
| The wanted item sold out | Says so; your item stays chosen |
| The movement | The act is locked; no skip and no faster mode. With less motion the result stands at once |
| Hit | The new item, its value, My items, where sending to Steam starts, Check, Share, Upgrade another |
| Miss | "It missed. Your {item} is gone." The chance it had, Check, My items, the cases, Upgrade another |
| Interrupted | The result in full, no replay |

### Ways in and out

- **In:** the rail; the bottom bar on a phone; its card on Home; the outcome of a case and My items, with the item already chosen; the footer; search.
- **Out:** My items, the verifier, the round's public page, the cases, Responsible play, the appeal, sign in and back to this page.

### Rules it keeps

- **The chance** is the value put in, times 0.942, divided by the value wanted. 12.90 toward 47.30 is 25.69%.
- **In tickets:** the chance is a whole number of tickets out of 100,000, rounded down. The round wins when its ticket is inside it: here 1 to 25,690.
- **The bounds:** 1% to 75%. So an item can reach from about 1.26 to 94.2 times its value; nothing outside is on the shelf.
- **One item, no coins.** The balance does not move and no deposit limit is asked.
- **Only an item with a copy on sale can be chosen,** so that what is won can be sent to Steam.
- **The hash stands before the press** and the round is proved by the recipe of `0.14`, with one more field, the winning tickets.
- **The movement stops at the real ticket.** One length and one curve for every round, slowing to its end, whatever the result and however near it came.
- **Nothing tells the result early:** the live drops stand still from the press until the outcome is left, and the header's value of items held changes with the outcome.
- **A miss is calm:** no minus, no red, no sum of losses, no Add funds, no automatic repeat, no streak.
- **An unread value is never zero** and gives no chance.

### Open

What this node adds to the brief stands below, under "Beyond the brief".

- **A restricted account:** a lawyer. `handoff/docs/behaviour.md`, row 20.
- **After how many rounds the observed rate is shown, and in which bands of chance:** the founder, with the first real figures.
- **Whether a chosen copy is held** between the choice and the press: the engineer. Until then the press checks it again.

## Beyond the brief

Seven things the brief did not say. The founder accepted them with the node, 30 December 2026 (`D-366`).

1. An upgrade does not count toward the wager of the daily tiers: no coins are spent.
2. In My items the act stands in the bar, for one ticked item, and not on each card: the card has no upgrade act by `0.6`.
3. Live drops show hits and never misses, as they show wins of cases. The observed rate on this page keeps the picture whole.
4. A miss has a public page too, reached from History. Share is offered on a hit alone.
5. An item lost on a miss reads Lost in an upgrade in Items. In Rounds the item put in and its value stand where a case and its price stand.
6. The proof shows the winning tickets in the place of the ticket range, both values as they were at the press, and no drop table version.
7. After several cases, Upgrade stands on each item of the outcome, as Sell does. It is a third act beside the two of `D-219`.

The grey flow added four more, accepted the same day (`D-367`):

1. The movement stops at the ticket. Its first form, a flat scale at one speed, was replaced by the dial (`D-368`).
2. A choice moves the screen on: from the person's own item to the items to get, and from there back to the pair. Change stays under both.
3. x2, x5 and x10 show items from 0.7 to 1.4 of the exact sum.
4. After a miss, See the cases stands beside My items and Check this round.

The second grey flow, 31 December 2026 (`D-368`): the dial with the act in it, filters on both shelves, x1.5, the pair in one line while the dial is off the screen.

## Joints

What changes elsewhere on the day it goes live, and not before.

| Where | What changes |
|---|---|
| Rail, `0.1` | Upgrade becomes a link under Cases, above the heading Not launched yet, which keeps seven rows |
| Bottom bar, `0.1` | Home, Cases, Upgrade |
| Home, `1.0` | Its card becomes live, in the form Cases has |
| Case outcome, `3.6`; My items, `5.1` | The act Upgrade, with the item chosen; after several cases, one on each item. Never the main button |
| History, `5.9` | Its rounds stand in Rounds with a filter for the way to play; the item put in reads Upgraded in Items, or Lost in an upgrade |
| Proof, `0.14`; verifier, `1.2`; public result, `7.1` | The winning tickets, both values at the press, no drop table version; both items on the public page |
| Live drops, `0.8` | A hit names its source, Upgrade |
| Published numbers, `0.11` | The return, and the hits seen beside the chances |
| Responsible play, `6.1` | "What a limit closes" names Upgrade beside opening |
| Footer, `0.2`; SEO register, `0.13` | A link beside the cases; a row for `/upgrade` |
| Terms, `0.9` | The rules of an upgrade: counsel |

## Baseline row

Walked without an account on 30 December 2026, `research/docs/baseline.md`, section 14.

| The live product | We keep | We change | Why |
|---|---|---|---|
| A dial with the act; under it two shelves, mine and wanted, with search, price and type. On a phone the wanted one stands first | The pair and the two shelves | No filter by type in the first version; on a phone your items stand first | Search and price are enough for one item, and the chance needs your item first |
| x2, x5, x10, x20 | x2, x5, x10 | No x20 | Its chance is 4.71%. It stays reachable by price; a button would push toward it |
| Roll under and Roll over | Nothing | One direction | One direction is enough to state one chance. Whether theirs differ is `[?]` |
| Balance may be added to raise the chance | Nothing | One item, no coins | The founder, `D-366` |
| A miss takes the item, nothing comes back | The same | It is said above the act, before the press | Design principle 3 |
| A guest sees both shelves empty | Nothing | A guest sees a sample pair and the wanted items | Design principle 1 |
| Its chance, return and bounds: `[?]`, behind its sign in | Nothing | Ours are published | Design principle 1 |

## Parents

- **Related Job 4,** `research/docs/jtbd.md`: from a skin I do not want toward one I do.
- **Design principle 1,** the chance, the return and the proof; **principle 2,** the movement; **principle 3,** what a miss costs, above the act.
- **The compliance constraint** "responsible play tooling": the three limits that close it.
- **Founder decisions:** `D-366` for the return, the bounds, the miss, the one item, what can be chosen and the bottom bar.
