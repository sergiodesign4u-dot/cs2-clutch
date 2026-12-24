# Onboarding gaps

Stage 13, step 1, 23 December 2026. What a person who was in no session could not find in this repository, or read wrongly. This is the order for the whole stage, not a report: every row names the step that closes it, and "Closed by" is filled as the steps go. Nothing was corrected before the founder answered; the four answers are `D-330`.

Its visible place is `handoff/handoff.html`, which reads this file.

## How it was taken

- **Two readers.** The builders of stage 12 left 28 questions while they built the screens (`design/kit/docs/rollout.md`, "Questions of the builders"). A new reader with a clean context then read the whole repository as a developer who starts tomorrow.
- **What the reader was denied, by path:** every critique log and its page, `tokens-audit.md`, `census.md`, `rollout.md`, `pixel-proof.html`, the memory of the sessions, the stage packs, and the diffs in git.
- **How the denial was checked.** Against the record of the reader's own commands, not against its word: no forbidden file was opened. A size count and two searches ran over the folders that hold them; they printed file sizes and file names, no contents.
- **What the reader did not do:** look at a screen. Its account of behaviour comes from the code and the text of the pages.
- **The result:** 28 things not understood, 57 conclusions. All 85 were read again in the files.

## Not understood

Verdicts: **absent**, no file answers; **open**, the repository says itself that nobody has decided; **out of date**, two files disagree and one is old; **on purpose, unwritten**, a choice was made and never written as a rule; **withdrawn**, the answer stands in a file this reader was denied.

