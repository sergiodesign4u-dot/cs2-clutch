# Motion: the census, the moments, the character (stage 11)

Written at stage 11 step 1, 21 December 2026 (`D-298`). The founder: "давай как рекомендуешь" (let's do as you recommend), to the step's three tables and to Q1 and Q2 below. Its page is `design/kit/motion.html`, registered in `/_nav.js` as the Design System group's fourth child and on the stand's panel in Foundations after Responsive; step 2 built it (`D-299`), and it shows every table of this file.

Three parts in a fixed order: **A**, what moves today and with which numbers, measured; **B**, the moments where motion has a job, from two corpora; **C**, the character of at most three moments, from references. Step 2 added the tokens and their reduced motion block (below, before part A); the components' motion comes at step 3.

## The founder's decisions at step 1

- **Q1, a fourth job.** The course allows three jobs, connection, status and response, and cuts every motion without one. `CLAUDE.md` design principle 2 names a fourth, and it is kept: **emotion**, bounded by principle 2's own three phrases, "amplifies the reveal", "signals outcomes", "keeps the platform alive". The founder's approved motion of v4 (`D-209`, `D-235` and the stage records) stays; it moves onto tokens and obeys reduced motion like the rest. Any motion with none of the four jobs is cut.
- **Q2, the states that are missing.** The eight component states missing below (part B, "STATE NEEDED, components") are ordered at step 3 by stage 08's five-part rule, never drawn as a class no product wears. The six processes that exist only in the grey screens (part B, "STATE NEEDED, screens") are carried as rows for stage 12, which builds those screens; this stage draws none of them.
- **Part C's source, option (a), founder of 21 December 2026.** motionsites, the course's language source, could not be used: the free plan's three prompts were spent, 0 left. The character comes from the founder's own approved v4 motion, plus one live look at the benchmark's public page.

## Step 2: the tokens (`D-299`)

The tokens of motion are primitives in `design/system/tokens.css`, at the end of the primitive block, by the same mechanism as the radii, the spaces and the points of width; no new level of tokens. Time is not colour, so none has a theme pair. Each carries its origin in a comment; the page shows those comments as they stand in the file.

### The four jobs

| Job | What it says | Seen by | Reads |
|---|---|---|---|
| Connection | where this came from and where it went | the page stays under a layer; a menu drops from its trigger | `--dur-base` or `--dur-slow`, `--ease-enter` and `--ease-exit`, `--move-sm` or `--move-md` |
| Status | what is happening now | a mark pulses in opacity while a wait runs, the words cross when it ends | a loop of its own; `--dur-base` for the change |
| Response | the press was heard | the fill changes under the pointer, the control gives under a press | `--dur-fast`, `--ease-standard` |
| Emotion, the fourth (Q1 of step 1) | the reveal, the outcome, a live platform: principle 2's three phrases | the founder's approved v4 motion, on its own pages | its own tokens, sorted at step 3 |

### The registry of durations

| Token | Value | Job | Why this number |
|---|---|---|---|
| `--dur-fast` | `200ms` | response: hover, press, focus | The founder's pick on the Motion page (`D-300`), over 150: the value the product already writes most, 72 times in part A, so the answer keeps the pace people see today. Part A: one job written at six values, 80 to 250ms; all six come to this at step 3. |
| `--dur-base` | `300ms` | a change inside a component | The founder's yes at step 3 (`D-301`), up from 250: beside `--dur-fast` at 200 the two read as one speed. Part A, the middle band 220 to 350ms; 300 is what the product writes most after 200, 19 times. |
| `--dur-slow` | `400ms` | a large element appearing | The founder's `--motion-disclosure` .4s (`D-209` carried by `D-235`), the one appearance the product already draws; part A, 400 and 450 written ten times each. Needed: the answer slides open, the ticker's row makes room; the dialogs and the rail's drawer take `--dur-base` (`D-305`). |

No fourth: no row of part B stays open without one. The loops (the live dot's 1.6s, the banner's, the rare marks') are not durations of a job but the length of a loop, and the emotion job's own.

### The registry of curves

| Token | Value | Job | Where it comes from |
|---|---|---|---|
| `--ease-standard` | `cubic-bezier(.25, .1, .25, 1)` | most transitions: a state changing in place and back | No row in part C, so derived from its job and from the census: the keyword `ease` written out, 93 of the product's written curves. |
| `--ease-enter` | `cubic-bezier(.2, .7, .2, 1)` | an element arriving: a sharp start, a long settle | Part C, row 1 (a layer appears): the founder's disclosure curve, `--motion-ease-disclosure` (`D-209` carried by `D-235`). Tones T3 and T4 refuse a spring on a layer, so `--motion-ease-open` was not taken. |
| `--ease-exit` | `cubic-bezier(.5, 0, .75, 0)` | an element leaving: a slow start that shuts fast | The founder's fold, `--motion-ease-fold` (`D-209` carried by `D-232`), the one exit the product already draws. Part C has no exit row; the fold is the job's own curve, already approved. |

No spring and no overshoot: they read as "something went wrong" in exactly the states a person least wants it. The overshoots v4 drew, `--motion-ease-pop`, `--motion-ease-bounce` and `--motion-ease-open`, are read today on lifts, pops and the case stage's columns; step 3 confirms each as the emotion job's or moves it onto one of the three.

### Named exceptions, the whole list

Everything else takes one of the three durations and one of the three curves. A ninth row is the founder's decision.

| What | Its own length or curve | Why it stays | Decided |
|---|---|---|---|
| Case stage, How this case works | about thirty lengths, .2s to 4.6s; `--motion-ease-open`, `--motion-ease-settle` | one choreography each: the reveal | `D-305` |
| Event banner | .9s and .6s | a scene that lives, not an answer to a press | `D-303` |
| Pictures under the pointer, the figure mark's arrow | `--motion-ease-pop`, a small bounce | one gesture for every skin and case | `D-303` |
| A rare drop landing in the ticker | .5s to .8s; `cubic-bezier(.2, .9, .3, 1.3)`, one overshoot | it signals an outcome; the founder kept the landing whole | `D-303`, its curve named by `D-310` |
| The rare marks, the icon stories, a favourite's heart | their own lengths in the file or in `motion.js` | emotion; with less motion none of them plays | `D-301`, `D-310` |
| The five stars of the trust badge | `--dur-base`, `--ease-enter`, one after another | a small scene, not the badge's answer | `D-310` |
| A missed tick, at Sign in and Add funds | the row nudges 4px to each side, `--dur-base` | the one exception to "a refusal does not shake": it shows which box to tick, and the words stay calm | `D-310` |
| Every loop | its own length | a loop is not one of the three durations; each stops with less motion | `D-299` |

### Distances

| Token | Value | Job | Where it comes from |
|---|---|---|---|
| `--move-sm` | `.25rem` (4px at 16px) | a small move: a menu dropping from its trigger, a field nudged on a refusal | `--space-1` in the Popover's drop and the Field's nudge. The founder's card lift `--size-lift` 3px (`D-209`) is the same order; step 3 decides whether it reads this. |
| `--move-md` | `1.5rem` (24px at 16px) | a layer rising into place | Part C row 1, "the card rises a short way": `--space-5` in the Popover's rise. Past one and a half times an element's height a move reads as travel, not as connection. |

### Reduced motion, and how it works

Written in the same pass as the tokens, directly under the primitive block:

```css
@media (prefers-reduced-motion: reduce) {
  :root { --dur-fast: 1ms; --dur-base: 1ms; --dur-slow: 1ms; --move-sm: 0px; --move-md: 0px; }
}
```

- **One mechanism.** The tokens are redefined, not thirty rules: every component that reads `var()` obeys by itself, and every component stage 12 adds will obey knowing nothing about it.
- **Why `@media` works here and did not at stage 10.** There a query was asked about a variable's value, `@media (width < var(--bp))`, and a media condition is computed before any variable exists. Here nothing is asked of a variable: inside the query a variable is redefined, which is the ordinary cascade.
- **1ms, not 0.** A transition of 0 fires no `transitionend`, and a script waiting for one would wait for ever. A move becomes 0px; what still changes is opacity and colour, which reduced motion allows.
- **Not in the block: the emotion job's loops.** A loop at 1ms flickers, so a loop stops by `animation: none` in its own component, as the 43 rules of part A do today.
- **No safety net on `*` yet.** A rule putting every transition at 1ms `!important` would turn step 5's check green on nothing, hiding every component that does not read these tokens. The audit runs without it first; then the net is decided.
- **On the page** a switch puts a class on the page's root that redefines the same five tokens, to show what such a reader sees. It is not the check: step 5 emulates the setting in the browser on every screen.

### Not yet: what later steps fill

- **Components** (step 3): each component's transitions onto these tokens, the `--motion-*` tokens of v4 sorted, 26 of 28 left, the 9 declarations of the screen files put on the tokens where they stand, the eight missing states of Q2. All three rounds, the atoms, the molecules and the organisms, are done (below).
- **Patterns, screen states and the move between screens** (step 4): done, below (`D-307`): nothing moves between screens.
- **What the override does not reach** (step 5): done, below (`D-308`).

## Step 3: the components (`D-300` to `D-305`)

### Round 1, the atoms

Every one of the 27 atoms has a verdict, written before any css so that none is passed over in silence, and since `D-301` the css does what the table says. **27 atoms: 18 move, 9 do not** (17 at round 1; the Status steps joined at step 4, `D-307`). The last column is the computed style on each component's page, the same in Chromium and WebKit; with less motion every transition reads 1ms and no loop runs. Each of the 17 has a Motion part under States on its own page. The molecules and the organisms follow in their own rounds.

| # | Component | States | Moment rows | Verdict | Before | Now, or why not | Measured |
|---|---|---|---|---|---|---|---|
| 1 | Button | hover, focus, press, disabled, busy | 1 to 9 | moves | colours `.2s`, the tile and close `.15s` to `.2s`, the press `.08s`, the sheen `.6s`, the busy loops 1.2s and 1.6s | colours, glow, cross and press on `--dur-fast`; the light on `--dur-slow`, in and back out; the tile and the close press (S7) | background-color, box-shadow .2s; background-position .4s; rotate .2s |
| 2 | Text link | hover, focus | 10 to 12 | moves | colour `.2s` | colour on `--dur-fast` | color .2s |
| 3 | Disclosure | focus, open; hover (S1) | 13, 14 | moves | the plus `.35s`, its colour and the edge lines `.3s`; the answer slides at `.4s` by script | the plus, its colour and the lines on `--dur-base`; the slide on `--dur-slow` by script; the row's edge under the pointer on `--dur-fast` (S1) | box-shadow .2s; rotate, background-size, color, opacity .3s; the slide 400ms, the words 300ms |
| 4 | Favourite toggle | hover, focus, pressed | 15 to 17 | moves | the glyph grows in `.2s`; the ring and colour jump | heart, ring and colour on `--dur-fast` | color, box-shadow, scale .2s |
| 5 | Tabs | hover, press, focus, current | 18 to 21 | moves | nothing, the states jump | ground, colour and line on `--dur-fast` | background-color, color, box-shadow .2s |
| 6 | Segmented control | hover, press, focus, chosen | 22 to 25 | moves | nothing, the states jump | ground, ring and colour on `--dur-fast` | background-color, color, box-shadow .2s |
| 7 | Popover menu | trigger focus, open, option hover and focus, chosen; trigger hover (S4) | 26 to 31 | moves | the caret `.2s`, the list drops in `.18s`, the phone sheet rises in `.28s`; options jump | caret, lists and sheet on `--dur-base`; the options and the trigger's hover (S4) on `--dur-fast`; the caret moves by `translate`, not by its margin; the language list, which jumped, lifts from its trigger | background-color, color, box-shadow .2s; rotate, translate .3s; popover-lift, popover-drop .3s |
| 8 | Breadcrumb | link hover, focus | 32, 33 | moves | nothing, the colour jumps | colour on `--dur-fast` | color .2s |
| 9 | Text field | focus, refused | 34, 35 | moves | nothing, the ring jumps | the ring on `--dur-fast`; no hover, by design (S8) | box-shadow .2s |
| 10 | Text area | focus, refused | 36, 37 | moves | nothing, the ring jumps | as the Text field | box-shadow .2s |
| 11 | Checkbox | hover, checked, focus | 38 to 40 | moves | fill and ring `.15s` | fill and ring on `--dur-fast` | background-color, box-shadow .2s |
| 12 | Radio | hover, checked, focus | 41 to 43 | moves | fill and ring `.15s` | fill and ring on `--dur-fast` | background-color, box-shadow .2s |
| 13 | Switch | on, focus | 44, 45 | moves | track and thumb `.2s` | track and thumb on `--dur-fast`; no hover, by design (S9) | background-color, box-shadow, translate .2s |
| 14 | Range | focus; hover and press (S5) | 46 | moves | nothing | the thumb grows under the pointer and draws its glow in while held, `--dur-fast` (S5) | seen in the state shots: a browser does not report a thumb's computed transition |
| 15 | Icon | its story, under its host's hover or focus | 48 | moves | the stories, `.95s` | stays: the emotion job, on `--motion-rail-icon` | at rest nothing; the story .95s |
| 16 | Hero | trust badge hover, focus | 49, 50 | moves | badge and stars `.3s`, the sweep 7s | the badge on `--dur-fast` since step 6 (`D-310`), the stars on `--dur-base`, a small scene of their own; the stagger and the sweep stay emotion's own, the sweep's tone checked at step 4 | translate, box-shadow .2s, the stars .3s; hero-trust-sweep 7s |
| 17 | Rare mark | none of its own; loops by the drop's chance | emotion table | moves | the ring 1.4s, the bolt and fire loops | stays: the emotion job; the ring's `1.4s` reads `--mark-loop`, as the bolt and the fire do | loops 1.4s, 1s, 1.2s |
| 18 | Figure | focus, the link form only | 47 | does not move | nothing | motion would harm: a focus ring must be there at once | no transition, no animation |
| 19 | Avatar | none | none | does not move | nothing | no interactive state | no transition, no animation |
| 20 | Badge | none | none | does not move | nothing | no interactive state | no transition, no animation |
| 21 | File picker | none, not built (backlog row 1) | none | does not move | nothing | no css and no page yet; the stage that builds it decides | not built |
| 22 | Key-value line | none | none | does not move | nothing | no interactive state | no transition, no animation |
| 23 | Logo | none; the link around it owns hover and focus | none | does not move | nothing | no interactive state of its own; the Rail's logo link is the Rail's round | no transition, no animation |
| 24 | Media slot | none | none | does not move | nothing | no interactive state | no transition, no animation |
| 25 | Note line | none | none | does not move | nothing | no interactive state | no transition, no animation |
| 26 | Prose | none | none | does not move | nothing | no interactive state | no transition, no animation |
| 27 | Status steps | none; done, now and running are in the markup | 43, 46 | moves, since step 4 | nothing | the mark of a wait that runs breathes, `--steps-breath` | steps-breathe 2s |

### What the founder decided before the css

- **The Button's light runs in 400ms**, `--dur-slow` on `--ease-enter`, and is written on the base rule, so it also crosses back instead of snapping.
- **`--dur-base` is 300ms**, up from 250, so that it parts from `--dur-fast` at 200.
- **The press is 200ms too**, up from 80, by the founder's answer of `D-300`.

Two values stay outside the three durations, both the length of a loop and not of a job: the Button's busy dots, 1.2s, and its pass of light, 1.6s, each named in `button.css`. `--motion-disclosure` and `--motion-ease-disclosure` left the tokens: `--dur-slow` and `--ease-enter` hold the same values.

### Round 2, the molecules

Every one of the 22 molecules has a verdict, written before any css (`D-302`), and since `D-303` the css does what the table says. **22 molecules: 13 move, 9 do not.** The last column is the computed style on each component's page, the same in Chromium and WebKit; with less motion every transition reads 1ms and no loop runs. An atom inside a molecule keeps the motion of round 1 and gets no second one here.

| # | Component | States | Moment rows | Verdict | Before | Now, or why not | Measured |
|---|---|---|---|---|---|---|---|
| 1 | Case tile | hover, focus, bolts' hover, favourite, loading | 51 to 55 | moves | the picture `.45s` with a bounce, its light `.35s`; the card behind `.22s` and `.3s`; the price plate, bolts and heart `.2s`, the cost `.25s`; the tip `.15s` and `.2s`; the bolts' strike `.5s`; the name's colour jumps | the picture on `--dur-slow`, the bounce kept; the card behind on `--dur-base`; plate, cost, name, bolts, heart and tip on `--dur-fast`; the strike stays, emotion, its length named in the file | transform, rotate, translate, scale, filter .4s; the card behind .3s; the rest .2s; the strike .5s |
| 2 | Drop card | hover | 59, 60 | moves | the lift and edge `.2s`, the skin `.3s` without a bounce | the lift and edge on `--dur-fast`; the skin on `--dur-slow` with the bounce | transform, box-shadow .2s; the skin .4s |
| 3 | Recent drop card | hover, focus | 61, 62 | moves | the lift, edge and the winner's face `.2s`, the skin `.3s` without a bounce | the lift, edge and face on `--dur-fast`; the skin on `--dur-slow` with the bounce | transform, box-shadow, opacity .2s; the skin .4s |
| 4 | Feed tile | hover, focus; a rare drop lands | 66 to 68 | moves | the skin `.3s` with a bounce; the back face opens in `.42s`, its words `.25s` and `.35s` after `.12s`; the landing `.5s` to `.8s`, the equaliser a loop | the skin on `--dur-slow` with the bounce; the back face on `--dur-slow`, its words on `--dur-base` after a third of it, as the Disclosure's; the landing and the loop stay, emotion, their lengths named in the file | transform, clip-path .4s; the words .3s after .1s; the landing .5s to .8s |
| 5 | Item card | hover, focus inside, ticked; Share's hover | 69 to 73 | moves | the lift and edge `.2s`, the skin `.25s` without a bounce, Share `.15s`; the ticked ring jumps | the lift, the edge, the ticked ring and Share on `--dur-fast`; the skin on `--dur-slow` with the bounce | translate, box-shadow, background-color, color .2s; the skin .4s |
| 6 | Mode card | hover | 74, 75 | moves | the light `.35s`, the object `.4s` with a bounce; the knives `.7s`; two loops | the light on `--dur-fast` since step 6 (`D-310`), the object on `--dur-slow` with the bounce; the knives and the loops stay, emotion | filter .2s; the object .4s; loops 4.6s and 5s |
| 7 | Outcome card | none; the prize lands | emotion table | moves | the foil crosses once, `1.4s` after `.7s` | stays: the emotion job, "signals outcomes"; its length named in the file | at rest nothing; the foil 1.4s when the prize lands, read in the css, not seen playing in this round |
| 8 | Account menu | trigger focus, open; hover on Copy, the tiles, Sign out; trigger hover (S3) | 76 to 82 | moves | colours and the chevron `.2s`, the case `.25s`; the menu jumps open on a computer and rises in `.28s` on a phone | colours on `--dur-fast`; the chevron on `--dur-base`, by `translate`, not by its margin; the menu drops on `--dur-base` on a computer, as the Popover menu's lists, and the phone's sheet rises on `--dur-base`; the case on `--dur-base`; the trigger gets the Popover trigger's hover (S3) | background-color, box-shadow, color, filter .2s; rotate, translate .3s; popover-drop, popover-rise .3s |
| 9 | Daily ladder | hover on a tier and on the live tier | 56 to 58 | moves | the lift and light `.22s`; the live skins breathe, `2.6s` | the lift and light on `--dur-fast`, both on `--ease-standard` since step 6 (`D-310`); the breath stays, emotion, its length named in the file | translate, box-shadow .2s; daily-lift 2.6s |
| 10 | Event banner | hover, the act's hover and focus, the story | 63 to 65 | moves | the layers lean in `.9s`, the flare and the story `.6s`; the scene's loops | stays: the emotion job, a living scene, on its own `--motion-banner-*` tokens, a named exception | translate .9s; filter, opacity .6s; its loops |
| 11 | Money strip | hover, focus (links) | 83, 84 | moves | grounds and arrows `.2s`, the pictures `.45s` with a bounce | grounds and arrows on `--dur-fast`, the arrow's bounce kept; the pictures on `--dur-slow`, the bounce kept | background-color, filter .2s; transform .4s |
| 12 | Field | ticked, missing; the links' hover and focus | 85 to 87 | moves | the row `.2s`; the nudge `.32s` | the row on `--dur-fast`; the nudge on `--dur-base` | box-shadow, background-color, color .2s; field-nudge .3s |
| 13 | Account head | hover, focus (the chip); the stage's tier | 88 to 90 | moves | the chip jumps; the band `.4s`; the skin breathes, its foil crosses every `4.2s` | the chip is an underline and stays at once, as a link's in a sentence; the band on `--dur-slow`; the breath and the foil stay, emotion, the foil's length named in the file | background .4s; loops 4.6s and 4.2s |
| 14 | Withdraw item | none | none | does not move | nothing | no interactive state; on no coloured screen yet | no transition, no animation |
| 15 | Amount field | none of its own | none | does not move | nothing | its states are the Text field's and the Segmented control's | no transition, no animation |
| 16 | Copyable value | none of its own; Copied is a word | none | does not move | nothing | Copy is the Button's; the answer is there at once, a delay would harm it | no transition, no animation |
| 17 | Filter chip | none of its own | none | does not move | nothing | the cross is the Button's; the chip's rule that keeps its ground clear stops hiding its press (`D-301`) | only the Button's inside it |
| 18 | Chosen method | none of its own | none | does not move | nothing | the Back tile is the Button's | only the Button's inside it |
| 19 | Category bar | none of its own | none | does not move | nothing | its options are the Segmented control's | no transition, no animation |
| 20 | Section head | none | none | does not move | nothing | no interactive state; the onward link is the Text link's | no transition, no animation |
| 21 | Empty state | none | none | does not move | nothing | no interactive state; its act is the Button's | no transition, no animation |
| 22 | Payment record | none | none | does not move | nothing | no interactive state; its acts are the Button's | no transition, no animation |

### What the founder decided before round 2

- **One gesture for every picture under the pointer:** 400ms, `--dur-slow`, with the bounce the case already had, `--motion-ease-pop`. The skins on the Drop, Recent drop and Item cards moved evenly before.
- **The Event banner keeps its own slow speeds**, `.9s` and `.6s`, a named exception to the three durations: a scene that lives, not an answer to a press.

Lengths outside the three durations, all the emotion job, each named beside its rule: `--bolt-strike`, `--hit-*`, `--eq-loop-*`, `--foil-pass`, `--foil-loop`, `--daily-breath`, and the `--motion-banner-*` and `--motion-mode-*` tokens of v4.

### Round 3, the organisms

Every one of the 23 organisms has a verdict, written before any css (`D-304`), and since `D-305` the css does what the table says. **23 organisms: 10 move, 13 do not.** With the atoms and the molecules, 40 of 72 components moved at the end of step 3, 41 since step 4. The last column is the computed style on each component's page, the same in Chromium and WebKit; with less motion every transition reads 1ms and no loop runs.

| # | Component | States | Moment rows | Verdict | Before | Now, or why not | Measured |
|---|---|---|---|---|---|---|---|
| 1 | Header | focus and hover on the figures (S2), the burger's hover and open | 105 to 108 | moves | the burger's ground `.2s`; the art falling behind, two loops of `9s`; the figures have no hover | the burger on `--dur-fast`; the balance and the value get a hover on `--dur-fast` (S2); the falling art stays, emotion | text-decoration-color, background-color .2s; loops 9s |
| 2 | Rail | hover, focus, current, closed and its chips, the drawer | 109 to 117 | moves | a row `.16s`, its picture `.24s`; the chips `.12s` and `.26s`; the drawer slides in `.2s`; the icons' stories | rows and the toggle on `--dur-fast`, the row's picture and the chips on `--dur-base`, the drawer on `--dur-base`; the logo gets a hover (S10); the stories stay. Folding the rail stays at once: it moves the whole page, and motion there would cost every frame. The drawer leaves on `--dur-fast` with `--ease-exit` | color, filter, opacity, scale, background-color .2s; transform, clip-path .3s; the drawer .3s in, .2s out |
| 3 | Bottom bar | hover, focus, current | 91 to 93 | moves | nothing, the colour jumps | the colour on `--dur-fast` | color .2s |
| 4 | Footer | hover and focus on the counters, links, plates and payment cards | 96 to 104 | moves | the counters `.25s`, plates and cards `.2s`, the links jump; the 18+ disc turns once, `.7s`; the live dot, a loop | all of it on `--dur-fast`; the disc and the dot stay, emotion, their lengths named in the file | color, filter, rotate, translate .2s; the dot 2s; the disc .7s, read in the css |
| 5 | Ticker | running, the pause's hover and focus, held, a drop arriving | 119 to 122 | moves | the arrival `.9s`, the row slides `.4s` by script; the dot, a loop; the pause's light jumps | the pause's light on `--dur-fast`; the row's slide on `--dur-slow`; the arrival and the dot stay, emotion. The pause takes the dot's place at once: a control must not be late | filter .2s; the slide .4s; ticker-arrive .9s; the halo 1.6s |
| 6 | Case stage | set by the script: open, won, landed | emotion table | moves | the reveal: about thirty lengths, `.2s` to `4.6s` and longer | stays whole, emotion, "amplifies the reveal", a named exception | .2s to .5s; flood .8s, ring 1s; loops 46s and 60s; the run read in `stage.js` |
| 7 | Commit block | focus on Round details; hover (S6) | 94, 95 | moves | nothing | Round details get a hover on `--dur-fast` (S6); the figures change at once, since money must not be late | color .2s |
| 8 | How this case works | played once when it comes into view | emotion table | moves | the pin runs `1.2s`, then the words and the prize, after `.9s` to `2.1s` | stays whole, emotion: it shows how a ticket finds its prize, a named exception | 1.2s; .3s, .4s, .5s |
| 9 | Payment panel | hover, focus and chosen on a way to pay | 125 to 127 | moves | the edge and the lift `.2s`; the offer's coins and light, loops | the edge and the lift on `--dur-fast`; the loops stay until step 4 checks them against the calm of a money screen | box-shadow, translate, color .2s; loops |
| 10 | Dialog | open, closed | 128 | moves | nothing, it jumps open and shut | the page dims and the dialog rises on `--dur-base`, on a phone from the foot as a sheet; it leaves on `--dur-fast` with `--ease-exit` | opacity, translate .3s in, .2s out, `display` with them |
| 11 | Case grid | none | none | does not move | nothing | no interactive state; the tiles keep their own | only the Button's inside it |
| 12 | Item grid | none | none | does not move | nothing | no interactive state; the cards keep their own | no transition, no animation |
| 13 | Mode row | none | none | does not move | nothing | no interactive state; the cards keep their own | no transition, no animation |
| 14 | Recent drops | focus on the strip | 118 | does not move | nothing | motion would harm: a focus ring must be there at once; the cards keep their own | no transition, no animation |
| 15 | Data table | none | none | does not move | nothing | no interactive state | no transition, no animation |
| 16 | Proof fields | none | none | does not move | nothing | no interactive state; Copy is the Button's | no transition, no animation |
| 17 | Deposit dock | none of its own | none | does not move | nothing | the refusal is the Field's, which nudges | no transition, no animation |
| 18 | Limits panel | none of its own | none | does not move | nothing | the answer to Save is a sentence, there at once | no transition, no animation |
| 19 | Verify form | none of its own | none | does not move | nothing | the refusals are the Text field's | no transition, no animation |
| 20 | Status notice | none | none | does not move | nothing | no interactive state | no transition, no animation |
| 21 | Proof block | focus on a link | 123 | does not move | nothing | motion would harm: a focus ring must be there at once | no transition, no animation |
| 22 | Case head | none of its own | 124 | does not move | nothing | How it works is the Text link's | no transition, no animation |
| 23 | Sign-in block | none of its own | none | does not move | nothing | a missing tick is the Field's, which nudges | no transition, no animation |

### What the founder decided before round 3

- **The dialogs open and shut with motion:** the page dims and the dialog rises in 300ms, under 600px from the foot of the screen, and leaves in 200ms on the founder's fold, `--ease-exit`, its first use in the product.
- **The case opening keeps its own lengths:** Case stage and How this case works are one choreography each, kept whole as named exceptions, their lengths named at the head of their files.

**The blocks of the screens' files** (the selection bar, the Steam state, the catalogue's head, the ways to pay) are no components: their transitions read `--dur-fast` where they stand, and their loops stay. **Found and fixed on the way:** with less motion the case stage's columns and band still folded, and its winning card still swelled; the rule that stops them was weaker than the count's own.

## Step 4: the screen states, the pattern, the move between screens (`D-306`, `D-307`)

### Screen states, and their tone against the words

Written before any css (`D-306`), in the css since `D-307`. A state's motion has four measures, and its words set them: how long, on which curve, how far, from where. **11 states: 9 move, 2 do not.** Nothing here slides or springs: a person reads these lines while waiting for money, for Steam or for an answer. **Only what a press brought fades in:** a state a page arrives with is there at once. The rule is `.is-appearing` in `base.css`; the script says when, by `KitAppear` in `kit.js`. With less motion each is there at once and the loops stand still.

| # | State | Screens | Its words, `microcopy.md` | Phase, `voice.md` | Duration | Curve | How far | Direction | Agrees with the words | Try it |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | The catalogue's answer to a filter: other cases stand on the shelf | Catalogue | Show {n} cases | T5, informed appetite | `--dur-fast` | `--ease-standard` | 0 | fades in where it stands | yes: the answer is quick, the count is the news | `catalogue.html?account`: open Filters, pick a risk |
| 2 | Nothing matches | Catalogue | Nothing matches these two filters. | T5 | `--dur-base` | `--ease-standard` | 0 | fades in where it stands | yes: calm, no rise, since a rise reads as something arriving | `catalogue.html?account`: in Filters, type a name no case has |
| 3 | The favourite counts are being read | Catalogue, loading | Reading the favorite counts | T5 | a loop, 1.6s | `ease-in-out` | 0 | an even pulse of the grey bars, light to dark and back | yes: something is on its way | `catalogue-loading.html`: open it |
| 4 | The items take a new order | My items | Newest, Highest value | T8, waiting without suspicion | `--dur-fast` | `--ease-standard` | 0 | fades in where it stands | yes: an answer to a press | `account.html`: press Highest value |
| 5 | An item is sold, or its cash out is requested | My items | Sold, +{n} coins. Cash out requested | T8 | `--dur-fast` | `--ease-standard` | 0 | the mark fades in on the card; the money figures change at once | yes: a money line is flat, so no bounce and no counting up | `account.html`: tick an item, press Sell for coins twice |
| 6 | A payment method opens in its place | Add funds, the dialog | the method's name | T4, in control of a decision already made | `--dur-fast` | `--ease-standard` | 0 | fades in where it stands | yes: one step of a form | `deposit-dialog.html`: press a method, then Change |
| 7 | An act is refused beside itself: a sum too small, a wrong address, a round not found | Add funds, Cash out, Provably fair, Responsible play, Send to Steam | No published round has this server seed hash. Check it was copied whole, from the round you mean. | T4, T7, T8 | `--dur-fast` | `--ease-standard` | 0 | fades in where it stands | yes: short, no spring, no shake; the missing tick keeps its one nudge (`D-301`) | `fair.html`: press the check with empty fields |
| 8 | A limit is saved | Responsible play | Saved. It applies now. | T4, by `D-151` | `--dur-base` | `--ease-enter` | 0 | fades in where it stands | yes: soft, and no celebration: a limit never gets completion mechanics | `responsible.html?account`: save a deposit limit |
| 9 | A long wait runs: a deposit crediting, a trade offer waiting | Deposit crediting, the withdrawal clock | The payment has left your account and is not on your balance yet. It stays listed here until it is, and nothing is lost. | T4, T8 | a loop, 2s | `ease-in-out` | 0 | the mark of the step that runs now breathes; the words stand still | yes: slow and even says it runs. A wait that has stopped, an expired trade offer or a closed appeal, stands still | `deposit-crediting.html`: open it |
| 10 | The whole page is a refusal or a stop: declined, limit reached, Steam unavailable, the trade offer expired | Deposit, Sign in, Send to Steam, Provably fair | The payment did not go through | T3, T4, T8 | none | none | none | there at once, with the page | yes: bad news is not staged | `deposit-declined.html`: open it |
| 11 | The payment lands | no coloured screen draws it | none yet | T4 | none | none | none | a row for stage 12, moment 28 | not checked, there are no words yet | none |

### The three loops with a weak fit

| Loop | Where | Phase | The question | Settled |
|---|---|---|---|---|
| The coins and the light on the 5 % offer | Add funds | T4, in control of a decision already made | Three coins floated and a light crossed the plate, over and over, beside the field where money is entered | **plays once an opening** (`D-307`): each coin drops into its place in .8s, the light crosses in 1.1s, then all of it stands still. Change does not replay it |
| The light across the trust badge | Home | T2, disarmed | It crosses in the last quarter of a 7s loop | agrees: rare, quiet, and Home is the live screen; stays |
| The skins of today's free case | Home | T1 | They rise by 8 % and settle, 2.6s | agrees, and its job is status: this tier is ready; stays |

### Patterns

**One pattern, and it does not move.** Page head, the only one in `design/system/patterns/`, has no state: it arrives with its page. The motion lies on the components, 41 of 72 since the Status steps joined at step 4. The product has no split view.

### Between screens: the fork

- **A. No motion between screens: taken** (`D-307`). Each screen is its own page, so the browser unloads one and draws the next. The strongest pair is a case tile and its case screen (moment 9): 22 of the 50 moments cross a page, and in the commonest of them, the rail and the menus (moment 18), the shell simply stays. Speed is trust (principle 5), and nothing here waits for a fade.
- **B. The browser's own cross-fade, not taken**, one line in `base.css`. Chromium 151 and WebKit 26.5 know it, checked here on 22 December 2026; a browser that does not opens the page as today. Its cost: every press on a link gets a fade before the new page can be used, and the header, the rail and the ticker fade with it unless each is named.
- **C. One pair only, not taken now**, the case tile's picture growing into the case on its screen. The richest and the dearest: the two pictures must be named on both pages, and it should be tried on the finished screens. It may come back as a trial after stage 12.

**A change of layout at a breakpoint is not animated**, the course's default: it happens while a person drags the window's edge. The rail's drawer and the bottom bar arrive as elements, and the drawer already moves.

### What the founder decided before step 4's css

- **The states move as in the table.**
- **Between screens: A,** nothing moves.
- **The 5 % offer plays once,** then stands still.

## Step 5: the cost of a frame and less motion (`D-308`)

### The cost of a frame

**Two properties are cheap: `transform` and `opacity`** (with `translate`, `scale` and `rotate`). The browser moves a finished picture. `left`, `width` or `padding` make it work out the page again on every frame. All seven places that did are changed, and none is left; nothing is written as `transition: all`.

| What moves | Was | Is now | Checked |
|---|---|---|---|
| The stage's columns glide to their new places, Case stage | `left` | `translate`, in `cqi` | the same path within half a pixel, Chromium and WebKit, 1440 and 390 |
| The columns that stay change their width, Case stage | `width` | the width at once, their cards by `scale`, `stage.js` | the same from the first 60ms; at the press the card's edge is cut by the narrower column for a moment |
| The two pointers move to the sides, Case stage | `left`, `top` | `translate`, in `cqw` and `cqh` | the same path |
| The lines between the cells, Case stage | `left` | `translate`, in `cqi` | the same path within half a pixel |
| The pin runs along the ruler, How this case works | `left` | `translate`, in `cqi` | the same path |
| The dark plate under the price, Case tile | `padding` | a plate drawn at full size, `opacity` and `scale` | under the pointer the tile is the same picture, 0 pixels differ |
| The weapons falling behind the header | `will-change: transform`, for good | no `will-change`; the running animation asks for its layer itself | the same picture |

On a phone four times slower than this computer, changing the count of cases five times: the work on layout fell from about 390ms to about 90, and the frames drawn in those 3.5 seconds rose from about 40 to about 80, the median of six runs each, before and after in turn. The rest of the cost is drawing the cards, and a press still holds the first frame. At rest Home keeps 60 frames a second at a processor six times slower.

### What is drawn again: shadows and filters

**Shadows and filters do not move the page, but they are drawn again on every frame.** 41 rules hold one. All but the case's opening run on one element, the one under the pointer, even in a list. Each is the founder's to decide; the recommendation is to leave them all.

| Component | Element | Property | How many at once | Recommended |
|---|---|---|---|---|
| Account menu | `.account-menu__trigger` | `box-shadow` | one | leave |
| Account menu | `.account-menu__tile` | `box-shadow`, `filter` | one | leave |
| Button | `.button--primary` | `box-shadow` | one | leave |
| Button | `.button--ghost` | `box-shadow` | one | leave |
| Button | `.button--icon` | `box-shadow` | one | leave |
| Case stage | `.case-stage[data-phase="open"] .case-stage__card` | `filter`, `box-shadow` | the runs' cards, as the case opens | leave |
| Case stage | `:is(.case-stage__band, .case-stage__col)[data-spin="land"] .case-stage__card.is-won` | `box-shadow` | the runs' cards, as the case opens | leave |
| Case tile | `.case-tile__art` | `filter` | one, under the pointer, of a list | leave |
| Case tile | `.case-tile__bolts > .icon` | `filter` | one, under the pointer, of a list | leave |
| Case tile | `.case-tile .case-tile__fav:not([aria-pressed="true"])` | `box-shadow` | one, under the pointer, of a list | leave |
| Checkbox | `.check > input` | `box-shadow` | one | leave |
| Daily ladder | `.daily__tier` | `box-shadow` | one, under the pointer, of a list | leave |
| Disclosure | `.disclosure` | `box-shadow` | one | leave |
| Drop card | `.drop-card` | `box-shadow` | one, under the pointer, of a list | leave |
| Event banner | `.banner::after` | `filter` | one | leave |
| Favourite toggle | `.fav` | `box-shadow` | one, under the pointer, of a list | leave |
| Feed tile | `.feed-tile:is(.is-mark-c, .feed-tile--rare)::before` | `box-shadow` | one, under the pointer, of a list | leave |
| Field | `.field--declare` | `box-shadow` | one | leave |
| Footer | `.footer__plate` | `filter` | one | leave |
| Footer | `.footer__pay a` | `box-shadow` | one | leave |
| Hero | `.hero__trust` | `box-shadow` | one | leave |
| Item card | `.item-card` | `box-shadow` | one, under the pointer, of a list | leave |
| Mode card | `.mode-card` | `filter` | one, under the pointer, of a list | leave |
| Mode card | `.mode-card::before` | `filter` | one, under the pointer, of a list | leave |
| Money strip | `.money-strip__card` | `filter` | one, under the pointer, of a list | leave |
| Payment panel | `.pay-panel__prov` | `box-shadow` | one, under the pointer, of a list | leave |
| Popover menu | `.popover__trigger` | `box-shadow` | one | leave |
| Radio | `.radio > input` | `box-shadow` | one | leave |
| Rail | `.rail__item::before` | `filter` | one | leave |
| Range | `.range::-webkit-slider-thumb` | `box-shadow` | one | leave |
| Range | `.range::-moz-range-thumb` | `box-shadow` | one | leave |
| Recent drop card | `.recent-drop` | `box-shadow` | one, under the pointer, of a list | leave |
| Segmented control | `.seg__opt` | `box-shadow` | one | leave |
| Switch | `.switch > input` | `box-shadow` | one | leave |
| Tabs | `.tabs__t` | `box-shadow` | one | leave |
| Text area | `.textarea` | `box-shadow` | one | leave |
| Text field | `.input` | `box-shadow` | one | leave |
| Text field | `.input-unit` | `box-shadow` | one | leave |
| Ticker | `.ticker__pause` | `filter` | one | leave |
| My items, the selection bar | `.selbar` | `box-shadow` | one | leave |
| Add funds, the methods | `.methods__t` | `box-shadow` | one, under the pointer, of a list | leave |

### What the token override does not reach

| What the tokens do not reach | How many | How it stops |
|---|---|---|
| A loop or a story written with its own named length | the falling weapons, the bars in the feed, the snow, the bolts, the icons' stories and the rest | `animation: none` in its own component, or the rule stands only under `prefers-reduced-motion: no-preference` |
| A scene with its own lengths: the case's opening, How this case works | 2 | one rule in each file takes every transition and animation off; the script skips the run and shows the prize |
| Movement made by a script, `motion.js`, `stage.js`, `kit.js` | 3 files | each reads the setting once and leaves the movement out |
| **Found at this step:** four fades of the Case stage at 300ms, its pointers, its line, its cells and the pointers' glow | 4 | joined to the stage's own rule |

### Less motion, checked

The setting was emulated on 145 pages, every screen state and every page of this stand, and the computed style of every element read twice. **133 kinds of element move; with less motion each stands at 1ms or at none.** Then the screens were used with it on, in Chromium and WebKit, at 1440 and 390: the pointer over the page, the questions, the dialogs, the drawer, a count, an opening, a sale, a payment method, a filter, a limit. Nothing ran longer than 1ms, and every state still appeared: movement goes, not the state.

| Element | With motion | With less motion |
|---|---|---|
| `.account-head__foil::after` | `outcome-foil` 4200ms, a loop | none |
| `.account-head__row` | 400ms | 1ms |
| `.account-head__skin` | `mode-card-float` 4600ms, a loop | none |
| `.account-menu__case` | 300ms | 1ms |
| `.account-menu__chev` | 300ms | 1ms |
| `.account-menu__copy` | 200ms | 1ms |
| `.account-menu__out` | 200ms | 1ms |
| `.account-menu__panel` | `popover-drop` 300ms | `popover-drop` 1ms |
| `.account-menu__tile` | 200ms | 1ms |
| `.account-menu__trigger` | 200ms | 1ms |
| `.banner::after` | 600ms, `banner-pulse,` 11000ms, a loop | none |
| `.banner::before` | 900ms, `banner-plate` 26000ms, a loop | none |
| `.banner__art::after` | 900ms, `banner-hero` 14000ms, a loop | none |
| `.banner__art::before` | `banner-aurora,` 22000ms, a loop | none |
| `.bottom-bar__i` | 200ms | 1ms |
| `.button` | 400ms, `case-stage-in` 400ms | 1ms |
| `.button::after` | 200ms, `banner-sweep` 4500ms, a loop | 1ms |
| `.button::before` | 200ms | 1ms |
| `.button__dots > i` | `button-dot` 1200ms, a loop | none |
| `.case-how__got` | 500ms | none |
| `.case-how__n` | 300ms | none |
| `.case-how__pin` | `case-how-run` 1200ms | none |
| `.case-how__seg` | 500ms | none |
| `.case-stage__band` | 400ms | none |
| `.case-stage__card` | 450ms | none |
| `.case-stage__cells` | 300ms | none |
| `.case-stage__cells > i` | 480ms | none |
| `.case-stage__col` | 480ms | none |
| `.case-stage__col-run` | `case-stage-col` 46000ms, a loop | none |
| `.case-stage__flood` | `case-stage-flood` 800ms | none |
| `.case-stage__line` | 300ms | none |
| `.case-stage__mark` | 500ms | none |
| `.case-stage__mark::after` | 300ms | none |
| `.case-stage__ptr` | 300ms | none |
| `.case-stage__rest` | 450ms | none |
| `.case-stage__run` | `case-stage-band` 60000ms, a loop | none |
| `.case-stage__win::after` | `case-stage-ring` 1000ms | none |
| `.case-tile__cost` | 200ms, `case-tile-read` 1600ms, a loop | 1ms |
| `.case-tile__count` | `case-tile-read` 1600ms, a loop | none |
| `.case-tile__fx` | 300ms | 1ms |
| `.case-tile__name` | 200ms, `case-tile-read` 1600ms, a loop | 1ms |
| `.case-tile__price::before` | 200ms | 1ms |
| `.case-tile__risk` | `case-tile-read` 1600ms, a loop | none |
| `.case-tile__tip` | 200ms | 1ms |
| `.check > input` | 200ms | 1ms |
| `.commit__rounds > summary` | 200ms | 1ms |
| `.daily__skin` | `daily-lift` 2600ms, a loop | none |
| `.daily__tier` | 200ms | 1ms |
| `.dialog` | 300ms | 1ms |
| `.dialog__layer` | 300ms | 1ms |
| `.disclosure` | 200ms | 1ms |
| `.disclosure > summary::after` | 300ms | 1ms |
| `.disclosure::after` | 300ms | 1ms |
| `.disclosure::before` | 300ms | 1ms |
| `.drop-card` | 200ms | 1ms |
| `.fav` | 200ms | 1ms |
| `.feed-tile` | `feed-rare-bump` 500ms | none |
| `.feed-tile::before` | 400ms | 1ms |
| `.feed-tile__back` | 400ms | 1ms |
| `.feed-tile__case` | 300ms | 1ms |
| `.feed-tile__eq` | 400ms, `feed-eq-l,` 1700ms, a loop | 1ms |
| `.feed-tile__flash` | `feed-rare-flash` 700ms | none |
| `.feed-tile__wave` | `feed-rare-wave` 800ms | none |
| `.feed-tile__who` | 300ms | 1ms |
| `.field` | 200ms, `field-nudge` 300ms | 1ms |
| `.field > input` | 200ms | 1ms |
| `.fig__v` | 200ms | 1ms |
| `.footer__go` | 200ms | 1ms |
| `.footer__link` | 200ms | 1ms |
| `.footer__live` | `footer-live` 2000ms, a loop | none |
| `.footer__plate` | 200ms | 1ms |
| `.footer__tile` | 200ms | 1ms |
| `.header__fall-far` | `header-fall-far` 9000ms, a loop | none |
| `.header__fall-near` | `header-fall-near` 9000ms, a loop | none |
| `.hero__stars > i` | 300ms | 1ms |
| `.hero__trust` | 300ms | 1ms |
| `.hero__trust::after` | `hero-trust-sweep` 7000ms, a loop | none |
| `.icon` | 200ms | 1ms |
| `.input` | 200ms | 1ms |
| `.input-unit` | 200ms | 1ms |
| `.item-card` | 200ms | 1ms |
| `.item-card__share` | 200ms | 1ms |
| `.link` | 200ms | 1ms |
| `.logo` | 200ms | 1ms |
| `.media` | 600ms | 1ms |
| `.media > img` | 400ms | 1ms |
| `.methods__t` | 200ms | 1ms |
| `.mode-card` | 300ms | 1ms |
| `.mode-card::after` | `mode-card-burst` 5000ms, a loop | none |
| `.mode-card::before` | 300ms | 1ms |
| `.mode-card__art` | 400ms, `mode-card-float` 4600ms, a loop | 1ms |
| `.money-strip__card` | 200ms | 1ms |
| `.money-strip__case` | 400ms | 1ms |
| `.money-strip__case-sk` | 400ms | 1ms |
| `.money-strip__p` | 200ms | 1ms |
| `.money-strip__skin` | 400ms | 1ms |
| `.outcome__card::after` | `outcome-foil` 1400ms | none |
| `.outcome__odds` | `case-stage-in` 400ms | none |
| `.pay-panel__offer-art > i` | `offer-coin` 800ms | none |
| `.pay-panel__offer::after` | `offer-sweep` 1100ms | none |
| `.pay-panel__prov` | 200ms | 1ms |
| `.popover__opt` | 200ms | 1ms |
| `.popover__panel` | `popover-lift` 300ms | `popover-lift` 1ms |
| `.popover__trigger` | 200ms | 1ms |
| `.popover__trigger::after` | 300ms | 1ms |
| `.radio > input` | 200ms | 1ms |
| `.rail__amb-i::after` | 300ms | 1ms |
| `.rail__item` | 200ms | 1ms |
| `.rail__item::after` | 300ms | 1ms |
| `.rail__item::before` | 200ms | 1ms |
| `.rail__label` | 300ms | 1ms |
| `.rail__toggle` | 200ms | 1ms |
| `.rare-mark` | `rare-mark-step` 1200ms, a loop | none |
| `.rare-mark > i` | `rare-mark-turn` 1400ms, a loop | none |
| `.recent-drop` | 200ms | 1ms |
| `.recent-drop__s` | 200ms | 1ms |
| `.recent-drop__w` | 200ms | 1ms |
| `.recent-drop__who` | 200ms | 1ms |
| `.seg__opt` | 200ms | 1ms |
| `.selbar` | 200ms | 1ms |
| `.shelf-head__art` | `mode-card-float` 4600ms, a loop | none |
| `.steam-state__on::after` | `ticker-live` 1600ms, a loop | none |
| `.steps__i::before` | `steps-breathe` 2000ms, a loop | none |
| `.svg` | 200ms, `case-stage-bob` 1800ms, a loop | 1ms |
| `.switch > input` | 200ms | 1ms |
| `.switch > input::after` | 200ms | 1ms |
| `.tabs__t` | 200ms | 1ms |
| `.textarea` | 200ms | 1ms |
| `.ticker__i` | `ticker-arrive` 900ms | none |
| `.ticker__lbl::after` | `ticker-live` 1600ms, a loop | none |
| `.ticker__pause` | 200ms | 1ms |
| `a` | 200ms | 1ms |
| `i` | 400ms | 1ms |

The stand's own two controls, `.nav-grip` and `.kp-gh`, are not the product and keep their 200ms.

**Found on the way, in Safari:** after a name was typed in the Catalogue's filters, the first press on Show cases did nothing. Leaving the field counted the cases again and replaced the button's words under the finger, and Safari drops such a press. The words are now changed in place.

### What the founder decided after step 5

- **No safety net on `*`.** It would hide a mistake of stage 12. The check of this step is a tool, `design/kit/tools/less-motion.js`, and runs on every batch.
- **The shadows and the filters stay as they are.**

## Step 6: the final check (`D-309`, `D-310`)

The table, with who found what and what became of it, is in `critique.md`, "Stage 11, step 6", and on `pixel-proof.html`, "Stage 11".

### What the founder decided at step 6

- **The nudge on a missed tick stays,** a named exception.
- **The table is carried out as proposed.**

## Screens to moments

One row for each of the product's 19 screens, the grey ones too: stage 12 builds a screen from its row. Whatever a component brings, it brings by itself; the screen writes nothing. **Every screen with the shell also has:** the Rail, Header, Bottom bar, Footer, Account menu, language menu, Buttons and links, the Ticker with its Feed tiles where it stands, and the two dialogs, Sign in and Add funds (moments 1, 18 to 22). "State" is a row of "Screen states". On the grey screens the last three columns are read from `wireframes/` and `flows.md`; what is "by likeness" is confirmed when the screen is built.

| Node | Screen | In colour | What moves here, with its components | Moments of part B | What a press brings, and how | Must not move, or has no state yet |
|---|---|---|---|---|---|---|
| 0.3 | System pages | yes | the shell only | 18 | nothing | **No motion of its own:** a page that says what went wrong is there at once. No ticker. The page for a server that cannot draw the shell moves nothing at all |
| 0.4 | Cookie consent | yes | Cookie consent, Button, Checkbox | 24, 25 | layer 1 leaves as a dialog leaves; layer 2 fades in, `--dur-fast`, by likeness with a payment method | there with the page, no entrance. A component since `D-317` |
| 0.9 | Legal and policy | yes | Disclosure (contents, versions), Text link | 36 | an answer opens by the Disclosure | the text itself |
| 0.10 | Support and contact | yes | Text field, Text area, Popover menu, Disclosure, File picker | 35, 36 | the appeal is a page of its own, there at once (`D-82`). A refusal: state 7 | the record after sending is a page of its own, there at once |
| 1.0 | Home | yes | Hero, Event banner, Mode card, Daily ladder, Case tile, Favourite toggle, Money strip, Disclosure, Rare mark | 9, 17, 36 | nothing of the screen's own | the order of the blocks; numbers do not count up |
| 1.2 | Provably fair | yes | How this case works, Text field, Text area, Disclosure | 15, 34 | a refusal: state 7 | the answer matched, failed or not ready arrives with its page, at once. The recount: three Status steps, the running mark breathes, since `D-357` |
| 2.1 | Geo gate | yes | Dialog | 1, 2 | the verdict takes the place of the check: it fades in, `--dur-base`, calm | a verdict that closes the door is not staged: each is a page, there at once. The check: a mark that breathes, 2s as a running step, still with less motion, `D-317` |
| 2.4 | Sign in | yes | Dialog, Checkbox, Field, Text link | 1, 10, 11, 47 | a missed tick: the Field's nudge | Steam refused or unavailable: state 10, at once. The trip to Steam: the busy button and its light, a loop with an end, since `D-357` |
| 3.1 | Case catalogue | yes | Case tile, Favourite toggle, Daily ladder, Dialog as the filter drawer, Range, Checkbox, Segmented control, Popover menu | 3, 4, 9, 40 | states 1 and 2 | the count line changes at once; the counts being read: state 3, a loop |
| 3.3 | Case screen | yes | Case stage, Outcome card, How this case works, Commit block, Drop card, Recent drop card, Favourite toggle, Money strip, Rare mark, Segmented control | 8, 12 to 15, 37, 41, 48 | the reveal, whole; a refused Open: state 7 | the money figures change at once. The bar that rises from the foot with Open, `--dur-fast`, since `D-357` |
| 4.1 | Deposit | yes | Payment panel, Dialog, Segmented control, Text field, Radio, Field, Popover menu, Status steps | 26, 27, 29, 43, 44 | states 6 and 7; the offer plays once | declined and limit reached: state 10, at once; crediting: state 9, a loop. The payment leaving: the busy button and its light, a loop; landing: the notice fades in, state 7. On the screen since `D-323` |
| 5.1 | My items | yes | Account head on its stage, Item card, Tabs, Segmented control, Checkbox, Dialog; the selection bar | 1, 5, 7, 8, 30 | states 4, 5 and 7 | the money figures change at once |
| 5.3 | Send to Steam | yes | Range, Radio, Popover menu, Tabs, Status steps | 6, 30 to 33, 46 | the shelf narrowed by a range fades in, `--dur-fast`, as state 1; a refusal: state 7 | expired, restricted, not eligible: state 10, at once; the clock: state 9, a loop |
| 5.9 | History | yes | Tabs, Account head, Item card, Popover menu, Text link | 16 | a filter's answer fades in as state 1; nothing found as state 2 | each ledger is a page of its own, there at once; a proof that does not match is said at once |
| 5.10 | Profile | yes | Account head, Tabs, Text link | 33 | nothing | **No motion of its own:** facts to read. Steam unavailable: state 10, at once |
| 5.11 | Settings | yes | Switch, Text field, Popover menu, Tabs, Account head | 50 | a trade URL refused: state 7; accepted, and a country saved: state 8 | a check that takes time is not drawn in grey; if stage 12 finds one, the Button's busy look |
| 6.1 | Responsible play | yes | Field, Text field, Popover menu, Dialog, Button | 1, 49 | states 7 and 8 | **no emotion here:** no ticker, no celebration of a limit, no count of days kept |
| 7.1 | Public result | yes | Button, Text link | 15, 17 | a link copied: the word at once | **No motion of its own:** the prize landed before; the foil of the Outcome card does not play here |
| 7.3 | Public profile | yes | Account head, Item card, Tabs | 17 | nothing | **No motion of its own:** another person's page, to look at |

### What waits for a state

Seven rows of `backlog.md`, for stage 12. The state is drawn first, by the component's five parts; its motion comes after.

| Backlog row | What waits | Job | Whose |
|---|---|---|---|
| 25 | drawn, `D-357`: the bar that rises from the foot when Open leaves the view (moment 23) | connection | Commit block |
| 26 | the payment lands and the balance rises (moment 28) | connection | Status notice |
| 27 | drawn, `D-317`: the geo check runs (moment 38) | status | Dialog |
| 28 | drawn, `D-357`: the trip to Steam and back (moment 39) | status | Sign-in block |
| 29 | the payment is being sent (moment 42) | status | Deposit dock |
| 30 | drawn, `D-357`: the verifier recounts a round (moment 45) | status | Verify form |
| 31 | drawn, `D-317`: the cookie layer (moments 24, 25) | connection | a new component |

## A. The census: how it is

Two halves. **The source**, by script over every css and html file: 323 declarations in the product (`design/system/`, its screen files and `design/*.html`); outside it, the stand (26), the frozen `design/v4/` (1 083) and `wireframes/` (12), the roadmap and the old concept pages (153), counted and not carried. **The output**, by computed style in Chromium on the 59 states of `design/_nav.js`, at 360 (`clientWidth` measured 360) and 1440, once with no preference and once with `prefers-reduced-motion: reduce` emulated: 236 loads, every element and its `::before` and `::after`, `transitionProperty`, `transitionDuration`, `transitionTimingFunction`, `transitionDelay`, `animationName`, `animationDuration`, `animationIterationCount`, and the running `document.getAnimations()`.

### The main numbers

| Measure | Today |
|---|---|
| Distinct duration values written in the product | 48, from 0 to 60 s |
| Distinct transition durations computed on the states | 18 |
| Distinct curves written | 15, `ease` 93 of them |
| Hover durations, the same job | six: 120, 150, 160, 200, 220 and 250 ms |
| Transitions of a costly property | 85: box-shadow 21, background-color 12, color 10, filter 9, background 7, left 6, visibility 3, clip-path 3, margin 2, z-index 2, right 2, width 2, background-position 2, text-shadow 1, background-size 1, padding 1, top 1 |
| Written as `transition: all` | 0 |
| Motion declarations in a screen's own file | 9, in `screens/account.css` (5), `screens/catalogue.css` (2), `screens/deposit.css` (2) |
| `--motion-*` tokens | 28: 18 durations and loop lengths, 8 curves, 2 staggers |
| `prefers-reduced-motion` rules in the system | 43, written component by component; no token block |
| Kinds of animation running with no preference | 20 |
| Kinds still running with reduced motion | 0 |
| Element kinds keeping a transition with reduced motion | 27; colour and opacity fades, and 3 that move geometry in the product: `case-stage__col` (scale, left, width), `case-stage__band` (scale), `rail__label` (clip-path) |


### Durations written, with their count

| Duration | Writes | Element kinds computed |
|---|---|---|
| 200 ms | 72 | 62 |
| 300 ms | 19 | 15 |
| 250 ms | 11 | 9 |
| 400 ms | 10 | 5 |
| 450 ms | 10 | 7 |
| 0 ms | 9 |  |
| 150 ms | 9 | 5 |
| 350 ms | 9 | 14 |
| 500 ms | 9 | 7 |
| 80 ms | 5 |  |
| 120 ms | 5 | 2 |
| 480 ms | 5 | 2 |
| 160 ms | 4 | 6 |
| 220 ms | 4 | 8 |
| 420 ms | 4 | 2 |
| 60 ms | 3 |  |
| 100 ms | 3 |  |
| 180 ms | 3 |  |
| 240 ms | 3 | 3 |
| 550 ms | 3 |  |
| 600 ms | 3 | 3 |
| 700 ms | 3 |  |
| 260 ms | 2 | 2 |
| 280 ms | 2 |  |
| 800 ms | 2 |  |
| 1000 ms | 2 |  |
| 1200 ms | 2 |  |
| 1400 ms | 2 |  |
| 2100 ms | 2 |  |
| 30 ms | 1 |  |
| 40 ms | 1 |  |
| 50 ms | 1 |  |
| 70 ms | 1 |  |
| 90 ms | 1 |  |
| 320 ms | 1 |  |
| 340 ms | 1 |  |
| 460 ms | 1 | 1 |
| 900 ms | 1 | 2 |
| 1100 ms | 1 |  |
| 1300 ms | 1 |  |
| 1600 ms | 1 |  |
| 1700 ms | 1 |  |
| 1800 ms | 1 |  |
| 2000 ms | 1 |  |
| 2600 ms | 1 |  |
| 4200 ms | 1 |  |
| 46000 ms | 1 |  |
| 60000 ms | 1 |  |

### Curves written

| Curve | Writes |
|---|---|
| `ease` | 93 |
| `ease-in-out` | 20 |
| `ease-out` | 11 |
| `cubic-bezier(.2,.7,.2,1)` | 7 |
| `linear` | 7 |
| `cubic-bezier(.3,1.6,.5,1)` | 2 |
| `cubic-bezier(.3,.6,.2,1)` | 2 |
| `cubic-bezier(.5,0,.2,1)` | 1 |
| `cubic-bezier(.22,.8,.3,1)` | 1 |
| `cubic-bezier(.2,.8,.2,1)` | 1 |
| `cubic-bezier(.2,.7,.3,1)` | 1 |
| `cubic-bezier(.45,0,.25,1)` | 1 |
| `steps(24,jump-none)` | 1 |
| `cubic-bezier(.65,0,.35,1)` | 1 |
| `cubic-bezier(.2,.9,.3,1.3)` | 1 |

### The scripts

`js/stage.js`, the reveal, times its own Web Animations: 260, 380, 420, 690, 760 and 4 600 ms on seven curves, two of them overshooting. `js/motion.js` (`D-235`: the icon stories, the rare marks and rare drops, the favourite's burst, the disclosure, the event countdown) and `js/kit.js` (the ticker's arrivals, the drawer) carry the rest. Each stops for reduced motion by its own test of the media query.

### Running with no preference, summed over 118 loads

| Animation | Runs |
|---|---|
| `rare-mark-step` | 1168 |
| `rare-mark-turn` | 1074 |
| `case-stage-col` | 110 |
| `ticker-live` | 102 |
| `header-fall-far` | 59 |
| `header-fall-near` | 59 |
| `case-stage-bob` | 44 |
| `mode-card-float` | 36 |
| `footer-live` | 36 |
| `opacity` | 23 |
| `case-stage-band` | 22 |
| `mode-card-burst` | 16 |
| `Animation` | 13 |
| `offer-coin` | 12 |
| `outcome-foil` | 8 |
| `hero-trust-sweep` | 6 |
| `transform` | 5 |
| `banner-sweep` | 4 |
| `daily-lift` | 2 |
| `ticker-arrive` | 1 |

### What still transitions with reduced motion

| Element | Properties | Durations | States |
|---|---|---|---|
| `a.item-card__share` | background color | 0.15s, 0.15s | 3 |
| `a.link` | color | 0.2s | 48 |
| `a.link.drop-card__mkt` | color | 0.2s | 5 |
| `a.link.link--arrow` | color | 0.2s | 18 |
| `a.link.link--quiet` | color | 0.2s | 4 |
| `a.link.link--tap` | color | 0.2s | 2 |
| `a.money-strip__p` | background-color | 0.2s | 1 |
| `a.money-strip__p.money-strip__p--fee` | background-color | 0.2s | 1 |
| `a.money-strip__p.money-strip__p--rtp` | background-color | 0.2s | 1 |
| `button.fav.case-tile__fav` | opacity | 0.2s | 8 |
| `button.link.selbar__pk` | color | 0.2s | 3 |
| `button.nav-grip` | left border-color background | 0.22s, 0.15s, 0.15s | 52 |
| `div.account-head__row` | background | 0.4s | 4 |
| `div.case-stage__band` | opacity scale | 0.2s, 0.24s | 1 |
| `div.case-stage__cells` | opacity | 0.3s | 6 |
| `div.case-stage__col` | opacity scale left width | 0.25s, 0.46s, 0.48s, 0.48s, 0s | 1 |
| `div.case-stage__ptr` | opacity | 0.3s | 6 |
| `div.feed-tile.feed-tile--covert::before` | box-shadow | 0.4s | 41 |
| `div.money-strip__p` | background-color | 0.2s | 6 |
| `div.money-strip__p.money-strip__p--fee` | background-color | 0.2s | 6 |
| `div.money-strip__p.money-strip__p--rtp` | background-color | 0.2s | 6 |
| `div.rail__amb-i::after` | opacity clip-path | 0.12s, 0.26s | 52 |
| `input` | background box-shadow | 0.15s, 0.15s | 46 |
| `span.case-stage__line` | opacity | 0.3s | 6 |
| `span.case-stage__mark.case-stage__mark--a::after` | opacity | 0.3s | 6 |
| `span.case-stage__mark.case-stage__mark--b::after` | opacity | 0.3s | 6 |
| `span.rail__label` | opacity clip-path | 0.12s, 0.26s | 52 |

`nav-grip` is the roadmap panel's handle, not the product.

### Every declaration in the product

File and line as on 21 December 2026, commit `48fe3d6`; lines move, the file and the value identify the row.

| File | Line | Property | Value | Must live | Verdict |
|---|---|---|---|---|---|
| `design/overview.css` | 11 | scroll-behavior | `smooth` | `base.css` | moves |
| `base.css` | 28 | animation-play-state | `paused !important` | its component file | stays |
| `components/account-head.css` | 92 | transition | `background .4s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/account-head.css` | 102 | animation | `mode-card-float var(--motion-mode-float) ease-in-out infinite` | its component file | stays |
| `components/account-head.css` | 111 | animation | `outcome-foil 4.2s ease-in-out 1s infinite` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/account-head.css` | 133 | animation | `none` | its component file | stays |
| `components/account-menu.css` | 47 | transition | `box-shadow .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/account-menu.css` | 51 | transition | `rotate .2s, margin .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/account-menu.css` | 64 | transition | `background-color .2s, color .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/account-menu.css` | 79 | transition | `background-color .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/account-menu.css` | 84 | transition | `translate .25s cubic-bezier(.2, .7, .2, 1)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/account-menu.css` | 86 | transition | `color .2s, background-color .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/account-menu.css` | 100 | animation | `popover-rise .28s cubic-bezier(.2, .7, .2, 1)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/account-menu.css` | 107 | animation | `none` | its component file | stays |
| `components/account-menu.css` | 107 | transition | `none` | its component file | stays |
| `components/button.css` | 27 | transition | `background-color .2s, box-shadow .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/button.css` | 28 | transition | `background-color .2s, box-shadow .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/button.css` | 29 | transition | `background .2s, color .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/button.css` | 32 | transition | `color .15s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/button.css` | 33 | transition | `rotate .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/button.css` | 39 | transition | `background-position .6s cubic-bezier(.3, .6, .2, 1), background-color .2s, box-shadow .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/button.css` | 40 | transition | `background-position .6s cubic-bezier(.3, .6, .2, 1), background-color .2s, box-shadow .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/button.css` | 47 | transition-duration | `.08s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/button.css` | 73 | animation | `button-dot 1.2s ease-in-out infinite` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/button.css` | 75 | animation-delay | `.2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/button.css` | 75 | animation-delay | `.4s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/button.css` | 76 | @keyframes | `button-dot` | its component file | stays |
| `components/button.css` | 79 | animation | `button-sweep 1.6s cubic-bezier(.45, 0, .25, 1) infinite` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/button.css` | 80 | @keyframes | `button-sweep` | its component file | stays |
| `components/button.css` | 83 | transition | `none !important` | its component file | stays |
| `components/button.css` | 86 | animation | `none` | its component file | stays |
| `components/button.css` | 87 | animation | `none` | its component file | stays |
| `components/case-how.css` | 67 | transition | `opacity .5s .9s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-how.css` | 75 | animation | `case-how-run 1.2s cubic-bezier(.5, 0, .2, 1) both` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-how.css` | 76 | @keyframes | `case-how-run` | its component file | stays |
| `components/case-how.css` | 78 | transition | `opacity .3s 1.1s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-how.css` | 92 | transition | `opacity .4s 2.1s, transform .5s var(--motion-ease-pop) 2.1s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-how.css` | 110 | transition | `none !important` | its component file | stays |
| `components/case-how.css` | 110 | animation | `none !important` | its component file | stays |
| `components/case-stage.css` | 87 | transition | `opacity .3s .1s, scale .4s var(--motion-ease-unfold) .1s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 90 | transition | `opacity .2s, scale .24s var(--motion-ease-fold)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 91 | animation | `case-stage-band 60s linear infinite` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 92 | animation | `none` | its component file | stays |
| `components/case-stage.css` | 93 | @keyframes | `case-stage-band` | its component file | stays |
| `components/case-stage.css` | 100 | transition | `opacity .2s, scale .22s var(--motion-ease-fold), left .48s var(--motion-ease-settle), width .48s var(--motion-ease-settle), visibility 0s .24s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 104 | transition | `opacity .25s calc(.18s + var(--k, 0) * 60ms), scale .46s var(--motion-ease-open) calc(.18s + var(--k, 0) * 60ms), left .48s var(--motion-ease-settle), width .48s var(--motion-ease-settle), visibility 0s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 105 | animation | `case-stage-col 46s linear infinite` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 105 | animation-delay | `calc(var(--k, 0) * -9s)` | its component file | stays |
| `components/case-stage.css` | 106 | @keyframes | `case-stage-col` | its component file | stays |
| `components/case-stage.css` | 138 | transition | `opacity .3s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 139 | transition | `left .5s var(--motion-ease-settle), top .5s var(--motion-ease-settle), rotate .5s var(--motion-ease-settle)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 142 | animation | `case-stage-bob 1.8s ease-in-out infinite` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 150 | transition | `opacity .3s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 151 | @keyframes | `case-stage-bob` | its component file | stays |
| `components/case-stage.css` | 157 | transition | `opacity .3s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 162 | transition | `opacity .3s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 164 | transition | `left .48s var(--motion-ease-settle), transform .42s var(--motion-ease-settle) .08s, opacity .25s .08s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 172 | transition | `opacity .35s, transform .45s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 181 | transition | `opacity .35s, filter .35s, transform .25s, box-shadow .3s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 188 | animation | `none` | its component file | stays |
| `components/case-stage.css` | 200 | animation | `case-stage-flood .8s var(--stage-ease-flood) .1s forwards` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 201 | @keyframes | `case-stage-flood` | its component file | stays |
| `components/case-stage.css` | 209 | animation | `none` | its component file | stays |
| `components/case-stage.css` | 210 | animation | `none` | its component file | stays |
| `components/case-stage.css` | 211 | transition | `none` | its component file | stays |
| `components/case-stage.css` | 211 | animation | `none` | its component file | stays |
| `components/case-stage.css` | 212 | transition | `none` | its component file | stays |
| `components/case-stage.css` | 213 | animation | `none` | its component file | stays |
| `components/case-stage.css` | 223 | transition | `transform .45s cubic-bezier(.3, 1.6, .5, 1), opacity .3s, box-shadow .3s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 224 | animation | `case-stage-strike .55s cubic-bezier(.3, 1.6, .5, 1)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 225 | @keyframes | `case-stage-strike` | its component file | stays |
| `components/case-stage.css` | 246 | animation | `case-stage-ring 1s cubic-bezier(.2, .7, .3, 1) forwards` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 247 | @keyframes | `case-stage-ring` | its component file | stays |
| `components/case-stage.css` | 249 | animation | `case-stage-in .4s ease-out calc(.55s + var(--i, 0) * 90ms) forwards` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-stage.css` | 250 | @keyframes | `case-stage-in` | its component file | stays |
| `components/case-stage.css` | 251 | transition | `none` | its component file | stays |
| `components/case-stage.css` | 251 | animation | `none` | its component file | stays |
| `components/case-stage.css` | 252 | animation | `none` | its component file | stays |
| `components/case-stage.css` | 253 | animation | `none` | its component file | stays |
| `components/case-tile.css` | 22 | transition | `z-index 0s .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 30 | transition | `opacity .22s, translate .3s var(--motion-ease-settle)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 32 | transition | `transform .45s var(--motion-ease-pop), filter .35s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 33 | transition | `rotate .45s var(--motion-ease-pop), translate .45s var(--motion-ease-pop), scale .45s var(--motion-ease-pop)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 40 | transition | `filter .2s, scale .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 44 | transition | `opacity .15s, translate .2s var(--motion-ease-settle), left 0s .2s, right 0s .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 48 | transition | `background .2s, box-shadow .2s, padding .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 49 | transition | `opacity .2s, translate .25s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 60 | transition-timing-function | `var(--motion-ease-bounce)` | its component file | stays |
| `components/case-tile.css` | 72 | animation | `case-tile-strike .5s var(--motion-ease-bounce) calc(var(--k, 0) * var(--motion-stagger-bolt)) both` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 73 | animation | `case-tile-flicker .5s ease-out calc(var(--k, 0) * var(--motion-stagger-bolt)) both` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 74 | transition | `opacity .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 77 | @keyframes | `case-tile-strike` | its component file | stays |
| `components/case-tile.css` | 78 | @keyframes | `case-tile-flicker` | its component file | stays |
| `components/case-tile.css` | 79 | transition | `opacity .15s, translate .2s var(--motion-ease-settle), left 0s, right 0s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 81 | transition | `z-index 0s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/case-tile.css` | 95 | transition | `none` | its component file | stays |
| `components/case-tile.css` | 99 | animation | `none` | its component file | stays |
| `components/checkbox.css` | 13 | transition | `background .15s, box-shadow .15s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/daily-ladder.css` | 88 | transition | `translate .22s cubic-bezier(.2, .8, .2, 1), box-shadow .22s ease` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/daily-ladder.css` | 114 | animation | `daily-lift 2.6s ease-in-out infinite alternate` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/daily-ladder.css` | 115 | @keyframes | `daily-lift` | its component file | stays |
| `components/daily-ladder.css` | 132 | transition | `none` | its component file | stays |
| `components/daily-ladder.css` | 135 | animation | `none` | its component file | stays |
| `components/disclosure.css` | 27 | transition | `opacity .3s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/disclosure.css` | 30 | transition | `rotate .35s var(--motion-ease-disclosure), background-size .35s var(--motion-ease-disclosure), color .3s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/disclosure.css` | 33 | transition | `none` | its component file | stays |
| `components/drop-card.css` | 51 | transition | `transform .2s, box-shadow .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/drop-card.css` | 61 | transition | `transform .3s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/drop-card.css` | 84 | transition | `none` | its component file | stays |
| `components/event-banner.css` | 57 | animation | `banner-plate var(--motion-drift) ease-in-out infinite alternate` | its component file | stays |
| `components/event-banner.css` | 57 | transition | `translate var(--motion-banner-lean) var(--motion-ease-settle)` | its component file | stays |
| `components/event-banner.css` | 60 | animation | `banner-pulse var(--motion-banner-pulse) ease-in-out infinite, banner-snow-near var(--motion-banner-snow-near) linear infinite` | its component file | stays |
| `components/event-banner.css` | 61 | transition | `filter var(--motion-banner-fade) var(--motion-ease-settle)` | its component file | stays |
| `components/event-banner.css` | 67 | animation | `banner-aurora var(--motion-sway) ease-in-out infinite alternate, banner-snow-far var(--motion-banner-snow-far) linear infinite` | its component file | stays |
| `components/event-banner.css` | 70 | animation | `banner-hero var(--motion-snow) ease-in-out infinite alternate` | its component file | stays |
| `components/event-banner.css` | 70 | transition | `translate var(--motion-banner-lean) var(--motion-ease-settle)` | its component file | stays |
| `components/event-banner.css` | 72 | transition | `opacity var(--motion-banner-fade) ease` | its component file | stays |
| `components/event-banner.css` | 74 | animation-play-state | `paused` | its component file | stays |
| `components/event-banner.css` | 87 | animation | `banner-sweep var(--motion-banner-sweep) ease-in-out infinite` | its component file | stays |
| `components/event-banner.css` | 88 | animation | `banner-sweep var(--motion-banner-sweep-fast) ease-out 1` | its component file | stays |
| `components/event-banner.css` | 91 | animation-duration | `var(--motion-banner-pulse-fast), var(--motion-banner-snow-near)` | its component file | stays |
| `components/event-banner.css` | 93 | animation | `banner-sweep var(--motion-banner-sweep-fast) ease-out 1` | its component file | stays |
| `components/event-banner.css` | 95 | animation-duration | `var(--motion-banner-pulse-fast), var(--motion-banner-snow-near)` | its component file | stays |
| `components/event-banner.css` | 97 | @keyframes | `banner-plate` | its component file | stays |
| `components/event-banner.css` | 98 | @keyframes | `banner-hero` | its component file | stays |
| `components/event-banner.css` | 99 | @keyframes | `banner-aurora` | its component file | stays |
| `components/event-banner.css` | 100 | @keyframes | `banner-pulse` | its component file | stays |
| `components/event-banner.css` | 101 | @keyframes | `banner-snow-near` | its component file | stays |
| `components/event-banner.css` | 102 | @keyframes | `banner-snow-far` | its component file | stays |
| `components/event-banner.css` | 103 | @keyframes | `banner-sweep` | its component file | stays |
| `components/event-banner.css` | 138 | transition | `opacity var(--motion-banner-fade) ease` | its component file | stays |
| `components/event-banner.css` | 142 | animation | `none` | its component file | stays |
| `components/event-banner.css` | 142 | transition | `none` | its component file | stays |
| `components/favourite-toggle.css` | 13 | transition | `scale .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/favourite-toggle.css` | 23 | transition | `none` | its component file | stays |
| `components/feed-tile.css` | 81 | transition | `transform .3s var(--motion-ease-pop)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/feed-tile.css` | 92 | transition | `clip-path .42s cubic-bezier(.65, 0, .35, 1)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/feed-tile.css` | 94 | transition | `opacity .25s ease-out .12s, translate .35s var(--motion-ease-pop) .12s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/feed-tile.css` | 114 | transition | `none` | its component file | stays |
| `components/feed-tile.css` | 133 | transition | `box-shadow .4s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/feed-tile.css` | 168 | transition | `opacity .4s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/feed-tile.css` | 174 | animation | `feed-eq-l 1.7s ease-in-out infinite, feed-eq-r 1.3s ease-in-out infinite` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/feed-tile.css` | 176 | @keyframes | `feed-eq-l` | its component file | stays |
| `components/feed-tile.css` | 177 | @keyframes | `feed-eq-r` | its component file | stays |
| `components/feed-tile.css` | 182 | animation | `feed-rare-bump .5s cubic-bezier(.2, .9, .3, 1.3)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/feed-tile.css` | 183 | animation | `feed-rare-wave .8s ease-out both` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/feed-tile.css` | 184 | animation | `feed-rare-flash .7s ease-out both` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/feed-tile.css` | 185 | animation | `feed-rare-shove .6s ease-out` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/feed-tile.css` | 186 | @keyframes | `feed-rare-bump` | its component file | stays |
| `components/feed-tile.css` | 187 | @keyframes | `feed-rare-wave` | its component file | stays |
| `components/feed-tile.css` | 188 | @keyframes | `feed-rare-flash` | its component file | stays |
| `components/feed-tile.css` | 189 | @keyframes | `feed-rare-shove` | its component file | stays |
| `components/feed-tile.css` | 191 | animation | `none !important` | its component file | stays |
| `components/feed-tile.css` | 191 | transition | `none !important` | its component file | stays |
| `components/field.css` | 34 | transition | `box-shadow .2s, background-color .2s, color .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/field.css` | 36 | animation | `field-nudge .32s ease-out` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/field.css` | 41 | @keyframes | `field-nudge` | its component file | stays |
| `components/field.css` | 42 | transition | `none` | its component file | stays |
| `components/field.css` | 42 | animation | `none` | its component file | stays |
| `components/footer.css` | 82 | transition | `translate .25s cubic-bezier(.2, .7, .2, 1), rotate .25s cubic-bezier(.2, .7, .2, 1)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/footer.css` | 86 | animation | `footer-live 2s ease-in-out infinite` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/footer.css` | 87 | @keyframes | `footer-live` | its component file | stays |
| `components/footer.css` | 117 | transition | `translate .2s, filter .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/footer.css` | 126 | transition | `translate .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/footer.css` | 131 | transition | `translate .2s cubic-bezier(.2, .7, .2, 1), color .2s, background-color .2s, box-shadow .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/footer.css` | 186 | animation | `none` | its component file | stays |
| `components/footer.css` | 186 | transition | `none` | its component file | stays |
| `components/footer.css` | 190 | animation | `footer-spin .7s cubic-bezier(.2, .7, .2, 1)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/footer.css` | 192 | @keyframes | `footer-spin` | its component file | stays |
| `components/header.css` | 44 | animation | `header-fall-near var(--header-fall-loop) linear infinite` | its component file | stays |
| `components/header.css` | 45 | animation | `header-fall-far var(--header-fall-loop) linear infinite` | its component file | stays |
| `components/header.css` | 46 | @keyframes | `header-fall-near` | its component file | stays |
| `components/header.css` | 47 | @keyframes | `header-fall-far` | its component file | stays |
| `components/header.css` | 69 | transition | `background-color .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/header.css` | 92 | animation | `none` | its component file | stays |
| `components/header.css` | 92 | transition | `none` | its component file | stays |
| `components/hero.css` | 31 | transition | `translate .3s var(--motion-ease-settle), box-shadow .3s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/hero.css` | 33 | animation | `hero-trust-sweep var(--motion-trust-sweep) ease-in-out infinite` | its component file | stays |
| `components/hero.css` | 35 | transition | `translate .3s var(--motion-ease-settle)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/hero.css` | 36 | transition-delay | `var(--motion-stagger)` | its component file | stays |
| `components/hero.css` | 36 | transition-delay | `calc(2 * var(--motion-stagger))` | its component file | stays |
| `components/hero.css` | 37 | transition-delay | `calc(3 * var(--motion-stagger))` | its component file | stays |
| `components/hero.css` | 37 | transition-delay | `calc(4 * var(--motion-stagger))` | its component file | stays |
| `components/hero.css` | 49 | animation | `none` | its component file | stays |
| `components/hero.css` | 50 | transition | `none` | its component file | stays |
| `components/hero.css` | 55 | @keyframes | `hero-trust-sweep` | its component file | stays |
| `components/icon.css` | 64 | animation | `icon-story-shake var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 65 | animation | `icon-story-lid var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 66 | animation | `icon-story-light var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 67 | animation | `icon-story-rays var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 68 | animation | `icon-story-rise var(--motion-rail-icon) var(--motion-ease-rail-icon) both` | its component file | stays |
| `components/icon.css` | 69 | animation-delay | `.04s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 70 | animation-delay | `.08s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 75 | animation | `icon-story-sword-a var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 76 | animation | `icon-story-sword-b var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 77 | animation | `icon-story-clash var(--motion-rail-icon) var(--motion-ease-rail-icon) both` | its component file | stays |
| `components/icon.css` | 78 | animation | `icon-story-flash var(--motion-rail-icon) var(--motion-ease-rail-icon) both` | its component file | stays |
| `components/icon.css` | 81 | animation | `icon-story-seek var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 82 | animation | `icon-story-snap var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 83 | animation | `icon-story-dot var(--motion-rail-icon) var(--motion-ease-rail-icon) both` | its component file | stays |
| `components/icon.css` | 84 | animation | `icon-story-ripple var(--motion-rail-icon) var(--motion-ease-rail-icon) both` | its component file | stays |
| `components/icon.css` | 87 | animation | `icon-story-grow var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 88 | animation-delay | `.06s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 89 | animation-delay | `.12s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 90 | animation | `icon-story-launch var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 91 | animation | `icon-story-pop var(--motion-rail-icon) var(--motion-ease-rail-icon) both` | its component file | stays |
| `components/icon.css` | 94 | animation | `icon-story-spin var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 95 | animation | `icon-story-glint var(--motion-rail-icon) var(--motion-ease-rail-icon) both` | its component file | stays |
| `components/icon.css` | 96 | animation | `icon-story-twinkle var(--motion-rail-icon) var(--motion-ease-rail-icon) both` | its component file | stays |
| `components/icon.css` | 97 | animation-delay | `.34s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 98 | animation-delay | `.42s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 99 | animation-delay | `.5s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 102 | animation | `icon-story-wiggle var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 103 | animation | `icon-story-hop var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 104 | animation | `icon-story-gift-light var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 105 | animation | `icon-story-confetti var(--motion-rail-icon) var(--motion-ease-rail-icon) both` | its component file | stays |
| `components/icon.css` | 107 | animation-delay | `.05s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 108 | animation-delay | `.03s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 109 | animation-delay | `.07s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 112 | animation | `icon-story-cheer var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 113 | animation | `icon-story-cheer var(--motion-rail-icon) var(--motion-ease-rail-icon), icon-story-star var(--motion-rail-icon) var(--motion-ease-rail-icon) both` | its component file | stays |
| `components/icon.css` | 114 | animation-delay | `.3s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 115 | animation-delay | `.42s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 118 | animation | `icon-story-toss var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 121 | animation | `icon-story-swap var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 122 | animation | `icon-story-part-a var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 123 | animation | `icon-story-part-b var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 129 | @keyframes | `icon-story-shake` | its component file | stays |
| `components/icon.css` | 130 | @keyframes | `icon-story-lid` | its component file | stays |
| `components/icon.css` | 131 | @keyframes | `icon-story-light` | its component file | stays |
| `components/icon.css` | 132 | @keyframes | `icon-story-rays` | its component file | stays |
| `components/icon.css` | 133 | @keyframes | `icon-story-rise` | its component file | stays |
| `components/icon.css` | 134 | @keyframes | `icon-story-sword-a` | its component file | stays |
| `components/icon.css` | 135 | @keyframes | `icon-story-sword-b` | its component file | stays |
| `components/icon.css` | 136 | @keyframes | `icon-story-clash` | its component file | stays |
| `components/icon.css` | 137 | @keyframes | `icon-story-flash` | its component file | stays |
| `components/icon.css` | 138 | @keyframes | `icon-story-seek` | its component file | stays |
| `components/icon.css` | 139 | @keyframes | `icon-story-snap` | its component file | stays |
| `components/icon.css` | 140 | @keyframes | `icon-story-dot` | its component file | stays |
| `components/icon.css` | 141 | @keyframes | `icon-story-ripple` | its component file | stays |
| `components/icon.css` | 142 | @keyframes | `icon-story-grow` | its component file | stays |
| `components/icon.css` | 143 | @keyframes | `icon-story-launch` | its component file | stays |
| `components/icon.css` | 144 | @keyframes | `icon-story-pop` | its component file | stays |
| `components/icon.css` | 145 | @keyframes | `icon-story-spin` | its component file | stays |
| `components/icon.css` | 146 | @keyframes | `icon-story-glint` | its component file | stays |
| `components/icon.css` | 147 | @keyframes | `icon-story-twinkle` | its component file | stays |
| `components/icon.css` | 148 | @keyframes | `icon-story-wiggle` | its component file | stays |
| `components/icon.css` | 149 | @keyframes | `icon-story-hop` | its component file | stays |
| `components/icon.css` | 150 | @keyframes | `icon-story-gift-light` | its component file | stays |
| `components/icon.css` | 151 | @keyframes | `icon-story-confetti` | its component file | stays |
| `components/icon.css` | 152 | @keyframes | `icon-story-cheer` | its component file | stays |
| `components/icon.css` | 153 | @keyframes | `icon-story-star` | its component file | stays |
| `components/icon.css` | 154 | @keyframes | `icon-story-toss` | its component file | stays |
| `components/icon.css` | 155 | @keyframes | `icon-story-swap` | its component file | stays |
| `components/icon.css` | 156 | @keyframes | `icon-story-part-a` | its component file | stays |
| `components/icon.css` | 157 | @keyframes | `icon-story-part-b` | its component file | stays |
| `components/icon.css` | 158 | @keyframes | `icon-story-kick` | its component file | stays |
| `components/icon.css` | 159 | @keyframes | `icon-story-wave` | its component file | stays |
| `components/icon.css` | 160 | @keyframes | `icon-story-no` | its component file | stays |
| `components/icon.css` | 161 | @keyframes | `icon-story-flag` | its component file | stays |
| `components/icon.css` | 162 | @keyframes | `icon-story-lines` | its component file | stays |
| `components/icon.css` | 169 | animation | `icon-story-hop var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 170 | animation | `icon-story-join var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 171 | animation | `icon-story-twinkle var(--motion-rail-icon) var(--motion-ease-rail-icon) both` | its component file | stays |
| `components/icon.css` | 172 | animation-delay | `.45s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 173 | animation-delay | `.55s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/icon.css` | 174 | animation | `icon-story-nod var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 175 | animation | `icon-story-tick var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/icon.css` | 176 | animation | `icon-story-ripple var(--motion-rail-icon) var(--motion-ease-rail-icon) both` | its component file | stays |
| `components/icon.css` | 178 | @keyframes | `icon-story-join` | its component file | stays |
| `components/icon.css` | 179 | @keyframes | `icon-story-nod` | its component file | stays |
| `components/icon.css` | 180 | @keyframes | `icon-story-tick` | its component file | stays |
| `components/item-card.css` | 25 | transition | `translate .2s, box-shadow .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/item-card.css` | 37 | transition | `background .15s, color .15s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/item-card.css` | 52 | transition | `scale .25s, rotate .25s, translate .25s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/item-card.css` | 75 | transition | `none` | its component file | stays |
| `components/mode-card.css` | 25 | transition | `filter .35s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/mode-card.css` | 34 | transition | `filter .35s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/mode-card.css` | 36 | animation | `mode-card-burst var(--motion-mode-burst) ease-in-out infinite alternate` | its component file | stays |
| `components/mode-card.css` | 39 | animation | `mode-card-float var(--motion-mode-float) ease-in-out infinite` | its component file | stays |
| `components/mode-card.css` | 39 | transition | `translate .4s var(--motion-ease-pop), rotate .4s var(--motion-ease-pop), scale .4s var(--motion-ease-pop)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/mode-card.css` | 64 | @keyframes | `mode-card-float` | its component file | stays |
| `components/mode-card.css` | 65 | @keyframes | `mode-card-burst` | its component file | stays |
| `components/mode-card.css` | 66 | @keyframes | `mode-card-strike-l` | its component file | stays |
| `components/mode-card.css` | 67 | @keyframes | `mode-card-strike-r` | its component file | stays |
| `components/mode-card.css` | 74 | animation-play-state | `paused` | its component file | stays |
| `components/mode-card.css` | 76 | animation | `mode-card-strike-l var(--motion-mode-strike) var(--motion-ease-pop) forwards` | its component file | stays |
| `components/mode-card.css` | 77 | animation | `mode-card-strike-r var(--motion-mode-strike) var(--motion-ease-pop) forwards` | its component file | stays |
| `components/mode-card.css` | 80 | animation | `none` | its component file | stays |
| `components/mode-card.css` | 80 | transition | `none` | its component file | stays |
| `components/mode-card.css` | 82 | animation | `none` | its component file | stays |
| `components/money-strip.css` | 57 | transition | `translate .2s var(--motion-ease-pop)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/money-strip.css` | 68 | transition | `background-color .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/money-strip.css` | 84 | transition | `transform .45s var(--motion-ease-pop)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/money-strip.css` | 88 | transition | `transform .45s var(--motion-ease-pop)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/money-strip.css` | 107 | transition | `filter .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/money-strip.css` | 109 | transition | `transform .45s var(--motion-ease-pop)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/money-strip.css` | 132 | transition | `none` | its component file | stays |
| `components/outcome-card.css` | 52 | animation | `outcome-foil 1.4s ease-in-out .7s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/outcome-card.css` | 111 | animation | `none` | its component file | stays |
| `components/outcome-card.css` | 114 | @keyframes | `outcome-foil` | its component file | stays |
| `components/payment-panel.css` | 40 | animation | `hero-trust-sweep var(--motion-banner-sweep) ease-in-out infinite` | its component file | stays |
| `components/payment-panel.css` | 45 | animation | `offer-coin var(--motion-float) ease-in-out infinite alternate` | its component file | stays |
| `components/payment-panel.css` | 47 | animation-delay | `-2s` | its component file | stays |
| `components/payment-panel.css` | 48 | animation-delay | `-4s` | its component file | stays |
| `components/payment-panel.css` | 49 | @keyframes | `offer-coin` | its component file | stays |
| `components/payment-panel.css` | 72 | transition | `box-shadow .2s, translate .2s var(--motion-ease-settle)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/payment-panel.css` | 95 | transition | `none` | its component file | stays |
| `components/payment-panel.css` | 95 | animation | `none` | its component file | stays |
| `components/popover-menu.css` | 57 | transition | `none` | its component file | stays |
| `components/popover-menu.css` | 67 | transition | `rotate .2s var(--motion-ease-settle), margin .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/popover-menu.css` | 72 | animation | `popover-drop .18s var(--motion-ease-settle)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/popover-menu.css` | 78 | @keyframes | `popover-drop` | its component file | stays |
| `components/popover-menu.css` | 79 | animation | `none` | its component file | stays |
| `components/popover-menu.css` | 79 | transition | `none` | its component file | stays |
| `components/popover-menu.css` | 97 | animation | `popover-rise .28s cubic-bezier(.2, .7, .2, 1)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/popover-menu.css` | 101 | animation | `none` | its component file | stays |
| `components/popover-menu.css` | 104 | @keyframes | `popover-rise` | its component file | stays |
| `components/radio.css` | 12 | transition | `background .15s, box-shadow .15s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/rail.css` | 76 | transition | `color .16s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/rail.css` | 78 | transition | `opacity .16s, filter .16s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/rail.css` | 80 | transition | `opacity .16s, transform .24s var(--motion-ease-settle)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/rail.css` | 125 | transition | `background-color .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/rail.css` | 139 | transition | `opacity .12s, clip-path .26s var(--motion-ease-settle)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/rail.css` | 150 | transition | `opacity .12s, clip-path .26s var(--motion-ease-settle)` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/rail.css` | 163 | transition | `translate .2s, visibility 0s .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/rail.css` | 167 | transition | `translate .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/rail.css` | 175 | transition | `none` | its component file | stays |
| `components/rail.css` | 183 | animation | `icon-story-kick var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/rail.css` | 184 | animation | `icon-story-wave calc(var(--motion-rail-icon) / 2) var(--motion-ease-rail-icon) 2` | its component file | stays |
| `components/rail.css` | 185 | animation-delay | `.08s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/rail.css` | 186 | animation | `icon-story-no var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/rail.css` | 187 | animation | `icon-story-flag var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/rail.css` | 188 | animation | `icon-story-lines var(--motion-rail-icon) var(--motion-ease-rail-icon)` | its component file | stays |
| `components/rare-mark.css` | 18 | animation | `rare-mark-turn 1.4s linear infinite` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/rare-mark.css` | 20 | @keyframes | `rare-mark-turn` | its component file | stays |
| `components/rare-mark.css` | 21 | animation | `rare-mark-step var(--mark-loop) steps(24, jump-none) infinite` | its component file | stays |
| `components/rare-mark.css` | 22 | @keyframes | `rare-mark-step` | its component file | stays |
| `components/rare-mark.css` | 30 | animation | `none` | its component file | stays |
| `components/recent-drop-card.css` | 45 | transition | `transform .2s, box-shadow .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/recent-drop-card.css` | 53 | transition | `transform .3s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/recent-drop-card.css` | 59 | transition | `opacity .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/recent-drop-card.css` | 63 | transition | `opacity .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/recent-drop-card.css` | 76 | transition | `none` | its component file | stays |
| `components/switch.css` | 11 | transition | `background .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/switch.css` | 12 | transition | `translate .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/switch.css` | 20 | transition | `none` | its component file | stays |
| `components/text-link.css` | 15 | transition | `color .2s` | its component file, on a token | stays; the literal goes onto a token at step 3 |
| `components/ticker.css` | 44 | animation | `ticker-live var(--ticker-pulse) ease-out infinite` | its component file | stays |
| `components/ticker.css` | 64 | animation | `ticker-arrive var(--ticker-arrive) cubic-bezier(.22, .8, .3, 1)` | its component file | stays |
| `components/ticker.css` | 65 | @keyframes | `ticker-arrive` | its component file | stays |
| `components/ticker.css` | 72 | animation | `none` | its component file | stays |
| `components/ticker.css` | 72 | animation | `none` | its component file | stays |
| `components/ticker.css` | 74 | @keyframes | `ticker-live` | its component file | stays |
| `screens/account.css` | 22 | transition | `box-shadow .2s` | a component file | moves at step 3: no motion in a screen file |
| `screens/account.css` | 25 | transition | `text-shadow .2s` | a component file | moves at step 3: no motion in a screen file |
| `screens/account.css` | 44 | transition | `none` | a component file | moves at step 3: no motion in a screen file |
| `screens/account.css` | 68 | animation | `ticker-live var(--steam-state-pulse) ease-out infinite` | a component file | moves at step 3: no motion in a screen file |
| `screens/account.css` | 77 | animation | `none` | a component file | moves at step 3: no motion in a screen file |
| `screens/catalogue.css` | 20 | animation | `mode-card-float var(--motion-mode-float) ease-in-out infinite` | a component file | moves at step 3: no motion in a screen file |
| `screens/catalogue.css` | 26 | animation | `none` | a component file | moves at step 3: no motion in a screen file |
| `screens/deposit.css` | 22 | transition | `box-shadow .2s, translate .2s var(--motion-ease-settle)` | a component file | moves at step 3: no motion in a screen file |
| `screens/deposit.css` | 30 | transition | `none` | a component file | moves at step 3: no motion in a screen file |

## B. The moments: where motion has a job

Two corpora, as the stage requires: **B1**, the screen corpus, `wireframes/*.html` with their states and `ia/docs/flows.md`, the whole product, gives connection and status; **B2**, the state registry, every row of `design/kit/inventory.md` with the States block of its page and its css, gives response. A row's state was checked on the component's page and css; "STATE NEEDED" marks where it is not there.

### B1, the screen corpus: 50 moments

| # | Moment (screen node + event) | Source (file + state, or flows.md section) | Job | Owner component or pattern | Level | Duration class | State exists | Crosses a document |
|---|---|---|---|---|---|---|---|---|
| 1 | A centred layer opens over the page it was called from and closes back onto the control that called it. Callers: Sign in (header, Home triggers, case Sign in press), Add funds (header, a refused Open), Cash out (selection bar), Confirm self exclusion (Start on Responsible play), the geo gate verdict layers. | signin-dialog, deposit-dialog, cashout-dialog, responsible-confirm, gate-blocked, gate-staged, gate-notlaunched, gate-unavailable (.html); flows.md Flow 1 (Gate, Signin), Flow 2 (Dep), Flow 2a (Confirm) | connection | Dialog (component) | 3 | base | yes | no |
| 2 | The geo check hands on inside the same layer frame: the checking content is replaced by the sign in card (open market, or staged and Continue) or by a verdict (blocked, not launched, unavailable). | wireframes/_nav.js gate state 'check' then data-auth-open; flows.md Flow 1 (Geo, Signin, Blocked) | connection | Dialog (component) | 3 | base | yes (verdicts and sign in; the check itself is the status moment on the geo check) | no |
| 3 | The filter drawer slides in from the right edge (the whole window on a phone) from the Filters control and closes back onto it. | catalogue-filter.html; flows.md Flow 1a (Cat) | connection | Dialog (filter drawer is its content) (component) | 3 | base | yes | no |
| 4 | The catalogue filters in place: tiles leave or return, the Filters in force chips and the count line appear and rewrite, the empty state appears naming the widest facet to relax, the Filters badge count changes. | catalogue-filtered, catalogue-empty, catalogue-filter (.html); flows.md Flow 1a (Any, Empty2) | connection | Case grid (component) | 3 | base | yes | no |
| 5 | My items re-sorts when a sort key is pressed (Newest, Oldest, Highest value, Lowest value): the cards take new places, the pressed key flips direction. | account.html (data-sortset, D-89); flows.md Flow 3 (Inv, Has) | connection | Item grid (component) | 3 | base | yes | no |
| 6 | The offer list on the withdrawal narrows by float range and stickers: copies leave the shelf, the choice moves to the cheapest copy still shown, a 'Showing N of M' line appears. | withdraw.html, withdraw-many.html (wf data-wd-row); flows.md Flow 3 (Start2) | connection | Withdraw item (component) | 2 | base | yes | no |
| 7 | An item changes hands in place: Sell or Send gives the card its Sold or Sending to Steam mark, the selection bar re-sums, and the item leaves the value held. | account.html, case-outcome(-2, -5).html, history-items.html; flows.md Flow 3 (Settle, D-91 settlement line) | connection | Item card (component) | 2 | base | yes | no |
| 8 | The header's two figures change after an act: Open takes the cost from the balance, the outcome adds the item to the value held, Sell moves its value to the balance, Send removes it from the value held. | case.html, case-open.html, case-outcome.html, account.html (wf WF_SESS moneyAdd); flows.md Flow 1 (Open, Outcome), Flow 3 (Settle) | connection | Header (money pair) (shell) | 3 | base | yes | yes (the open and its outcome are separate documents in the wireframes) |
| 9 | A case tile opens its case screen: from the catalogue, Home, the live feed or the rail's Cases, the chosen case becomes its own page, phase 1 choosing, and the shell stays. | catalogue.html to case.html; index.html to case.html; flows.md Flow 1 (Home, Case), Flow 1a (Pick) | connection | Case tile (component) | 2 | base | yes | yes |
| 10 | Sign in lands back on the signed-in case screen it was opened over: the guest commit block becomes the funded one and the header changes from Sign in to the money pair and account. | signin-*.html to case.html (afterSignIn); flows.md Flow 1 (Back, D-138) | connection | Commit block (component) | 3 | base | yes (guest, funded) | yes |
| 11 | Steam refused or unavailable on return: a readable notice appears in the sign in card and the person is back at the card (refused) or on the case screen (unavailable). | signin-steam-refused, signin-steam-unavailable (.html); flows.md Flow 1 (SteamOk, SteamErr, SteamDown) | connection | Sign-in block (component) | 3 | base | yes | yes |
| 12 | Phase 1 to phase 2: the Open press turns the showcase into the reveal, one lane per roll (1, 2 or 5), and the trigger does not re-arm while it runs. | case.html to case-open.html, case-open-2.html, case-open-5.html; flows.md Flow 1 (Open) | connection | Case stage (component) | 3 | slow | yes (open with one, two, five rolls) | yes (phases are three documents in the wireframes) |
| 13 | Phase 2 to phase 3: the reveal stops and the settled prize arrives where the reveal ended, with the receipt and Sell, Send, Open again. | case-open.html to case-outcome(-2, -5).html (2.4 s timer, location.replace); flows.md Flow 1 (Reveal, Landed, Outcome) | connection | Case stage (component) | 3 | slow | yes (outcome) | yes |
| 14 | An interrupted reveal returns to its result: the stage shows the settled result with a line saying the reveal did not finish on this device. | case-interrupted.html; flows.md Flow 1 (Landed, Resume) | connection | Commit block (component) | 3 | base | yes (interrupted) | yes |
| 15 | The outcome carries its round onward: Share opens the public result page, Check this round opens the verifier or the roll list. | case-outcome.html to result-owner.html, fair-matched.html; flows.md Flow 1 (Share), Flow 4 (Out2, Link, PF) | connection | Proof block (component) | 3 | base | yes (settled, matched) | yes |
| 16 | A history row opens its round: Check this round per row, Items, Rolls, Deposits, Withdrawals and Cash out are pages of History, reached from the account menu. | history*.html to result.html, fair.html; flows.md Flow 5 (Hist, Checked) | connection | Data table (component) | 3 | base | yes (rows, empty, mismatched) | yes |
| 17 | A live feed tile or a winner's name opens its round or the winner's public page (7.3), and a result that no longer resolves routes to Provably fair or Home. | index.html (ticker), result.html to player.html, result-gone.html, player-gone.html; flows.md Flow 1 (Share, Alive, Gone), Flow 5 (T0, Pub, Shown, NoPage) | connection | Ticker (feed tile) (component) | 3 | base | yes (one state) | yes |
| 18 | A shell carrier takes the person to a destination: rail row, bottom bar item, footer link, account menu row, logo, or a wrong address landing on a system page. The shell stays; the current marker moves; the content changes. | every page (rail, bottom bar, footer, header on 132 pages); flows.md Flow 5 (Menu to Hist, Set, Prof), Flow 6 (Foot, Sup, Legal, NotFound, ServerErr, Back) | connection | Rail, Bottom bar, Footer, Header (shell) | 3 | base | yes (current, aria-current) | yes |
| 19 | The account menu opens from the avatar pill (hover, click, Enter, Space) and closes on Escape, a click outside or focus leaving. | every signed-in page; flows.md Flow 5 (A0, Menu) | connection | Account menu (component) | 2 | fast | yes | no |
| 20 | The language list opens from the rail control or the footer control (one control in two places) and picking moves both. | every page (rail foot, footer); wireframes/_nav.js language control, D-41, D-42 | connection | Popover menu (component) | 2 | fast | yes | no |
| 21 | The rail collapses and expands from its toggle on desktop: labels leave, icons stay, tooltips take over. | every page (rail, wf-rail-toggle, D-171) | connection | Rail (shell) | 3 | base | yes (open, closed) | no |
| 22 | The rail opens over the page with the page dimmed (compact desktop at 1440 and below) and as a drawer from the left under 900px from the header menu; scrim, Escape or a press on a row closes it. | every page (rail overlay and drawer, D-171) | connection | Rail (shell) | 3 | base | yes (over the page, drawer) | no |
| 23 | A condensed commit bar rises from the foot above the bottom bar when the Open trigger leaves the view, and leaves when it returns. | case.html, case-account.html, deposit.html (wf-commit-bar, 0.18 s translateY); flows.md Flow 1 (Read, Open) | connection | Commit block (the bar is not in the kit) (component) | 3 | fast | STATE NEEDED | no |
| 24 | The cookie layer is present on arrival at a page until an answer is given and leaves when one is; there is no scrim and the page keeps scrolling. | cookie.html, cookie-accepted, cookie-rejected, cookie-partial, cookie-expired, cookie-changed, cookie-nostore (.html); flows.md Flow 6 (S0, Cookie) | connection | Cookie consent (one-off 0.4) (component) | one-off | base | yes (cookie-* pages) | yes (it arrives with each document until answered) |
| 25 | Manage swaps cookie layer 1 for layer 2, one row per purpose, with the two decisions repeated. | cookie-manage.html; flows.md Flow 6 (Cookie) | connection | Cookie consent (one-off 0.4) (component) | one-off | base | yes | no |
| 26 | A deposit method opens its pane in place: the right pane changes, the promo, country and account line stay; Change returns to the method grid; a network pick moves the address and note. | deposit.html, deposit-card, deposit-crypto, deposit-crypto-nowallet, deposit-giftcards, deposit-skins (.html); flows.md Flow 2 (Amount) | connection | Payment panel (component) | 3 | base | yes | no |
| 27 | Pay, Done I have sent it, Redeem or Add skins moves to the crediting record of that payment, carrying amount and method. | deposit*.html to deposit-crediting.html; flows.md Flow 2 (Pay, Pending) | connection | Deposit dock (component) | 3 | base | yes | yes |
| 28 | Crediting resolves: the payment lands, the balance rises, and the person returns to the case screen. | flows.md Flow 2 (Credited, Bal); no wireframe draws the credited end of deposit-crediting.html | connection | Status notice (component) | 3 | slow | drawn, `D-323` | yes |
| 29 | A stopped payment returns to the amount: a declined note or the limit-reached stop appears with the limit in force and the threshold kept. | deposit-declined.html, deposit-ceiling-reached.html; flows.md Flow 2 (Hit, Stop, PayErr) | connection | Status notice (component) | 3 | base | yes (stopped, failed) | yes |
| 30 | Send to Steam from the selection bar or the basket opens the withdrawal clock with the items and the settlement struck. | account.html, withdraw.html, withdraw-many.html to withdraw-checks.html since D-343; flows.md Flow 3 (Settle, Start2, Clock) | connection | Withdraw item (component) | 2 | base | yes | yes |
| 31 | An expired offer is sent again: Send the offer again re-strikes at today's price and opens a new clock with the history kept. | withdraw-offer-expired.html to withdraw-clock.html; flows.md Flow 3 (Expired, Send) | connection | Withdraw item (component) | 2 | base | yes (offer expired) | yes |
| 32 | A restriction notice replaces the send route: frozen balance, the stated ground, the appeal, then the upheld notice. | withdraw-restricted.html, withdraw-restriction-upheld.html, withdraw-not-eligible.html; flows.md Flow 3 (Review, Notice, Appeal, Resolved, Refused) | connection | Withdraw item (component) | 2 | base | yes (restricted, not eligible) | yes |
| 33 | A degraded notice appears when the Steam health probe flips (withdrawal, My items, profile, case, catalogue) and clears when it recovers. | withdraw-steam-degraded, account-degraded, case-degraded, catalogue-degraded, profile-steam-down (.html); flows.md Flow 3 (Health, Degraded) | connection | Status notice (component) | 3 | base | yes (stopped) | no |
| 34 | The verifier's answer replaces its result area: matched, failed on our side, malformed with the part named, or proof not yet available. | fair-matched, fair-proof-failed, fair-malformed, fair-unavailable, fair-prefilled (.html); flows.md Flow 4 (Wellformed, Match, Proven, Broken, Report) | connection | Verify form (component) | 3 | base | yes | yes (the wireframe navigates to fair-matched.html) |
| 35 | The support subject choice swaps the ticket form for the appeal form, and a submit replaces the form with the record and its deadline. | support.html, support-appeal, support-submitted, support-waiting, support-answered, support-upheld (.html); flows.md Flow 6 (Sup, Answered), Flow 3 (Appeal) | connection | Support form (one-off 0.10) (component) | one-off | base | yes (support-* pages) | yes (the wireframe navigates) |
| 36 | A disclosure opens its answer from its question: FAQ on Home and Support, legal contents and version history at 360, footer columns at 360, gift card sellers. | index.html, support.html, legal*.html, footer on every page; flows.md Flow 6 (Legal) | connection | Disclosure (component) | 1 | fast | yes (closed, open) | no |
| 37 | Round details open from their summary on a batch outcome (hover, click, Enter, Space; Escape or a press outside closes). | case-outcome-2.html, case-outcome-5.html (wf-detail-b, D-51); flows.md Flow 1 (Outcome) | connection | Commit block (component) | 3 | fast | yes | no |
| 38 | The geo check runs: 'Checking whether we serve your country' shows in a layer for about 0.7 s before sign in or a verdict. | wireframes/_nav.js gate state 'check' (700 ms), declared there as the sixth loading state; flows.md Flow 1 (Geo) | status | Dialog (component) | 3 | loop while it lasts | STATE NEEDED | no |
| 39 | Steam sign in runs: the OpenID redirect out and back. | flows.md Flow 1 (SteamWait); wireframes link straight to the case screen | status | Sign-in block (component) | 3 | loop while it lasts | STATE NEEDED | yes |
| 40 | The catalogue loads: the tiles' name, risk, price and count show as a skeleton until the data is there. | catalogue-loading.html; flows.md Flow 1a (Load) | status | Case tile (component) | 2 | loop while it lasts | yes (skeleton, aria-busy) | no |
| 41 | A case open settles and rolls: the Open act is busy and the round hash is visible while the reveal runs. | case-open.html, case-open-2.html, case-open-5.html; flows.md Flow 1 (Open, Reveal) | status | Commit block (component) | 3 | loop while it lasts | yes (act aria-busy while it opens) | no |
| 42 | Payment in progress between the Pay press and the crediting record. | flows.md Flow 2 (Pay); no deposit page draws it | status | Deposit dock (component) | 3 | loop while it lasts | drawn, `D-323` | no |
| 43 | Crediting waits on its provider: in progress notice, steps now and later, a named timer ('1 min, usually within 2 minutes'). | deposit-crediting.html; flows.md Flow 2 (Pending) | status | Status notice with Status steps (component) | 3 | loop while it lasts | yes (in progress) | no |
| 44 | A deposit limit raise waits out its 24 hours: the old limit holds and the notice names when the raise applies. | deposit-ceiling-pending.html; flows.md Flow 2 (Pending24) | status | Status notice (component) | 3 | loop while it lasts (static mark and timer text) | yes (in progress) | no |
| 45 | The verifier recomputes the round from its seeds. | flows.md Flow 4 (Compute); no fair page draws it | status | Verify form (component) | 3 | loop while it lasts | STATE NEEDED | no |
| 46 | A withdrawal runs on its clock: Requested, Our checks, Trade offer sent (waiting on you), Steam completing, Delivered, each with its named wait and timer. | withdraw-checks.html, withdraw-clock.html; flows.md Flow 3 (Clock) | status | Withdraw item with Status steps (component) | 2 | loop while it lasts | yes (on the clock) | no |
| 47 | A sign in press with a declaration missing is answered: the missing row is marked, the line names it, the keyboard goes to it, nothing is stored. | signin-consent-partial.html, signin-dialog.html; flows.md Flow 1 (Declared, Refuse) | response | Sign-in block (component) | 3 | fast | yes (one of two given) | no |
| 48 | An Open the balance cannot cover is answered beside the act with both figures and Add funds. | case-account.html, case-open*.html (wf data-open-say); flows.md Flow 1 (Funds, ToDeposit) | response | Commit block (component) | 3 | fast | yes (short) | no |
| 49 | A boundary control is answered beside itself (Save a limit, Start a cool down, Confirm self exclusion) and the page says it is in force. | responsible.html, responsible-in-force.html, responsible-excluded.html, responsible-confirm.html; flows.md Flow 2a (Ceil2, Sess, Cool, Self, Confirm, Excluded, InForce) | response | Limits panel (component) | 3 | fast | yes (a limit in force, self excluded) | yes (cool down and exclusion navigate in the wireframes) |
| 50 | The trade URL is checked when it is offered: accepted or refused with its reason beside the field. | settings.html, settings-refused.html, settings-no-trade.html; flows.md Flow 5 (Set, Ready) | response | Field (component) | 2 | fast | yes (refused with its reason) | no |

### Emotion, the fourth job (Q1)

The moments of B1 that carry none of the three jobs, then every running animation of the census that has no B1 row, each with the phrase of principle 2 it rests on. A row whose fit is weak is marked, and step 4 checks its tone against `voice.md`.

Held out of the main table for the founder's decision: design principle 2 in `CLAUDE.md` ("Motion serves emotion, not decoration. Animation amplifies the reveal, signals outcomes, keeps the platform alive. Motion without an emotional or informational job gets cut.") may conflict with the course's three-job rule.

| Moment | Source | What it does | Principle-2 phrase it would rest on |
|---|---|---|---|
| The reveal builds: lanes of items run and slow to a stop over about 2.4 s before the prize is shown. | case-open.html, case-open-2.html, case-open-5.html; flows.md Flow 1 (Reveal); Case stage in design/kit/inventory.md | A moving lane of the case's items that stops on the settled prize. Not a process indicator: the roll was settled before the animation (E1) and the animation plays it back. | "Animation amplifies the reveal" |
| A prize lands: the card arrives with a marked celebration for a rare item (light band, colour, emphasis). | case-outcome.html, case-outcome-2.html, case-outcome-5.html; flows.md Flow 1 (Outcome, Win: 'the rush landed') | Marks how big the result is. Information it also carries (rarity) is already printed on the card. | "signals outcomes" and Principle 2 title "Motion serves emotion" |
| The live drops ticker: a new drop opens its slot at the front, drops in from above, the oldest leaves past the far edge, every few seconds. | every page with the ticker (104), wireframes/_nav.js feed arrive (D-178, 700 ms keyframe), flows.md Flow 5 (T0 enters from it) | Shows the product is in use. The arrival is also a 'came from the top, pushed the rest' event, so it could be read as CONNECTION; no flow routes through it and its purpose is life, so it is listed here. | "keeps the platform alive" |
| The ticker strip drift and Home showcase run: a slow continuous loop of tiles with no event behind it. | index.html (wf-show-run 60 s, wf-drift-x), ticker pause and Resume control | Idle loop. Its only information job is none; the Resume control is the prefers-reduced-motion answer. | "keeps the platform alive" (and, if cut, "Motion without an emotional or informational job gets cut") |
| The event banner countdown ticks to its published end (second by second). | index.html, event banner (wireframes/_nav.js around the event countdown, node 1.0 section 2.2 rule 2) | A figure that changes every second. It is information (time left) but no event on a path; the change is a digit swap, not travel. | "keeps the platform alive" |

| Motion in the census | Where | Principle 2 | Fit |
|---|---|---|---|
| `rare-mark-step`, `rare-mark-turn` | Rare mark on a drop, the ticker and the drop cards (`D-214`, `D-235`, `D-236`) | signals outcomes: a drop's chance class | strong |
| `case-stage-col`, `case-stage-band`, `case-stage-bob` | Case stage, the roll and the marks over it (`D-37`, `D-209`) | amplifies the reveal | strong |
| `outcome-foil` | Outcome card, the foil sweep once the prize lands | signals outcomes | strong |
| `ticker-live`, `ticker-arrive`, `footer-live` | Ticker and Footer, the live dot and a drop arriving | keeps the platform alive | strong |
| `header-fall-far`, `header-fall-near` | Header art falling on Home (`D-209`) | keeps the platform alive | strong |
| `mode-card-float`, `mode-card-burst` | Mode cards, Ways to play; and the shelf head's art in `screens/catalogue.css` | keeps the platform alive | strong |
| `banner-sweep` and the banner's snow, lean and pulse | Event banner (`D-209`, the founder's "interactive with animations") | keeps the platform alive | strong |
| `hero-trust-sweep` | Hero, the light across the trust badge | keeps the platform alive | weak: a trust figure, step 4 checks it against T2 "disarmed" |
| `offer-coin`, and the offer's sweep | Payment panel, the bonus offer on Add funds | keeps the platform alive | weak: a money screen, T4 "in control of a decision already made"; step 4 checks it |
| `daily-lift` | Daily ladder, a tier ready to claim | signals outcomes: the tier is ready | weak: closer to status; step 4 decides its job |

