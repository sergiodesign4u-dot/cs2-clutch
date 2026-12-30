# Brief: Upgrade

Node `8.3`. 30 December 2026, by the form in `docs/roadmap.md`. **Accepted by the founder** the same day (`D-366`), with every recommendation of part 10. The node made from it is `ia/docs/pages/upgrade.md`; where the two differ, the node is right. Every figure is a sample.

## 1. In one sentence

A person puts in one item they hold, chooses a dearer one they want, sees the exact chance, and presses once: either they get it, or the item is gone.

## 2. For whom

The Accumulator first, then The Opener. Related Job 4: "When I have opened a case and landed on a skin I do not want but it has some value, I want to use an upgrade path or exchange to work toward a skin I actually care about" (`research/docs/jtbd.md`).

## 3. What we know

| Where | What is there | How we know |
|---|---|---|
| The baseline | Two shelves, my skins and skins I want, each with search, a price range and a type. Multipliers x2, x5, x10, x20. Roll under and Roll over. A link to the upgrade history. A guest sees both shelves empty | walked on 30 December 2026, `research/docs/baseline.md`, section 14 |
| The baseline's rules | A win gives the chosen item. A miss takes the item put in, nothing comes back. Balance may be added to raise the chance | its public questions page, the same day |
| The baseline's chance, return, least and most | Not known: they stand behind its sign in | `[?]` |
| Clash.gg | Return of 92.7% | `research/docs/quality-check.md` |
| skin.club | Chances from 0.001% to 80% | the same file; its source is a review, not the site itself |

## 4. The rules

1. The person chooses one item in My items, or comes with one from an outcome.
2. The shelf shows items dearer than it that have a copy on sale. A multiplier, x2, x5 or x10, narrows the shelf to that price.
3. They choose one. The page prints the chance, both values and what is lost on a miss.
4. They press Upgrade once. The item leaves My items and the round is settled at the press, as with a case.
5. The outcome: the new item is in My items, or a line says it missed. Both lead on to the same places as a case.

**The chance** is the value put in, times the return, divided by the value wanted. An item of 12.90 toward one of 47.30, at a return of 94.2%: 12.90 x 0.942 / 47.30 = **25.69%**.

## 5. Money and limits

- **What can be lost:** the whole item. No coins are spent.
- **The least and the most chance:** 1% and 75%. A dearer target than the least allows, or a nearer one than the most, is not on the shelf.
- **A cool down, a self exclusion and an ended session** close it, as they close Open. A deposit limit does not: nothing is added.
- **While withdrawals are paused** it is closed, until a lawyer has answered whether a held item may be put at risk.
- **An item whose value cannot be read** cannot be put in or chosen.

## 6. What is honest here

- **Before the press:** the chance in percent, the return, both values, and the words that on a miss the item is gone.
- **The proof** is the one a case has: the hash stands before the press; the ticket from 1 to 100,000 wins when it is inside the chance. Provably fair checks it with one more field, the chance.
- **The movement stops at the real ticket,** and its speed never depends on how near it is. No second press offered in the same place as the first, no automatic repeat.
- **A miss is told plainly and calmly:** no big minus, no red, and no offer to add funds.

## 7. States

| State | What stands there |
|---|---|
| Guest | The page reads in full with a sample pair; Sign in in the place of Upgrade |
| Nothing held | Why, and the cases |
| Nothing chosen; one side chosen | What to choose next |
| Ready | The chance, both values, Upgrade |
| No target fits | Ways to widen, or another item |
| A limit in force | Which one and its end |
| Withdrawals are paused | The reason, the appeal |
| A value cannot be read | Which one, and when it was last read |
| The price moved since it was chosen | The new chance, and the press asked again |
| The run | The act is locked; no skip |
| It hit; it missed | The outcome, Check this round, Upgrade another |
| Interrupted | The outcome in full, no replay |

## 8. Joints

| Where | What changes |
|---|---|
| The rail, `0.1` | Upgrade becomes a link beside Cases, above the heading Not launched yet |
| The bottom bar, `0.1` | Home, Cases, Upgrade |
| Home, `1.0` | Its card of the four becomes live, in the form Cases has |
| The outcome of a case, `3.6`, and My items, `5.1` | One act more: Upgrade, with the item already chosen |
| History, `5.9` | Its rounds stand in Rounds, with a filter for the way to play; the item put in reads Upgraded in Items |
| Proof, `0.14`, `1.2`; public result, `7.1` | One more field, the chance; both items on the public page |
| Live drops, `0.8` | A win is shown with its source, Upgrade |
| Published numbers, `0.11` | The return, and the hits seen beside the chances printed |
| Footer, `0.2`; SEO, `0.13` | A link under Play; the address `/upgrade` |

## 9. Not in the first version

Several items at once, coins added to raise the chance, something back on a miss, Roll over, a history of others' upgrades, any streak or reward for trying again.

## 10. Questions

The founder said yes to rows 1 to 6 as they stand. Row 7 waits.

| # | Question | Answer | Who |
|---|---|---|---|
| 1 | The return | The same 94.2% as the cases: one number to publish and to explain | the founder, `D-366` |
| 2 | The least and the most chance | 1% and 75%. Under 1% it is close to never; over 75% it is a swap with a fee | the founder, `D-366` |
| 3 | Does anything come back on a miss? | Nothing, as on the baseline, and it is said before the press. Our research notes that others give a small item back (`research/docs/ux-patterns.md`, Pattern D). A small item back would have to be paid for by a lower chance | the founder, `D-366` |
| 4 | One item, or several and coins? | One item and no coins. Coins would make it a purchase, and every rule of the balance would come with them | the founder, `D-366` |
| 5 | What can be chosen? | Any item with a copy on sale, so that what is won can be sent to Steam | the founder, `D-366` |
| 6 | Does it take a third place in the bottom bar? | Yes: Home, Cases, Upgrade. Two places are under the usual three, and it is the second way to play | the founder, `D-366` |
| 7 | A restricted account | Closed until the answer | a lawyer, not answered |

## 11. Ready when

- **Checked:** the chance on the screen equals the formula for every pair of samples; a round is proved by the same recipe; each limit refuses; no way of the movement hints at a near miss; six widths, two browsers, keyboard alone, less motion.
- **Measured after release:** how many people who hold an item try it, how many come back to it on another day, and hits seen beside chances printed. No target is set: there are no figures yet to set it from.
