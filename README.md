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
| Why is it so? | [Decision records](https://sergiodesign4u-dot.github.io/cs2-clutch/docs/decisions.html), 368 so far |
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

**After the handoff, 23 to 31 December 2026:** small batches, all published. They corrected what the handoff had left as debts, on a phone above all: the account, opening several cases, withdrawals, signing in, appeals, larger text, lighter pages, wide screens. Each has its record, `D-341` to `D-368`, in [the decisions](https://sergiodesign4u-dot.github.io/cs2-clutch/docs/decisions.html).

**Now:** the sixteen product defects of [the audit](https://sergiodesign4u-dot.github.io/cs2-clutch/ia/ui-audit.html) are repaired (`D-366`), and Upgrade, the first new mode in [the accepted order](https://sergiodesign4u-dot.github.io/cs2-clutch/docs/roadmap.html), has [its node](https://sergiodesign4u-dot.github.io/cs2-clutch/ia/upgrade.html). **Waits for the founder:** the word to begin its colour, after a walk through [its grey flow](https://sergiodesign4u-dot.github.io/cs2-clutch/wireframes/upgrade.html) on a phone. The colour starts with one screen, both items chosen, and goes on after a yes to it.

**Next:** the questions for a lawyer are written, thirteen of them, and wait for the founder to send them; the document is private and is not in this repository. One look by the founder is still open: does Home and the opening of a case move smoothly in an ordinary Firefox? The rest is in [the backlog](https://sergiodesign4u-dot.github.io/cs2-clutch/design/kit/why.html#backlog).

**Waiting for the founder:**
- the real domain (40), a live source for the footer's figures (35), the social addresses (37);
- whether an account made with Google may open with a linked Steam;
- how rakeback works (its rate and rules);
- with a lawyer: money and items when a restriction is upheld (36), which countries open, the identity check, where an appeal goes after a refusal, which address a letter may use, what a restricted account may do with Upgrade.

Ten questions in all, two of them for the engineer alone, in [Not decided](https://sergiodesign4u-dot.github.io/cs2-clutch/handoff/handoff.html#open).

**Not checked yet:** a screen reader, and how smoothly Firefox moves; its pages and acts were walked on 26 December 2026 and held, and the fixes of 29 December (`D-361`, `D-362`) were checked in Chromium and WebKit only. On a real iPhone the founder walked a part of the screens on 24 December 2026; the rest is open.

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
| 06 | Concept | Done, 11 November 2026 | the logo, the brand pink, Home and the case screen in colour | [Concept](https://sergiodesign4u-dot.github.io/cs2-clutch/design/concept/concept.html) · [Home v4, an old version](https://sergiodesign4u-dot.github.io/cs2-clutch/design/v4/index.html) |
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
