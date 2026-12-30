# ia/: how a node is written since 29 December 2026 (`D-363`)

1. **A node opens with `## As it is now`,** right under its title. The block says what the product does today and is the only part that is edited. When a screen changes, the block changes in the same step.
2. **Below the block stands the record:** amendments, struck text, old sections, up to 29 December 2026. It is never edited again. Where the two differ, the block is right. The record is still the place of parents, refusals of ideas and reasons.
3. **The reason of a change goes to `docs/decisions.md`.** The block names the `D-` number and tells no story: no "was", no "since", no struck text, no quotes of the founder.
4. **Seven parts, in this order, each a `###`:** Address and search; What stands on the screen; Acts; States; Ways in and out; Rules it keeps; Open. A part with nothing in it says so in one line. A global element has no address: its first part is Where it stands.
5. **A block is short: 900 words, 1 400 for the case screen and Add funds.** What a press does second by second is in `handoff/docs/behaviour.md`; what a screen is made of, in `handoff/docs/map.md`; every string, in `voice/docs/microcopy.md`. The block names the step there and does not repeat it. It quotes a string only where the words are the rule.
6. **Title, description and H1 have their home in Address and search,** and nowhere else.
7. **A state names its coloured page** by the address in `design/_nav.js`, in backticks and without a folder: `case.html?account`. The page in `ia/` makes it a link.
8. **The page in `ia/` reads the block from the file:** `<section id="now" data-node="case"></section>` as the first section of `main` after the hero, `_now.js` before `_nav.js`, and `{ id: 'now', label: 'As it is now' }` in `NAV_SECTIONS`. No text of the block is typed into html.
9. **A new node** has the block and, under it, its baseline row and its parents. It has no record yet.
10. **An unverified line is not written.** What the product does is read in `design/` and `design/system/js/`, then in the decisions; a sample is called a sample (`D-124`); what nobody decided goes to Open with its row in `handoff/docs/behaviour.md`.
11. **The map and the flows open the same way:** `ia/docs/sitemap.md` and `ia/docs/flows.md`; their pages read the block with `data-src`. A route that changes is redrawn there in the same step; a node that leaves LATER follows the steps at the end of the map's block.