| # | Question | Where the reader looked | Verdict | Closed at step | Closed by |
|---|---|---|---|---|---|
| N1 | What stack will this be built on, and who gives the engineer the task? | README, AGENTS, CLAUDE, architecture, backlog | absent | 5, "What this package is"; the owner is question 2 | `handoff.html`, "What this package is": no stack is chosen |
| N2 | What is the API: methods, fields, error codes? | samples.js, pay.js, sitemap, numbers | absent, and rightly: there is no server. The 16 entities of `ia/docs/sitemap.md` are the nearest thing | 5, "What this package is" | `handoff.html`, "What this package is": no API; the entities are linked |
| N3 | Is a new feature drawn in grey first? | wireframes/CLAUDE, conventions, design/_nav.js, architecture | on purpose, unwritten: `D-329` drew three pages in colour with no grey page, and no rule says so | question 1, then `CLAUDE.md` | `CLAUDE.md`, "Files and structure"; `D-330` |
| N4 | How is the rail or the footer changed on every page at once? The markup stands in each page: the rail in 4 forms, the footer in 6 | deposit.html, history-empty.html, kit.js, decisions | absent: the generator the records name is not in the repository | 7, `one-shot.md` | `one-shot.md`, "The file and its registration": there is no generator, a change to the shell is made on every page |
| N5 | What does a row of `tokens-audit.md` look like? | CLAUDE, architecture | withdrawn: the file shows it | none | the file itself |
| N6 | What are the builders' questions the handoff starts from? | README | withdrawn: the next table | none | this file |
| N7 | What happens to money and items when a restriction is upheld? | README, backlog 36, withdrawal node | open: the founder and a lawyer | 2, "Not decided" | carried to `behaviour.md`, "Not decided", row 1 |
| N8 | Who tests the RTP, and when? | README, backlog 39 | open: the founder | 2, "Not decided" | carried to `behaviour.md`, "Not decided", row 2 |
| N9 | The live source of the footer's figures, the domain, the social addresses | README, backlog 35, 37, 40 | open: the founder | 2, "Not decided" | `behaviour.md`, "Decided for the build", row 3; `D-331` |
| N10 | What is inside the daily cases? | backlog 38 | open: the founder | 2, "Not decided" | `behaviour.md`, "Decided for the build", row 4; `D-331` |
| N11 | What does the event banner show when the event has ended? | backlog 33 | open: the founder | 2, "Not decided" | `behaviour.md`, "Decided for the build", row 5; `D-331` |
| N12 | One trade offer for a basket, or one for each item? Does one item with no copy hold the rest? | withdrawal node, 9b | open: the founder; one way is drawn | 2, "Not decided" | `behaviour.md`, "Decided for the build", row 6; `D-331` |
| N13 | The real time limit of each step of a withdrawal; what p90 measures and over what window | withdrawal node, 9b | open: the founder, with data | 2, "Not decided" | `behaviour.md`, "Decided for the build", row 7; `D-331` |
| N14 | Which countries are open? | CLAUDE, withdrawal node, 9b | open: a lawyer | 2, "Not decided" | carried to `behaviour.md`, "Not decided", row 8 |
| N15 | Is a person told outside the site that a withdrawal is running late? | withdrawal node, 9b | open: the founder | 2, "Not decided" | `behaviour.md`, "Decided for the build", row 9; `D-331` |
| N16 | Which version of Playwright do the tools need? | README, design/kit/tools | absent: no `package.json`, and the tools fall back to a folder of the author's machine | 6, the clean clone | README, "Run it": the install line; the tools ran clean on 1.62.0 and 1.66.1 |
| N17 | Who is the founder, and how are they reached? | README, AGENTS, CLAUDE | absent | question 2, then 5 | `handoff.html`, "Who decides"; README |
| N18 | Does the order of `motion.js` and `pay.js` matter? 27 pages load one first, 91 the other | the pages, the heads of the scripts | absent. Read in the source: neither calls the other, both need `kit.js` before them | 7, `one-shot.md` | `one-shot.md`, "The file and its registration" |
| N19 | README says stage 13 has not begun, `_nav.js` says it has | README, _nav.js | out of date for an hour: the flag was set as the reader started | 1 | README, "Where we are", this step |
| N20 | The head of `tokens.css` says it is linked to nothing yet | tokens.css, index.css | out of date: every screen reads it since `D-274` | the product's code is closed to this stage: a row in `backlog.md` | backlog 42, closed by `D-353` |
| N21 | The same head names `design/kit/kit.css`, which now stands in `design/v4/` | tokens.css, CLAUDE | out of date | with N20 | backlog 42, closed by `D-353` |
| N22 | 515 primitives and 132 roles in `architecture.md`, 532 and 139 in the file | architecture, tokens.css | out of date: a count of 2 December that reads as today's | 3, beside the map's own count | `architecture.md`: both counts with their dates; `map.md`, "The count" |
| N23 | "Eleven scripts" in `architecture.md`, 16 in the folder | architecture, design/system/js | out of date | 3 | `architecture.md`: eleven at `D-313`, sixteen since stage 12 |
| N24 | `architecture.md` says Send to Steam has no file of its own; `index.css` loads `screens/withdraw.css` | architecture, index.css | withdrawn on verification: no such sentence stands in `architecture.md`; it says one file a screen, and Send to Steam has one | none | `map.md`, "What a component reads" |
| N25 | The File picker is level 1 in one table of the inventory and level 2 in two others | inventory | out of date: level 2 since `D-319` | 3 | `inventory.md`: "1; 2 since `D-319`" |
| N26 | Backlog 32 names four things that travel between pages; the code also keeps what was paid and the number of the round | backlog, kit.js, stage.js | out of date | 2 | `behaviour.md`, "What travels between the pages" |
| N27 | The grey conventions call the country block a dead end; the page has three ways out | conventions, flows, gate-blocked.html | out of date: three ways out since `D-326`; the grey folder is frozen, so the new text says it | 2 | `behaviour.md`, Flow 1, the states of step 1.3 |
| N28 | README: "nothing to install"; five lines below, the tools need node and Playwright | README | out of date: true of the product, not of the tools | 5 | README, "Run it": the product needs nothing, the tools need node and Playwright |

## Understood

Fifty-one of the 57 conclusions are what was meant. Six are not, or not wholly, and they cost more than what was not understood: a developer would act on them without asking.

| # | What the reader would do tomorrow | What was meant | Verdict | Closed at step | Closed by |
|---|---|---|---|---|---|
| U42 | Promise an answer to an appeal within 72 hours, as a rule of the product | 72 hours is a sample (`D-124`); the real deadline is not set. The screens print it as a fact, and only the nodes say it is a sample | **wrong** | 2: every sample figure on a screen is named as one | `behaviour.md`, "Figures that are samples" |
| U23 | Search `microcopy.md` for the newest row of a string | Take the column "Now", and "String" where Now says "kept"; a later section replaces an earlier row. That rule stands in one closed log, `rollout.md` | right by a guess | 7, `one-shot.md` | `one-shot.md`, "Words" |
| U13 | Describe the node, build the missing components, then the page; ask whether a grey page comes first, 60 % sure | the question is open | not sure | question 1 | `CLAUDE.md`; `D-330` |
| U17 | Add a page `<name>-<state>.html` and its entry in `states` | Also its strings in `microcopy.md`, its line in `less-motion.js` if it moves in a way of its own, and the copies if it is Home or the case screen. The steps are spread over several files and none names all | not the whole list | 7, `one-shot.md`, "The file and its registration" | `one-shot.md`, "The file and its registration" |
| U56 | Push one finished batch, but only when asked, 90 % sure | Right, and no file says who may push | right by a guess | question 2, then 5 | `handoff.html`, "Who decides": what is pushed is the founder's word |
| U57 | Ask whether stage 13 has begun | It has | caused by N19 | 1 | README, this step |

