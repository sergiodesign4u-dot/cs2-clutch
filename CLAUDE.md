# CS2 Clutch

A new CS2 skin case-opening platform, designed against its closest established competitor as the baseline. Working placeholder name. This file holds rules that must hold next session. It holds no status: status lives in `README.md` and in `/_nav.js`, and nowhere else. Budget: 200 lines. A new rule enters by replacing or generalising an existing one, never by being added alongside.

## Pipeline

The stage packs live outside this repo, in `/Users/sergiyshevchenko/Claud Projects/AI Design Workflow/`: `CLAUDE.md` (course source of truth) plus `01 - Research.md` through `13 - Handoff.md`. Read the pack of the stage being worked on before its first step. Nothing from that folder is copied into this repo. The thirteen stage list is not repeated here: it lives in `/_nav.js`, which is the roadmap every page in the project renders from.

## Locked decisions

These are the stage 01 boundary answers. They were asked, not assumed, and they do not get re-derived.

| Decision | Value | Consequence |
|---|---|---|
| Language | One, English | One IA node is one page. Microcopy is strings, not keys. Voice and glossary run once. **The switcher is drawn, `D-41`: the carrier is inherited and only the dead items are deferred, so it opens nine options, one of them live, and names the absence inside the control, `D-42`, and the product carries no hreflang until a translation exists.** |
| Brand | New logo, colour register from the baseline | Amended 11 August 2026, `D-18`. The logo is new. The colour register comes from the baseline, so stage 06 collects before it derives. |
| Baseline inheritance | Structure, IA, colour, voice and visual language | See "Baseline" below. |

## Baseline

The baseline is the reference product: the closest established competitor, and its structure carries years of validated behaviour. Therefore:

- **Inherited, deliberately close to identical:** navigation model, page inventory, page composition, flows, the live drop ticker, the placement of the money and account actions. **The navigation model is two inherited carriers and no carrier holds another's kind:** a left rail owning the destinations, and a header across the whole width owning money and the account, with the logo in its middle and the rail's toggle at its left, and holding no destination at all. **Mobile carries a third the baseline does not have, a bottom bar, and it is a shortcut subset of the rail rather than a second model: every item in it exists in the rail and the rail is always the superset.** **A carrier is inherited and filled with live items. Only a dead item is deferred, never the carrier that would have held it.** So the baseline's rail of nine ships with Cases as its one live destination and the other eight as rows marked Not launched yet, a founder exception since `D-197`, as `D-42` is for the language control; a row becomes a link as its mode arrives, and the row of four game mode cards on Home returned by founder decision `D-27`, one live and three saying they are not launched, a cost printed in `home.md`. A guideline about a component may not be used to select that component. `docs/decisions.md` D-19, D-20, D-21.
- **Also inherited, by founder decision of 11 August 2026:** the colour register. Reasoning and limits: `docs/decisions.md` D-18.
- **Not inherited:** logo and motion. Copy left this list by `D-166`: the voice is the baseline's own. Typography, shape language and component look left it by `D-181`: they are collected from the baseline first, then brought to one value per job, and where the baseline gives two answers the founder picks and the loser is named. That list is a limit, not an omission.

The rule of the course still holds and outranks the resemblance target: a reference is an input, never an output. No screen is carried over whole. Where the inherited structure loses to research, research wins and the divergence is named out loud in the IA node. **And it is named in one fixed place: every node carries a baseline row, what the live product does, what we keep, what we change and why.** An unnamed divergence is how an inherited structure drifts into a different product without anyone deciding to.

**Inheriting a thing means having it written down first.** Everything in the list above is in `research/docs/baseline.md`, walked live on public pre-login pages on 11 August 2026 with proof screenshots. Reconstructing the baseline from images plus model memory is the median the input gate exists to prevent, and it reads as knowledge until someone asks where a node came from.

## Scope

Round 1 is what gets designed to colour first. Everything else carries the `LATER` mark in the IA and waits for its own round.

**Round 1:** home, case opening, registration and account, deposit, skin withdrawal to Steam, provably fair page with verification tool, geo block layer, responsible play page, public result page, roll history, profile, settings, public profile. Thirteen surfaces; how and why the list moved four times is in `docs/decisions.md` D-20, D-36 and D-90.

**LATER:** case battles, showdowns, upgrades, in-platform exchange, giveaways, leaderboards, referral programme, rakeback. **In-platform exchange is trading a skin for another skin and it stays LATER. Selling a skin back for coins is a different capability, it is in round 1 since `D-38`, and it has no backlog row at all:** the outcome screen carries it with that empty parent printed, and section 8.3 of node `3.3` keeps the argument against it intact rather than deleted.

