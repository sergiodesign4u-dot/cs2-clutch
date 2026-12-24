# CS2 Clutch

A CS2 skin case-opening platform, dark and electric, where the case is the hero on a lit stage and every price sits beside its chance. CS2 Clutch is a working name.

**Three links:** [the product](https://sergiodesign4u-dot.github.io/cs2-clutch/design/index.html) · [the design system](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/overview.html) · [this repository](https://github.com/sergiodesign4u-dot/cs2-clutch)

## Start here

New to the project? Open **[the handoff page](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html)**: what the package is, where everything stands and who decides. Then go by your question.

| Your question | Where the answer is |
|---|---|
| What happens when a person presses, waits or is refused? | [Behaviour](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html#open), source `handoff/docs/behaviour.md` |
| What is this screen made of, and what moves if I change a token? | [The map](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html#screens), source `handoff/docs/map.md` |
| Is it accessible, and how do I check? | [Accessibility](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html#a11y-debts), source `handoff/docs/a11y.md` |
| Which component do I take, and what may I not do? | [System guide](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/why.html) and [Architecture](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/architecture.html) |
| How does it behave on a computer, and how does it move? | [Responsive](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/responsive.html) and [Motion](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/motion.html) |
| Which words stand on the screen? | [Voice](https://sergiodesign4u-dot.github.io/cs2-clutch/voice/voice.html), every string in `voice/docs/microcopy.md` |
| Why is it so? | [Decision records](https://sergiodesign4u-dot.github.io/cs2-clutch/docs/decisions.html), 358 so far |
| What is left undone on purpose? | [The backlog](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/why.html#backlog), source `design/kit/docs/backlog.md` |

## What this package is

A finished product to click through, not an application. There is no server, no API, no sign in and no payment, and every figure is a sample. No stack is chosen. A state of a screen is a page of its own or an address with a switch.

**Who decides:** the founder, also about what is pushed here. Ask by [an issue](https://github.com/sergiodesign4u-dot/cs2-clutch/issues). What nobody has decided is listed in [Not decided](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html#open) and is not to be guessed.

## Run it

The product has no build and needs nothing installed. From this folder:

```
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/design/index.html` for the product, or `http://127.0.0.1:8765/` for the roadmap. If a page looks old, reload it without the cache.

**The check tools do need something:** node and [Playwright](https://playwright.dev), and one of them Google Chrome. They live in `design/kit/tools/` and `handoff/tools/`; the head of each says what it reads and how to start it. Install once, then start the server made for them, since the plain one drops connections when six pages open at once:

```
npm install --no-save playwright && npx playwright install chromium
python3 handoff/tools/serve.py
```

## Where we are

**All thirteen stages are closed.** The whole product is in colour: 19 of 19 screens, 133 of 133 grey pages. [The last stage and its contract](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html#contract) · [the last audit](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/audit-close.html)

**After the handoff:** seventeen batches are done. `D-341`: backlog 55, 57, 67 and 68. `D-342`: 43, 45, 49 and 50. `D-343`: 44, 46 and 51. `D-344`: 38, the daily cases. `D-345`: 32 and 41, one visit is one account and a picture for a shared result. `D-346`: 34 in part, lighter pages. `D-347`: 48, the case covers stay. `D-348`: 33, 52 and 53. `D-349`: two to five cases stop on what they won. `D-350`: the account on a phone, 15 findings. `D-351`: 56 and 69, contrast, and the founder's two notes on the account. `D-352`: 54, text enlarged in the browser. `D-353`: 42 and 64, the comments of the system in English. `D-354`: 47, the letter about a late withdrawal and an address for it in Settings. `D-355`: 39 and 65, no return is called tested, and the sample person has one list of rounds. `D-356`: 66 and 70, a ledger row on a phone has room for a second figure. `D-357`: 25, 28 and 30, Open stays at hand on a phone, the trip to Steam and the recount of a round are seen. `D-358`: 60 and 71, an appeal speaks of any decision, and a sign in by Google, Discord or X that fails has its page.

**Next:** not chosen yet. The open rows stand in [the backlog](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/why.html#backlog).

**Waiting for the founder:** with a lawyer, what happens to money and items when a restriction is upheld, which countries open and where an appeal goes after a refusal; the real domain, a live source for the footer's figures; how upgrades and rakeback work. Nine questions in all, in [Not decided](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html#open).

**Not checked yet:** a real iPhone, Firefox and a screen reader.

## Status

This table and `_nav.js` are the only places where status is kept.

| # | Stage | Status | What it gave | Open |
|---|---|---|---|---|
| 01 | Research | Done, August 2026 | the market, competitors, the baseline walked live | [Research](https://sergiodesign4u-dot.github.io/cs2-clutch/research/research.html) · [Baseline](https://sergiodesign4u-dot.github.io/cs2-clutch/research/baseline.html) |
| 02 | User research | Done, August 2026 | four personas, jobs to be done | [Personas](https://sergiodesign4u-dot.github.io/cs2-clutch/research/personas.html) · [JTBD](https://sergiodesign4u-dot.github.io/cs2-clutch/research/jtbd.html) |
| 02+ | Customer journey | Done, August 2026 | the path today and the path we build, the MVP backlog | [As-Is](https://sergiodesign4u-dot.github.io/cs2-clutch/research/cjm-as-is.html) · [To-Be](https://sergiodesign4u-dot.github.io/cs2-clutch/research/cjm-to-be.html) |
| 03 | Information architecture | Done | the site map, the flows, a spec for every screen | [Sitemap](https://sergiodesign4u-dot.github.io/cs2-clutch/ia/sitemap.html) · [Flows](https://sergiodesign4u-dot.github.io/cs2-clutch/ia/flows.html) |
| 04 | Wireframes | Done, 4 October 2026 | 133 grey pages, every screen and state of round 1 | [Overview](https://sergiodesign4u-dot.github.io/cs2-clutch/wireframes/overview.html) |
| 05 | Voice | Done, 19 October 2026 | the voice, the glossary, every product string | [Voice](https://sergiodesign4u-dot.github.io/cs2-clutch/voice/voice.html) |
| 06 | Concept | Done, 11 November 2026 | the logo, the brand pink, Home and the case screen in colour | [Concept](https://sergiodesign4u-dot.github.io/cs2-clutch/design/concept/concept.html) · [Home v4](https://sergiodesign4u-dot.github.io/cs2-clutch/design/v4/index.html) |
| 07 | UI + Visual | Done, 25 November 2026 | `DESIGN.md`, eight sample screens in colour | [Screens in colour](https://sergiodesign4u-dot.github.io/cs2-clutch/design/overview.html) |
| 08 | Tokens + Components | Done, 2 December 2026 | `design/system/`: tokens in two themes, 73 components at that stage, 81 today | [Stand](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/overview.html) |
| 09 | Design system | Done, 4 December 2026 | one pattern, the rules of use, the guide to the system | [System guide](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/why.html) |
| 10 | Responsive | Done, 21 December 2026 | one layout that adapts, two width points, container queries | [Responsive](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/responsive.html) |
| 11 | Animation | Done, 22 December 2026 | three durations, three curves, a row of movement for every screen | [Motion](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/motion.html) |
| 12 | Rollout | Done, 23 December 2026 | the whole product in colour | [Rollout](https://sergiodesign4u-dot.github.io/cs2-clutch/design/overview.html#rollout) |
| 13 | Handoff | Done, 23 December 2026 | the gaps, the behaviour of all eight flows, the map, the accessibility checklist, the route | [Handoff](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html) |

## Where things live

```
handoff/            what a newcomer needs: behaviour, the map, accessibility
design/             the product in colour, a page for a state
design/system/      the code the product loads: tokens, components, screens, scripts
design/kit/         the stand of the system, its documents and its proof
voice/              the voice, the glossary, every string
ia/                 the site map, the flows, one spec per screen
research/           the market, personas, jobs, the journey, the baseline
wireframes/         the grey prototype of stage 04: history, not a source
docs/decisions.md   every decision, with its reason
CLAUDE.md           the rules of the work; for the code, design/system/CLAUDE.md
AGENTS.md           the way in for a second critic, Codex
DESIGN.md           the product's visual language
_nav.js             the one registry of stages, pages and done flags
```

The scope of round 1 and the locked decisions stand in `CLAUDE.md`. The stage instructions live outside this repository, in `AI Design Workflow/`.

## Named gaps

- **Stage 01:** its critique ran on two instruments and closed with 22 findings fixed (`D-10`). The benchmark was re-run against products from other categories on the reveal moment (`D-11`). One limit stays: no product documents the craft of its reveal publicly, so timing and feel are designed here, not copied.
- **Migration residue:** four files in `research/docs/` (`strategy.md`, `live-research.md`, `quality-check.md`, `product-model.md`) hold real research but map onto no stage yet. Their fate is recorded in `docs/decisions.md`.

## Licence

© 2026 Serhii Shevchenko. All rights reserved. You are welcome to read this repository, run it on your computer and quote it with a link. Using it in a product, publishing it or showing it as your own work needs my written permission: see [`LICENSE`](LICENSE).

The icons, flags, payment marks, item pictures and research screenshots belong to their owners: see [`THIRD-PARTY-NOTICES.txt`](THIRD-PARTY-NOTICES.txt). CS2 Clutch has no link with Valve.