### The fifty-one that hold

| # | Subject | What the reader concluded |
|---|---|---|
| U1, U2 | The start | README, then CLAUDE, the rules of the system, `architecture.md`, the registry, one screen; the product opens at `/design/index.html`, the root is the roadmap |
| U3, U4 | Two themes | the product is dark only; the light one tests the roles on the stand, and every new role still gets both values |
| U5, U6 | Two copies of a screen | change `design/`, never `wireframes/`; Home and the case screen carry their cookie and gate copies with them |
| U7, U8 | Component or pattern | a look of its own is a component; a placing of ready components on three grey screens is a pattern; a component is five things at once |
| U9 to U11 | One value in `tokens.css` | it moves the whole product; the chain is read before the change; a width point is also a number in every `@media` |
| U12, U14 to U16, U18 to U21 | A new screen | a parent first, the shell from the nearest screen, no style and no motion on the page, a state drawn in its component, one filled act in view, a way out of every state |
| U22, U24 | The words | written by `voice.md`, kept in `microcopy.md`, carried into the page by hand: a change in that file alone changes no screen |
| U25 to U32 | The edge of the package | real: tokens, css, markup, states, refusals, the recipe of a round. A sample: every figure. Absent: API, base, sign in, payment, Steam, router. The addresses of the product are in `seo.md` |
| U33 to U41 | Behaviour | empty, error, waiting, paid and limited, each with its page; a missing figure is never a zero; a refusing button stays live; a limit never closes Send to Steam |
| U43 to U48 | Behaviour | the country is asked at Sign in and an unknown one is not launched; the round is fixed before the press; one press sells; a withdrawal is a purchase and is priced again when it is sent again |
| U49, U50 | Who decides | stop and ask the founder; a small conflict goes to The Opener, then to the principles in order |
| U51 to U55 | Nothing broken | `samples-check.js` and `registry-walk.js` run by the reader with no errors: 90 tiles, 13 cases, 252 rounds, 19 screens, 135 of 135 records; then the eyes at six widths |

## The builders' questions, stage 12

The same 28 rows, sorted by what is still owed. The questions in full: `design/kit/docs/rollout.md`.

| Rows | What is still owed | Closed at step | Closed by |
|---|---|---|---|
| B2, B8, B9, B10, B12, B18, B20, B23, B28 | Nothing. Answered in the system, on the page or in the backlog; B18, the line over a withdrawal that was never sent, was still marked open and was corrected by `D-327` | none | `R1` (d); `account-head.html`; `D-232`; `D-325`; `D-324`; `D-327`; backlog 32; `layout.css`; `base.css` |
| B17, B19, B22, B25, B26 | Behaviour answered in the log alone: coins in Cash out, a proof out of reach for a minute, the end of planned work, an appeal without an account, "Your tickets" for an account only | 2 | `behaviour.md`: Flow 3 (coins), Flow 4 (out of reach), Flow 6 (the end of planned work, the appeal, the tickets) |
| B3, B5 | What a screen is made of: a page that is not indexed has no SEO block; which rung is which rarity | 3 | `map.md`: "In search" under each screen; "Which rung is which rarity" |
| B1, B4, B6, B7, B11, B13, B14, B15, B16, B27 | How a screen is built, known to the builders' contract alone: what wins when a sample and the grey differ, which address keeps a person signed in, the anchors, the hidden H1, a ghost act on an empty state | 7, `one-shot.md` | `one-shot.md`: the example screen, the signed-in addresses, the hidden H1, the ghost act |
| B21 | A shared result has no picture, and no row in the backlog | question 3 | backlog 41 |
| B24 | Node 0.9 asks for "This document has changed N times"; no page and no string has it | question 4 | struck from node 0.9, `D-330` |

## Questions to the founder

