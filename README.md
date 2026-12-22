# CS2 Clutch

A platform for opening CS2 skin cases, designed stage by stage against its closest established competitor, the baseline. CS2 Clutch is a working name.

**Open it:** [roadmap](https://sergiodesign4u-dot.github.io/cs2-clutch/) · [screens in colour](https://sergiodesign4u-dot.github.io/cs2-clutch/design/overview.html) · [design system stand](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/overview.html) · [decisions](https://sergiodesign4u-dot.github.io/cs2-clutch/docs/decisions.html)

## Where we are

**Stage 12, Rollout, is under way:** the rest of the product in colour, ten screens and 70 grey pages in four batches. Batches 1 and 2 (Profile, Settings, Public profile, History, Public result) are done; batch 3 (System pages, Cookie consent, Geo gate) is built and waits for the review, see [Rollout](https://sergiodesign4u-dot.github.io/cs2-clutch/design/overview.html#rollout).

**Next:** batch 4, Legal and Support, 16 pages; its missing blocks first.

**Waiting on the founder:** a look at batch 3, [System pages](https://sergiodesign4u-dot.github.io/cs2-clutch/design/system.html), [Cookie consent](https://sergiodesign4u-dot.github.io/cs2-clutch/design/cookie.html) and [Geo gate](https://sergiodesign4u-dot.github.io/cs2-clutch/design/gate.html).

**Not checked yet:** a real iPhone and Firefox.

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
| 08 | Tokens + Components | Done, 2 December 2026 | `design/system/`: tokens in two themes, 73 components | [Stand](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/overview.html) |
| 09 | Design system | Done, 4 December 2026 | one pattern, the rules of use, the guide to the system | [System guide](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/why.html) |
| 10 | Responsive | Done, 21 December 2026 | one layout that adapts, two width points, container queries | [Responsive](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/responsive.html) |
| 11 | Animation | Done, 22 December 2026 | three durations, three curves, a row of movement for every screen | [Motion](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/motion.html) |
| 12 | Rollout | In progress | the rest of the product in colour | [Rollout](https://sergiodesign4u-dot.github.io/cs2-clutch/design/overview.html#rollout) |
| 13 | Handoff | Not started | | |

The rest of the product (5 screens of 19, 36 pages) is still grey and gets its colour at stage 12. What each stage decided, and why, is in [docs/decisions.md](docs/decisions.md), 318 records so far.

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
DESIGN.md           the product's visual language
DESIGN-artifacts.md every value with its origin
```

The stage instructions live outside this repo, in `AI Design Workflow/`. Nothing from there is committed here.