The MVP core is refined at capability level exactly once, in `research/docs/cjm-to-be.md`: 40 MVP rows over 39 distinct capabilities, `D-24` having added the risk band and the favourite, grouped by the surface each one lives on. No other file holds a competing list. Stage 03a marked every screen and 03b marks every block, both inheriting that mark rather than deriving it a second time. `MVP` means a documented As-Is barrier recurs without the row, not merely that the mechanics still complete. An MVP that was never cut is not an MVP.

Marks travel with that backlog and are carried, not smoothed: the observed rate counter is conditional on decision `D-B`, the blocked-market list is `[?]` until re-verified against current law, the conversion cost of the age gate has no target, and two backlog rows sit in MVP with no parent in the three legal classes at all, the daily free case and the favourite, both placed there by founder decision and carrying that cost in the open. **What a founder decision put into round 1 later with no parent, the sell control `D-38`, profile and settings `D-36` and the skins deposit route `D-129` among it, prints its empty parent cell in its own node, and is counted there rather than here.** Reasoning: `docs/decisions.md` D-15.

## Information architecture

**Two layers, one stance.** The base layer answered where a person can go: seven clusters, twelve MVP screens, the routes. The detail layer answers what is on each screen and how it behaves, and every screen gets one specification with blocks, states, components and SEO. **Stance: mobile first, fully responsive, mobile base 360px.** Block priority and what sits on the first screen are reasoned from mobile, and desktop is designed deliberately rather than inherited by stretching. **SEO is decided ahead, in layers:** the structural layer, URL and slug, H1 and H2, breadcrumbs, schema, indexation and internal linking, is IA and belongs here; final copy and real query volumes belong to production. A block with no visible place is a defect of the screen.

Seven clusters by intent, not by site section: decide whether this place is real, get through the door, choose what to open and open it, put money in, take out what I earned, keep myself in check, tell someone. The screens and the numbered node map are counted once, in `ia/docs/sitemap.md`, and never derived a second time, here included: the map grows when a carrier promises a destination it does not hold and shrinks when a decision removes a state's subject. Routes, states and dead ends are in `ia/docs/flows.md`.

**Main flow:** home, case screen, sign in with its consent gate, open, outcome. **The rail carries one destination, Cases, in both states since `D-40`, and the eight LATER ways to play as rows marked Not launched yet since `D-197`**, with the ambient controls and the social links at its foot. **Provably fair and Responsible play are carried by the footer**, both under Platform, with an 18+ plate beside them (`D-363`), and **My items is the first row of the account menu**, so nothing is lost and no carrier holds another's kind. **On mobile a bottom bar carries a shortcut subset of it, Home plus Cases, in both states**, and it is below Material's floor of three in both: `D-29` printed that for one state and `D-40` widened it rather than reinterpreting the quote. The header carries the money as **two figures, balance and value of items held, both in the coin and never summed and never a score**, and money is never a bar item in either state. **The coin ships pegged and the peg is printed wherever money is spent, `D-28`:** a coin whose rate is not published is the abstraction `B7-1` describes, and that reversal of `C1` is a founder decision carrying a pattern of 7 as its cost. **Depth to the main job is two presses with an account, the case and Open.** A first visit adds Sign in, its two declarations and the provider. The country check runs at every sign in and an open country passes it with no press, `D-342`. `docs/decisions.md` D-17, D-19, D-21, D-22 and D-26.

**Screen codes carry an `S-` prefix, backlog capability codes do not.**

## Product substance

Primary JTBD, canonical wording, not paraphrased anywhere: when I am embedded in the CS2 ecosystem and want excitement beyond the game itself, I want a chance at a rare skin I actually want, with a reveal that feels real and unpredictable, so that I get the rush of a genuine drop and potentially end up with something worth having. Single owner: `research/docs/jtbd.md`. The reveal clause is load bearing, it is the whole of MVP core job 2 and of design principle 2, and it is exactly what three earlier paraphrases of this job dropped.

Primary persona is The Opener. `primary` does work, it does not only label: when two decisions conflict, the primary persona wins, and the interface is not built around secondary scenarios even though they must work. Sources: `research/docs/personas.md`, `research/docs/jtbd.md`.

Design principles, in priority order:

1. **Trust is the product.** Every visual and interaction decision answers first: does this help the user believe the drop is honest. Provable fairness is the brand, not a footnote, and since 11 August 2026 the word brand carries a stated limit: it means the product is built so that its own numbers are checkable, not that a verifier is what persuades a sceptic. What answers the doubt people actually record is published chance, current value and RTP at the moment of spending. Nothing is cut by this limit, one claim is. `docs/decisions.md` D-14.
2. **Motion serves emotion, not decoration.** Animation amplifies the reveal, signals outcomes, keeps the platform alive. Motion without an emotional or informational job gets cut.
3. **Clarity at every risk moment.** Where money is about to be spent, odds, cost and expected value are visible and legible. Cost never hides inside excitement.
4. **Dark and electric, never heavy.** High energy, neon accented, premium dark. The main stage, not a back room.
5. **Speed is trust.** Fast load, fast reveal, fast withdrawal status. Lag reads as dishonesty on a platform built on randomised outcomes.

Compliance is a first class product constraint, not a later feature: **an 18+ declaration enforced at sign in, two separate checkboxes and no press goes through until both are set, `D-26` and `D-58`, the control staying live so the refusal can say what is missing**, **identity verification before withdrawal and not in round 1, carried on the map as `LATER` so the free-entry hole stays visible**, **a market allowlist closed by default, so a market with no row is `not launched` rather than open and that is the state the geo layer is designed around, `D-23`**, responsible play tooling (deposit limits, session limits, self exclusion, cool down), provable fairness as a legal and trust requirement, staged regional rollout resting on cited law. **A limit never acquires completion mechanics, streaks, status or a session score:** at that point it stops being a boundary and becomes a reason to keep going, and that binds stages 04, 07 and 11 as much as this one. Whether this category counts as gambling is unsettled and varies by jurisdiction. Sources and citations: `research/docs/research.md`, section 7.

## How we work

**Step by step, not autonomously.** One step, then show the result and wait. Ask where an input is missing instead of filling it with a median.

**The input gate runs before step 1 of every stage.** Check that every file the pack declares as an input actually exists in this repo. List what is missing as "which file, from which stage, what it was meant to give, which step goes hollow without it". Then the user decides: fill the gap, proceed with a named hole, or substitute a source. A model without a source does not stop, it returns a median, and that is the failure this gate exists to prevent.

**Quality of research output.** Cite the source of every fact, and cite by section name rather than by line any file a later step may still edit, this one and the research sources above all: a line citation into a moving file rots silently and still reads as sourced. Never invent a number: in research, unknown is `[?]`; on a screen an unknown figure is drawn as a sample and marked as one in its node, `D-124`. Diverge then converge: several options, then the chosen one and why the others were dropped. Public and pre-login pages only, never log in. **One exception, and only one: The baseline's signed-in surfaces. The founder captures them and files dated screenshots in `research/screens/`, and from then on they are a source in the same class as a walked page, cited by shot and date.** A screenshot with no date is model memory with a picture attached. A fact about a competitor comes from a page opened in this session, not from model memory; taken from memory or from an undated article it is `[?]`, not a fact.

**Every capability names a parent, and there are exactly three legal classes:** a barrier code from the CJM As-Is map, a job from `jtbd.md`, or a named compliance constraint or design principle from this file, quoted by which one. A screen, a block or a component with no parent is cut, or carried with its orphan status printed in its own row. This holds from stage 03 on, **and from stage 06 on for every visual value too: a colour, radius, size, shadow or motion names a pair in `design/concept/docs/concept.md` "Attributes" or "Designer's taste", or a founder pick recorded with the founder's words in `docs/decisions.md`.** Contrast is measured at the pixels under it, stripes and glows included, never assumed from the fill: text against the lightest, a ring against the lightest and the darkest of every ground it crosses. Untraceable work is what gets defended later on taste alone.

**Live data.** Playwright first: it renders JS, navigates, scrolls, and saves proof screenshots into the stage `screens/` folder. Web fetch is the fallback for simple static pages.

**Acceptance happens on screen, not in a table, and on the published address, not only on localhost.** Where a stage produces a screen or text on a screen, open it in the browser at full size, never judged from a reduced shot, walk every state at 360, 600, 768, 900, 1024 and 1440px (`D-328`: the two ends alone hid cut tables), then open the live URL and check the same page there before saying it is done. Local acceptance on its own once hid a dead sidebar on every published page for three stages. **One push per finished batch, and the next waits until the previous Pages run is green:** a failed or stuck run is retried once through the Pages API after 10 minutes, then reported with its link, never retried in a loop. Deliver a fix as a prompt, not as a hand edit: a hand edit does not survive the next clone and takes the repeatability of the process with it.

