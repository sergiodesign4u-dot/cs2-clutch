# CS2 Clutch

A platform for opening CS2 skin cases, designed stage by stage against its closest established competitor, the baseline. CS2 Clutch is a working name.

**Open it:** [roadmap](https://sergiodesign4u-dot.github.io/cs2-clutch/) · [screens in colour](https://sergiodesign4u-dot.github.io/cs2-clutch/design/overview.html) · [design system stand](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/overview.html) · [decisions](https://sergiodesign4u-dot.github.io/cs2-clutch/docs/decisions.html)

## Where we are

**Stage 12, Rollout, is closed.** The whole product is in colour: 19 of 19 screens, 133 of 133 grey pages. [The stage in numbers](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/pixel-proof.html#stage12) · [the last audit](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/audit-close.html)

**Now:** stage 13, Handoff, begun 23 December 2026. Step 1 is done: [what a stranger did not understand](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html). Step 2 is done: [how the product behaves](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html#open), all eight flows. Step 3, [the map](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html#screens) from a screen to its components, tokens and texts, is accepted. Step 4, [the accessibility checklist](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html#a11y-debts), is accepted: 16 of 23 lines confirmed, six debts, nothing mended (`D-334`).

**Next:** step 5, the route: one page and a README that lead a newcomer. After the handoff, one small batch: backlog 55 and 57.

**Waiting for the founder:** with a lawyer, what happens to money and items when a restriction is upheld, which countries open and where an appeal goes after a refusal; who tests the RTP and when, the real domain, a live source for the footer's figures.

**Not checked yet:** a real iPhone, Firefox and a screen reader.

## Run it

No build and nothing to install. From this folder:

```
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/` for the roadmap, or `http://127.0.0.1:8765/design/index.html` for the product. If a page looks old, reload it without the cache. The check tools in `design/kit/tools/` run on node with Playwright and take the address as their argument.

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
| 08 | Tokens + Components | Done, 2 December 2026 | `design/system/`: tokens in two themes, 73 components at that stage, 80 today | [Stand](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/overview.html) |
| 09 | Design system | Done, 4 December 2026 | one pattern, the rules of use, the guide to the system | [System guide](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/why.html) |
| 10 | Responsive | Done, 21 December 2026 | one layout that adapts, two width points, container queries | [Responsive](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/responsive.html) |
| 11 | Animation | Done, 22 December 2026 | three durations, three curves, a row of movement for every screen | [Motion](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/motion.html) |
| 12 | Rollout | Done, 23 December 2026 | the whole product in colour | [Rollout](https://sergiodesign4u-dot.github.io/cs2-clutch/design/overview.html#rollout) |
| 13 | Handoff | In work since 23 December 2026 | the gaps, the behaviour of all eight flows, the map, the accessibility checklist | [Handoff](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html) |

Every grey page now has its coloured copy. What each stage decided, and why, is in [docs/decisions.md](docs/decisions.md), 334 records so far.

## How the work runs

- **Every stage leaves two things:** a markdown source in `docs/` for the model and an html page for the person who decides.
- **One step at a time.** Each step is shown on screen, and the founder answers before the next one starts.
- **Critique runs on two instruments,** Claude with a browser and Codex reading the files. The findings are verified before anything is fixed.
- **Rules for the next session** are in `CLAUDE.md` (and `design/system/CLAUDE.md` for the code). Decisions are in `docs/decisions.md`. Status is kept here and in `_nav.js`.

## Scope

**Round 1, thirteen surfaces:** home, case opening, registration and account, deposit, skin withdrawal to Steam, provably fair page with its verification tool, geo block layer, responsible play page, public result page, roll history, profile, settings, public profile.

**Later:** case battles, showdowns, upgrades, in-platform exchange, giveaways, leaderboards, referral programme, rakeback.

## Locked decisions

| Decision | Value |
|---|---|
| Language | One, English |
| Brand | A new logo; the colour register comes from the baseline (`D-18`) |
| Inherited from the baseline | Structure, information architecture, colour, voice (`D-166`), typography, shapes and component look (`D-181`), made consistent |
| Our own | The logo and the motion |

The reasoning is in `CLAUDE.md`, "Locked decisions".

## Named gaps

- **Stage 01:** its critique ran on two instruments and closed with 22 findings fixed (`D-10`). The benchmark was re-run against products from other categories on the reveal moment (`D-11`). One limit stays: no product documents the craft of its reveal publicly, so timing and feel are designed here, not copied.
- **Migration residue:** four files in `research/docs/` (`strategy.md`, `live-research.md`, `quality-check.md`, `product-model.md`) hold real research but map onto no stage yet. Their fate is recorded in `docs/decisions.md`.

## Where things live

```
index.html          the roadmap, entry point
_nav.js             the one registry of stages, pages and done flags
CLAUDE.md           rules that must hold next session
AGENTS.md           entry point for the Codex critic
docs/decisions.md   every decision, with its reason (page: docs/decisions.html)
research/           stages 01, 02 and 02+: research, personas, JTBD, journey maps, the baseline
ia/                 stage 03: site map, flows, one spec per screen
wireframes/         stage 04: the grey prototype, frozen
voice/              stage 05: voice, glossary, microcopy
design/             stage 06 on: the concept, the screens in colour
design/system/      the code the product loads: tokens, components, screens, scripts
design/kit/         the stand of the system, its docs and its proof
handoff/            stage 13: what a newcomer needs, from the gaps up
DESIGN.md           the product's visual language
DESIGN-artifacts.md every value with its origin
```

The stage instructions live outside this repo, in `AI Design Workflow/`. Nothing from there is committed here.

## Licence

© 2026 Serhii Shevchenko. All rights reserved. You are welcome to read this repository, run it on your computer and quote it with a link. Using it in a product, publishing it or showing it as your own work needs my written permission: see [`LICENSE`](LICENSE).

The icons, flags, payment marks, item pictures and research screenshots belong to their owners: see [`THIRD-PARTY-NOTICES.txt`](THIRD-PARTY-NOTICES.txt). CS2 Clutch has no link with Valve.
