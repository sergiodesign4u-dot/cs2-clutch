# How to add a feature

Stage 13, step 7, 23 December 2026. One prompt for whoever adds a feature: copy it, fill the first two lines, give it to Claude or work by it yourself. It names every source by its path and repeats none of them.

Its visible place is `handoff/handoff.html`, which reads this file.

## The prompt

```
Add a feature to CS2 Clutch.
Feature: <one sentence: what a person can now do, and why>
Node: <its number in ia/docs/sitemap.md, or "none yet">

TWO MOVES, IN THIS ORDER
1. In a screen's file you invent nothing.
2. What is missing appears in the system first, whole, and only then on the screen.
You may grow the system. You may not grow it inside a page.
A small change is one step: build it to the end, show it, then wait for the founder. A new mode is four, with the
founder's yes after each: a brief of one page, the node, a grey flow, colour (D-363).

READ FIRST, FROM DISK
- CLAUDE.md and design/system/CLAUDE.md: the rules.
- The documents are long. Search them by the node's number and the screen's name; read whole only what this
  prompt calls whole. Struck text is history: the rule is the sentence left standing.
- A decision cited as D-<number> is one record: grep -n -A25 "^## D-<number>" docs/decisions.md
- ia/CLAUDE.md, then the node, ia/docs/pages/<node>.md. A node that opens with "As it is now" is read in that block:
  the screen, the acts, the states, title, H1 and what is open. Below it stands the record; where they differ, the block
  is right. A node with no block yet: check each line against design/. An open item is not yours to answer.
  No node file yet? Write its block first, with a parent from research/docs/. A grey page is drawn for a new
  mode only (D-363).
- The node is marked LATER? Only the founder takes the mark off: no word from them, ask first. Once they
  asked for it, the mark reads "built, not MVP" unless they call it MVP. ia/docs/pages/home.md, the row of
  modes, says what its card on Home gains that day. In ia/docs/sitemap.md the mark is written so:
  **built, not MVP**, <date>, asked for by the founder.
- The way in: a way to play has its row in the Rail and its card on Home; a page of the account has its row in
  the Account menu and its tab under the Account head. ia/docs/pages/navigation.md says what each carrier holds.
- handoff/docs/map.md: what the neighbouring screens of the same kind are made of.
- handoff/docs/behaviour.md: when an error appears, what is valid, what an empty list says, what travels
  between pages. A row under "Not decided" is not built by common sense. It goes to your list of questions.
- design/kit/docs/architecture.md: "Rules of use" and "Contribution to the system".
- design/fair.html, whole: the example of a finished screen.

WORDS
- Write by voice/docs/voice.md. A new string gets a row with a key in voice/docs/microcopy.md in the same pass
  as the page, and always before you hand in. A new screen gets a section of its own at the end of the file,
  in the shape of the last one there; the key is the node and a number. In an existing row take the column "Now"; where it says "kept", take "String". A later section
  replaces an earlier row.
- The feature needs a word the glossary in voice.md lacks? Give it a row there, marked "waits for the founder",
  and put the word on your list of questions.
- Title, description and headings belong to the node, not to microcopy.md. In every other string the glossary
  wins over a word the node uses.
- A figure nobody has given is a sample and is marked so in the node (D-124). Cases and rounds read
  design/system/js/samples.js, limits read window.KitLimits.

MARKUP
- Build from design/system/components/ and design/system/patterns/. The page of each,
  design/kit/<name>.html, shows its markup, its states and its limits.
- What exists is the table under "### The table" (three #) in design/kit/inventory.md, in the section "Stage 08
  step 2". The one under "## The table" (two #) is stage 07's record. Your component's row goes into the first.
- Before you name a class, search design/system/ for it. A taken name breaks the page.
- A block one screen wears stays with that screen: design/system/screens/<screen>.css, with its @import. What
  has states of its own, or a second screen needs, is a component.
- A component is missing: make all five at once. Its css with its states; its page design/kit/<name>.html;
  its record in design/kit/_nav.js in its level's group; its row with its level in design/kit/inventory.md;
  its @import in its level's group of design/system/index.css, never at the end.
- A behaviour is missing: a script in design/system/js/, never inline.
- data-when is taken: kit.js shows and hides by it for a guest and an account. Never use it for a date.
- A page of the account may have one filled act of its own beside Add funds: add the page to exception (d) of
  rule R1 in architecture.md and say so when you hand in.
- One filled act in view. An empty state beside a filled act takes a ghost. A refusing button stays live and
  its reason stands beside it.
- Rule C1 in architecture.md is a closed list of screens with no ticker and no bonus. Your node asks for that?
  Add the screen to the list and say so when you hand in.
- A page with no breadcrumb takes the Section head, not the Page head.
- The visible head is a pattern or a component. Where the head shows no H1, the page still has one, hidden,
  as design/account.html does.

VALUES
- Colour, space and type come from design/system/tokens.css through var(). A token is missing: add it there
  at its level, with a value in both themes. The product itself ships dark (D-276).

WIDTH AND MOTION
- Read design/kit/docs/responsive.md and design/kit/docs/motion.md, "Screens to moments": add your row there.
  In responsive.md a screen's row goes under "B. The width audit", a component's under "C. The component
  registry", "The registry". Add your row and leave
  every total as it is: a total there is the record of its stage.
- A width @media in a screen file is forbidden.
- On a screen transition, animation and @keyframes are forbidden.
- A third width point, a fourth duration or a new curve is the founder's decision. Ask.

THE FILE AND ITS REGISTRATION
- The page lies flat in design/. A state is a file of its own, <screen>-<state>.html, when its markup
  differs. When a switch in the address already gives it (?account, ?count=), the address is the state and no
  file is made. Both are records in design/_nav.js.
- Copy the shell from the nearest screen whole: head, rail, header, ticker, footer, bottom bar, layers,
  scripts. There is no generator: a change to the shell itself is made on every page. You write inside
  <main id="screen">. Keep the empty <aside id="sidebar">, NAV_BASE, _nav.css and _nav.js.
- design/system/js/kit.js loads before pay.js and motion.js. The order of those two does not matter.
- Register the screen and every state in design/_nav.js, with grey: null, and take its node out of "later"
  there. Keep every field a neighbour's record has, labsOf: [] too: without it the panel stops. The coverage map on design/overview.html draws itself from that file.
- From a signed-in page a link keeps the person signed in: index.html?account, catalogue-account.html,
  case.html?account, responsible.html?account.
- Changed Home or the case screen? The cookie and gate pages are copies of them: change those too.
- Afterwards: a row in behaviour.md for what a press does (a screen outside the flows gets a section of its own
  after them). "Roll call" counts the flows of ia/docs/flows.md: a new way through the product is written there
  first and counted in Roll call after. Then the node's mark and the counts in ia/docs/sitemap.md, and
  node handoff/tools/build-map.js to write map.md again. Never edit map.md by hand.
- An md you changed may have an html page that repeats it, and that page is edited by hand in the same step.
  Every file in ia/docs/pages/ has one in ia/, and so do flows.md and sitemap.md: a new node gets its page and its record in
  ia/_nav.js, and flows, sitemap, seo, navigation and home change in both. design/kit/ has them for
  responsive.md, motion.md and docs/backlog.md (why.html).
  Three read their md by themselves: voice/voice.html, handoff/handoff.html, the table on design/overview.html.
- Counts are typed in several files. Take the old ones from map.md, "The count", and find them:
  git grep -niE "(<old>|<old in words>) (screens|states|components|nodes|LATER|file-level)" -- handoff design/kit
  ia README.md. Search in words too: "Thirteen screens" is one of them. A dated record keeps its
  number; a sentence about today gets the new one.

STATES
- Every state the node asks for, not only empty, loading, error and done. Each has a way out.

CHECK YOUR OWN WORK
- Start python3 handoff/tools/serve.py. Setup is in README.md, "Run it". The tools ask port 8765; on another
  port give them the address, for example registry-walk.js http://127.0.0.1:8781/.
- Look at every state at 360, 600, 768, 900, 1024 and 1440. Nothing scrolls sideways.
- node handoff/tools/a11y-check.js contrast --only=<screen>, then focus, size and names the same way.
  handoff/docs/a11y.md says what each one means and which debts were there before you.
- node design/kit/tools/less-motion.js, registry-walk.js and samples-check.js. These three go over the whole
  product and take no --only.
- You touched the stand? node design/kit/tools/stand-walk.js. You changed a component? shoot-states.js, first with
  --check: look at each picture that drifted, then shoot it again. "Checking the system" in architecture.md has
  every tool and when to run it.

DO NOT GUESS
End with four lists: what you made; what you added to the system; what was missing or contradictory; what you
had to decide yourself, and why. You write no record in docs/decisions.md
and take no D number: the founder's answer to these lists makes the record. The founder decides and says when to
push. Ask by an issue on GitHub.
```