**Critique runs on two instruments.** Every critique and audit step goes through Claude and through Codex (plugin `codex`, read only, stated explicitly on every call, reading this local working folder). Sets are taken independently and in full before any merge; dedup happens afterwards on complete data. Codex owns what is falsifiable in the source: contradiction between files, orphan without a parent, state absent from code, value drifted from its token, broken link, violated rule, fact without a source. Claude with a browser keeps what breaks at 360px, what breaks a layout as a string, and pixel comparisons. Every critique log carries a "found by" column. Codex unavailable: rerun on another model, and if the limit is account wide a read-only Claude subagent takes its classes and the log names it as the substitute, founder decision of 29 September 2026. Never a quiet single instrument pass. Its entry point is `AGENTS.md` in this root.

**Every drawn control answers**: it does what its label says or refuses with its reason beside it, and one figure shown on several surfaces is read from one declaration.

**Verify before fixing.** Re-read the place in the file before editing it: a parallel auditor reads a snapshot and can describe what is already gone. A finding that does not survive verification stays in the log marked "withdrawn on verification" with the reason, and is never deleted silently.

**Repeated prompt equals a rule here.** Typing the same instruction a third time means it belongs in this file, called by a trigger word, not in memory.

## Voice

**Every product string is written by `voice/docs/voice.md` and lives in `voice/docs/microcopy.md`; SEO lines live in their IA node's block C, never in both.** The voice is inherited from the baseline, `D-166`: a straight answer from someone on the scene, the number rather than the superlative, money lines that say how much, which way and who the wait is on, and a stop that says what happened and what still works. A term outside the glossary is replaced by the glossary's word; a bad string no rule rejects means the rule is fixed first. A rewritten string that breaks the layout is shortened, never re-laid out. **From stage 06 on the text in `wireframes/` is frozen:** copies in `design/` take their words from `microcopy.md`.

## Files and structure

Folder convention per stage: `docs/` for markdown sources of truth, the html page flat in the stage folder, `screens/` where proof images are needed, **and an image is committed only when a page or a doc cites it by name**: working shots stay in the scratchpad, and what no page cites leaves git for `_archive/`, which is ignored. No `html/` subfolder. `research/` holds stages 01, 02 and 02+ together; `design/` holds the whole visual half from stage 06 on. A folder is created by the stage that first writes into it. No empty folders ahead of time and no `.gitkeep`.

`index.html` is the entry point of the folder you opened, and nothing else: at the repo root it is the project roadmap, in a stage folder it is the product home screen. Where a stage has a hub listing its pages, that hub is `overview.html`. A stage may have none.

**Every markdown file gets a visible place in the browser, named by the same step that creates it.** Four legal forms: its own page registered in a nav registry, a named section on the stage page registered in that page's `NAV_SECTIONS`, a satellite page outside the roadmap registry declaring `NAV_ACTIVE`, or a root level page for an artefact that belongs to no stage, listed in the brand block of `/_nav.js` beside the roadmap link and rendering its own `NAV_SECTIONS` at root level. An artefact no one can see in a browser does not exist for the person who decides. Service files (`CLAUDE.md`, `README.md`, `AGENTS.md`) need no page.

**Critique gets a visible place too, in closed form.** Not a defect list: a "before to after" summary by class, plus three to five telling pairs, assembled after the critique closes, with a status on every row and the "withdrawn on verification" rows visible with their reasons.

**Markdown stays alive, html does not freeze.** Changing a markdown file that already has a deployed page means rebuilding the affected section of that page in the same step. If the page structure cannot hold the new material, put a visible "Updated after publication" block on it and say so out loud. **A record file, `docs/decisions.md`, `DESIGN-artifacts.md`, a critique log or `microcopy.md`, is edited in place or appended, never written whole:** a whole-file write cut `DESIGN-artifacts.md` from 33 458 bytes to 270 under `D-205` and nobody saw it for eleven days.

**The order of new work, `D-363`:** a new mode goes brief, node in `ia/`, grey flow in `wireframes/`, colour in `design/`, with the founder's yes after each; a small change goes node, then colour. **The 133 grey pages of stage 04 are history:** never recoloured, never brought up to date (`D-330`). **A node opens with "As it is now", the only part of it that is edited:** `ia/CLAUDE.md`. The etalon and the first flow are at the top of `wireframes/docs/screens.md`; the rest is in `wireframes/CLAUDE.md`.

`research/docs/personas.md` is read only: a contradiction comes back as a finding, and reopening it is a decision with its new writer named in `docs/decisions.md`.