| # | Question | Recommended | Answer |
|---|---|---|---|
| 1 | Does a new feature need a grey page first? | No. Its node in `ia/`, then the page in colour. The grey folder stays the history of stages 04 and 05 | as recommended |
| 2 | Who decides after the handoff, who may push, and how is that person reached? | The founder decides and says when to push; the contact is an issue in the GitHub repository, so no address is published | as recommended |
| 3 | A picture for a shared result | A row in the backlog: the build makes it from the item's own art | as recommended |
| 4 | "This document has changed N times" | Leave it out and strike the line from the node: the version history stands right below | as recommended |

## The first exam

Step 7, 23 December 2026, `D-337`. Another agent with a clean context built identity verification, nodes 2.7 to 2.9, from the documents alone. It was denied this file, the critique logs, the history in git and the sessions; the record of its commands shows none of them opened. Its screens were a probe and are deleted. Of 25 rows, 24 hold.

| # | What it stumbled on | Closed by |
|---|---|---|
| E1 | When does the check fire: before funding or before a withdrawal? | `behaviour.md`, "Not decided", row 19 |
| E2 | From which page does a person enter it? | the same row 19 |
| E3 | "Not decided" says nothing of identity; the questions stand in the node alone | row 19; `one-shot.md`, "Read first" |
| E4 | Two sentences the node requires disagree: before the first withdrawal, never on the way out | marked in node 2.7; answered with row 19 |
| E5 | The node asks for a disabled button, the product forbids one | node 2.7, block 6 |
| E6 | The node calls 2.8 and 2.9 MVP and itself `LATER` | node 2.7: `LATER` |
| E7 | Passed leads to Deposit, which has no line for it | node 2.7: shown on its own page |
| E8 | The class name `.stepper` was taken | `one-shot.md`, "Markup" |
| E9 | A screen with no grey page falls off the coverage map and links to a stranger's | `design/_nav.js` |
| E10 | What becomes a component and what stays with the screen? | `one-shot.md`, "Markup" |
| E11 | Two tables in `inventory.md`: which one decides? | `one-shot.md`, "Markup" |
| E12 | Rule C1 is a closed list; may a new screen join it? | `one-shot.md`, "Markup" |
| E13 | What shape do the strings of a new screen take in `microcopy.md`? | `one-shot.md`, "Words" |
| E14 | Which html pages are edited by hand after their md? | `one-shot.md`, "The file and its registration" |
| E15 | Counts of screens and states are typed in several files | `one-shot.md`, the same place: a command that finds them |
| E16 | The appeal page speaks of one decision only | backlog 60 |
| E17 | Its field asks for a round or a transaction | backlog 60 |
| E18 | Where in `behaviour.md` does a screen outside the flows go? | `one-shot.md`, "The file and its registration" |
| E19 | The tools ask port 8765 | `one-shot.md`, "Check your own work" |
| E20 | `registry-walk.js` stops when Google's typefaces are slow | `registry-walk.js`; `D-336` corrected |
| E21 | The node uses words the glossary replaces | `one-shot.md`, "Words" |
| E22 | The page head carries a breadcrumb the node forbids | `one-shot.md`, "Markup" |
| E23 | "In view at 360" names no height | node 2.7: 360 by 800 |
| E24 | The log of values was closed to the reader | withdrawn: a condition of the exam |
| E25 | "A string's row first, then the page" does not work in practice | `one-shot.md`, "Words": one pass |

## The second exam

Step 7, 23 December 2026, `D-338`. A third agent, on the mended documents, built the upgrade of a skin, node 8.3, which had no node file. Same bans; no forbidden file opened, though its searches printed a few rows of critique by accident, with no answer in them. Its screens were a probe and are deleted. Of 30 rows, 24 hold: **no fewer than in the first exam, so the condition is not met** and a third exam follows. Three of the 24 are the first exam's own fixes, incomplete or wrong.