### B2, the state registry: 128 state rows

| # | Component | Level | State | Selector in css (file:line) | What changes visually (tokens) | Job | Duration class | Motion today on that selector | State exists |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Button | 1 | hover, primary | button.css:39 `.button--primary:hover` | `background-color` to `--button-primary-bg-hover`, sheen position 100% to 0, `box-shadow: --depth-act-glow` | response | fast | `transition: background-position .6s cubic-bezier(.3, .6, .2, 1), background-color .2s, box-shadow .2s` (written on the hover rule; base rule button.css:27 has `background-color .2s, box-shadow .2s`) | yes |
| 2 | Button | 1 | hover, ghost | button.css:40 `.button--ghost:hover` | `background-color: --button-ghost-bg-hover`, sheen to 0, ring `--line-act` plus `--button-ghost-depth-hover` | response | fast | same three-part transition as row 1 (.6s sheen, .2s colour, .2s shadow) | yes |
| 3 | Button | 1 | hover, icon (tile) | button.css:41 `.button--icon:hover` | `background: --bg-act-stripes` over `--button-primary-bg-hover`, `color: --text-on-plate` | response | fast | base rule button.css:29 `transition: background .2s, color .2s` | yes |
| 4 | Button | 1 | hover, close | button.css:42-43 `.button--close:hover` (+ `::before`, `::after`) | `color: --text-error`; the two bars rotate to 135deg and 45deg | response | fast | base button.css:32 `color .15s`, button.css:33 `rotate .2s` | yes |
| 5 | Button | 1 | active (press), primary and ghost | button.css:47 `.button--primary:active, .button--ghost:active` | `box-shadow: --button-depth-active` | response | fast | `transition-duration: .08s` on the rule itself (the fastest value in the system) | yes |
| 6 | Button | 1 | focus-visible, primary / ghost | button.css:45, 46 | same face as hover (`--button-primary-bg-hover` / `--button-ghost-bg-hover`, glow / ring) | response | fast | none of its own; inherits the base transitions of row 1/2 | yes |
| 7 | Button | 1 | focus-visible, ring (all emphases) | button.css:48 `.button:focus-visible` | outline `--size-edge` solid `--line-focus`, offset `--size-edge` | response | fast | none (outline is not transitioned) | yes |
| 8 | Button | 1 | disabled | button.css:50 `.button:disabled` | `background: --button-bg-disabled`, `box-shadow: --line-edge`, `color: --text-meta`, cursor not-allowed, `pointer-events: none` (primary only, D-239) | response (the refusal look) | base | none of its own; the base `.2s` colour/shadow transition runs when the attribute flips | yes |
| 9 | Button | 1 | busy (`aria-busy="true"`) | button.css:49, 71, 78-79 | same wash as disabled with `--text-body`, cursor progress; dots and a sweep (`--gradient-button-sweep`) appear | response (acknowledges the press) | base | `animation: button-sweep 1.6s cubic-bezier(.45, 0, .25, 1) infinite` on `::after` (:79); `button-dot 1.2s ease-in-out infinite` on the dots (:73), delays .2s / .4s | yes |
| 10 | Text link | 1 | hover (plain, pink, quiet) | text-link.css:16 `.link:hover` | `color: --text-hi` | response | fast | base text-link.css:15 `transition: color .2s` | yes |
| 11 | Text link | 1 | hover, `--hi` | text-link.css:30 | `color: --text-on-plate` | response | fast | base `color .2s` | yes |
| 12 | Text link | 1 | focus-visible | text-link.css:17 | outline `--line-focus`, `--radius-xs` | response | fast | none | yes |
| 13 | Disclosure | 1 | focus-visible (summary) | disclosure.css:22 | outline `--line-focus`, offset inside, `--radius-card` | response | fast | none | yes |
| 14 | Disclosure | 1 | open (`[open]`, not `.is-closing`) | disclosure.css:29-31 | summary `::after` rotates 180deg, `color: --text-link`, plus bar becomes a minus (`--len`, `--bar`); `::before/::after` opacity 1 | connection (opens the answer) | base | `rotate .35s var(--motion-ease-disclosure), background-size .35s var(--motion-ease-disclosure), color .3s` (:30); frame `opacity .3s` (:27); the slide of the body is `motion.js` at `--motion-disclosure` .4s (js/motion.js:164), classes `.is-sliding` (:32), `.is-closing` | yes |
| 15 | Favourite toggle | 1 | hover | favourite-toggle.css:20 `.fav:hover .icon` | `scale: 1.12` on the glyph | response | fast | base :13 `.fav .icon transition: scale .2s` | yes |
| 16 | Favourite toggle | 1 | focus-visible | favourite-toggle.css:22 | outline `--line-focus` | response | fast | none | yes |
| 17 | Favourite toggle | 1 | pressed (`aria-pressed="true"`) | favourite-toggle.css:21 | `color: --text-link`, ring `--line-lit` | response (the choice is made) | fast | none on the ring/colour (only the icon `scale .2s`) | yes |
| 18 | Tabs | 1 | hover | tabs.css:27 | `background: --bg-hover`, `color: --text-hi` (not on the current tab) | response | fast | none | yes |
| 19 | Tabs | 1 | active (press) | tabs.css:29 | `background: --bg-active`, `color: --text-hi` | response | fast | none | yes |
| 20 | Tabs | 1 | focus-visible | tabs.css:30 | outline `--line-focus`, offset inward | response | fast | none | yes |
| 21 | Tabs | 1 | current / selected (`aria-current="page"`, `aria-selected="true"`) | tabs.css:14, 21-22 (`--plate`) | `color: --text-hi`, underline `inset 0 -edge 0 --bg-lit`; plate form gets a `--bg-lit` 22% wash and `--text-link` glyph | connection (a section is shown) | base | none | yes |
| 22 | Segmented control | 1 | hover | segmented-control.css:24 | `background: --bg-hover`, `box-shadow: --line-edge-lit` (not on the chosen option) | response | fast | none | yes |
| 23 | Segmented control | 1 | active (press) | segmented-control.css:26 | `background: --bg-active`, `--line-edge-lit` | response | fast | none | yes |
| 24 | Segmented control | 1 | focus-visible (also `--inset`) | segmented-control.css:27, 29 | outline `--line-focus` | response | fast | none | yes |
| 25 | Segmented control | 1 | chosen (`aria-pressed="true"` / `aria-current="true"`) | segmented-control.css:15 | `background: --bg-act-stripes` over `--bg-act`, `box-shadow: --depth-act-glow`, `color: --text-on-plate` | response (the choice is made) | base | none | yes |
| 26 | Popover menu | 1 | focus-visible, trigger | popover-menu.css:33 | outline `--line-focus` | response | fast | none (the base `.popover__trigger` has `transition: none` in the reduced-motion block :57 only) | yes |
| 27 | Popover menu | 1 | open (`aria-expanded="true"`), language / fit forms | popover-menu.css:31, 44 | panel `display: block` / `flex`; fit form adds a scrim (:99, `--bg-scrim-sheet`) | connection | base | fit form panel `animation: popover-rise .28s cubic-bezier(.2, .7, .2, 1)` (:97); language form: none (display switch) | yes |
| 28 | Popover menu | 1 | open, select form | popover-menu.css:67-71 | trigger ring `--line-lit`, caret rotates to 225deg; panel appears | connection | base | caret `transition: rotate .2s var(--motion-ease-settle), margin .2s` (:67); panel `animation: popover-drop .18s var(--motion-ease-settle)` (:71) | yes |
| 29 | Popover menu | 1 | hover, option | popover-menu.css:54 | `background: --bg-hover`, `color: --text-hi` | response | fast | none | yes |
| 30 | Popover menu | 1 | focus-visible, option | popover-menu.css:53 | outline `--line-focus`, inward | response | fast | none | yes |
| 31 | Popover menu | 1 | chosen (`aria-current="true"` / `aria-selected="true"`) | popover-menu.css:50-52, 75-77 | 16% `--bg-lit` wash, `color: --text-hi`, code `--text-link`; select form adds a tick (`--text-link`) | response (choice made) | base | none | yes |
| 32 | Breadcrumb | 1 | hover (link) | breadcrumb.css:35-36 | `color: --text-hi` / `--text-on-plate` on lit and fit grounds | response | fast | none | yes |
| 33 | Breadcrumb | 1 | focus-visible | breadcrumb.css:38 | outline `--line-focus`, `--radius-xs` | response | fast | none | yes |
| 34 | Text field | 1 | focus-visible (and `.input-unit:focus-within`) | text-field.css:22, 28 | outline off, `box-shadow: inset --size-edge --line-lit` | response | fast | none (no hover by design, "as kit.css") | yes |
| 35 | Text field | 1 | invalid / refused (`aria-invalid="true"`) | text-field.css:23 | `box-shadow: inset --size-edge --line-error` | response (refusal) | base | none | yes |
| 36 | Text area | 1 | focus-visible | text-area.css:15 | ring `--line-lit` | response | fast | none (no hover by design) | yes |
| 37 | Text area | 1 | invalid (`aria-invalid="true"`) | text-area.css:16 | ring `--line-error` | response (refusal) | base | none | yes |
| 38 | Checkbox | 1 | hover (unchecked) | checkbox.css:17 | `box-shadow: inset hairline --line-act` | response | fast | base :13 `transition: background .15s, box-shadow .15s` | yes |
| 39 | Checkbox | 1 | checked | checkbox.css:18-19 | `background: --bg-act`, tick in `--text-on-plate` (rotated border) | response | fast | base `.15s` | yes |
| 40 | Checkbox | 1 | focus-visible | checkbox.css:20 | outline `--line-focus` | response | fast | none | yes |
| 41 | Radio | 1 | hover (unchecked) | radio.css:16 | `box-shadow: inset hairline --line-act` | response | fast | base :12 `transition: background .15s, box-shadow .15s` | yes |
| 42 | Radio | 1 | checked | radio.css:17-18 | ring `--line-act`, dot `--bg-act` | response | fast | base `.15s` | yes |
| 43 | Radio | 1 | focus-visible | radio.css:19 | outline `--line-focus` | response | fast | none | yes |
| 44 | Switch | 1 | on (`:checked`) | switch.css:16-17 | `background: --bg-act`, thumb `translate` by `--size-switch-w` minus `--size-switch-h`, `--bg-mark-on-plate` | response | fast | track `transition: background .2s` (:11), thumb `translate .2s` (:12) | yes |
| 45 | Switch | 1 | focus-visible | switch.css:18 | outline `--line-focus` | response | fast | none (no hover, as kit.css; stands on no coloured screen yet) | yes |
| 46 | Range | 1 | focus-visible | range.css:19 | outline `--line-focus`, offset `--space-1`, `--radius-xs` | response | fast | none | yes |
| 47 | Figure | 1 | focus-visible (link form only) | figure.css:49 `a.fig:focus-visible` | outline `--line-focus`, `--radius-xs` | response | fast | none | yes |
| 48 | Icon (story form) | 1 | hover / focus-visible of a host with `.has-story` (rail rows, footer counters and plate, rail ambient controls) | icon.css:64-176 `.has-story:is(:hover, :focus-visible) .icon-story__*` (about 60 rules, one selector family) | the glyph plays its story: chest/lid/rays, swords, scope, bars, rocket, confetti, trophy, coin, swap, parcel, gift, tick, live ripple | response (an event under the pointer) | base (the event is longer than a state change by its own comment, `.95s`) | `animation: icon-story-* var(--motion-rail-icon) var(--motion-ease-rail-icon)` = `.95s cubic-bezier(.3, .7, .3, 1)`; per-part delays `.03s` to `.55s` | yes |
| 49 | Hero | 1 | hover (trust badge) | hero.css:44-45 `.hero__trust:hover`, `.hero__stars > i` | badge `translate` up by `--size-edge`, `box-shadow: --hero-trust-depth-hover`; the five stars rise `--space-thin` in a stagger | response (decor, see ambiguity A1) | fast | `translate .3s var(--motion-ease-settle), box-shadow .3s` (:31); stars `translate .3s` with delays `--motion-stagger` x1..x4 (45ms steps, :35-37) | yes |
| 50 | Hero | 1 | focus-visible (trust badge) | hero.css:47 | outline `--line-focus` | response | fast | none | yes |
| 51 | Case tile | 2 | hover (tile, also `:focus-within` for the price plate) | case-tile.css:52-54, 68-71 | art `transform: scale(1.06)` + `filter: brightness(1.1)`, art image `rotate 4deg`, `translate 0 -14%`, `scale 1.14`; fx layer `opacity 1`, `translate 0 0`; price plate `--bg-price-plate`, `--shadow-price-edge`, padding grows; cost `--text-money-on-plate`, name `--text-on-plate` | response | fast | art `transform .45s var(--motion-ease-pop), filter .35s` (:32); art img `rotate/translate/scale .45s var(--motion-ease-pop)` (:33); fx `opacity .22s, translate .3s var(--motion-ease-settle)` (:30); price `background .2s, box-shadow .2s, padding .2s` (:48); cost `opacity .2s, translate .25s` (:49); tile `z-index 0s .2s` (:22) | yes |
| 52 | Case tile | 2 | focus-visible (face link) | case-tile.css:28, 68 | outline `--line-focus`, `--radius-m`; fx layer shown as on hover; fav control revealed (:82) | response | fast | none of its own (inherits row 51) | yes |
| 53 | Case tile | 2 | hover, risk bolts | case-tile.css:71-73, 79-81 | lit bolts `filter: brightness(1.2)` + glow `--blur-bolt`; strike / flicker per bolt; tip `opacity 1`, `translate 0 -50%` | response | fast | `animation: case-tile-strike .5s var(--motion-ease-bounce)` with `calc(var(--k) * var(--motion-stagger-bolt))` (70ms steps) and `case-tile-flicker .5s ease-out` (:72-73); tip `opacity .15s, translate .2s var(--motion-ease-settle)` (:44, 79); bolts `filter .2s, scale .2s` (:40) | yes |
| 54 | Case tile | 2 | favourite revealed / pressed (`aria-pressed="true"`) | case-tile.css:61-63, 74-75 | rest: `opacity 0`; on tile hover or focus-within `opacity 1`; pressed: `box-shadow: none`, `::before` ring `--line-lit`, text `--text-on-plate` | response | fast | `.case-tile .case-tile__fav:not([aria-pressed="true"])` `transition: opacity .2s` (:74) | yes |
| 55 | Case tile | 2 | skeleton (`aria-busy="true"`) | case-tile.css:88-93 | name, cost, risk, count become `--color-disabled` blocks, `--radius-xs`; bolts, tip hidden | content (loading) | base | none | yes |
| 56 | Daily ladder | 2 | hover, tier | daily-ladder.css:94 `.daily__tier:hover` | `translate: 0 -space-1-5`, `box-shadow: --daily-tier-lit-hover, --daily-tier-lift-hover`, tier-hued glow `--daily-glow` | response | fast | base :88 `transition: translate .22s cubic-bezier(.2, .8, .2, 1), box-shadow .22s ease` | yes |
| 57 | Daily ladder | 2 | hover, live tier | daily-ladder.css:95 `.daily__tier.is-live:hover` | lifts further (`--space-3` + `--space-1-5`), `--daily-tier-lift-live-hover`, `--daily-glow-live` | response | fast | base `.22s` as row 56 | yes |
| 58 | Daily ladder | 2 | live (`.is-live`) / locked (`.is-locked`) | daily-ladder.css:91, 114, 116 | live: raised `-space-3`, `--shadow-tile-lit-live`, skin floats; locked: art `brightness(.45) saturate(.75)` | content (today's tier) | base | live skin `animation: daily-lift 2.6s ease-in-out infinite alternate` (:114) | yes |
| 59 | Drop card | 2 | hover | drop-card.css:79-80 | `transform: translateY(-size-lift)`, tier ring (`--tier` 55%), `--depth-card-hover`, glow `--blur-card-hover`; art `scale(1.12) rotate(-3deg)` | response | fast | base :48 `transition: transform .2s, box-shadow .2s`; img :61 `transform .3s` | yes |
| 60 | Drop card | 2 | rare mark shown on hover / focus-within (`.is-mark-a/b/c`) | drop-card.css:98-102 | `.rare-mark` `display: block`, `overflow: visible` | content / response | fast | none (display switch) | yes |
| 61 | Recent drop card | 2 | hover | recent-drop-card.css:69-72 | `translateY(-size-lift)`, tier ring, `--depth-card-hover`; art `opacity .14`, win and sum `opacity 0`, `who` `opacity 1` | response | fast | base :43 `transform .2s, box-shadow .2s`; :53 img `transform .3s`; :58 who `opacity .2s`; :63 art/w/s `opacity .2s` | yes |
| 62 | Recent drop card | 2 | focus-visible | recent-drop-card.css:47, 70-72 | outline `--line-focus`; same swap of who / art as hover | response | fast | inherits row 61 `opacity .2s` | yes |
| 63 | Event banner | 2 | hover (banner) | event-banner.css:91-92 `.banner:hover::after`, `.banner:hover .banner__art::after` | pulse speeds up (`--motion-banner-pulse-fast` 1.4s), `filter: --filter-banner-flare`, hero layer `translate: --banner-lean` | response | fast | `transition: translate var(--motion-banner-lean) var(--motion-ease-settle)` (.9s, :56, :69); `filter` fade `var(--motion-banner-fade)` (.6s, :59) | yes |
| 64 | Event banner | 2 | hover / focus-visible, act | event-banner.css:88, 93, 95-96 | act sweep plays once at `--motion-banner-sweep-fast` (.8s ease-out); `:has(.banner__act:focus-visible)` repeats the banner flare and lean | response | fast | `animation: banner-sweep var(--motion-banner-sweep-fast) ease-out 1` | yes |
| 65 | Event banner | 2 | story (`.is-story`) | event-banner.css:72-74, 138 | story layer `opacity 1`, scene animations paused, flare layers `opacity 0` | content (set by script) | base | `transition: opacity var(--motion-banner-fade) ease` (.6s, :72, :138) | yes |
| 66 | Feed tile | 2 | hover | feed-tile.css:110-112 | back face revealed by `clip-path: polygon(0 0, 130% 0, 100% 100%, -30% 100%)`, back content `opacity 1`, `translate 0 0`; art `scale(1.08) rotate(-3deg)` | response / connection (reveals the back face) | fast | art `transform .3s var(--motion-ease-pop)` (:81); back `clip-path .42s cubic-bezier(.65, 0, .35, 1)` (:90); back children `opacity .25s ease-out .12s, translate .35s var(--motion-ease-pop) .12s` (:94) | yes |
| 67 | Feed tile | 2 | focus-visible (face) and focus-within (back) | feed-tile.css:79, 103, 107-108 | outline `--line-focus` / `--line-focus-on-plate` (+ pair ring); back face revealed as on hover | response | fast | inherits row 66 | yes |
| 68 | Feed tile | 2 | rare drop live (`.is-live`, `.is-calm`, `.is-hit`, `.is-shoved`) | feed-tile.css:155-158, 175, 182-185 | rarity box-shadow (`--shadow-rare-*`), skin filter, eq bars; on a hit: bump, wave, flash; neighbours shoved | content (an event, not a person's act) | base | `feed-rare-bump .5s cubic-bezier(.2, .9, .3, 1.3)`, `feed-rare-wave .8s ease-out`, `feed-rare-flash .7s ease-out`, `feed-rare-shove .6s ease-out`; eq `opacity .4s` (:168); `::before box-shadow .4s` (:133) | yes |
| 69 | Item card | 2 | hover | item-card.css:31, 53, 73 | `translate 0 -(size-edge + size-hairline)`, tier ring, `--depth-card`; art tilts and scales; acts, share, out visible | response | fast | base :23 `transition: translate .2s, box-shadow .2s`; art img :52 `scale .25s, rotate .25s, translate .25s` | yes |
| 70 | Item card | 2 | focus-within | item-card.css:72 | acts, share, out `visibility: visible` | response | fast | none | yes |
| 71 | Item card | 2 | ticked (`.item-card:has(.item-card__top input:checked)`) | item-card.css:32, 72 | ring `inset --size-edge --line-lit`, `--depth-card`; acts visible | response (selection) | base | none | yes |
| 72 | Item card | 2 | share hover / focus-visible | item-card.css:39, 40 | `background: --bg-tile`, `color: --text-hi` / outline `--line-focus` | response | fast | base :37 `transition: background .15s, color .15s` | yes |
| 73 | Item card | 2 | sending / sold / gone (`.is-sending`, `.is-sold`, `.is-gone`) | item-card.css:43-44 | band colour `--color-pink-on-dark` or `--text-hi` with `--color-line` rule | content (status set by items.js) | base | none | yes |
| 74 | Mode card | 2 | hover | mode-card.css:72-74 | card `filter: brightness(1.08)`, `::before` `brightness(1.3) saturate(1.15)`, art `scale 1.08`, `rotate -4deg`, `translate 0 -space-1-5`, float paused | response | fast | `filter .35s` (:24, :34); art `translate/rotate/scale .4s var(--motion-ease-pop)` (:38) | yes |
| 75 | Mode card | 2 | hover, battles | mode-card.css:75-77 | art held still; two knives strike apart (`::before`, `::after`) | response | fast | `animation: mode-card-strike-l / -r var(--motion-mode-strike) var(--motion-ease-pop) forwards` (.7s) | yes |
| 76 | Account menu | 2 | focus-visible, trigger | account-menu.css:48 | outline `--line-focus` | response | fast | none | yes |
| 77 | Account menu | 2 | open (`aria-expanded="true"`) | account-menu.css:42, 49, 52, 103 | panel `display: block`; pill ring `inset --size-edge --line-lit`; chevron rotates 225deg and moves `--space-1`; scrim on phones (`--bg-scrim-sheet`) | connection | base | trigger `transition: box-shadow .2s` (:46); chevron `rotate .2s, margin .2s` (:51); panel `animation: popover-rise .28s cubic-bezier(.2, .7, .2, 1)` (:100) | yes |
| 78 | Account menu | 2 | hover, Copy | account-menu.css:69 | `background: --bg-act-stripes` over `--bg-lit`, `color: --text-on-plate` | response | fast | base :63 `transition: background-color .2s, color .2s` | yes |
| 79 | Account menu | 2 | focus-visible, Copy / tile / Sign out | account-menu.css:70, 81, 88 | outline `--line-focus`; tile takes its hover face; Sign out `--text-error` on `--bg-error-wash` | response | fast | tile :78 `background-color .2s`; out :86 `color .2s, background-color .2s` | yes |
| 80 | Account menu | 2 | Copied (`.is-done`) / Not copied (`.is-fail`) | account-menu.css:71-74 | done: `--bg-match-wash`, `--text-match`, glyph becomes a tick; fail: `--bg-fail-wash`, `--text-fail`, wraps to a sentence | response (answer to the press, set by kit.js) | fast | inherits base `.2s` colour transition (:63) | yes |
| 81 | Account menu | 2 | hover, tile (My items, Responsible play) | account-menu.css:90-93 | `--bg-act-stripes` over `--bg-mode-cases` (or `--bg-mode-battles` + `--line-lit-top-soft` for Responsible play), `filter: brightness(1.08)`, case icon `translate -space-1 -size-edge` | response | fast | tile bg `.2s` (:78); case `translate .25s cubic-bezier(.2, .7, .2, 1)` (:84) | yes |
| 82 | Account menu | 2 | hover, Sign out | account-menu.css:94 | `color: --text-error`, `background: --bg-error-wash` | response | fast | :86 `color .2s, background-color .2s` | yes |
| 83 | Money strip | 2 | hover, panel / card links | money-strip.css:124-130 | panel `background-color: --money-strip-panel-bg-hover`; case `scale(1.04)`; skin card tilts (`rotate -12deg ... -16deg`, `scale 1.05/1.06`); card `filter: --money-strip-card-filter-hover`; arrow `translate --space-thin 0` | response | fast | panel `background-color .2s` (:68); case `transform .45s var(--motion-ease-pop)` (:84, 88, 109); card `filter .2s` (:105); nw glyph `translate .2s var(--motion-ease-pop)` (:57) | yes |
| 84 | Money strip | 2 | focus-visible (links only) | money-strip.css:53 | outline `--line-focus-on-plate` plus inset pair ring | response | fast | none | yes |
| 85 | Field | 2 | hover and focus-visible, the sentence's links | field.css:40, 39 | `text-decoration: underline`; outline `--line-focus` | response | fast | none | yes |
| 86 | Field | 2 | ticked, declaration (`.field--declare:has(> input:checked)`) | field.css:35 | `color: --text-hi`, ring `--color-pink-edge` | response | fast | base :34 `transition: box-shadow .2s, background-color .2s, color .2s` | yes |
| 87 | Field | 2 | named as missing (`.is-missing`, set by kit.js / pay.js) | field.css:36 | ring `inset --size-edge --line-error` | response (refusal) | fast | `animation: field-nudge .32s ease-out` | yes |
| 88 | Account head | 2 | hover, no-Steam chip | account-head.css:74 | `text-decoration: underline`, offset `--space-thin` | response | fast | none | yes |
| 89 | Account head | 2 | focus-visible, no-Steam chip | account-head.css:75 | outline `--line-focus` | response | fast | none | yes |
| 90 | Account head | 2 | stage show / short (`.account-head__show`, `.is-short`, set by items.js) | account-head.css:92-93, 103 | band colour follows `--item-tier`; skin scale `--account-head-short` | content | base | band `transition: background .4s` (:92); skin `animation: mode-card-float var(--motion-mode-float)` (4.6s, :102); foil `outcome-foil 4.2s ease-in-out 1s infinite` (:111) | yes |
| 91 | Bottom bar | 3 | hover (not current) | bottom-bar.css:25 | `color: --text-on-plate` | response | fast | none | yes |
| 92 | Bottom bar | 3 | focus-visible | bottom-bar.css:24 | outline `--line-focus-on-plate`, offset inward, `--radius-s` | response | fast | none | yes |
| 93 | Bottom bar | 3 | current (`aria-current="page"`) | bottom-bar.css:22-23 | `color: --text-on-plate`, mark `--text-link-on-plate` | content | base | none | yes |
| 94 | Commit block | 3 | focus-visible, Round details | commit-block.css:89 | outline `--line-focus`, `--radius-xs` | response | fast | none | yes |
| 95 | Commit block | 3 | state by `data-state` (`guest`, `funded`, `short`, `open`, `outcome`, `interrupted`) | commit-block.css:38 (outline for outcome / interrupted: gap and padding change) | layout of the block; lit bolts `.is-on` colour `--rc` (:72) | content (set by stage.js after Open) | base | none | yes |
| 96 | Footer | 3 | hover, stat counters | footer.css:89 `.footer__stat:hover .footer__tile` | tile `translate 0 -size-lift`, `rotate -6deg` (plus the Icon story) | response | fast | `translate .25s cubic-bezier(.2, .7, .2, 1), rotate .25s cubic-bezier(.2, .7, .2, 1)` (:82) | yes |
| 97 | Footer | 3 | focus-visible, stat counters | footer.css:81, 88 | outline `--line-focus-on-plate`, offset `--space-1`, `--radius-card`; tile as hover | response | fast | inherits row 96 | yes |
| 98 | Footer | 3 | hover, link | footer.css:110 `.footer a.footer__link:hover` | `color: --text-link-on-plate` | response | fast | none | yes |
| 99 | Footer | 3 | focus-visible, link | footer.css:109 | outline `--line-focus-on-plate`, `--radius-xs` | response | fast | none | yes |
| 100 | Footer | 3 | hover, plate (`.footer__plate`, incl. the arrow `.footer__go`) | footer.css:128 | plate `translate 0 -space-hair`, `filter: brightness(1.08)`; arrow `translate --space-thin -space-thin` | response | fast | plate `translate .2s, filter .2s` (:116); go `translate .2s` (:126) | yes |
| 101 | Footer | 3 | focus-visible, plate | footer.css:127 | outline `--line-focus-on-plate` | response | fast | none | yes |
| 102 | Footer | 3 | hover, plate `--age` | footer.css:190 `.footer__plate--age:hover .footer__age` | the age mark spins | response (event) | fast | `animation: footer-spin .7s cubic-bezier(.2, .7, .2, 1)` | yes |
| 103 | Footer | 3 | hover, payment card | footer.css:135 `.footer__pay a:hover` | `translate 0 -space-hair`, `color: --text-on-plate`, `background-color: --footer-pay-bg-hover`, ring `--line-lit-on-plate`, `--shadow-footer-pay` | response | fast | `translate .2s cubic-bezier(.2, .7, .2, 1), color .2s, background-color .2s, box-shadow .2s` (:131) | yes |
| 104 | Footer | 3 | focus-visible, payment card | footer.css:134 | outline `--line-focus-on-plate`, `color: --text-on-plate` | response | fast | inherits row 103 | yes |
| 105 | Header | 3 | focus-visible, balance and value figures | header.css:59 `.header__fig:focus-visible` | outline `--line-focus`, `--radius-xs` (no hover rule, see STATE NEEDED S2) | response | fast | none | yes |
| 106 | Header | 3 | hover, burger (under 900px) | header.css:82 | `background: --bg-toggle-hover` | response | fast | base :69 `transition: background-color .2s` | yes |
| 107 | Header | 3 | focus-visible, burger | header.css:81 | outline `--line-focus` | response | fast | none | yes |
| 108 | Header | 3 | open, burger (`aria-expanded="true"`) | header.css:72 | `background: --bg-toggle-hover`; the rail drawer slides in (see Rail) | connection | base | base `background-color .2s` | yes |
| 109 | Rail | 3 | hover, row (not a "later" row) | rail.css:95-97 | `color: --text-on-plate`, `::before` plate `opacity 1` + `brightness(1.08)`, `::after` mark `opacity 1`, `translateY(-size-lift) rotate(-3deg) scale(1.06)` | response | fast | row `color .16s` (:75); `::before` `opacity .16s, filter .16s` (:78); `::after` `opacity .16s, transform .24s var(--motion-ease-settle)` (:79) | yes |
| 110 | Rail | 3 | focus-visible, row | rail.css:90-93 | outline `--color-blue`, offset inward; same face as hover | response | fast | inherits row 109 | yes |
| 111 | Rail | 3 | hover, "Not launched yet" row (`.rail__item--later`) | rail.css:98-100 | `z-index 2`, `color: --text-on-plate`, `font-weight 700`, plates `opacity 1`, no lift | response | fast | inherits row 109 (`.16s`) | yes |
| 112 | Rail | 3 | current (`aria-current="page"`) | rail.css:86-88 | `color: --text-on-plate`, plate and mark `opacity 1`, `transform: none` | content | base | inherits row 109 | yes |
| 113 | Rail | 3 | hover, toggle | rail.css:153 | `background: --bg-toggle-hover`; the toggle's lines play `icon-story-lines` (:188) | response | fast | `background-color .2s` (:124); `animation: icon-story-lines var(--motion-rail-icon) var(--motion-ease-rail-icon)` | yes |
| 114 | Rail | 3 | focus-visible, toggle and logo | rail.css:127, 174 | outline `--line-focus` | response | fast | none | yes |
| 115 | Rail | 3 | closed (`.is-closed`) and its chips on hover / focus | rail.css:132-154 | width `--rail-w-closed`; labels become chips: `opacity 1`, `clip-path: --rail-chip-show` on hover or focus-visible of row / ambient tile | connection (the chip names the icon) | base | chips `transition: opacity .12s, clip-path .26s var(--motion-ease-settle)` (:137, :148) | yes |
| 116 | Rail | 3 | open drawer (`.is-open`) and overlay (`.is-overlay`) | rail.css:129-130, 163-169 | rail slides in, scrim `display: block`, `--shadow-rail-drawer`, `--rail-drawer-depth-open` | connection | base | `transition: translate .2s, visibility 0s .2s` (:163), `.is-open` `translate .2s` (:167) | yes |
| 117 | Rail | 3 | hover / focus-visible, ambient controls (sound, language flag) | rail.css:183-187 | the control's Icon story (cone kick, waves, no, flag) | response (event) | base | `animation: icon-story-* var(--motion-rail-icon) var(--motion-ease-rail-icon)` (.95s); waves `calc(var(--motion-rail-icon) / 2)` x 2 | yes |
| 118 | Recent drops | 3 | focus-visible, the strip (scroll container) | recent-drops.css:28 | outline `--line-focus`, `--radius-m` | response | fast | none (cards carry rows 61 and 62) | yes |
| 119 | Ticker | 3 | hover / focus-within | ticker.css:52, 54 | the pause control replaces the live dot (the pause is clipped away otherwise); label dots hidden | connection (reveals the pause) | fast | none (display / clip switch) | yes |
| 120 | Ticker | 3 | hover, pause | ticker.css:55 | `filter: brightness(1.1)` | response | fast | none | yes |
| 121 | Ticker | 3 | focus-visible, pause | ticker.css:50 | outline `--line-focus-on-plate` plus ring `3 x --size-edge` pair | response | fast | none | yes |
| 122 | Ticker | 3 | running, held (`.is-held`), a drop arriving (`.is-new`) | ticker.css:44, 52, 64 | live dot pulses; held shows Resume; the new tile swings in | content (set by kit.js / feed) | base | `animation: ticker-live var(--ticker-pulse) ease-out infinite` (1.6s); `ticker-arrive var(--ticker-arrive) cubic-bezier(.22, .8, .3, 1)` (.9s) | yes |
| 123 | Proof block | 3 | focus-visible, scope-line link | proof-block.css:42 | outline `--line-focus-on-plate`, `--radius-xs` | response | fast | none | yes |
| 124 | Case head | 3 | hover, How it works link | case-head.css:46 `.case-head__how .link:hover` | `color: --text-on-plate` | response | fast | inherits `.link` `color .2s` | yes |
| 125 | Payment panel | 3 | hover, provider tile (not chosen) | payment-panel.css:85 | `translate 0 -size-lift`, ring `inset hairline --line-act` | response | fast | base :71 `transition: box-shadow .2s, translate .2s var(--motion-ease-settle)` | yes |
| 126 | Payment panel | 3 | focus-visible, provider tile | payment-panel.css:84 `:has(input:focus-visible)` | outline `--line-focus` | response | fast | none | yes |
| 127 | Payment panel | 3 | chosen (`:has(input:checked)`) | payment-panel.css:80-83 | `background: --bg-act-stripes` over `--gradient-mode-cases-deep`, `--line-lit-top`, `--depth-plate-deep`, ring `--pay-panel-prov-ring`, radio dot `--bg-mark-on-plate` | response | fast | base `box-shadow .2s, translate .2s` | yes |
| 128 | Dialog | 3 | open / closed (`[hidden]` on `.dialog__layer` and `.dialog`, set by kit.js) | dialog.css:55, 108 | `display: none` when hidden, layer and panel shown when open | connection (opens a layer) | base | none today (a `display: none` switch cannot be transitioned without a new rule; this is where a new state or `@starting-style` would be a stage 08 order) | yes |

### Components that do not move

73 inventory rows in total (see counts). Components with no interactive state of their own, or whose only states belong to another component.

| # | Component | Level | Verdict and reason |
|---|---|---|---|
| 1 | Avatar | 1 | No state. Static display (a picture and its size by container). |
| 2 | Badge | 1 | No state. Static display; a tone is data, not a response. |
| 3 | File picker | 1 | Backlog row, `class: none yet`, no css file, no stand page; no form in colour. Nothing to move. |
| 4 | Key-value line | 1 | Static display. |
| 5 | Logo | 1 | Static display. Where it is a link (rail, footer) the focus ring belongs to the host (rail.css:174, the host's row 114). |
| 6 | Media slot | 1 | Static picture frame; a skin floats by its own ambient animation, not by a state. |
| 7 | Note line | 1 | Static display; refusal, hi, as-of are content tones. |
| 8 | Prose | 1 | Static text. |
| 9 | Status steps | 1 | Not interactive. `.is-done` and `.is-now` (status-steps.css:13-15, `--bg-match`, `--bg-lit`, halo `--steps-halo-now`) are progress content written by a script, no transition; a "step advances" moment would be a content event for another part of the inventory. |
| 10 | Rare mark | 1 | Not interactive. Plays by the host's `data-chance` (motion.js sets `.is-mark-a/b/c`): `rare-mark-turn 1.4s linear infinite`, `rare-mark-step var(--mark-loop) steps(24, jump-none)`. Ambient loop, not a response. |
| 11 | Amount field | 2 | No state of its own; its states are the Text field's and the Segmented control's (rows 34, 35, 22-25). |
| 12 | Category bar | 2 | No state of its own; the option's focus ring offset is the bar's (one snapshot); the run's `.is-more` mask (category-bar.css:19) is layout. Options are Segmented control (rows 22-25). |
| 13 | Chosen method | 2 | No state of its own; Back tile is the Button's. |
| 14 | Copyable value | 2 | No state of its own; Copy is the Button's. The copied answer is text written by the script into `.copy-value__said` (`role="status"`), a candidate response moment of the Button / copy flow, not a css state here. |
| 15 | Empty state | 2 | Static display; its act is the Button, its link the Text link. |
| 16 | Filter chip | 2 | No state of its own; the cross is the Button (close). |
| 17 | Outcome card | 2 | Not interactive (the batch Sell is the Button). `.is-on` plays `outcome-foil 1.4s ease-in-out .7s` (outcome-card.css:52) when the case stage lands: a reveal event, not a pointer state. |
| 18 | Section head | 2 | Static; the onward link is the Text link. |
| 19 | Withdraw item | 2 | Not interactive; no coloured screen yet (waits for stage 12). |
| 20 | Payment record | 2 | Static; acts are the Button, link the Text link. |
| 21 | Case grid | 3 | Not interactive; tiles, tips and Favourite toggles keep their own. A filtered-out cell wears `[hidden]` (case-grid.css:23, `display: none`), set by catalogue.js: a layout change, no state of its own. |
| 22 | Case stage | 3 | None for the pointer or keyboard. Script phases only: `data-phase` open / won, `data-spin` run / slow / land, `.is-landed`, `.is-won`, `.is-leaving` (case-stage.css:80-253) with many existing durations. These are the reveal choreography, listed by another part of the census, not interactive states. |
| 23 | Data table | 3 | Not interactive (a ledger row's `data-state="mismatch"` is data, data-table.css:53-62). |
| 24 | Item grid | 3 | Not interactive; the sort keys are the Segmented control's, `aria-pressed` and order are set by items.js. |
| 25 | Mode row | 3 | Not interactive; the live card's act is the Button, the lift and the art the Mode card's (rows 74, 75). |
| 26 | Status notice | 3 | Not interactive; tone (`--progress`, `--stopped`, `--failed`) arrives in the markup. |
| 27 | How this case works | 3 | Not interactive. `.is-on` / `.is-still` set by motion.js drive existing transitions (case-how.css:66-93: `opacity .5s .9s`, `opacity .3s 1.1s`, `opacity .4s 2.1s, transform .5s var(--motion-ease-pop) 2.1s`; pin `case-how-run 1.2s cubic-bezier(.5, 0, .2, 1)`): a scroll-reveal event, not a pointer state. |
| 28 | Proof fields | 3 | Not interactive (Copy is the Copyable value's / Button's). |
| 29 | Deposit dock | 3 | Not interactive; the refusal and `.is-missing` of the terms row are written by pay.js onto the Field (row 87). |
| 30 | Limits panel | 3 | Not interactive of its own; `.limits__say.is-said` (limits-panel.css:27, `color: --text-hi`, bold) and the `.note--hi` / `.note--refuse` answers are written by rp.js: a response-to-submit moment owned by the Note line and Field, no transition. |
| 31 | Verify form | 3 | Not interactive of its own; fair.js writes `aria-invalid` (Text field rows 34, 35) and the result line. |
| 32 | Sign-in block | 3 | Declares "asked, one of two, both made" set by kit.js, but the css selectors are the Field's `.field--declare.is-missing` (row 87) and `aria-invalid`; no hover, focus or press of its own, no css in signin-block.css. |
| 33 | Page head (pattern) | P | Pattern, "no look and no states of its own" (page-head.css has no `:hover`, `:focus`, `transition` or `animation`). |

### STATE NEEDED, components: ordered at step 3 (Q2)

A place where a person can clearly act, and the component declares no hover or focus state for it. Not invented: each row cites where the interaction is seen and the css that stops short. These are orders to stage 08, never to stage 11.

| # | Component | Where the interaction is seen | What the css declares today | Missing | Confidence |
|---|---|---|---|---|---|
| S1 | Disclosure | `design/kit/disclosure.html` stand (`<summary>`), Home, Deposit, Provably fair, the footer's questions (inventory step 5) | disclosure.css:22 `summary:focus-visible` and `[open]`; no `:hover` | hover on the question row | high |
| S2 | Header (figures) | `design/kit/header.html`: `<a class="header__fig" href="../deposit.html">` and `href="../account.html"` | header.css:59 `.header__fig:focus-visible` only | hover on the two money links (inventory: "money is never a bar item", they are the header's acts) | high |
| S3 | Account menu (pill) | `design/kit/account-menu.html`: `<button class="account-menu__trigger" aria-expanded=...>` | account-menu.css:48 `:focus-visible`, :49 `[aria-expanded="true"]`; no `:hover` | hover on the trigger | high |
| S4 | Popover menu (triggers) | `design/kit/popover-menu.html`: `<button class="popover__trigger" aria-haspopup=...>` (language, and select forms for country and network on Deposit, periods on Responsible play) | popover-menu.css:33 `:focus-visible`, :31/:68 `aria-expanded`; no `:hover` on the trigger (only the option has one, :54) | hover on the trigger, both forms | high |
| S5 | Range | `design/kit/range.html`: `<input class="range range--tap" type="range">`; Catalogue price filter | range.css:19 `:focus-visible` only | hover and active (thumb) | medium (a native-looking control; could be a deliberate "no hover" like Text field, Switch) |
| S6 | Commit block (summary) | `commit-block.css:89` `.commit__rounds > summary` (Round details) on the case screen | `:focus-visible` only | hover on the summary | medium |
| S7 | Button | `.button--icon` (tile) and `.button--close` carry hover (:41, :42) but `:active` is declared only for `--primary` and `--ghost` (button.css:47) | no press state for the tile and close emphases | active (press) for `--icon` and `--close` | medium (D-239 may have kept it deliberate; the Button's states block should be checked before ordering) |
| S8 | Text field / Text area | `design/kit/text-field.html`, `text-area.html` | no `:hover` by design ("no hover, as kit.css", inventory step 5) | none ordered; listed so the decision to leave it is visible | low (deliberate) |
| S9 | Switch | `design/kit/switch.html`; no coloured screen yet (settings, 5.11) | `:checked`, `:focus-visible`, no hover by design | none ordered | low (deliberate, no live screen) |
| S10 | Rail (logo) | `rail.css:174` `.rail__logo:focus-visible`, the logo is a link (home) | focus only | hover on the logo link | low |
| S11 | Ticker (pause), Tabs, Segmented etc. | already declare hover and press | n/a | none | n/a, not listed as needed |

(S11 is not a defect; it records that the other interactive atoms were checked and carry hover and focus.)

### STATE NEEDED, screens: rows for stage 12 (Q2)

- Moment 23, connection: owner Commit block (the bar is not in the kit). A condensed commit bar rises from the foot above the bottom bar when the Open trigger leaves the view, and leaves when it returns.
- Moment 28, connection: owner Status notice. Crediting resolves: the payment lands, the balance rises, and the person returns to the case screen.
- Moment 38, status: owner Dialog. The geo check runs: 'Checking whether we serve your country' shows in a layer for about 0.7 s before sign in or a verdict.
- Moment 39, status: owner Sign-in block. Steam sign in runs: the OpenID redirect out and back.
- Moment 42, status: owner Deposit dock. Payment in progress between the Pay press and the crediting record.
- Moment 45, status: owner Verify form. The verifier recomputes the round from its seeds.

Why each is flagged, from the files:
- Moment 38 (geo check runs): `design/kit/dialog.html` states draw gate blocked, staged, not launched, unavailable and sign in; the check content exists only as a string in `wireframes/_nav.js`.
- Moment 39 (Steam redirect): `design/kit/signin-block.html` states are consent not given, one of two given, given, Steam refused, Steam unavailable; none is the redirect.
- Moment 42 (payment in progress): the Deposit dock draws one state; Button has an aria-busy look but Flow 2's 'Loading: payment in progress' is drawn on no deposit page.
- Moment 45 (verifier recomputes): `verify-form.html` draws empty, prefilled, malformed, matched, failed, unavailable; no computing state.
- Moment 23 (condensed commit bar): `wf-commit-bar` has no counterpart in `design/kit/inventory.md`, `commit-block.css` or `stage.js`.
- Moment 28 (crediting resolves): Flow 2 ends on 'Balance available'; `deposit-crediting.html` and the Status notice draw in progress, stopped and failed only.

### The estimate

Total moments in the main table: 50.

Per job: connection 37, status 9, response 4.

Per owner kind: component 46, pattern 0, shell 4. (No pattern owns a moment: the only pattern in `design/system/patterns/` is Page head and it moves nothing. Three one-offs outside the kit are counted as components with level one-off.)

Per level: 1 1, 2 11, 3 35, one-off 3. By ladder: atom (1) 1, molecule (2) 11, organism (3) 35, one-off 3. No row has level pattern.

Cross a document: 22 of 50 (yes in the table, including the ones that only cross because the wireframes are one html file per state).

STATE NEEDED: 4 of 50 (moments 23, 38, 39, 45); 28 and 42 drawn by `D-323`.

Emotion table: 5 moments, outside all counts above.

Inventory rows are counted from the three level tables of "Stage 08 step 2" (27 + 22 + 23 = 72, File picker included as a backlog row) plus the one pattern row of "Stage 09 step 2" = 73. The Stage 08 step 5 table lists 72 built rows (71 components with a css file + the pattern), consistent with these: it omits the File picker.

| Level | Components in inventory.md | With at least one row in table 1 | In table 2 (does not move) |
|---|---|---|---|
| Atom (L1) | 27 | 17 (Button, Text link, Disclosure, Favourite toggle, Tabs, Segmented control, Popover menu, Breadcrumb, Text field, Text area, Checkbox, Radio, Switch, Range, Figure, Icon, Hero) | 10 (Avatar, Badge, File picker, Key-value line, Logo, Media slot, Note line, Prose, Status steps, Rare mark) |
| Molecule (L2) | 22 | 12 (Case tile, Daily ladder, Drop card, Recent drop card, Event banner, Feed tile, Item card, Mode card, Account menu, Money strip, Field, Account head) | 10 |
| Organism (L3) | 23 | 11 (Bottom bar, Commit block, Footer, Header, Rail, Recent drops, Ticker, Proof block, Case head, Payment panel, Dialog) | 12 |
| Pattern | 1 | 0 | 1 (Page head) |
| **Total** | **73** | **40** | **33** |

Coverage check: inventory rows 73; covered 40 (table 1) + 33 (table 2) = 73. **Equal.** Table 1 holds 128 rows (component + state).

**Read together.** 50 moments from the screens and 128 state rows from the components; with the emotion rows, connection leads the screens and response the components, as the two corpora predict. Atoms: 17 of 27 have a state row, the 10 others are static by their nature (divider, badge, avatar and the like, each with its reason above), so the ladder's lowest step is not under-collected. The pattern, Page head, moves nothing. 128 rows over 40 components is about three a component: the states are hover, press, focus-visible and disabled, not decoration.

## C. The character: references for three moments

Option (a), the founder's choice. **The benchmark,** Pokémon TCG Pocket, the top of `research/docs/research.md` 5a, was opened live at `https://tcgpocket.pokemon.com/en-us/` on 21 December 2026: its reveal is inside the game client and the page plays a video, as 5a had warned ("None of the five products documents the craft of its reveal publicly"). What the page does show, by computed style: its controls move `transform` and `opacity` only, on `ease-out` at 0.2 to 0.4 s, one element on a small overshoot, and the page carries its own Reduced motion switch. No duration is taken from it.

| Moment, from B | Job | Source | What is taken | What it gives the job | Tone, `voice.md` |
|---|---|---|---|---|---|
| A layer appears: Sign in, Add funds, Cash out, the rail's drawer | connection | the founder's disclosure, `--motion-ease-disclosure` `cubic-bezier(.2, .7, .2, 1)` (`D-209`, `D-235`); the benchmark's interface, `transform` + `opacity` on `ease-out` | direction: a sheet rises from the bottom edge under 600, the card rises a short way from 600; curve: fast start, long settle, no overshoot; amplitude: small; order: the veil first, then the panel | the layer is seen to come from the page it covers and to go back into it | T3 "settled", T4 "in control of a decision already made": no spring, so `--motion-ease-open` (1.1, a little give) is not taken for a layer |
| A long wait: a deposit crediting, an offer waiting on Steam | status | the founder's live dot, `ticker-live` (`D-209`), already worn by the Steam state on My items | an opacity pulse on the status mark only, a slow even cycle, no spinner; it stops when the status changes | the wait reads as running without the words moving | T4 "Crediting. Waiting on the network to confirm it. Nothing is lost.", T8 "waiting without suspicion": calm, no speed-up, no bounce |
| The reveal: the roll stops on the prize | emotion, "amplifies the reveal" | the founder's reveal in `js/stage.js` (`D-37`, `D-209`), approved on screen; the benchmark could not show its own | nothing: no reference is taken | it stays as approved | T6 "genuine suspense rather than manufactured tension"; `B6-1` "the animation and the credited item disagree": the stop lands on the credited item |
| (not a moment) motionsites | | the course's language source | not used: 3 of 3 free prompts spent | | |

A list re-sorting by a filter on the catalogue was considered and left out: its character follows from its job, a short fade, and needs no reference.