**Sidebar comes from the root registry.** Every page carries an empty `<aside id="sidebar">`, declares `window.NAV_BASE`, optionally `NAV_SECTIONS` / `NAV_ACTIVE` / `NAV_ACTIVE_LABEL`, links `_nav.css` and loads `_nav.js`. The renderer computes active, Next, SOON, the accordion and every relative link. The single manual act is `done: true` in `/_nav.js` when a page is finished. No page writes `nav-*` rules of its own.

**Tokens; values migrate, they are never re-derived.** The system's code lives in `design/system/`, its stand and documents in `design/kit/`; stage 07's `kit.css` is frozen at `design/v4/` (`D-275`). Levels: primitive, a raw value with its origin; semantic, a role named by the surface it paints; and a component token only where no role holds the value (`D-263`). A colour read by one block stays that block's primitive (`D-278`). A value changes only by a decision named "variable, was, becomes, why" in `design/kit/docs/tokens-audit.md`, and a literal standing beside its variable is a defect. A role and a state exist in both themes or not at all.

**Two ladders, and they are different axes.** Tokens split by where the value comes from (primitive, semantic, and a component token where no role holds the value). Components split by markup nesting: level equals one plus the highest level of what the component contains, capped at three (atoms, molecules, organisms), with patterns above them from stage 09. The level is produced exactly once, as a column in `design/kit/inventory.md`, and after that it is only read: it drives the split into files, the `@import` order, the showcase groups and the assembly rounds. Grouping components by purpose at the top level is forbidden.

## Contribution to the system

**New appears first in `design/system/`, then on a screen, never the other way round** (`D-284`; the addresses in `design/kit/docs/architecture.md`, "Contribution to the system"). A component is five things at once: its css, its page, its record in `design/kit/_nav.js` in its level's group, its row in `design/kit/inventory.md` with its level, its `@import` in its level's group of `index.css`, never at the end. A rule of use is a row in "Rules of use" with its source, plus Constraints on its components' pages. A composition on three grey screens is a pattern, the same five a step up; on two, a candidate on `patterns.html`. A screen holds markup on the system's classes and nothing of its own, and enters `design/_nav.js`, and the page lists the check tools keep in their heads, in the step that builds it. **A figure has one source:** cases and rounds read `design/system/js/samples.js`, limits read `window.KitLimits`, and every batch passes `samples-check.js` and `registry-walk.js` in `design/kit/tools/`. **The cookie and gate pages are copies of Home and the case screen:** a change to the original goes into them in the same step. **Width lives there too:** two points in rem, `--bp-layer-float` and `--bp-shell-wide`; a component measures its place with `@container`; a screen's file holds no width `@media`; a third point or a new type size that switches at a width is a founder decision with its row (`D-288`, `D-293`, `D-296`; the detail in `design/system/CLAUDE.md`, rule 8).

**Motion lives in a token, a component or a pattern, never on a screen** (`D-310`; the four blocks that keep theirs are named in `architecture.md`). Three durations and three curves: a new one, or a new exception, is a founder decision with its row in `design/kit/docs/motion.md`. A new screen starts from its row in "Screens to moments" there, and every batch passes `design/kit/tools/less-motion.js`, at rest and with `--use`.

**"залишаємо" (keep it)** about a value means its token in `design/system/tokens.css`, at its level, in both themes if it is a state, and it reaches every screen by itself; about a component, `design/system/components/<name>.css` and its page `design/kit/<name>.html`; about a composition, `design/system/patterns/<name>.css` and its page. Never a value on a screen.

## Handoff

The way in for a newcomer is `handoff/handoff.html`; its sources are in `handoff/docs/`. They link to the code and never copy a value, a string or css. A change to a screen, a component or a token updates its row in `behaviour.md` or `a11y.md` and its node's block in the same step; `map.md` is written by `handoff/tools/build-map.js`. What nobody has decided stays in "Not decided" until the founder answers.

## Where things get written

| What it is | Where it goes | Owner |
|---|---|---|
| Rule that must hold next session | this file, or a zone `CLAUDE.md` | the stage that derived it |
| Status: what is done, what is next | `README.md` table plus `done: true` in `/_nav.js` | those two files only |
| Decision record: what was done, why, what was rejected | `docs/decisions.md`, never auto loaded | the stage that decided |

Closing a stage, in order: collect candidates, classify each one by the table above, **show what to delete from this file and why**, count the budget (lines before, lines after), write only after an explicit go, then update status in its own two files. Deletion is half the work and the only thing that keeps this file alive.

## Output conventions

Internal markdown is English. Chat is Ukrainian. Html pages are English. No em dash in any output file of this project: it is an AI tell. Product copy embedded in markdown (SEO text in IA nodes, glossary and forbidden phrases in voice docs, render labels) is written in the product language, while the analysis around it stays English.