| # | What it stumbled on | Closed by |
|---|---|---|
| U1 | How does a node leave `LATER`? | `one-shot.md`, "Read first" |
| U2 | Which mark does a built node take? | `one-shot.md`, "Read first" |
| U3 | How does the baseline do it? Nobody walked its page | `behaviour.md`, "Not decided", row 20 |
| U4 | Competitors give something back on a miss; do we? | row 20 |
| U5 | No formula of the chance, no return, no least or most | row 20 |
| U6 | Do limits close an upgrade? | row 20 |
| U7 | What does a restriction do to it? | row 20 |
| U8 | Is every state a file? Some live by an address | `one-shot.md`, "The file and its registration" |
| U9 | The html twins in `ia/` are not named | `one-shot.md`, the same place; the first exam's fix was incomplete |
| U10 | Roll call needs a flow first | `one-shot.md`, the same place; the first exam's fix was incomplete |
| U11 | No generator for the shell | withdrawn: the prompt says so |
| U12 | A launched mode stands under the heading of what is not launched | backlog 61 |
| U13 | What Home's card gains is hidden in its node | `one-shot.md`, "Read first" |
| U14 | A round presumes a case | backlog 62 |
| U15 | Two tables of one name in `inventory.md` | `one-shot.md`, "Markup"; the first exam's fix pointed at the wrong one |
| U16 | Counts are typed by hand | withdrawn: the prompt gives the command |
| U17 | Copy card forbids a skin the person owns | with the upgrade itself |
| U18 | The sideways shelf lives inside Copy picker | backlog 63 |
| U19 | The list of motion exceptions is closed | withdrawn: on purpose, the prompt says to ask |
| U20 | The striped head fails on the upgrade's colour, by the agent's measure | with the upgrade itself |
| U21 | A dimmed skin fails its contrast | withdrawn: the agent's own choice, mended by it |
| U22 | Checks report old debts as new | withdrawn: `a11y.md` names them |
| U23 | `less-motion.js` takes no single screen | `one-shot.md`, "Check your own work" |
| U24 | The documents are very long | `one-shot.md`, "Read first": search, do not read whole |
| U25 | Decisions are cited by number | `one-shot.md`, "Read first": the command that opens one |
| U26 | Comments in Ukrainian in `tokens.css` | backlog 64, closed by `D-353` |
| U27 | Home says "trade", and a miss gives nothing back | with the upgrade itself |
| U28 | `handoff.html` asks for a missing file | withdrawn: a condition of the exam |
| U29 | Does a feature write a decision and take a number? | `one-shot.md`, "Do not guess" |
| U30 | Where in `responsive.md` and `motion.md` does a row go? | `one-shot.md`, "Width and motion" |

## The third exam

Step 7, 23 December 2026, `D-339`. A fourth agent, on the documents mended twice, built rakeback, node 8.5, which had no node file. Same bans; no forbidden file opened, though two of its searches printed a few lines of critique, with no answer in them. Its screens were a probe and are deleted. Of 25 rows, 20 hold, against 24 and 24: **the condition is met.** It rests on the second reading: one of the five withdrawn was a condition of the exam, the other four had their answer in the documents. Four of the 20 are earlier fixes, incomplete.

| # | What it stumbled on | Closed by |
|---|---|---|
| R1 | No rule: the rate, its base, the rounding, the start, the end | `behaviour.md`, "Not decided", row 21 |
| R2 | No word in the glossary, and no way for a new one | `one-shot.md`, "Words" |
| R3 | Node 4.1 forbids a bonus built up, the feature needs one | row 21 |
| R4 | Does a limit or a restriction stop the move? | row 21 |
| R5 | The prompt leads to a card on Home, and this is no way to play | `one-shot.md`, "Read first": the way in; the second exam's fix was incomplete |
| R6 | The Account menu is copied into 117 pages | withdrawn: the prompt says there is no generator |
| R7 | Exceptions for a filled act are a closed list of pages | `one-shot.md`, "Markup" |
| R8 | A component, or one screen's block? | withdrawn: the prompt answers, it has states |
| R9 | What is loyalty in this node? | row 21 |
| R10 | Is the rate shown before a deposit? | row 21 |
| R11 | How many rounds has the sample person? | backlog 65 |
| R12 | One step at a time, or the whole feature? | `one-shot.md`, "Two moves": a feature is one step |
| R13 | Pages of `ia/` are written by hand | withdrawn: the prompt says so |
| R14 | Two figures overlap in the ledger on a phone | backlog 66 |
| R15 | `data-when` is taken, and only the code says so | `one-shot.md`, "Markup" |
| R16 | The search for counts misses numbers in words | `one-shot.md`, "The file and its registration"; the first exam's fix was incomplete |
| R17 | No example of "built, not MVP" | `one-shot.md`, "Read first" |
| R18 | Do totals in `responsive.md` and `motion.md` move? | `one-shot.md`, "Width and motion"; the second exam's fix was incomplete |
| R19 | Eight components are missing from the table the prompt names | `design/kit/inventory.md`, "The table"; the second exam's fix was incomplete |
| R20 | Are pictures shot again after a component changes? | `one-shot.md`, "Check your own work" |
| R21 | Pictures had drifted before the work | backlog 67 |
| R22 | `stand-walk.js` is not named | `one-shot.md`, "Check your own work" |
| R23 | The tool does not mark known debts | withdrawn: `a11y.md` names them |
| R24 | The Account menu's close is a white diamond on a phone | backlog 68 |
| R25 | Rules cite a file closed to the reader | withdrawn: a condition of the exam |

## Was unclear, became

23 December 2026, `D-340`, at the close of the stage.

### In numbers

| What | How many |
|---|---|
| Questions of the first reader, one with a clean context | 28 |
| of them, nobody had decided and the files said so | 9 |
| of them, two files disagreed and one was old | 9 |
| of them, no file answered | 6 |
| of them, the answer was there and the reader was denied it or missed it | 3 |
| of them, a choice made on purpose and never written | 1 |
| The first reader's conclusions that were wrong, unsure or not whole | 6 of 57 |
| Questions the builders of stage 12 had left, counted apart | 28 |
| Holes after the first exam, the second, the third | 24, 24, 20 |

### Five of them

| It was unclear | Where the answer stands now |
|---|---|
| Does a new feature need a grey page first? | It does not: `CLAUDE.md`, "Files and structure", and `D-330` |
| What does the product do when a person is refused? | `behaviour.md`, "Checks" under each flow |
| If I change this token, what moves? | `map.md`, "If a role changes" and "If a primitive changes" |
| Is 72 hours a promise? | A sample: `behaviour.md`, "Figures that are samples" |
| How does a postponed page stop being postponed? | `one-shot.md`, "Read first" |

### The critique, by class

| Class | Found | Who found it | Mended | Withdrawn, and why |
|---|---|---|---|---|
| A status that disagrees | 1 | Codex | 1: README named a closed step as the next | 0 |
| A second truth about a text | 6 | Codex 5, Claude 1 | 6: a key in place of the quoted words | 0 |
| The spec against the code | 2 | Codex | 0 | 2: the page does print a zero, and Settings does leave the person signed in; both are in the backlog, 44 and 49 |
| A check without a method | 1 | Codex | 0 | 1: it is a debt already, backlog 59 |
| Form of the project's own pages | 3 | impeccable, axe | 2: the panel's pale and small text, the width of a line | 1: the count of long dashes took hyphens for them |
| Not understood | 28, and 80 in three exams | readers | row by row, in the tables of this file | 3 and 12, each with its reason in its row |
| Understood wrongly | 6 | the first reader | 6 | 0 |

Codex read 337 rows of the behaviour and 413 of its sources, 119 closed gaps, 80 components and every link. Claude played 14 rows of the behaviour in a browser: all 14 hold.

## The stage against its contract

| What the stage had to do | Done? |
|---|---|
| The first reader and the examinees were denied the answers by path, and their commands were read afterwards | done; searches of the last two printed a few lines of critique, with no answer in them |
| Every flow has its behaviour, every row its source | done, 8 of 8 |
| "Not decided" is empty, or each row has the founder's answer | **not done:** 9 rows stay open, each with who closes it. The founder closes the stage with them, `D-340`; they block a real launch |
| The map is read from the code and has its way back | done: 19 screens, 135 states, 80 components |
| The map agrees with the last census of controls | done for components, 80 of 80; **the forms of each were not compared** |
| Every line of the accessibility checklist can be checked | done; what failed is in the backlog |
| A clean clone opens with no build | done at version v1.0, `D-336`; not repeated at the close |
| The second exam leaves fewer holes than the first | **not done:** 24 and 24. A third was held and left 20, `D-339` |
| The exam's screens are accepted whole or deleted | deleted, all three |
| The product is not changed | done, against the commit that closed stage 12. Three service files are: `design/_nav.js`, `design/kit/why.html`, `design/kit/tools/registry-walk.js` |
| Every file here has a reader | done, below |

### Who reads what

| File | Its reader | What proved it |
|---|---|---|
| `one-shot.md` | a developer, a new Claude session | the three exams began with it |
| `behaviour.md`, `map.md`, `a11y.md` | a developer | all three examinees worked by them |
| `onboarding-gaps.md` | the founder a year from now | no exam: it was closed to the examinees |
| `handoff.html` | whoever comes first | no exam: the examinees read the files under it |
| `handoff/tools/` | a developer, a new Claude session | the examinees ran them on their screens |
