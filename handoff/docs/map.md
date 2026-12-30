# The map

Stage 13, step 3. **Written by `handoff/tools/build-map.js`, never by hand:** run it after a change to a screen, a component or a token. Its visible place is `handoff/handoff.html`, which reads this file.

## How to read the map

- **Two questions, two halves.** What is this screen made of: find the screen. What moves if I change this token: the two tables of tokens at the end, which are the first half turned round.
- **A row is a zone:** a child of `main`, a part of the shell, or a layer. It names the components in it, whole and nested, and the keys of its texts. Its tokens are those of its components, so they stand once, in "What a component reads".
- **A zone is named by its class or its `id`,** the word to search for in the page. A zone with no component before its class is the screen's own block, in `design/system/screens/`.
- **The texts are keys** of `voice/docs/microcopy.md`: take the column "Now", or "String" where it says "kept". `G` is global. A key is here because its string was met in the zone when the page opened; a line that comes after a press is in that file under "Written only on a press" and in `handoff/docs/behaviour.md`.
- **A new text has no key yet.** Write it by `voice/docs/voice.md`, give it a row in `microcopy.md`, then put it on the page.
- **"None met"** means that the zone holds no text of its own key: its words are data (the name of a skin), an H1, which stands in block C of the node, or, on Cookie consent and Geo gate, the texts of the page they copy, Home and Case screen.
- **"In a layer"** means the component is in the page but shut: Sign in and Add funds wait behind almost every screen.
- **The reach of a token is the widest it can be.** A component may read a token for one variant or one state only, so look at the page of the component before saying that a screen changes.
- **No value is here.** Values: `design/system/tokens.css`. The light theme lives on the stand alone and is not counted.

## The count

| What | There are | In the map | Left out on purpose |
|---|---|---|---|
| Screens of `design/_nav.js` | 19 | 19 | 0 |
| Their states | 149 | 149 | 0 |
| Components of `design/kit/inventory.md` | 81 | 80 | Share card: on no screen |
| Tokens, primitives | 532 | 486 | 46 |
| Tokens, roles | 139 | 139 | 0 |
| Tokens of one component | 47 | 47 | 0 |
| Scripts in `design/system/js/` | 17 | 17 | 0 |

**Tokens of the light theme alone,** 44: they stand under its values in `tokens.css`, and the product has no light theme, so no screen moves. **Tokens nobody reads:** `--bp-layer-float`, `--bp-shell-wide`. They are the two widths the layout switches at; css cannot read a variable there, so each rule writes the value beside the name, `design/system/CLAUDE.md`, rule 8. **Components on no screen:** Share card. **Screens missing from the coverage map:** none, `design/overview.html` reads the same registry.

## On every screen

The shell and the layers that wait shut. They are written once here and not repeated under each screen.

| Zone | Where | Components | Texts |
|---|---|---|---|
| `.shell__skip` | every screen | its own | `G176` |
| Rail, `.rail` | every screen | Rail, Logo, Icon, Button, Popover menu | `0.3-11`, `G1`, `G3`, `G8` to `G10`, `G18`, `G19`, `G165` |
| Header, `.header` | every screen | Header, Button, Figure, Icon, Badge, Account menu, Avatar | `5.1-2`, `5.1-40`, `5.1-42`, `D364-8`, `G20` to `G28`, `G31` to `G40`, `G83`, `G138` |
| Footer, `.footer` | every screen | Footer, Icon, Figure, Logo, Button, Popover menu | `0.3-11`, `2.1-6`, `2.4-7`, `4.1-23`, `5.1-47`, `5.11-39`, `G1`, `G3`, `G8` to `G10`, `G20`, `G35`, `G49`, `G53`, `G55`, `G56`, `G58`, `G59`, `G61` to `G68`, `G70` to `G76`, `G79`, `G81`, `G170`, `G172`, `G173` |
| Bottom bar, `.bottom-bar` | every screen | Bottom bar, Icon | `G1`, `G48`, `G84` |
| `#deposit-layer` | every screen | Dialog, Button, Payment panel, Field, Text field, Popover menu, Section head, Icon, Badge, Chosen method, Radio, Amount field, Note line, Segmented control, Text link, Deposit dock, Figure, Key-value line, Checkbox, Copyable value, Disclosure | `2.4-7`, `4.1-12`, `4.1-13`, `4.1-16` to `4.1-23`, `4.1-25` to `4.1-29`, `4.1-31` to `4.1-33`, `4.1-36`, `4.1-66`, `4.1-70` to `4.1-75`, `4.1-80`, `4.1-83`, `4.1-84`, `4.1-86` to `4.1-95`, `4.1-97`, `4.1-98`, `4.1-100`, `4.1-102`, `4.1-104`, `4.1-114`, `5.1-2`, `5.1-47`, `5.10-17`, `5.11-7`, `5.11-8`, `5.9-40`, `5.9-59`, `6.1-19`, `6.1-21`, `D329-2`, `D362-1`, `G57`, `G73` to `G75`, `G83`, `G138`, `G162` |
| Ticker, `.ticker` | all but Responsible play, System pages | Ticker, Feed tile, Media slot, Avatar, Icon, Rare mark | `G41` to `G45` |
| `#signin-layer` | all but My items, Withdrawal | Dialog, Button, Icon, Sign-in block, Field, Checkbox | `0.4-12`, `0.4-15`, `2.4-6`, `2.4-7`, `2.4-9`, `2.4-11` to `2.4-14`, `4.1-23`, `5.11-39`, `5.11-41`, `G34`, `G71`, `G75`, `G83` |
| `#gate-layer` | Case screen, Geo gate | Dialog, Button, Text link | `2.1-2`, `2.1-3`, `2.1-5` to `2.1-18`, `5.9-108`, `D348-8`, `D358-4`, `G72`, `G74` |
| `#cashout-layer` | My items, Withdrawal | Dialog, Button, Tabs, Badge, Note line, Field, Popover menu, Text field, Key-value line | `5.1-34`, `5.1-40`, `5.1-45` to `5.1-56`, `5.1-58` to `5.1-62`, `G83`, `G162` |
| `#filter-layer` | Case catalogue | Dialog, Button, Field, Text field, Range, Checkbox, Icon, Popover menu | `3.1-5` to `3.1-7`, `3.1-24`, `3.1-37` to `3.1-56`, `5.1-7`, `G90` |
| `#exclude-layer` | Responsible play | Dialog, Button, Key-value line, Note line | `6.1-10`, `6.1-11`, `6.1-33`, `6.1-39` to `6.1-46`, `6.1-52`, `G83` |
| Cookie consent, `.consent` | Cookie consent | Cookie consent, Button, Text link, Checkbox, Key-value line, Note line | `0.4-32`, `0.4-34`, `0.4-36`, `0.4-38` to `0.4-40`, `0.4-42` to `0.4-46`, `0.4-48` to `0.4-57`, `G55`, `G83` |

## Screen by screen

### 1.0 Home, 3 states

Page `design/index.html`. In search: yes, so its node has a full SEO block. Address: `ia/docs/pages/seo.md`, row `1.0`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| Event banner, `.banner` | `index.html`, `index.html?account` | Event banner, Media slot, Button | `1.0-9` to `1.0-11` |
| Hero, `.hero` | all | Hero | none met |
| Mode row, `.mode-row` | all | Mode row, Mode card, Button | `G1`, `G165` |
| Case grid, `.case-grid` | all | Case grid, Section head, Icon, Case tile, Media slot, Favourite toggle, Button | `G49`, `G59`, `G127`, `G129`, `G133`, `G136` |
| Daily ladder, `.daily` | all | Daily ladder, Button, Media slot, Icon | `1.0-13`, `1.0-16`, `1.0-17`, `1.0-22`, `1.0-48`, `D344-1`, `G58`, `G126`, `G145`, `G161` |
| Money strip, `.money-strip` | all | Money strip, Icon, Button | `1.0-26` to `1.0-28`, `D345-6`, `D355-1`, `G114`, `G122`, `G141`, `G147` |
| `.involves` | all | Section head, Icon, Button, Text link | `1.0-29` to `1.0-31`, `D355-2`, `G72`, `G114` |
| `.faq` | all | Section head, Icon, Button, Disclosure, Text link | `1.0-32`, `1.0-33`, `1.0-35`, `1.0-36`, `D327-9`, `D355-3`, `G20`, `G21`, `G34`, `G71`, `G72`, `G74`, `G114` |
| `.about` | all | Section head, Icon | `1.0-37`, `1.0-39`, `1.0-41` to `1.0-46`, `D355-4` |

### 1.2 Provably fair, 6 states

Page `design/fair.html`. In search: yes, so its node has a full SEO block. Address: `ia/docs/pages/seo.md`, row `1.2`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| `.fair-head` | all | Breadcrumb, Page title, Button | `1.2-3` to `1.2-9`, `1.2-13`, `1.2-14`, `D329-13`, `D355-5`, `G72`, `G84`, `G85` |
| How this case works, `.case-how` | all | How this case works, Section head, Icon, Note line | `1.2-15` to `1.2-20` |
| `.fair-check` | all | Proof fields, Section head, Icon, Verify form, Field, Text area, Text field, Button, Note line, Key-value line, Copyable value | `1.2-13`, `1.2-21` to `1.2-38`, `1.2-52` to `1.2-57`, `1.2-59`, `1.2-60`, `D366-2`, `D366-4`, `G138`, `G151`, `G153`, `G154`, `G159` |
| `.fair-algo` | all | Section head, Icon, Badge, Text link | `1.2-39` to `1.2-43`, `1.2-45`, `1.2-46`, `1.2-61`, `G147`, `G149` |
| `.fair-q` | all | Section head, Icon, Disclosure | `1.2-47` to `1.2-51` |

### 3.1 Case catalogue, 7 states

Page `design/catalogue.html`. In search: yes, so its node has a full SEO block. Address: `ia/docs/pages/seo.md`, row `3.1`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| `.shelf-head` | all | Breadcrumb | `3.1-2`, `G1`, `G84`, `G85` |
| Category bar, `.catbar` | all | Category bar, Button, Icon, Badge | `3.1-3` to `3.1-9`, `3.1-17` |
| `.shelf-state` | all | Filter chip, Button | `3.1-21`, `3.1-24`, `3.1-25`, `3.1-34` to `3.1-36`, `3.1-38`, `3.1-58` to `3.1-60` |
| Empty state, `.empty` | all | Empty state, Button, Note line, Text link, Icon | `3.1-26`, `3.1-27`, `3.1-29`, `3.1-31` to `3.1-33`, `G135` |
| `.shelf-sec` | all | Daily ladder, Button, Media slot, Icon | `3.1-4`, `D344-1`, `G58`, `G126`, `G145`, `G161` |
| Case grid, `.case-grid` | all | Case grid, Section head, Icon, Case tile, Media slot, Favourite toggle | `3.1-5` to `3.1-7`, `3.1-12` to `3.1-14`, `3.1-19`, `3.1-61`, `G127`, `G129`, `G133`, `G136` |
| `.shelf-about` | all | Section head, Icon, Prose | `3.1-15` |

### 6.1 Responsible play, 6 states

Page `design/responsible.html`. In search: yes, so its node has a full SEO block. Address: `ia/docs/pages/seo.md`, row `6.1`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| `.rp-head` | all | Breadcrumb, Page title, Icon, Text link | `6.1-53`, `6.1-57`, `6.1-58`, `6.1-61`, `G20`, `G34`, `G84`, `G85` |
| Limits panel, `.limits` | all | Limits panel, Section head, Icon, Prose, Field, Text field, Popover menu, Button, Key-value line, Text link, Note line | `5.9-32`, `6.1-3` to `6.1-23`, `6.1-26` to `6.1-29`, `6.1-31` to `6.1-38`, `6.1-44`, `6.1-47` to `6.1-51`, `6.1-54`, `6.1-56`, `D327-4`, `D329-5`, `G74`, `G158`, `G160` |

### 2.4 Sign in, 9 states

Page `design/signin.html`. In search: no, `noindex, follow`, so its node owes no SEO text. Address: `ia/docs/pages/seo.md`, row `2.4`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| Case head, `.case-head` | `signin-dialog.html` | Case head, Breadcrumb, Text link, Note line, Favourite toggle, Icon, Case stage, Rare mark, Media slot | `2.4-18`, `G1`, `G85`, `G102`, `G139` |
| Commit block, `.commit` | `signin-dialog.html` | Commit block, Figure, Button, Icon, Text link, Segmented control, Copyable value | `D366-14`, `G34`, `G90`, `G120`, `G138`, `G143`, `G156`, `G159` |
| `.before` | `signin-dialog.html` | Icon, Text link | `D329-15`, `G91`, `G96`, `G141` |
| Recent drops, `.recent-drops` | `signin-dialog.html` | Recent drops, Section head, Icon, Text link, Recent drop card, Figure, Media slot, Avatar | `G42`, `G43`, `G92`, `G115`, `G124` |
| `.contents` | `signin-dialog.html` | Section head, Icon, Data table, Drop card, Rare mark, Figure, Media slot, Text link, Key-value line, Note line | `G94`, `G97`, `G105`, `G106`, `G111` to `G113`, `G117` |
| Money strip, `.money-strip` | `signin-dialog.html` | Money strip, Icon, Note line | `D355-1`, `G93`, `G114`, `G142` |
| `.observed` | `signin-dialog.html` | Section head, Icon, Note line, Text link | `G72`, `G116`, `G118` to `G123`, `G125` |
| How this case works, `.case-how` | `signin-dialog.html` | How this case works, Section head, Icon | `G101`, `G104`, `G109`, `G110` |
| `.settle-bar` | `signin-dialog.html` | Figure, Icon, Button | `G34` |
| Dialog, `.dialog` | 8 of 9 | Dialog, Icon, Sign-in block, Field, Checkbox, Button, Text link, Note line, Status notice, Copyable value | `2.4-6` to `2.4-22`, `2.4-24`, `2.4-25`, `5.11-39`, `5.11-41`, `D358-1`, `G34`, `G72`, `G74`, `G138`, `G163` |

### 3.3 Case screen, 14 states

Page `design/case.html`. In search: yes, so its node has a full SEO block. Address: `ia/docs/pages/seo.md`, row `3.3`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| Case head, `.case-head` | all | Case head, Breadcrumb, Text link, Note line, Favourite toggle, Icon, Case stage, Rare mark, Media slot, Outcome card, Figure, Button | `3.3-3`, `3.3-8`, `3.3-18`, `3.3-50`, `D344-2`, `G1`, `G84`, `G85`, `G102`, `G131`, `G137`, `G139` |
| Commit block, `.commit` | all | Commit block, Figure, Button, Icon, Text link, Segmented control, Copyable value | `3.3-4`, `3.3-7`, `3.3-13` to `3.3-16`, `3.3-18`, `3.3-21`, `3.3-22`, `3.3-35`, `3.3-37` to `3.3-40`, `3.3-43`, `3.3-44`, `3.3-51`, `3.3-70`, `D344-6`, `D366-14`, `G21`, `G34`, `G90`, `G120`, `G138`, `G143`, `G156`, `G159` |
| `.before` | all | Icon, Text link | `D329-15`, `G91`, `G96`, `G141` |
| Recent drops, `.recent-drops` | all | Recent drops, Section head, Icon, Text link, Recent drop card, Figure, Media slot, Avatar | `G42`, `G43`, `G92`, `G115`, `G124` |
| `.contents` | all | Section head, Icon, Data table, Drop card, Rare mark, Figure, Media slot, Text link, Key-value line, Note line | `G35`, `G94`, `G97`, `G105`, `G106`, `G111` to `G113`, `G117` |
| Money strip, `.money-strip` | all | Money strip, Icon, Note line | `D344-9`, `D355-1`, `G35`, `G93`, `G114`, `G142` |
| `.observed` | all | Section head, Icon, Note line, Text link | `3.3-25`, `D344-10`, `G72`, `G116`, `G118` to `G123`, `G125` |
| How this case works, `.case-how` | all | How this case works, Section head, Icon | `G101`, `G104`, `G109`, `G110` |
| `.settle-bar` | all | Figure, Icon, Button | `G34` |

### 4.1 Deposit, 11 states

Page `design/deposit-dialog.html`. In search: no, `noindex, follow`, so its node owes no SEO text. Address: `ia/docs/pages/seo.md`, row `4.1`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| Case head, `.case-head` | `deposit-dialog.html` | Case head, Breadcrumb, Text link, Note line, Favourite toggle, Icon, Case stage, Rare mark, Media slot | `G1`, `G84`, `G85`, `G102`, `G139` |
| Commit block, `.commit` | `deposit-dialog.html` | Commit block, Figure, Button, Icon, Text link, Segmented control, Copyable value | `3.3-4`, `3.3-7`, `D366-14`, `G34`, `G90`, `G120`, `G138`, `G143`, `G156`, `G159` |
| `.before` | `deposit-dialog.html` | Icon, Text link | `D329-15`, `G91`, `G96`, `G141` |
| Recent drops, `.recent-drops` | `deposit-dialog.html` | Recent drops, Section head, Icon, Text link, Recent drop card, Figure, Media slot, Avatar | `G42`, `G43`, `G92`, `G115`, `G124` |
| `.contents` | `deposit-dialog.html` | Section head, Icon, Data table, Drop card, Rare mark, Figure, Media slot, Text link, Key-value line, Note line | `G94`, `G97`, `G105`, `G106`, `G111` to `G113`, `G117` |
| Money strip, `.money-strip` | `deposit-dialog.html` | Money strip, Icon, Note line | `D355-1`, `G93`, `G114`, `G142` |
| `.observed` | `deposit-dialog.html` | Section head, Icon, Note line, Text link | `G72`, `G116`, `G118` to `G123`, `G125` |
| How this case works, `.case-how` | `deposit-dialog.html` | How this case works, Section head, Icon | `G101`, `G104`, `G109`, `G110` |
| `.settle-bar` | 4 of 11 | Figure, Icon, Button | `4.1-32`, `4.1-34`, `4.1-114`, `G163` |
| Section head, `.sec-head` | `deposit.html`, `deposit-ceiling-reached.html`, `deposit-crediting.html` | Section head, Icon | none met |
| Payment panel, `.pay-panel` | 8 of 11 | Payment panel, Field, Text field, Button, Popover menu, Section head, Icon, Badge, Chosen method, Radio, Amount field, Note line, Segmented control, Text link, Deposit dock, Figure, Key-value line, Checkbox, Copyable value, Disclosure, Status notice | `4.1-12`, `4.1-13`, `4.1-16` to `4.1-29`, `4.1-31` to `4.1-33`, `4.1-36` to `4.1-44`, `4.1-66` to `4.1-78`, `4.1-80`, `4.1-83`, `4.1-84`, `4.1-86` to `4.1-95`, `4.1-97`, `4.1-98`, `4.1-100`, `4.1-102`, `4.1-104`, `4.1-114`, `D329-2`, `D362-1`, `G57`, `G74`, `G138`, `G162`, `G163` |
| Status notice, `.notice` | `deposit-ceiling-reached.html`, `deposit-crediting.html` | Status notice, Icon, Figure, Status steps | `4.1-45`, `4.1-47`, `4.1-56`, `4.1-57` |
| `.works` | `deposit-ceiling-reached.html` | Section head, Icon, Text link, Note line | `4.1-48` to `4.1-50`, `4.1-53`, `4.1-55` |
| Payment record, `.payment-record` | `deposit-crediting.html` | Payment record, Section head, Icon, Key-value line, Note line, Text link, Button | `4.1-29`, `4.1-59` to `4.1-64`, `4.1-113`, `G1`, `G74`, `G160` |

### 5.1 My items, 6 states

Page `design/account.html`. In search: no, `noindex, follow`, so its node owes no SEO text. Address: `ia/docs/pages/seo.md`, row `5.1`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| Account head, `.account-head` | all | Account head, Breadcrumb, Avatar, Icon, Text link, Figure, Button, Badge, Tabs | `5.1-2`, `5.1-9`, `5.1-40`, `5.1-42`, `D348-4`, `G21` to `G24`, `G33`, `G84`, `G85`, `G87` to `G89` |
| Section head, `.sec-head` | all | Section head, Icon, Badge, Text link | `5.1-5`, `5.1-11`, `5.1-42` |
| Item grid, `.item-grid` | all | Item grid, Segmented control, Item card, Checkbox, Icon, Media slot, Figure, Button, Note line, Key-value line, Empty state | `5.1-7` to `5.1-17`, `5.1-19`, `5.1-24`, `5.1-25`, `5.1-35` to `5.1-38`, `D348-5`, `D350-3` to `D350-5`, `G35` |
| Note line, `.note` | all | Note line | `5.1-26`, `5.1-39` |
| `.selbar` | 5 of 6 | Text link, Figure, Icon, Button, Note line | `5.1-5`, `5.1-11`, `5.1-13` to `5.1-15`, `5.1-27` to `5.1-29`, `5.1-34`, `5.1-40` |
| Status notice, `.notice` | `account-restricted.html` | Status notice, Copyable value, Button | `D348-1`, `D348-2`, `G138`, `G164` |

### 5.3 Withdrawal, 9 states

Page `design/withdraw.html`. In search: no, `noindex, follow`, so its node owes no SEO text. Address: `ia/docs/pages/seo.md`, row `5.3`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| Section head, `.sec-head` | all | Section head, Icon | `5.3-2`, `5.3-57`, `5.3-64`, `5.3-84`, `5.3-89` |
| `.wd` | 7 of 9 | Section head, Icon, Text link, Note line, Copy picker, Withdraw item, Media slot, Button, Badge, Wear bar, Field, Range, Segmented control, Copy card, Radio, Figure group, Figure, Disclosure, Key-value line, Settlement, Empty state, Status steps, Acts row | `5.1-19`, `5.3-3`, `5.3-10`, `5.3-11`, `5.3-14` to `5.3-17`, `5.3-20`, `5.3-22`, `5.3-23`, `5.3-25`, `5.3-27`, `5.3-31` to `5.3-33`, `5.3-36` to `5.3-43`, `5.3-47`, `5.3-50`, `5.3-52`, `5.3-53`, `5.3-58`, `5.3-59`, `5.3-72`, `5.3-76`, `5.3-77`, `5.3-81`, `5.3-83`, `5.3-85` to `5.3-87`, `5.3-100`, `5.3-102`, `5.3-106` to `5.3-108`, `5.3-111`, `5.3-114`, `5.3-115`, `5.3-118` to `5.3-124`, `5.3-127`, `6.1-45`, `D329-3`, `D343-2`, `D343-5`, `G32` |
| Button, `.button` | 7 of 9 | Button | `G74` |
| Acts row, `.acts` | `withdraw-checks.html`, `withdraw-clock.html` | Acts row, Button, Text link | `5.3-63`, `G74` |
| Status notice, `.notice` | 5 of 9 | Status notice, Icon, Badge, Note line, Button, Copyable value, Key-value line | `5.3-14`, `5.3-16`, `5.3-58`, `5.3-60` to `5.3-63`, `5.3-65` to `5.3-67`, `5.3-69`, `5.3-95` to `5.3-98`, `5.3-125`, `5.9-104`, `5.9-106`, `5.9-108`, `G138`, `G164` |
| Withdraw item, `.withdraw-item` | `withdraw-not-eligible.html` | Withdraw item, Media slot, Figure, Icon, Key-value line | none met |
| `.wd__card` | `withdraw-not-eligible.html`, `withdraw-restriction-upheld.html` | Figure group, Figure, Section head, Icon, Status steps, Note line | `5.3-22`, `5.3-23`, `5.3-90`, `5.3-94` |

### 5.10 Profile, 3 states

Page `design/profile.html`. In search: no, `noindex, follow`, so its node owes no SEO text. Address: `ia/docs/pages/seo.md`, row `5.10`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| Account head, `.account-head` | all | Account head, Breadcrumb, Avatar, Icon, Text link, Figure, Button, Badge, Tabs | `5.10-16`, `G21` to `G25`, `G33`, `G40`, `G84`, `G85`, `G87` to `G89` |
| `.profile` | all | Section head, Icon, Figure, Figure group, Acts row, Button, Tabs, Badge, Text link, Empty state, Note line, Status notice | `5.10-3` to `5.10-15`, `5.10-19` to `5.10-21`, `5.10-24`, `5.10-29` to `5.10-32`, `5.10-34` to `5.10-37`, `5.10-39` to `5.10-42`, `D355-6`, `D361-4`, `G21`, `G25`, `G74`, `G126`, `G161` |

### 5.11 Settings, 4 states

Page `design/settings.html`. In search: no, `noindex, follow`, so its node owes no SEO text. Address: `ia/docs/pages/seo.md`, row `5.11`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| Account head, `.account-head` | all | Account head, Breadcrumb, Avatar, Icon, Text link, Figure, Button, Badge, Tabs | `5.11-2`, `G21` to `G25`, `G33`, `G84`, `G85`, `G87` to `G89` |
| `.settings` | all | Section head, Icon, Field, Note line, Text area, Text link, Acts row, Button, Popover menu, Switch, Text field, Status notice | `5.11-3` to `5.11-26`, `5.11-28`, `5.11-30` to `5.11-52`, `5.11-54` to `5.11-62`, `D354-11` to `D354-13`, `D366-5`, `D366-8`, `D366-10`, `D366-11`, `G10`, `G26` |

### 7.3 Public profile, 6 states

Page `design/player.html`. In search: no, `noindex, follow`, so its node owes no SEO text. Address: `ia/docs/pages/seo.md`, row `7.3`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| `.player-head` | 5 of 6 | Avatar, Page title | `7.3-9` |
| `#h2-plr-won` | 5 of 6 | Section head, Icon, Item grid, Item card, Media slot, Figure, Key-value line, Button, Empty state | `5.9-57`, `5.9-58`, `5.9-61` to `5.9-63`, `7.3-10` to `7.3-12`, `D350-8`, `G147` |
| Note line, `.note` | 4 of 6 | Note line, Text link | `7.3-19` to `7.3-21`, `7.3-26`, `7.3-27` |
| Acts row, `.acts` | 5 of 6 | Acts row, Button | `G72`, `G150` |
| `#h1-plr-gone` | `player-gone.html` | Empty state, Icon, Button | `7.3-13` to `7.3-15`, `G72`, `G150` |
| Account head, `.account-head` | `player-owner.html`, `player-hidden.html` | Account head, Breadcrumb, Avatar, Icon, Text link, Figure, Button, Badge, Tabs | `G21` to `G25`, `G33`, `G84`, `G85`, `G87` to `G89` |
| `.owner-strip` | `player-owner.html`, `player-hidden.html` | Icon, Button | `7.3-16` to `7.3-18`, `7.3-22` to `7.3-25` |

### 5.9 History, 17 states

Page `design/history.html`. In search: no, `noindex, follow`, so its node owes no SEO text. Address: `ia/docs/pages/seo.md`, row `5.9`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| Account head, `.account-head` | all | Account head, Breadcrumb, Avatar, Icon, Text link, Figure, Button, Badge, Tabs | `5.1-40`, `G21` to `G25`, `G33`, `G36`, `G84`, `G85`, `G87` to `G89` |
| Tabs, `.tabs` | all | Tabs | `5.9-16`, `5.9-17`, `G23`, `G27` |
| `#h2-rolls` | 6 of 17 | Section head, Icon, Popover menu, Button, Media slot, Text link, Figure group, Figure, Acts row, Empty state, Note line, Status notice | `5.9-44`, `5.9-51` to `5.9-53`, `5.9-57`, `5.9-58`, `5.9-61`, `5.9-63` to `5.9-68`, `5.9-70` to `5.9-83`, `5.9-114` to `5.9-117`, `D350-7`, `G1`, `G49`, `G163` |
| `#h2-items` | `history-items.html`, `history-items-empty.html` | Section head, Icon, Item grid, Item card, Media slot, Figure, Key-value line, Button, Empty state | `5.1-40`, `5.9-16`, `5.9-44`, `5.9-54` to `5.9-58`, `5.9-61` to `5.9-63`, `5.9-82` |
| `#h2-deposits` | `history-deposits.html`, `history-deposits-empty.html`, `history-deposits-blocked.html` | Section head, Icon, Data table, Empty state, Button | `4.1-60`, `5.9-17`, `5.9-21`, `5.9-23`, `5.9-33`, `5.9-35`, `5.9-36`, `5.9-38` to `5.9-41`, `5.9-44`, `5.9-47`, `5.9-48`, `G50`, `G160` |
| Note line, `.note` | `history-deposits.html`, `history-deposits-blocked.html` | Note line | `5.9-46` |
| Status notice, `.notice` | `history-deposits-blocked.html`, `history-withdrawals-overdue.html`, `history-withdrawals-restricted.html` | Status notice, Button, Copyable value | `4.1-73`, `5.9-28` to `5.9-32`, `5.9-87` to `5.9-90`, `5.9-103`, `5.9-104`, `5.9-106` to `5.9-109`, `G74`, `G138`, `G164` |
| `#h2-withdrawals` | 4 of 17 | Section head, Icon, Data table, Text link, Empty state, Button | `5.9-21`, `5.9-23`, `5.9-35`, `5.9-84` to `5.9-86`, `5.9-91` to `5.9-95`, `5.9-97`, `5.9-99`, `5.9-101`, `5.9-102`, `5.9-110`, `D348-5`, `G21`, `G27` |
| `#h2-cashout` | `history-cashout.html`, `history-cashout-empty.html` | Section head, Icon, Data table, Empty state, Button | `5.9-18` to `5.9-23`, `5.9-25`, `G21`, `G78`, `G160`, `G162` |

### 7.1 Public result, 7 states

Page `design/result.html`. In search: no, `noindex, follow`, so its node owes no SEO text. Address: `ia/docs/pages/seo.md`, row `7.1`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| `#h1-result` | 6 of 7 | Media slot, Badge, Figure group, Figure, Icon, Proof block, Proof fields, Copyable value, Button, Key-value line, Avatar, Text link, Acts row, Note line | `1.2-57`, `7.1-6`, `7.1-8` to `7.1-10`, `7.1-12`, `7.1-14` to `7.1-18`, `7.1-23` to `7.1-25`, `7.1-27`, `7.1-28`, `7.1-30` to `7.1-34`, `7.1-36`, `D329-12`, `D366-3`, `G72`, `G138`, `G150`, `G151`, `G153`, `G154` |
| `#h1-gone` | `result-gone.html` | Empty state, Icon, Button | `7.1-19` to `7.1-22`, `G150` |

### 0.3 System pages, 7 states

Page `design/system.html`. In search: no, `noindex`, so its node owes no SEO text. Address: `ia/docs/pages/seo.md`, row `0.3`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| `.sys` | all | Page title, Acts row, Button, Copyable value, Text link, Note line | `0.3-1` to `0.3-12`, `0.3-15` to `0.3-21`, `G49`, `G74`, `G84`, `G138`, `G163` |

### 0.4 Cookie consent, 8 states

Page `design/cookie.html`. In search: no, `noindex`, so its node owes no SEO text. It has no address of its own.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| Event banner, `.banner` | all | Event banner, Media slot, Button | `0.4-10`, `0.4-11`, `0.4-47` |
| Hero, `.hero` | all | Hero | `0.4-12`, `0.4-13` |
| Mode row, `.mode-row` | all | Mode row, Mode card, Button | `0.4-14` to `0.4-23`, `G1`, `G165` |
| Case grid, `.case-grid` | all | Case grid, Section head, Icon, Case tile, Media slot, Favourite toggle, Button | `G49`, `G59`, `G127`, `G129`, `G133`, `G136` |
| Daily ladder, `.daily` | all | Daily ladder, Button, Media slot, Icon | `0.4-11`, `D344-1`, `G58`, `G126`, `G145`, `G161` |
| Money strip, `.money-strip` | all | Money strip, Icon, Button | `0.4-25`, `D345-6`, `D355-1`, `G114`, `G122`, `G141`, `G147` |
| `.involves` | all | Section head, Icon, Button, Text link | `0.4-30`, `D355-2`, `G72`, `G114` |
| `.faq` | all | Section head, Icon, Button, Disclosure, Text link | `D327-9`, `D355-3`, `G20`, `G21`, `G34`, `G71`, `G72`, `G74`, `G114` |
| `.about` | all | Section head, Icon | `D355-4` |

### 2.1 Geo gate, 5 states

Page `design/gate.html`. In search: no, `noindex, follow`, so its node owes no SEO text. It has no address of its own.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| Case head, `.case-head` | all | Case head, Breadcrumb, Text link, Note line, Favourite toggle, Icon, Case stage, Rare mark, Media slot | `G1`, `G84`, `G85`, `G102`, `G139` |
| Commit block, `.commit` | all | Commit block, Figure, Button, Icon, Text link, Segmented control, Copyable value | `D366-14`, `G34`, `G90`, `G120`, `G138`, `G143`, `G156`, `G159` |
| `.before` | all | Icon, Text link | `D329-15`, `G91`, `G96`, `G141` |
| Recent drops, `.recent-drops` | all | Recent drops, Section head, Icon, Text link, Recent drop card, Figure, Media slot, Avatar | `G42`, `G43`, `G92`, `G115`, `G124` |
| `.contents` | all | Section head, Icon, Data table, Drop card, Rare mark, Figure, Media slot, Text link, Key-value line, Note line | `G94`, `G97`, `G105`, `G106`, `G111` to `G113`, `G117` |
| Money strip, `.money-strip` | all | Money strip, Icon, Note line | `D355-1`, `G93`, `G114`, `G142` |
| `.observed` | all | Section head, Icon, Note line, Text link | `2.1-6`, `G116`, `G118` to `G123`, `G125` |
| How this case works, `.case-how` | all | How this case works, Section head, Icon | `G101`, `G104`, `G109`, `G110` |
| `.settle-bar` | all | Figure, Icon, Button | `G34` |

### 0.9 Legal and policy, 8 states

Page `design/legal.html`. In search: yes, so its node has a full SEO block. Address: `ia/docs/pages/seo.md`, row `0.9`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| `.doc-head` | all | Breadcrumb, Page title | `0.9-4` to `0.9-7`, `0.9-73`, `G55`, `G71`, `G73`, `G84`, `G85` |
| `.doc-short` | 7 of 8 | Section head, Icon, Text link | `0.9-14` to `0.9-19`, `0.9-69` to `0.9-73`, `D366-18`, `G25` |
| `.doc` | 7 of 8 | Disclosure | `0.9-20` to `0.9-26`, `0.9-28` to `0.9-36`, `0.9-38`, `0.9-74` to `0.9-78`, `0.9-80` to `0.9-84` |
| Disclosure, `.disclosure` | 7 of 8 | Disclosure, Badge, Note line, Button | `0.9-39` to `0.9-41`, `0.9-43` to `0.9-49`, `0.9-51`, `0.9-52`, `D366-19`, `G149` |
| `#h2-who` | all | Section head, Icon | `0.9-53` to `0.9-65` |
| `#h2-ask` | all | Section head, Icon, Acts row, Button | `0.9-66`, `0.9-67`, `0.9-91` |
| Acts row, `.acts` | all | Acts row, Button | `0.9-73`, `G55`, `G71`, `G73` |
| Status notice, `.notice` | `legal-changed.html`, `legal-superseded.html?account`, `legal-unpublished.html?account` | Status notice, Icon, Button, Note line | `0.9-8` to `0.9-13`, `0.9-42`, `0.9-67`, `0.9-86` to `0.9-91` |

### 0.10 Support and contact, 13 states

Page `design/support.html`. In search: yes, so its node has a full SEO block. Address: `ia/docs/pages/seo.md`, row `0.10`.

| Zone | On which states | Components | Texts |
|---|---|---|---|
| `.sup-head` | all | Breadcrumb, Page title | `0.10-42`, `0.10-43`, `0.10-104`, `D358-7`, `G74`, `G84`, `G85` |
| `.sup` | 10 of 13 | Section head, Icon, Disclosure, Text link, Field, Popover menu, Text field, Text area, Acts row, Button, Note line, Figure group, Figure, Copyable value, Status notice, Key-value line | `0.10-3` to `0.10-14`, `0.10-16` to `0.10-18`, `0.10-20` to `0.10-22`, `0.10-24` to `0.10-27`, `0.10-29` to `0.10-31`, `0.10-33` to `0.10-35`, `0.10-37` to `0.10-39`, `0.10-41`, `0.10-53`, `0.10-55`, `0.10-57` to `0.10-63`, `0.10-66`, `0.10-68` to `0.10-77`, `0.10-81` to `0.10-103`, `0.10-105`, `0.10-106`, `5.9-109`, `D327-9`, `D358-9`, `G1`, `G20`, `G21`, `G34`, `G71`, `G72`, `G87` to `G89`, `G138` |
| `.sup-form` | `support-appeal.html?account`, `support-appeal.html?d=region`, `support-appeal.html?d=other` | Field, Text field, Text link, Text area, File picker, Button, Acts row, Note line | `0.10-44` to `0.10-56`, `0.10-107`, `0.10-108`, `D358-5`, `D358-6`, `G164` |
| Status notice, `.notice` | `support-nodispute.html`, `support-notfound.html` | Status notice, Icon | `0.10-64`, `0.10-65`, `0.10-78` to `0.10-80` |

## Which rung is which rarity

The class ends in the rung: `--r1` the rarest, `--r7` the commonest. The names are read from `design/system/js/samples.js`, the colours are the roles `--bg-rarity-*`.

| Rung | Name |
|---|---|
| `--r1` | Extraordinary |
| `--r2` | Covert |
| `--r3` | Classified |
| `--r4` | Restricted |
| `--r5` | Mil-Spec |
| `--r6` | no name in the product: no sample skin stands on it |
| `--r7` | Consumer Grade |

## Texts that wait for an act

388 of the 1463 texts in use were not met when the pages opened: they come after a press or in a state that no address opens. When each comes is in `handoff/docs/behaviour.md`; a text removed from the product is not counted.

`0.10-15`, `0.10-19`, `0.10-23`, `0.10-28`, `0.10-32`, `0.10-36`, `0.10-40`, `0.10-67`, `0.10-109` to `0.10-111`, `0.3-13`, `0.3-14`, `0.4-24`, `0.4-26` to `0.4-29`, `0.4-31`, `0.4-33`, `0.4-35`, `0.4-37`, `0.4-41`, `0.4-58`, `0.9-27`, `0.9-37`, `0.9-50`, `0.9-68`, `0.9-79`, `0.9-85`, `1.0-6`, `1.0-8`, `1.0-15`, `1.0-24`, `1.0-25`, `1.0-34`, `1.0-38`, `1.0-40`, `1.0-47`, `1.2-10` to `1.2-12`, `1.2-44`, `1.2-58`, `2.1-1`, `2.1-4`, `2.4-23`, `3.1-10`, `3.1-11`, `3.1-16`, `3.1-18`, `3.1-20`, `3.1-22`, `3.1-23`, `3.1-28`, `3.1-30`, `3.1-57`, `3.3-5`, `3.3-6`, `3.3-9` to `3.3-12`, `3.3-17`, `3.3-19`, `3.3-20`, `3.3-23`, `3.3-24`, `3.3-26` to `3.3-34`, `3.3-36`, `3.3-41`, `3.3-42`, `3.3-45` to `3.3-49`, `3.3-52` to `3.3-69`, `3.3-71` to `3.3-73`, `4.1-10`, `4.1-14`, `4.1-15`, `4.1-30`, `4.1-46`, `4.1-51`, `4.1-52`, `4.1-54`, `4.1-58`, `4.1-65`, `4.1-79`, `4.1-81`, `4.1-82`, `4.1-85`, `4.1-96`, `4.1-99`, `4.1-101`, `4.1-103`, `4.1-105` to `4.1-111`, `5.1-3`, `5.1-4`, `5.1-6`, `5.1-18`, `5.1-20` to `5.1-23`, `5.1-30` to `5.1-33`, `5.1-41`, `5.1-43`, `5.1-44`, `5.1-57`, `5.10-18`, `5.10-22`, `5.10-23`, `5.10-25` to `5.10-28`, `5.10-33`, `5.10-38`, `5.11-27`, `5.11-29`, `5.11-53`, `5.11-63`, `5.3-4` to `5.3-9`, `5.3-12`, `5.3-13`, `5.3-18`, `5.3-19`, `5.3-21`, `5.3-24`, `5.3-26`, `5.3-28` to `5.3-30`, `5.3-34`, `5.3-35`, `5.3-44`, `5.3-46`, `5.3-48`, `5.3-49`, `5.3-51`, `5.3-54` to `5.3-56`, `5.3-68`, `5.3-70`, `5.3-71`, `5.3-73` to `5.3-75`, `5.3-78` to `5.3-80`, `5.3-82`, `5.3-88`, `5.3-91` to `5.3-93`, `5.3-99`, `5.3-101`, `5.3-103` to `5.3-105`, `5.3-109`, `5.3-110`, `5.3-112`, `5.3-116`, `5.3-117`, `5.3-126`, `5.3-129`, `5.3-130`, `5.9-24`, `5.9-26`, `5.9-27`, `5.9-34`, `5.9-37`, `5.9-42`, `5.9-43`, `5.9-45`, `5.9-49`, `5.9-50`, `5.9-60`, `5.9-69`, `5.9-96`, `5.9-98`, `5.9-100`, `5.9-105`, `5.9-111` to `5.9-113`, `6.1-24`, `6.1-25`, `6.1-30`, `6.1-55`, `6.1-59`, `6.1-60`, `7.1-5`, `7.1-7`, `7.1-11`, `7.1-13`, `7.1-29`, `7.1-35`, `D327-1` to `D327-3`, `D327-5` to `D327-8`, `D327-10`, `D327-11`, `D329-1`, `D329-4`, `D329-6` to `D329-11`, `D329-14`, `D342-1` to `D342-3`, `D343-1`, `D343-3`, `D343-4`, `D343-6` to `D343-9`, `D344-3` to `D344-5`, `D344-7`, `D344-8`, `D344-11`, `D344-12`, `D345-1` to `D345-5`, `D345-7`, `D348-3`, `D348-6`, `D348-7`, `D350-1`, `D350-6`, `D350-9`, `D354-1` to `D354-10`, `D354-14` to `D354-17`, `D357-1` to `D357-7`, `D358-2`, `D358-3`, `D358-8`, `D361-1` to `D361-3`, `D362-2`, `D364-1` to `D364-7`, `D364-9` to `D364-11`, `D366-1`, `D366-6`, `D366-7`, `D366-9`, `D366-12`, `D366-13`, `D366-16`, `D366-17`, `D366-20`, `D366-21`, `G2`, `G4` to `G7`, `G11` to `G17`, `G29`, `G30`, `G46`, `G47`, `G51`, `G52`, `G54`, `G60`, `G77`, `G80`, `G82`, `G86`, `G95`, `G98` to `G100`, `G103`, `G107`, `G108`, `G128`, `G130`, `G132`, `G134`, `G140`, `G144`, `G146`, `G148`, `G152`, `G155`, `G157`, `G166` to `G169`, `G171`, `G174`, `G175`.

## What a component reads

Colour comes through a role; geometry, type and motion are read as primitives. The last rows are not components: the page itself and the screens' own blocks.

| Component | File in design/system | Stands on | Roles and its own tokens | Primitives |
|---|---|---|---|---|
| Avatar | `components/avatar.css` | every screen | `--depth-avatar`, `--avatar-bg-bot`, `--line-ring-soft`, `--bg-veil`, `--text-hi` | `--size-avatar-m`, `--color-raised`, `--shadow-avatar`, `--size-avatar-s`, `--shadow-avatar-s` |
| Badge | `components/badge.css` | every screen | `--badge-bg-bonus`, `--bg-tile`, `--line-edge`, `--text-body`, `--bg-act`, `--text-on-plate`, `--bg-match`, `--text-on-accent`, `--bg-error`, `--text-on-error` | `--size-badge`, `--size-badge-pad`, `--radius-s`, `--color-badge-ink`, `--size-badge-text`, `--tracking-caps`, `--space-5`, `--space-2`, `--size-chip` |
| Button | `components/button.css` | every screen | `--text-hi`, `--bg-act`, `--bg-act-stripes`, `--text-on-plate`, `--button-ghost-bg`, `--line-act`, `--bg-tile`, `--line-edge`, `--text-body`, `--button-close-bg`, `--line-control`, `--bg-lit`, `--line-lit`, `--button-primary-bg-hover`, `--depth-act-glow`, `--button-ghost-bg-hover`, `--button-ghost-depth-hover`, `--text-error`, `--bg-hover`, `--line-edge-lit`, `--bg-active`, `--button-depth-active`, `--line-focus`, `--button-bg-disabled`, `--text-meta`, `--text-money-on-plate` | `--space-2`, `--size-button-m`, `--size-button-m-pad`, `--radius-button`, `--size-xs`, `--tracking-caps`, `--size-button-l`, `--size-button-l-pad`, `--size-text`, `--size-button-s`, `--size-button-s-pad`, `--size-chip`, `--size-tap`, `--gradient-button-sheen`, `--dur-fast`, `--ease-standard`, `--dur-slow`, `--ease-enter`, `--size-edge`, `--size-tile`, `--radius-tile`, `--size-tile-icon`, `--size-close`, `--radius-s`, `--radius-xs`, `--space-2-5`, `--space-1`, `--size-unit`, `--size-label`, `--tracking-link`, `--space-3-5`, `--space-4-25`, `--space-1-5`, `--space-3`, `--color-price-chip`, `--size-lead`, `--gradient-button-sweep` |
| Checkbox | `components/checkbox.css` | Sign in, Deposit, My items; in a layer: all but Sign in, Deposit, My items | `--text-body`, `--bg-tile`, `--line-control`, `--line-act`, `--bg-act`, `--text-on-plate`, `--line-focus` | `--space-3`, `--size-label`, `--size-tap`, `--size-check`, `--radius-xs`, `--size-hairline`, `--dur-fast`, `--ease-standard`, `--size-edge` |
| Disclosure | `components/disclosure.css` | Home, Provably fair, Deposit, Withdrawal, Cookie consent, Legal and policy, Support and contact; in a layer: Case catalogue, Responsible play, Sign in, Case screen, My items, Profile, Settings, Public profile, History, Public result, System pages, Geo gate | `--bg-row`, `--line-edge`, `--text-hi`, `--bg-well`, `--text-body`, `--line-edge-lit`, `--text-link`, `--line-focus`, `--line-pink-fade` | `--radius-card`, `--dur-fast`, `--ease-standard`, `--space-4`, `--size-row`, `--space-3`, `--space-5`, `--size-lead`, `--size-edge`, `--size-hairline`, `--size-check`, `--size-mark`, `--radius-s`, `--size-text`, `--dur-base`, `--ease-enter` |
| Favourite toggle | `components/favourite-toggle.css` | Home, Case catalogue, Sign in, Case screen, Deposit, Cookie consent, Geo gate | `--bg-veil`, `--line-edge`, `--text-hi`, `--bg-tile-veil`, `--text-link`, `--line-lit`, `--line-focus` | `--space-1`, `--size-button-m`, `--space-2`, `--radius-s`, `--size-label`, `--dur-fast`, `--ease-standard`, `--size-title`, `--size-tap`, `--radius-button`, `--size-hairline`, `--size-edge`, `--icon-heart`, `--space-hair` |
| Figure | `components/figure.css` | every screen | `--text-meta`, `--text-hi`, `--text-money`, `--text-body`, `--text-link`, `--line-focus` | `--space-1`, `--size-chip`, `--space-2`, `--size-label`, `--size-unit`, `--size-m`, `--size-title`, `--space-hair`, `--space-1-5`, `--size-head-l`, `--size-stat`, `--size-xl`, `--shadow-fig-stat`, `--tracking-wide`, `--size-edge`, `--radius-xs` |
| File picker | `components/file-picker.css` | Support and contact | `--bg-tile`, `--line-field`, `--text-body`, `--text-hi`, `--button-ghost-bg-hover`, `--line-lit`, `--line-error` | `--space-2`, `--size-tap`, `--space-1`, `--space-3`, `--radius-button`, `--dur-fast`, `--ease-standard`, `--size-label`, `--size-edge` |
| Icon | `components/icon.css` | every screen | `--bg-lit`, `--accent-cool`, `--accent-gold`, `--bg-mark-on-plate`, `--text-on-plate`, `--bg-match` | `--icon-box`, `--icon-battle`, `--icon-target`, `--icon-arrow-up`, `--icon-users`, `--icon-pulse`, `--icon-star`, `--icon-home`, `--icon-user`, `--icon-history`, `--icon-send`, `--icon-mail`, `--icon-settings`, `--icon-shield`, `--icon-out`, `--icon-like`, `--icon-cup`, `--icon-sound`, `--icon-mute`, `--icon-gift`, `--icon-dollar`, `--icon-swap`, `--icon-diamond`, `--icon-pistol`, `--icon-heart`, `--icon-bolt`, `--icon-question`, `--icon-steam`, `--icon-percent`, `--icon-share`, `--icon-search`, `--icon-filter`, `--icon-google`, `--icon-discord`, `--icon-x`, `--icon-facebook`, `--icon-youtube`, `--icon-instagram`, `--icon-tiktok`, `--icon-telegram`, `--color-rail-icon-red`, `--color-rail-icon-cyan`, `--motion-rail-icon`, `--motion-ease-rail-icon`, `--space-hair` |
| Key-value line | `components/key-value-line.css` | Provably fair, Responsible play, Sign in, Case screen, Deposit, My items, Withdrawal, Public profile, History, Public result, Geo gate, Support and contact; in a layer: Home, Case catalogue, Profile, Settings, System pages, Cookie consent, Legal and policy | `--text-meta`, `--text-hi`, `--text-money`, `--line-soft`, `--text-body`, `--text-meta-on-plate`, `--text-on-plate`, `--text-money-on-plate`, `--text-body-on-plate` | `--space-3`, `--size-chip`, `--size-unit`, `--tracking-label`, `--space-2`, `--size-hairline`, `--size-label`, `--size-tap`, `--size-edge`, `--space-1` |
| Logo | `components/logo.css` | every screen | `--text-hi` | `--space-2`, `--size-tile` |
| Media slot | `components/media-slot.css` | all but Responsible play, System pages | `--bg-menu`, `--depth-skin-drop`, `--media-case-glow` | `--radius-card`, `--shape-case-rim` |
| Note line | `components/note-line.css` | all but Home, Cookie consent; in a layer: Home, Cookie consent | `--text-meta`, `--text-body`, `--text-base`, `--text-hi`, `--text-fail`, `--bg-error`, `--text-on-plate` | `--size-measure`, `--size-chip`, `--size-label`, `--size-text`, `--size-refuse-mark`, `--space-2`, `--size-hairline` |
| Prose | `components/prose.css` | Case catalogue, Responsible play | `--text-lead`, `--text-hi`, `--text-link` | `--size-measure`, `--size-lead`, `--space-4`, `--size-text` |
| Radio | `components/radio.css` | Deposit, Withdrawal; in a layer: all but Deposit, Withdrawal | `--text-body`, `--bg-tile`, `--line-control`, `--line-act`, `--bg-act`, `--line-focus` | `--space-3`, `--size-label`, `--size-check`, `--size-hairline`, `--dur-fast`, `--ease-standard`, `--size-edge` |
| Range | `components/range.css` | Withdrawal; in a layer: Case catalogue | `--bg-act`, `--bg-tile`, `--line-edge`, `--bg-act-stripes`, `--range-thumb-line`, `--depth-act-glow`, `--line-focus` | `--size-check`, `--size-tap`, `--space-2`, `--radius-pill`, `--size-edge`, `--dur-fast`, `--ease-standard`, `--space-1`, `--radius-xs` |
| Segmented control | `components/segmented-control.css` | Sign in, Case screen, Deposit, My items, Withdrawal, Geo gate; in a layer: Home, Provably fair, Case catalogue, Responsible play, Profile, Settings, Public profile, History, Public result, System pages, Cookie consent, Legal and policy, Support and contact | `--bg-tile-veil`, `--line-edge`, `--text-hi`, `--bg-act-stripes`, `--bg-act`, `--depth-act-glow`, `--text-on-plate`, `--bg-hover`, `--line-edge-lit`, `--bg-active`, `--line-focus` | `--space-2`, `--size-tap`, `--space-3`, `--radius-button`, `--size-s`, `--dur-fast`, `--ease-standard`, `--size-button-s`, `--size-button-s-pad`, `--size-chip`, `--tracking-link`, `--size-edge`, `--space-hair` |
| Status steps | `components/status-steps.css` | Deposit, Withdrawal | `--text-meta`, `--line-panel`, `--bg-match`, `--bg-lit`, `--steps-halo-now`, `--text-hi` | `--space-3`, `--size-check`, `--space-1`, `--size-label`, `--size-edge`, `--size-chip` |
| Switch | `components/switch.css` | Settings | `--text-body`, `--bg-tile`, `--switch-line`, `--switch-thumb`, `--bg-act`, `--bg-mark-on-plate`, `--line-focus` | `--space-3`, `--size-label`, `--size-switch-w`, `--size-switch-h`, `--radius-pill`, `--size-edge`, `--dur-fast`, `--ease-standard`, `--space-1` |
| Tabs | `components/tabs.css` | My items, Profile, Settings, Public profile, History; in a layer: Withdrawal | `--line-soft`, `--text-body`, `--text-hi`, `--bg-lit`, `--bg-plate`, `--line-edge`, `--depth-shell`, `--text-link`, `--bg-hover`, `--bg-active`, `--line-focus` | `--space-1`, `--size-hairline`, `--space-2`, `--size-tap`, `--space-4`, `--size-label`, `--size-edge`, `--dur-fast`, `--ease-standard`, `--size-badge`, `--radius-l`, `--space-5`, `--size-m`, `--size-s`, `--size-l`, `--radius-xs` |
| Text area | `components/text-area.css` | Provably fair, Settings, Support and contact | `--bg-tile`, `--line-field`, `--text-hi`, `--text-meta`, `--line-lit`, `--line-error` | `--size-button-m`, `--space-3`, `--radius-button`, `--size-label`, `--dur-fast`, `--ease-standard`, `--size-field`, `--size-edge`, `--size-text` |
| Text field | `components/text-field.css` | Provably fair, Responsible play, Deposit, Settings, Support and contact; in a layer: Home, Case catalogue, Sign in, Case screen, My items, Withdrawal, Profile, Public profile, History, Public result, System pages, Cookie consent, Geo gate, Legal and policy | `--bg-tile`, `--line-field`, `--text-hi`, `--text-meta`, `--bg-menu`, `--text-body`, `--line-lit`, `--line-error` | `--size-field`, `--space-3`, `--radius-button`, `--size-label`, `--dur-fast`, `--ease-standard`, `--size-button-l`, `--size-text`, `--size-edge`, `--size-chip` |
| Text link | `components/text-link.css` | every screen | `--text-link`, `--text-hi`, `--line-focus`, `--text-body`, `--text-on-plate` | `--tracking-link`, `--dur-fast`, `--ease-standard`, `--size-edge`, `--radius-xs`, `--size-xs`, `--space-1`, `--shape-arrow`, `--size-tap`, `--space-5`, `--size-text`, `--space-3` |
| Rare mark | `components/rare-mark.css` | all but Responsible play, System pages | `--bg-mark-on-plate` | `--shape-ring-mask` |
| Breadcrumb | `components/breadcrumb.css` | Provably fair, Case catalogue, Responsible play, Sign in, Case screen, Deposit, My items, Profile, Settings, Public profile, History, Geo gate, Legal and policy, Support and contact | `--text-base`, `--text-body`, `--text-hi`, `--text-base-on-plate`, `--text-body-on-plate`, `--text-on-plate`, `--line-focus` | `--size-chip`, `--tracking-caps`, `--space-1-5`, `--dur-fast`, `--ease-standard`, `--size-tap`, `--size-edge`, `--radius-xs`, `--size-text` |
| Hero | `components/hero.css` | Home, Cookie consent | `--text-hi`, `--text-meta`, `--text-on-plate`, `--bg-sweep`, `--bg-mark-on-plate`, `--text-body-on-plate`, `--hero-trust-depth-hover`, `--line-focus` | `--space-3`, `--tracking-title`, `--size-xs`, `--space-4`, `--space-5`, `--space-2-5`, `--space-2`, `--radius-card`, `--gradient-trust`, `--color-trust-plate`, `--shadow-trust`, `--size-text`, `--dur-fast`, `--ease-standard`, `--size-hairline`, `--gradient-trust-edge`, `--motion-trust-sweep`, `--space-thin`, `--radius-xs`, `--color-trustpilot`, `--color-trust-off`, `--dur-base`, `--ease-enter`, `--motion-stagger`, `--size-head-l`, `--tracking-score`, `--color-trust-rule`, `--size-chip`, `--size-edge` |
| Popover menu | `components/popover-menu.css` | every screen | `--bg-hover`, `--line-act`, `--line-focus`, `--bg-tile`, `--line-edge`, `--text-body`, `--text-meta`, `--line-panel`, `--bg-menu`, `--text-base`, `--bg-lit`, `--text-hi`, `--text-link`, `--line-field`, `--line-lit`, `--bg-layer`, `--depth-menu`, `--bg-handle`, `--bg-scrim-sheet` | `--dur-fast`, `--ease-standard`, `--size-hairline`, `--size-edge`, `--size-tap`, `--space-2`, `--size-tile`, `--space-4`, `--radius-tile`, `--size-label`, `--space-1-5`, `--space-1`, `--size-check`, `--radius-m`, `--shadow-panel`, `--size-xs`, `--dur-base`, `--ease-enter`, `--move-sm`, `--size-button-m`, `--radius-s`, `--size-chip`, `--space-3`, `--space-2-5`, `--size-field`, `--space-6`, `--radius-button`, `--space-hair`, `--radius-card`, `--size-tile-icon`, `--radius-l`, `--radius-xs`, `--move-md`, `--size-text`, `--space-5` |
| Acts row | `components/acts.css` | Withdrawal, Profile, Settings, Public profile, History, Public result, System pages, Legal and policy, Support and contact | none | `--space-2`, `--space-3`, `--size-tap` |
| Page title | `components/page-title.css` | Provably fair, Responsible play, Public profile, System pages, Legal and policy, Support and contact | `--text-hi`, `--text-on-plate` | `--size-page-title`, `--tracking-score` |
| Wear bar | `components/wear-bar.css` | Withdrawal | `--line-control`, `--text-hi`, `--bg-page` | `--space-1`, `--radius-pill`, `--space-hair`, `--space-3`, `--radius-xs`, `--size-edge` |
| Amount field | `components/amount-field.css` | Deposit; in a layer: all but Deposit | `--text-body` | `--space-2`, `--size-unit`, `--tracking-label` |
| Case tile | `components/case-tile.css` | Home, Case catalogue, Cookie consent | `--bg-lit`, `--bg-mode-cases`, `--text-base`, `--accent-cool`, `--bg-mode-battles`, `--accent-gold`, `--bg-case-gold`, `--bg-case-violet`, `--bg-mode-showdowns`, `--line-focus`, `--bg-act-stripes`, `--text-hi`, `--text-meta`, `--text-risk-low`, `--text-risk-mid`, `--text-risk-high`, `--text-risk-extreme`, `--text-risk-off`, `--bg-tile`, `--bg-price-plate`, `--text-money`, `--text-money-on-plate`, `--text-on-plate`, `--line-edge-lit`, `--line-lit`, `--text-body` | `--space-4`, `--space-2`, `--space-5`, `--radius-m`, `--size-text`, `--dur-fast`, `--gradient-case-violet`, `--color-rare-fire`, `--space-hair`, `--size-edge`, `--space-1`, `--space-2-5`, `--gradient-fade-up`, `--dur-base`, `--ease-enter`, `--space-3`, `--dur-slow`, `--motion-ease-pop`, `--ease-standard`, `--tracking-case-name`, `--size-check`, `--space-1-5`, `--radius-s`, `--size-hairline`, `--shadow-tip`, `--size-chip`, `--shape-tip-tail`, `--size-button-m`, `--space-3-5`, `--shadow-price-edge`, `--size-title`, `--size-tap`, `--size-xs`, `--size-label`, `--color-fav-plate`, `--motion-ease-bounce`, `--blur-bolt`, `--motion-stagger-bolt`, `--blur-bolt-strike`, `--space-thin`, `--size-unit`, `--radius-xs`, `--color-disabled`, `--size-l` |
| Category bar | `components/category-bar.css` | Case catalogue | `--bg-plate`, `--line-plate-edge`, `--text-body`, `--bg-page` | `--space-2`, `--radius-m`, `--size-unit`, `--tracking-label`, `--space-6`, `--size-tile-icon`, `--size-tap`, `--size-hairline`, `--space-3`, `--space-4` |
| Chosen method | `components/chosen-method.css` | Deposit; in a layer: all but Deposit | `--text-body`, `--text-hi` | `--space-3`, `--space-2-5`, `--space-1`, `--size-edge`, `--radius-xs`, `--size-unit`, `--tracking-label`, `--size-block-title`, `--space-6` |
| Copyable value | `components/copyable-value.css` | Provably fair, Sign in, Case screen, Deposit, My items, Withdrawal, History, Public result, System pages, Geo gate, Support and contact; in a layer: Home, Case catalogue, Responsible play, Profile, Settings, Public profile, Cookie consent, Legal and policy | `--text-body`, `--bg-tile-veil`, `--line-edge`, `--text-hi`, `--text-match`, `--bg-mark-on-plate`, `--text-on-accent`, `--text-body-on-plate`, `--copy-value-bg-on-plate`, `--line-edge-on-plate`, `--text-on-plate`, `--text-match-on-plate` | `--space-2`, `--size-unit`, `--tracking-label`, `--space-1`, `--radius-s`, `--font-mono`, `--size-chip`, `--space-4`, `--size-tap`, `--space-3`, `--radius-card` |
| Daily ladder | `components/daily-ladder.css` | Home, Case catalogue, Cookie consent | `--bg-daily-panel`, `--line-edge`, `--text-hi`, `--text-money-on-plate`, `--bg-stripes`, `--bg-mode-upgrade`, `--line-lit-top`, `--bg-mark-on-plate`, `--text-body`, `--bg-plate-veil`, `--line-edge-lit`, `--text-meta`, `--text-money`, `--text-time`, `--accent-cool`, `--bg-mode-battles`, `--bg-case-violet`, `--daily-hue-legend`, `--accent-gold`, `--bg-act-stripes`, `--text-on-plate`, `--line-focus`, `--daily-tier-lit-hover`, `--daily-tier-lift-hover`, `--daily-tier-lift-live-hover`, `--text-match-on-plate`, `--text-meta-on-plate` | `--size-head-l`, `--color-ticker-chip`, `--space-5-5`, `--radius-m`, `--font-family`, `--size-text`, `--gradient-daily-fade`, `--size-hairline`, `--size-xs`, `--space-4`, `--radius-card`, `--size-l`, `--icon-calendar`, `--size-measure`, `--space-2`, `--size-s`, `--space-2-5`, `--size-label`, `--size-button-l`, `--space-3`, `--radius-button`, `--space-1`, `--size-m`, `--size-chip`, `--size-title`, `--space-5`, `--space-3-5`, `--color-daily-silver`, `--gradient-daily-silver`, `--gradient-daily-guardian`, `--gradient-daily-legend`, `--gradient-daily-elite`, `--dur-fast`, `--ease-standard`, `--shadow-daily-name`, `--size-edge`, `--shadow-tile-lit-live`, `--shadow-daily-lift`, `--space-1-5`, `--shape-daily-rim`, `--shadow-daily-skin`, `--size-badge-pad`, `--radius-s`, `--color-daily-chip`, `--gradient-daily-fade-s`, `--size-unit`, `--size-tap` |
| Drop card | `components/drop-card.css` | Sign in, Case screen, Deposit, Geo gate | `--bg-rarity-1`, `--bg-rarity-2`, `--bg-rarity-3`, `--bg-rarity-4-lit`, `--bg-rarity-5-lit`, `--bg-rarity-6`, `--bg-rarity-7`, `--bg-mark-on-plate`, `--bg-ring-deep`, `--bg-card-deep`, `--line-edge`, `--depth-card`, `--text-base`, `--bg-track`, `--depth-skin-card`, `--text-body`, `--text-hi`, `--depth-card-hover` | `--shape-hex-fill`, `--shape-hex-inner`, `--size-ring-glow-near`, `--blur-ring-glow-near`, `--size-ring-glow-far`, `--blur-ring-glow-far`, `--size-ring-stroke`, `--size-hairline`, `--space-4`, `--space-3-5`, `--space-4-25`, `--radius-m`, `--size-text`, `--dur-fast`, `--ease-standard`, `--size-tier-bar-w`, `--size-tier-bar`, `--radius-xs`, `--blur-tier-bar`, `--space-1`, `--space-1-5`, `--size-m`, `--size-card-art`, `--space-2-5`, `--space-2`, `--dur-slow`, `--motion-ease-pop`, `--size-unit`, `--tracking-label`, `--size-edge`, `--size-tap`, `--size-xs`, `--tracking-snug`, `--size-lift`, `--blur-card-hover`, `--space-3`, `--size-label`, `--size-chip`, `--size-title` |
| Empty state | `components/empty-state.css` | Case catalogue, My items, Withdrawal, Profile, Public profile, History, Public result | `--bg-row`, `--line-edge`, `--depth-card`, `--bg-stripes`, `--bg-mode-cases`, `--text-on-plate`, `--text-hi`, `--text-body`, `--text-money` | `--space-4`, `--space-5`, `--radius-m`, `--size-tap`, `--radius-card`, `--size-tile-icon`, `--space-2`, `--size-text`, `--size-measure`, `--size-label`, `--space-1`, `--space-3`, `--size-l` |
| Event banner | `components/event-banner.css` | Home, Cookie consent | `--text-base-on-plate`, `--bg-scrim`, `--banner-edge`, `--text-on-plate`, `--text-body-on-plate` | `--size-unit`, `--color-banner`, `--size-text`, `--gradient-banner-shade`, `--gradient-banner-foot`, `--filter-banner-plate`, `--motion-drift`, `--motion-banner-lean`, `--motion-ease-settle`, `--gradient-banner-snow-near`, `--motion-banner-pulse`, `--motion-banner-snow-near`, `--motion-banner-fade`, `--gradient-banner-art-mask`, `--gradient-banner-snow-far`, `--motion-sway`, `--motion-banner-snow-far`, `--gradient-banner-hero-mask`, `--motion-snow`, `--space-5-5`, `--space-5`, `--size-content`, `--shadow-banner-title`, `--space-2`, `--space-2-5`, `--radius-card`, `--shadow-banner-clock`, `--blur-banner-clock`, `--radius-s`, `--color-banner-cell`, `--size-head-l`, `--space-1`, `--tracking-label`, `--size-hairline`, `--color-banner-rule`, `--size-xs`, `--gradient-banner-sweep`, `--motion-banner-sweep`, `--motion-banner-sweep-fast`, `--motion-banner-pulse-fast`, `--filter-banner-flare`, `--size-banner`, `--space-4`, `--gradient-banner-shade-narrow`, `--gradient-banner-foot-narrow`, `--gradient-banner-hero-mask-narrow`, `--space-3`, `--size-button-l`, `--space-1-5`, `--color-banner-clock-narrow`, `--space-thin`, `--size-m`, `--space-hair`, `--tracking-banner-unit-narrow`, `--gradient-banner-story-mask-narrow`, `--filter-banner-flare-still` |
| Feed tile | `components/feed-tile.css` | all but Responsible play, System pages | `--bg-rarity-6`, `--bg-feed-plate`, `--text-base`, `--bg-rarity-1`, `--bg-rarity-2`, `--bg-rarity-3`, `--bg-rarity-4`, `--bg-rarity-5`, `--bg-rarity-7`, `--text-hi`, `--bg-mark-on-plate`, `--feed-tile-ring-mid`, `--feed-tile-ring-foot`, `--line-focus`, `--accent-gold`, `--text-on-plate`, `--text-base-on-plate`, `--text-meta-on-plate`, `--line-focus-on-plate`, `--line-focus-on-plate-pair`, `--bg-lit` | `--size-drop-v4`, `--radius-s`, `--shadow-feed-tile`, `--font-family`, `--size-text`, `--radius-xs`, `--blur-tier-bar`, `--size-hairline`, `--radius-m`, `--shape-hex-fill`, `--shape-hex-inner`, `--shape-feed-ring`, `--size-edge`, `--shadow-feed-skin`, `--dur-slow`, `--motion-ease-pop`, `--shadow-feed-text`, `--tracking-feed-sub`, `--color-text-hi`, `--space-2`, `--gradient-feed-back`, `--ease-standard`, `--dur-base`, `--ease-enter`, `--space-1-5`, `--size-chip`, `--size-xs`, `--tracking-caps`, `--tracking-label`, `--color-rare-volt-light`, `--color-rare-zap`, `--color-rare-orbit-light`, `--color-rare-orbit-deep`, `--color-rare-plasma-light`, `--shadow-rare-volt`, `--shadow-rare-orbit`, `--shadow-rare-plasma-glow`, `--filter-rare-skin`, `--color-rare-chance`, `--color-crown-light`, `--color-crown-deep`, `--icon-crown`, `--space-1-75` |
| Filter chip | `components/filter-chip.css` | Case catalogue | `--bg-tile-veil`, `--line-edge`, `--text-hi`, `--text-body` | `--space-1`, `--size-button-s`, `--space-3`, `--radius-card`, `--size-chip` |
| Item card | `components/item-card.css` | My items, Public profile, History | `--bg-rarity-5`, `--item-card-wash`, `--bg-card`, `--line-edge`, `--depth-card`, `--line-lit`, `--text-body`, `--bg-tile`, `--text-hi`, `--line-focus`, `--line-soft`, `--text-meta`, `--text-sending`, `--line-panel`, `--bg-page`, `--depth-skin-drop`, `--bg-veil` | `--space-1`, `--space-4`, `--space-3`, `--radius-m`, `--size-edge`, `--dur-fast`, `--ease-standard`, `--size-tap`, `--size-hairline`, `--radius-xs`, `--space-2`, `--size-button-s`, `--size-check`, `--radius-s`, `--size-unit`, `--tracking-label`, `--size-drop-v4`, `--shape-hex-fill`, `--shape-hex-inner`, `--dur-slow`, `--motion-ease-pop`, `--size-text`, `--size-chip`, `--blur-mode`, `--size-card-art-s`, `--space-1-5`, `--space-5` |
| Mode card | `components/mode-card.css` | Home, Cookie consent | `--depth-mode-card`, `--text-base-on-plate`, `--bg-mode-cases-card`, `--bg-mode-battles`, `--bg-mode-showdowns`, `--bg-mode-upgrade`, `--depth-mode-art`, `--text-on-plate` | `--space-4`, `--radius-card`, `--gradient-mode-foot`, `--font-family`, `--size-text`, `--dur-fast`, `--ease-standard`, `--motion-mode-burst`, `--motion-mode-float`, `--dur-slow`, `--motion-ease-pop`, `--shadow-mode-art-warm`, `--shadow-mode-knife`, `--space-2`, `--space-3`, `--color-mode-scrim`, `--blur-mode-scrim`, `--size-l`, `--tracking-mode-name`, `--shadow-mode-name`, `--space-1-5`, `--size-chip`, `--shadow-mode-line`, `--size-button-m`, `--size-button-s-pad`, `--radius-button`, `--color-mode-later`, `--shadow-mode-later`, `--blur-mode-later`, `--size-unit`, `--size-xs`, `--tracking-tight`, `--space-1`, `--motion-mode-strike`, `--size-title` |
| Outcome card | `components/outcome-card.css` | Case screen | `--bg-rarity-1`, `--bg-rarity-2`, `--bg-rarity-3`, `--bg-rarity-4-lit`, `--bg-rarity-5-lit`, `--bg-rarity-6`, `--bg-rarity-7`, `--text-base`, `--bg-card-deep`, `--line-edge`, `--outcome-card-depth`, `--bg-foil`, `--text-hi`, `--bg-ring-deep`, `--text-body`, `--depth-skin-prize`, `--outcome-tab-edge`, `--text-body-on-plate`, `--outcome-tab-up-ink` | `--space-2`, `--size-text`, `--space-1`, `--space-2-5`, `--space-4`, `--space-4-25`, `--radius-m`, `--blur-outcome`, `--size-tier-bar-w`, `--size-tier-bar`, `--radius-xs`, `--blur-tier-bar`, `--size-hairline`, `--shape-hex-fill`, `--shape-hex-inner`, `--size-ring-glow-near`, `--blur-ring-glow-near`, `--size-ring-glow-far`, `--blur-ring-glow-far`, `--size-ring-stroke`, `--size-unit`, `--tracking-label`, `--size-s`, `--size-chip`, `--space-1-75`, `--space-5`, `--space-1-5`, `--radius-card`, `--color-tab`, `--tracking-link`, `--color-up-tab`, `--shadow-up-tab`, `--size-edge`, `--size-stat`, `--space-3`, `--size-xs`, `--size-card-art-s` |
| Account menu | `components/account-menu.css` | every screen | `--bg-veil`, `--line-edge`, `--text-hi`, `--line-focus`, `--bg-hover`, `--line-act`, `--line-lit`, `--text-body`, `--bg-layer`, `--depth-menu`, `--text-base`, `--bg-wash`, `--bg-act-stripes`, `--bg-lit`, `--text-on-plate`, `--bg-match-wash`, `--text-match`, `--bg-fail-wash`, `--text-fail`, `--bg-tile`, `--bg-mode-cases`, `--line-lit-top-soft`, `--bg-stripes-m`, `--bg-mode-battles`, `--text-meta`, `--text-error`, `--bg-error-wash`, `--bg-handle`, `--bg-scrim-sheet` | `--space-2`, `--size-hairline`, `--size-button-m`, `--space-3`, `--space-1-75`, `--radius-card`, `--size-text`, `--dur-fast`, `--ease-standard`, `--size-edge`, `--size-label`, `--space-1`, `--dur-base`, `--space-2-5`, `--radius-m`, `--ease-enter`, `--space-3-5`, `--size-lead`, `--radius-s`, `--size-chip`, `--tracking-link`, `--size-unit`, `--tracking-snug`, `--radius-xs`, `--size-title`, `--size-s`, `--tracking-tile`, `--space-5`, `--space-4`, `--radius-l` |
| Recent drop card | `components/recent-drop-card.css` | Sign in, Case screen, Deposit, Geo gate | `--bg-rarity-1`, `--bg-rarity-2`, `--bg-rarity-3`, `--bg-rarity-4-lit`, `--bg-rarity-5-lit`, `--bg-rarity-6`, `--bg-rarity-7`, `--bg-mark-on-plate`, `--bg-ring-deep`, `--bg-card-deep`, `--line-edge`, `--depth-card`, `--text-hi`, `--line-focus`, `--depth-skin-card`, `--text-body`, `--depth-card-hover` | `--shape-hex-fill`, `--shape-hex-inner`, `--size-ring-glow-near`, `--blur-ring-glow-near`, `--size-ring-glow-far`, `--blur-ring-glow-far`, `--size-ring-stroke`, `--size-hairline`, `--space-4`, `--space-3`, `--space-4-25`, `--radius-m`, `--size-text`, `--dur-fast`, `--ease-standard`, `--size-tier-bar-w`, `--size-tier-bar`, `--radius-xs`, `--blur-tier-bar`, `--size-edge`, `--space-1-5`, `--size-m`, `--size-title`, `--size-card-art`, `--space-2-5`, `--space-2`, `--dur-slow`, `--motion-ease-pop`, `--size-unit`, `--tracking-label`, `--space-1`, `--space-3-5`, `--blur-winner-ring`, `--size-s`, `--size-lift`, `--blur-card-hover`, `--size-label`, `--size-card-art-s` |
| Section head | `components/section-head.css` | all but Public result, System pages; in a layer: Public result, System pages | `--bg-mode-cases`, `--bg-lit`, `--bg-mode-upgrade`, `--bg-mode-battles`, `--bg-mode-showdowns`, `--text-hi`, `--bg-stripes`, `--line-lit-top`, `--text-on-plate`, `--text-meta` | `--space-4`, `--color-head-upgrade`, `--color-head-battles`, `--color-head-showdowns`, `--space-3-5`, `--size-title`, `--size-head-l`, `--size-tile`, `--radius-tile`, `--size-tile-icon`, `--size-measure`, `--space-2`, `--size-text`, `--radius-s`, `--space-1`, `--size-edge` |
| Withdraw item | `components/withdraw-item.css` | Withdrawal | `--bg-rarity-5`, `--bg-card`, `--line-edge`, `--depth-card`, `--text-hi`, `--bg-page`, `--depth-skin-drop`, `--text-body`, `--line-soft` | `--size-drop-v4`, `--space-2`, `--space-4`, `--radius-m`, `--size-tap`, `--size-edge`, `--size-hairline`, `--radius-xs`, `--space-3`, `--shape-hex-fill`, `--shape-hex-inner`, `--space-1`, `--size-unit`, `--tracking-label`, `--size-text`, `--size-chip`, `--space-7`, `--space-5` |
| Money strip | `components/money-strip.css` | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate | `--text-on-plate`, `--line-focus-on-plate`, `--line-focus-on-plate-pair`, `--bg-spend-strip`, `--line-lit-top`, `--depth-plate-deep`, `--bg-act-stripes`, `--bg-mark-on-plate`, `--text-link-on-plate`, `--depth-stub-text`, `--depth-figure-text`, `--text-money-on-plate`, `--text-on-plate-soft`, `--depth-case-lift`, `--depth-skin-lift`, `--bg-fair`, `--depth-fair`, `--bg-hash-well-on-plate`, `--line-edge-lit-on-plate`, `--text-match-on-plate`, `--money-strip-panel-bg-hover`, `--money-strip-card-filter-hover` | `--font-family`, `--size-text`, `--space-3`, `--size-edge`, `--space-thin`, `--font-mono`, `--size-chip`, `--tracking-link`, `--space-3-5`, `--space-1-5`, `--space-hair`, `--dur-fast`, `--motion-ease-pop`, `--size-hairline`, `--radius-card`, `--gradient-spend-stub`, `--size-title`, `--size-head-l`, `--ease-standard`, `--color-plate-rule`, `--size-unit`, `--tracking-caps`, `--space-2`, `--tracking-score`, `--size-xs`, `--size-label`, `--space-1`, `--size-tap`, `--dur-slow`, `--shape-case-rim`, `--shadow-word-text`, `--space-2-5`, `--radius-s`, `--shadow-card-drop`, `--filter-card-skin`, `--tracking-label`, `--tracking-snug`, `--color-plate-ticket`, `--color-ruler`, `--color-ruler-range`, `--shadow-ruler-mark`, `--space-5`, `--space-4`, `--size-l`, `--size-m`, `--size-measure` |
| Payment record | `components/payment-record.css` | Deposit | `--bg-plate`, `--line-plate-edge` | `--space-3`, `--space-5`, `--radius-m`, `--space-2`, `--space-4`, `--space-6` |
| Field | `components/field.css` | Provably fair, Responsible play, Sign in, Deposit, Withdrawal, Settings, Support and contact; in a layer: Home, Case catalogue, Case screen, My items, Profile, Public profile, History, Public result, System pages, Cookie consent, Geo gate, Legal and policy | `--text-body`, `--text-hi`, `--bg-row`, `--line-edge`, `--bg-tile`, `--line-error`, `--text-link`, `--line-focus` | `--space-2`, `--size-unit`, `--tracking-label`, `--size-chip`, `--size-field`, `--space-4`, `--size-text`, `--space-3`, `--space-1`, `--size-label`, `--size-row`, `--space-5`, `--radius-card`, `--size-tap`, `--space-2-5`, `--dur-fast`, `--ease-standard`, `--size-hairline`, `--color-pink-edge`, `--size-edge`, `--dur-base`, `--ease-enter`, `--radius-xs`, `--space-3-5`, `--size-s` |
| Account head | `components/account-head.css` | My items, Profile, Settings, Public profile, History | `--text-hi`, `--bg-stripes`, `--bg-mode-cases-card`, `--line-lit-top`, `--text-on-plate`, `--depth-figure-text`, `--bg-veil`, `--text-body`, `--line-edge`, `--line-soft`, `--text-money`, `--line-focus`, `--bg-rarity-5`, `--bg-card`, `--bg-rarity-4`, `--text-on-accent`, `--account-head-contact-bg`, `--depth-skin-prize`, `--bg-foil` | `--space-4`, `--space-6`, `--font-family`, `--size-text`, `--space-3`, `--space-5`, `--radius-l`, `--space-2`, `--space-1`, `--size-block-title`, `--space-1-5`, `--size-button-s`, `--space-2-5`, `--radius-s`, `--size-chip`, `--tracking-link`, `--size-hairline`, `--radius-card`, `--size-unit`, `--tracking-label`, `--space-thin`, `--size-edge`, `--dur-slow`, `--ease-standard`, `--tracking-score`, `--motion-mode-float` |
| Copy card | `components/copy-card.css` | Withdrawal | `--bg-rarity-5`, `--bg-card`, `--line-edge`, `--text-body`, `--depth-skin-drop`, `--text-hi`, `--text-money`, `--line-edge-lit`, `--line-lit`, `--line-focus` | `--space-2`, `--space-3`, `--radius-card`, `--size-chip`, `--dur-fast`, `--ease-standard`, `--size-tap`, `--space-1`, `--space-1-5`, `--size-m`, `--size-edge` |
| Share card | `components/share-card.css` | nowhere | `--bg-rarity-5`, `--text-body`, `--bg-page`, `--bg-card-deep`, `--text-hi`, `--depth-skin-prize` | `--tracking-label`, `--tracking-score`, `--shape-hex-fill`, `--shape-hex-inner` |
| Figure group | `components/figure-group.css` | Withdrawal, Profile, History, Public result, Support and contact | `--line-soft` | `--space-3`, `--space-1-5`, `--size-hairline`, `--size-chip`, `--space-4` |
| Bottom bar | `components/bottom-bar.css` | every screen | `--bottom-bar-edge`, `--bg-bar`, `--text-meta-on-plate`, `--text-on-plate`, `--text-link-on-plate`, `--line-focus-on-plate` | `--size-bar`, `--size-hairline`, `--font-family`, `--space-thin`, `--space-1`, `--space-2`, `--size-chip`, `--dur-fast`, `--ease-standard`, `--size-nav-mark`, `--size-edge`, `--radius-s` |
| Case grid | `components/case-grid.css` | Home, Case catalogue, Cookie consent | `--text-base` | `--size-text`, `--grid-gap`, `--space-4`, `--space-5` |
| Case stage | `components/case-stage.css` | Sign in, Case screen, Deposit, Geo gate | `--case-stage-tier-1`, `--bg-rarity-2`, `--bg-rarity-3`, `--bg-rarity-4-lit`, `--bg-rarity-5-lit`, `--bg-rarity-6`, `--case-stage-tier-7`, `--bg-act`, `--line-lit-on-plate`, `--case-stage-card-bg`, `--line-edge-on-plate`, `--depth-card`, `--text-base-on-plate`, `--text-money-on-plate`, `--bg-mark-on-plate`, `--bg-ring-deep`, `--depth-skin-card`, `--text-body-on-plate`, `--text-on-plate` | `--size-s`, `--size-unit`, `--space-2-5`, `--space-2`, `--gradient-stage-band`, `--motion-ease-unfold`, `--size-hairline`, `--gradient-stage-edge`, `--motion-ease-fold`, `--space-3`, `--space-1-5`, `--motion-ease-settle`, `--motion-ease-open`, `--space-3-5`, `--radius-card`, `--size-text`, `--size-tier-bar`, `--radius-xs`, `--blur-tier-bar`, `--shape-hex-fill`, `--shape-hex-inner`, `--shape-hex-glow`, `--size-ring-stroke`, `--tracking-label`, `--space-4`, `--color-pointer-deep`, `--size-edge`, `--space-1`, `--gradient-stage-cell`, `--shadow-case-stage`, `--space-1-75`, `--gradient-stage-bam`, `--shadow-stage-wave` |
| Commit block | `components/commit-block.css` | Sign in, Case screen, Deposit, Geo gate | `--text-base`, `--bg-plate`, `--line-plate-edge`, `--text-meta`, `--text-risk-low`, `--text-risk-mid`, `--text-risk-high`, `--text-risk-extreme`, `--text-body`, `--text-hi`, `--text-link`, `--line-focus` | `--space-2-5`, `--space-3-5`, `--size-text`, `--space-3`, `--space-4`, `--radius-m`, `--size-hairline`, `--space-2`, `--size-m`, `--space-1`, `--color-skull-off-plate`, `--size-xs`, `--space-hair`, `--size-measure`, `--size-tap`, `--space-4-25`, `--dur-fast`, `--ease-standard`, `--size-edge`, `--radius-xs`, `--space-thin` |
| Data table | `components/data-table.css` | Sign in, Case screen, Deposit, History, Geo gate | `--text-base`, `--text-body`, `--bg-card-deep`, `--data-table-row-edge`, `--text-money`, `--text-hi`, `--bg-rarity-5`, `--bg-error-wash`, `--line-error`, `--line-edge`, `--depth-card` | `--size-text`, `--size-label`, `--size-hairline`, `--space-3-5`, `--space-3`, `--space-2`, `--space-1`, `--size-unit`, `--tracking-label`, `--radius-m`, `--font-mono`, `--size-chip`, `--size-tap`, `--radius-xs`, `--shape-hex-inner`, `--font-family`, `--tracking-snug` |
| Footer | `components/footer.css` | every screen | `--text-base-on-plate`, `--footer-panel-bg`, `--text-on-plate`, `--line-edge-on-plate`, `--line-pink-fade`, `--text-body-on-plate`, `--text-meta-on-plate`, `--line-focus-on-plate`, `--bg-stripes`, `--bg-mode-cases`, `--line-lit-top`, `--bg-mode-upgrade`, `--bg-mode-showdowns`, `--footer-live-dot`, `--bg-mark-on-plate`, `--text-link-on-plate`, `--footer-note-bg`, `--bg-stripes-m`, `--footer-target-ring`, `--footer-pay-bg`, `--footer-pay-bg-hover`, `--line-lit-on-plate` | `--space-1-5`, `--size-tap`, `--size-xs`, `--space-3`, `--space-2`, `--font-family`, `--size-text`, `--radius-l`, `--shadow-footer-lift`, `--gradient-footer-light`, `--gradient-footer-band`, `--gradient-footer-fade`, `--space-hair`, `--space-4`, `--gradient-edge-blue`, `--space-3-5`, `--size-title`, `--size-chip`, `--size-edge`, `--space-1`, `--radius-card`, `--dur-fast`, `--ease-standard`, `--size-hairline`, `--size-lift`, `--space-6`, `--space-2-5`, `--space-5`, `--tracking-wide`, `--space-thin`, `--radius-xs`, `--radius-m`, `--shadow-footer-plate`, `--gradient-footer-fair`, `--shadow-footer-age`, `--color-footer-age`, `--size-s`, `--tracking-footer-age`, `--color-footer-pt`, `--tracking-title`, `--radius-tile`, `--color-footer-pay`, `--shadow-footer-pay`, `--space-4-25`, `--space-5-5`, `--tracking-snug`, `--radius-s`, `--size-tile`, `--size-button-m` |
| Header | `components/header.css` | every screen | `--bg-page`, `--text-base`, `--bg-layer`, `--depth-shell`, `--bg-veil`, `--line-edge`, `--text-meta`, `--line-focus`, `--bg-mark`, `--bg-toggle`, `--bg-burger-bars`, `--bg-toggle-hover` | `--space-3`, `--space-2`, `--size-tile`, `--space-3-5`, `--size-header`, `--space-5-5`, `--space-1-5`, `--font-family`, `--size-text`, `--radius-m`, `--gradient-header-light`, `--space-hair`, `--gradient-header-edge`, `--shadow-header-edge`, `--shadow-header-fall`, `--space-2-5`, `--size-button-m`, `--space-1-75`, `--radius-card`, `--size-chip`, `--space-thin`, `--dur-fast`, `--ease-standard`, `--size-edge`, `--radius-xs`, `--space-4`, `--space-1`, `--size-hairline`, `--radius-tile`, `--size-burger-w`, `--size-burger-h`, `--size-tap`, `--size-button-s`, `--size-button-l` |
| Item grid | `components/item-grid.css` | My items, Public profile, History | `--text-hi`, `--text-body` | `--grid-col-min`, `--space-4`, `--space-3`, `--size-text`, `--space-2`, `--size-unit`, `--tracking-label` |
| Mode row | `components/mode-row.css` | Home, Cookie consent | `--text-base` | `--size-text`, `--size-hairline`, `--space-4`, `--space-5`, `--space-3`, `--space-6`, `--space-5-5` |
| Rail | `components/rail.css` | every screen | `--bg-mode-cases`, `--bg-mode-battles`, `--bg-mode-showdowns`, `--bg-case-gold`, `--text-base`, `--text-meta`, `--text-hi`, `--bg-stripes`, `--text-on-plate`, `--accent-cool`, `--bg-track`, `--rail-foot-line`, `--bg-bar`, `--bg-scrim`, `--bg-panel`, `--depth-shell`, `--bg-toggle`, `--line-edge`, `--bg-burger-bars`, `--line-focus`, `--bg-toggle-hover`, `--rail-drawer-depth-open`, `--bg-mark` | `--size-rail-collapsed`, `--space-3`, `--size-header`, `--space-2`, `--size-unit`, `--gradient-rail-giveaways`, `--font-family`, `--size-text`, `--dur-fast`, `--ease-standard`, `--space-hair`, `--space-4`, `--size-label`, `--tracking-mode-name`, `--radius-card`, `--shadow-rail-peek`, `--dur-base`, `--ease-enter`, `--space-1`, `--size-nav-mark`, `--size-hairline`, `--size-edge`, `--size-lift`, `--space-2-5`, `--tracking-label`, `--size-chip`, `--size-rail`, `--radius-m`, `--size-tile`, `--radius-tile`, `--size-burger-w`, `--size-burger-h`, `--radius-xs`, `--space-3-5`, `--size-tap`, `--space-1-75`, `--shadow-rail-chip`, `--size-xs`, `--tracking-snug`, `--color-rail-chip-sub`, `--tracking-caps`, `--color-rail-tile-chip`, `--ease-exit`, `--shadow-rail-drawer`, `--motion-rail-icon`, `--motion-ease-rail-icon`, `--space-1-5` |
| Recent drops | `components/recent-drops.css` | Sign in, Case screen, Deposit, Geo gate | `--text-base`, `--line-focus` | `--size-text`, `--space-3`, `--space-1-5`, `--space-1`, `--space-3-5`, `--space-2-5`, `--size-edge`, `--radius-m` |
| Status notice | `components/status-notice.css` | Sign in, Deposit, My items, Withdrawal, Profile, Settings, History, Legal and policy, Support and contact | `--bg-note-plate`, `--line-edge`, `--text-body`, `--bg-card-deep`, `--depth-card`, `--bg-wash`, `--bg-stripes-s`, `--bg-mode-battles`, `--text-on-plate`, `--bg-match-wash`, `--text-match`, `--bg-fail-wash`, `--text-fail`, `--text-hi` | `--space-3`, `--space-3-5`, `--radius-card`, `--size-label`, `--size-tile`, `--space-4`, `--space-5`, `--radius-m`, `--size-text`, `--radius-tile`, `--size-tile-icon`, `--size-title`, `--size-measure`, `--space-2`, `--radius-s`, `--space-1` |
| Ticker | `components/ticker.css` | all but Responsible play, System pages | `--bg-page`, `--text-base`, `--text-on-plate`, `--ticker-chip-lit`, `--bg-mark-on-plate`, `--line-focus-on-plate`, `--line-focus-on-plate-pair` | `--space-2`, `--size-ticker`, `--font-family`, `--size-text`, `--space-1-5`, `--space-3`, `--radius-pill`, `--color-ticker-chip`, `--blur-banner-clock`, `--shadow-ticker-chip`, `--space-hair`, `--size-chip`, `--tracking-label`, `--color-ticker-halo`, `--dur-fast`, `--ease-standard`, `--size-edge`, `--size-hairline`, `--space-4` |
| How this case works | `components/case-how.css` | Provably fair, Sign in, Case screen, Deposit, Geo gate | `--bg-prose-light`, `--bg-card`, `--text-base`, `--text-hi`, `--bg-rarity-5-lit`, `--case-how-ruler-under`, `--bg-rarity-2`, `--bg-mark-on-plate`, `--bg-rarity-3`, `--bg-rarity-4-lit`, `--bg-rarity-7`, `--text-body-on-plate`, `--line-edge`, `--bg-ring-deep`, `--depth-skin-card`, `--text-on-plate` | `--space-6`, `--space-5`, `--radius-m`, `--space-4`, `--size-text`, `--space-2`, `--space-1`, `--space-4-25`, `--color-ruler-ground`, `--shadow-ruler-plate`, `--space-3`, `--space-1-5`, `--color-ruler-track`, `--size-edge`, `--color-ruler-gap`, `--space-hair`, `--size-hairline`, `--shadow-ruler-pin`, `--space-thin`, `--space-1-75`, `--size-xs`, `--space-2-5`, `--color-ruler-step`, `--color-ruler-quarter`, `--space-3-5`, `--size-unit`, `--color-ruler-tear`, `--color-ruler-notch`, `--motion-ease-pop`, `--size-card-art`, `--shape-hex-fill`, `--shape-hex-inner`, `--size-ring-glow-near`, `--blur-ring-glow-near`, `--size-ring-glow-far`, `--blur-ring-glow-far`, `--size-ring-stroke`, `--size-chip` |
| Proof fields | `components/proof-fields.css` | Provably fair, Public result | `--text-on-plate`, `--bg-act-stripes`, `--bg-fair`, `--line-lit-top`, `--depth-fair`, `--bg-hash-well-on-plate`, `--line-edge-lit-on-plate`, `--text-lead-on-plate` | `--space-3`, `--space-5`, `--radius-m`, `--space-4`, `--size-unit`, `--tracking-caps`, `--radius-s`, `--space-1`, `--tracking-label`, `--size-label` |
| Deposit dock | `components/deposit-dock.css` | Deposit; in a layer: all but Deposit | `--bg-plate`, `--line-plate-edge`, `--line-soft`, `--text-hi`, `--bg-well`, `--line-edge`, `--text-money`, `--text-meta`, `--text-up` | `--space-4`, `--space-5`, `--radius-m`, `--space-3`, `--size-hairline`, `--space-2`, `--size-text`, `--space-1-5`, `--space-2-5`, `--radius-s`, `--size-chip`, `--size-title`, `--size-head-l`, `--space-hair`, `--size-label` |
| Limits panel | `components/limits-panel.css` | Responsible play | `--text-body`, `--text-hi`, `--bg-row`, `--line-edge`, `--bg-well`, `--text-meta` | `--space-5`, `--size-label`, `--space-3`, `--space-4`, `--radius-card`, `--size-text`, `--space-hair`, `--radius-s`, `--space-1`, `--size-unit`, `--tracking-label`, `--space-2`, `--size-field`, `--size-hairline`, `--size-tap` |
| Verify form | `components/verify-form.css` | Provably fair | `--bg-layer`, `--line-edge`, `--bg-hash-well`, `--line-edge-lit`, `--text-body`, `--text-hi`, `--text-match`, `--bg-tile-veil` | `--space-4`, `--space-5`, `--radius-m`, `--space-2`, `--space-3`, `--radius-s`, `--size-label`, `--shape-tick`, `--space-1`, `--size-unit`, `--tracking-label`, `--font-mono`, `--size-m` |
| Proof block | `components/proof-block.css` | Public result | `--bg-act-stripes`, `--bg-fair`, `--line-lit-top`, `--depth-fair`, `--text-on-plate`, `--line-focus-on-plate` | `--space-3-5`, `--space-3`, `--radius-card`, `--space-2`, `--size-unit`, `--tracking-caps`, `--size-measure`, `--size-label`, `--size-edge`, `--radius-xs` |
| Case head | `components/case-head.css` | Sign in, Case screen, Deposit, Geo gate | `--line-edge-on-plate`, `--case-head-depth`, `--text-base-on-plate`, `--text-on-plate`, `--text-body-on-plate`, `--text-link-on-plate` | `--space-4-25`, `--radius-l`, `--color-stage`, `--size-text`, `--space-3`, `--space-4`, `--space-5`, `--space-1-5`, `--tracking-mode-name`, `--shadow-case-name`, `--space-2`, `--space-2-5`, `--space-3-5`, `--space-1` |
| Sign-in block | `components/signin-block.css` | Sign in; in a layer: all but Sign in, My items, Withdrawal | `--text-meta`, `--line-soft`, `--bg-note-plate`, `--line-edge`, `--text-hi`, `--bg-wash`, `--text-body`, `--bg-stripes-s`, `--bg-mode-battles`, `--text-on-plate`, `--bg-steam` | `--space-4`, `--space-4-25`, `--space-3`, `--space-5`, `--space-2`, `--size-xs`, `--size-hairline`, `--space-2-5`, `--space-3-5`, `--radius-card`, `--radius-s`, `--size-text`, `--size-m`, `--size-label` |
| Payment panel | `components/payment-panel.css` | Deposit; in a layer: all but Deposit | `--bg-act-stripes`, `--bg-spend-strip`, `--line-lit-top`, `--depth-plate-deep`, `--text-on-plate-soft`, `--bg-sweep`, `--text-money-on-plate`, `--depth-figure-text`, `--text-on-plate`, `--depth-stub-text`, `--text-hi`, `--text-body`, `--bg-stripes`, `--bg-tile-veil`, `--line-edge`, `--bg-veil`, `--pay-panel-prov-ring`, `--bg-mark-on-plate`, `--line-focus`, `--line-act` | `--space-5`, `--space-4`, `--space-3`, `--radius-card`, `--size-label`, `--dur-slow`, `--size-xl`, `--space-1`, `--size-text`, `--tracking-caps`, `--motion-ease-settle`, `--dur-base`, `--space-6`, `--space-2`, `--size-field`, `--dur-fast`, `--ease-standard`, `--space-2-5`, `--size-tile`, `--size-title`, `--gradient-mode-cases-deep`, `--size-edge`, `--size-lift`, `--size-hairline`, `--space-1-5` |
| Dialog | `components/dialog.css` | Sign in; in a layer: all but Sign in | `--bg-layer`, `--line-edge`, `--text-hi`, `--bg-act-stripes`, `--bg-mode-battles`, `--text-on-plate`, `--bg-price-plate`, `--line-edge-on-plate`, `--bg-lit`, `--text-body-on-plate`, `--text-body`, `--steps-halo-now`, `--bg-row`, `--text-meta`, `--bg-scrim` | `--space-4`, `--space-2`, `--radius-m`, `--shadow-dialog`, `--size-title`, `--space-3`, `--space-2-5`, `--radius-card`, `--radius-s`, `--size-m`, `--size-label`, `--size-xs`, `--size-l`, `--size-stat`, `--size-measure`, `--space-1`, `--size-text`, `--space-1-5`, `--size-unit`, `--tracking-label`, `--space-5-5`, `--space-6`, `--move-md`, `--space-5`, `--dur-base`, `--ease-enter`, `--dur-fast`, `--ease-exit`, `--size-tap` |
| Settlement | `components/settlement.css` | Withdrawal | `--bg-plate`, `--line-plate-edge`, `--line-soft`, `--text-body`, `--text-hi`, `--bg-page`, `--depth-card` | `--space-4`, `--space-5`, `--radius-m`, `--space-3`, `--size-hairline`, `--size-unit`, `--tracking-label`, `--size-text`, `--size-bar`, `--size-row`, `--space-6`, `--space-2`, `--space-1`, `--dur-fast`, `--ease-enter`, `--move-md`, `--ease-exit` |
| Copy picker | `components/copy-picker.css` | Withdrawal | `--bg-rarity-5`, `--bg-card`, `--line-edge`, `--depth-card`, `--text-body`, `--text-hi`, `--text-money`, `--text-up`, `--line-soft`, `--bg-well`, `--line-control` | `--radius-m`, `--space-4`, `--space-3`, `--space-1-5`, `--size-unit`, `--size-m`, `--space-1`, `--space-hair`, `--size-label`, `--size-hairline`, `--space-2`, `--size-tap`, `--space-2-5`, `--size-chip`, `--size-text`, `--space-5`, `--size-title` |
| Cookie consent | `components/cookie-consent.css` | in a layer: Cookie consent | `--bg-layer`, `--line-edge-lit`, `--depth-menu`, `--text-body`, `--text-hi`, `--line-soft`, `--line-edge`, `--text-match` | `--space-2`, `--size-bar`, `--radius-m`, `--font-family`, `--space-3`, `--space-5`, `--space-4`, `--size-text`, `--size-label`, `--size-hairline`, `--space-hair`, `--space-2-5`, `--radius-card`, `--size-check`, `--size-unit`, `--space-1-5`, `--space-1`, `--size-rail-collapsed`, `--size-rail`, `--move-md`, `--dur-fast`, `--ease-exit` |
| `base.css` | `base.css` | every screen | `--bg-page`, `--text-base` | `--font-family`, `--size-s`, `--dur-fast`, `--ease-standard`, `--dur-base`, `--ease-enter` |
| `layout.css` | `layout.css` | every screen | `--bg-layer`, `--line-edge`, `--depth-card`, `--text-hi`, `--line-focus`, `--banner-edge` | `--size-bar`, `--space-6`, `--space-3`, `--space-2`, `--space-7`, `--space-4`, `--radius-button`, `--size-label`, `--size-hairline`, `--size-edge`, `--size-header`, `--size-rail-collapsed`, `--size-rail`, `--space-5`, `--container-page`, `--space-3-5`, `--space-5-5`, `--radius-m`, `--shadow-banner`, `--size-tap`, `--size-badge` |
| `art.css` | `art.css` | every screen | none | none |
| Page head, a pattern | `patterns/page-head.css` | Provably fair, Case catalogue, Responsible play, Sign in, Case screen, Deposit, My items, Profile, Settings, Public profile, History, Geo gate, Legal and policy, Support and contact | none | none |
| `account.css` | `screens/account.css` | My items; in a layer: Withdrawal | `--bg-layer`, `--depth-shell`, `--text-body`, `--text-money`, `--depth-figure-text`, `--bg-veil`, `--line-edge`, `--text-hi`, `--bg-steam`, `--line-edge-on-plate`, `--line-lit-top`, `--text-match-on-plate` | `--space-2`, `--size-bar`, `--space-3`, `--space-5`, `--radius-m`, `--dur-fast`, `--ease-standard`, `--space-1`, `--size-unit`, `--tracking-label`, `--space-4`, `--size-chip`, `--size-label`, `--size-m`, `--size-button-s`, `--radius-card`, `--space-1-5`, `--size-text` |
| `case.css` | `screens/case.css` | Sign in, Case screen, Deposit, Geo gate | `--bg-mode-cases`, `--line-lit-on-plate`, `--bg-before-plate`, `--depth-before-plate`, `--text-body`, `--bg-mode-battles`, `--bg-stripes`, `--line-lit-top`, `--text-on-plate`, `--text-hi`, `--text-base`, `--bg-rarity-5-lit`, `--depth-observed-row`, `--bg-card-deep`, `--bg-rarity-2`, `--bg-rarity-3`, `--bg-rarity-4-lit`, `--bg-rarity-7`, `--bg-mark-on-plate`, `--bg-mark`, `--text-up`, `--text-down` | `--space-3`, `--space-4`, `--radius-m`, `--size-label`, `--color-head-steam`, `--radius-tile`, `--size-tile-icon`, `--space-1`, `--size-measure`, `--size-text`, `--space-2`, `--size-m`, `--space-5-5`, `--size-unit`, `--tracking-label`, `--size-s`, `--shape-hex-fill`, `--radius-xs`, `--color-bar-track`, `--shadow-bar-inset`, `--space-thin`, `--space-hair`, `--shadow-tick`, `--space-3-5`, `--space-2-5`, `--size-chip`, `--size-micro`, `--space-1-5`, `--size-xs`, `--space-1-75` |
| `catalogue.css` | `screens/catalogue.css` | Case catalogue | `--bg-act-stripes`, `--bg-mode-cases-card`, `--depth-mode-card`, `--text-on-plate`, `--depth-mode-art`, `--text-body`, `--line-soft`, `--text-hi`, `--bg-tile`, `--line-field`, `--line-lit`, `--line-focus`, `--bg-tile-veil`, `--text-risk-off`, `--text-risk-low`, `--text-risk-mid`, `--text-risk-high` | `--space-4`, `--space-5`, `--space-6`, `--radius-m`, `--space-2`, `--size-page-title`, `--tracking-score`, `--size-chip`, `--size-title`, `--motion-mode-float`, `--space-3`, `--space-1-5`, `--size-tap`, `--size-label`, `--space-3-5`, `--size-hairline`, `--radius-button`, `--size-edge`, `--size-text`, `--font-family`, `--size-check` |
| `deposit.css` | `screens/deposit.css` | Deposit; in a layer: all but Deposit | `--bg-tile-veil`, `--line-edge`, `--text-hi`, `--line-focus`, `--line-act`, `--bg-row` | `--space-2`, `--space-2-5`, `--size-row`, `--size-tap`, `--space-4`, `--space-3`, `--radius-card`, `--size-label`, `--dur-fast`, `--ease-standard`, `--radius-xs`, `--size-edge`, `--size-lift`, `--size-hairline`, `--space-5`, `--space-1-5`, `--size-measure` |
| `fair.css` | `screens/fair.css` | Provably fair | `--bg-act-stripes`, `--bg-fair`, `--line-lit-top`, `--depth-fair`, `--text-on-plate`, `--bg-hash-well-on-plate`, `--line-edge-lit-on-plate`, `--text-lead-on-plate`, `--text-link`, `--bg-card`, `--line-edge`, `--text-hi`, `--text-body`, `--bg-prose-light`, `--text-base`, `--bg-hash-well`, `--line-edge-lit` | `--space-5`, `--space-6`, `--radius-m`, `--space-4`, `--size-lead`, `--space-3`, `--space-1`, `--space-2`, `--radius-card`, `--size-unit`, `--tracking-label`, `--size-text`, `--space-1-5`, `--size-label`, `--space-3-5`, `--radius-xs`, `--font-mono`, `--space-2-5`, `--size-title` |
| `history.css` | `screens/history.css` | History | `--bg-rarity-5`, `--bg-card-deep`, `--line-edge`, `--depth-card`, `--text-body`, `--bg-stripes-s`, `--bg-mode-cases`, `--line-lit-top`, `--text-on-plate`, `--text-meta`, `--bg-card`, `--text-hi`, `--bg-page`, `--depth-skin-drop`, `--line-soft`, `--bg-tile-veil`, `--bg-error-wash`, `--line-error` | `--space-4`, `--space-2`, `--size-button-m`, `--space-3`, `--radius-m`, `--size-label`, `--space-1`, `--radius-s`, `--size-chip`, `--space-hair`, `--size-s`, `--shape-hex-fill`, `--shape-hex-inner`, `--size-unit`, `--tracking-label`, `--size-text`, `--size-hairline`, `--font-mono`, `--size-measure`, `--size-tap`, `--space-5`, `--size-button-l` |
| `home.css` | `screens/home.css` | Home, Cookie consent | `--text-hi`, `--bg-daily-panel`, `--line-edge`, `--text-lead`, `--bg-act-stripes`, `--line-lit-top-soft`, `--depth-case-lift`, `--depth-skin-lift`, `--bg-plate-veil`, `--text-link`, `--text-match`, `--text-body`, `--line-faint` | `--size-text`, `--space-5-5`, `--space-6`, `--radius-m`, `--space-4-25`, `--size-lead`, `--space-3-5`, `--space-5`, `--space-hair`, `--radius-card`, `--gradient-involves-stage`, `--shape-case-rim`, `--space-1-75`, `--space-3`, `--radius-button`, `--shadow-edge-bright`, `--size-chip`, `--space-4`, `--space-1`, `--size-s`, `--space-1-5`, `--space-2-5`, `--space-2`, `--size-hairline`, `--size-m` |
| `legal.css` | `screens/legal.css` | Legal and policy | `--bg-card-deep`, `--line-edge`, `--depth-card`, `--text-body`, `--text-hi`, `--bg-row`, `--bg-lit`, `--line-focus`, `--text-link`, `--text-lead`, `--line-soft` | `--space-4`, `--space-5`, `--space-6`, `--radius-m`, `--space-3`, `--space-1`, `--size-unit`, `--tracking-label`, `--size-text`, `--size-measure`, `--space-2`, `--space-hair`, `--size-tap`, `--size-label`, `--size-edge`, `--radius-xs`, `--size-title`, `--space-7`, `--size-hairline` |
| `player.css` | `screens/player.css` | Public profile | `--bg-stripes`, `--bg-mode-battles`, `--line-lit-top`, `--text-on-plate`, `--depth-figure-text`, `--bg-plate-veil`, `--text-hi`, `--bg-row`, `--line-edge`, `--bg-stripes-s`, `--bg-wash`, `--text-body` | `--space-4`, `--space-5`, `--space-6`, `--radius-l`, `--space-2`, `--size-button-s`, `--space-2-5`, `--radius-s`, `--size-chip`, `--tracking-link`, `--space-3`, `--radius-card`, `--size-tile`, `--radius-tile`, `--size-tile-icon`, `--size-tap`, `--space-hair`, `--size-label`, `--size-text` |
| `profile.css` | `screens/profile.css` | Profile | `--bg-daily-panel`, `--line-edge`, `--depth-card`, `--text-hi`, `--bg-well`, `--line-control`, `--bg-row`, `--bg-lit`, `--text-body`, `--text-meta` | `--space-6`, `--space-5`, `--radius-m`, `--space-4`, `--space-2`, `--size-button-s`, `--size-text`, `--space-1-5`, `--radius-card`, `--space-3`, `--size-hairline`, `--size-s`, `--size-measure`, `--size-label`, `--space-1`, `--size-chip` |
| `responsible.css` | `screens/responsible.css` | Responsible play | `--bg-stripes-m`, `--bg-mode-battles`, `--line-lit-top-soft`, `--text-on-plate` | `--space-3`, `--space-5`, `--space-6`, `--radius-m`, `--space-1`, `--size-measure`, `--size-text`, `--space-4` |
| `result.css` | `screens/result.css` | Public result | `--bg-rarity-5`, `--bg-card-deep`, `--line-edge`, `--depth-card`, `--text-hi`, `--bg-page`, `--depth-skin-prize`, `--text-body`, `--line-soft`, `--bg-row`, `--bg-hover`, `--line-edge-lit`, `--bg-active`, `--line-focus` | `--size-hairline`, `--space-5`, `--space-4`, `--space-6`, `--radius-l`, `--size-tier-bar-w`, `--size-tier-bar`, `--radius-xs`, `--shape-hex-fill`, `--shape-hex-inner`, `--space-1`, `--size-label`, `--tracking-label`, `--size-page-title`, `--tracking-score`, `--space-2`, `--space-3`, `--radius-card`, `--size-chip`, `--space-hair`, `--size-text`, `--size-edge` |
| `settings.css` | `screens/settings.css` | Settings | `--text-meta`, `--bg-row`, `--line-edge`, `--text-hi`, `--bg-veil`, `--text-body`, `--text-match`, `--bg-stripes`, `--bg-steam`, `--line-edge-on-plate`, `--line-lit-top`, `--text-on-plate` | `--space-6`, `--space-2`, `--size-unit`, `--tracking-label`, `--space-1`, `--size-tap`, `--space-3`, `--space-4`, `--space-5`, `--radius-card`, `--size-label`, `--size-field`, `--size-button-m`, `--size-m` |
| `support.css` | `screens/support.css` | Support and contact | `--bg-stripes-m`, `--bg-mode-battles`, `--line-lit-top-soft`, `--text-on-plate`, `--text-body`, `--bg-row`, `--line-edge`, `--bg-well`, `--text-hi`, `--bg-card-deep`, `--depth-card`, `--bg-stripes`, `--line-lit-top`, `--bg-mode-cases`, `--bg-match-wash`, `--text-match`, `--bg-fail-wash`, `--text-fail` | `--space-3`, `--space-5`, `--space-6`, `--radius-m`, `--space-1`, `--size-measure`, `--size-lead`, `--size-text`, `--space-4`, `--size-tap`, `--radius-button`, `--size-label`, `--space-2`, `--size-title`, `--size-tile`, `--radius-tile`, `--size-tile-icon` |
| `system.css` | `screens/system.css` | System pages | `--bg-card-deep`, `--line-edge`, `--depth-card`, `--bg-stripes`, `--bg-mode-battles`, `--text-on-plate`, `--depth-figure-text`, `--text-body`, `--text-hi`, `--bg-row`, `--bg-hover`, `--line-edge-lit`, `--bg-active`, `--line-focus` | `--radius-l`, `--space-3`, `--space-4`, `--space-5`, `--size-label`, `--tracking-label`, `--tracking-score`, `--size-hairline`, `--size-measure`, `--size-text`, `--space-1`, `--size-unit`, `--size-l`, `--space-2`, `--space-hair`, `--size-tap`, `--radius-card`, `--size-edge`, `--space-7` |
| `withdraw.css` | `screens/withdraw.css` | Withdrawal | `--bg-row`, `--line-edge`, `--line-soft` | `--space-5`, `--space-4`, `--space-6`, `--radius-m`, `--size-hairline` |

## If a role changes

Roles and the tokens of one component: the level where a colour is changed for a job. "Carries" names the tokens that stand on this one.

| Token | Carries | Read by | What may move |
|---|---|---|---|
| `--text-hi` | - | 69 files: Avatar, Button, Disclosure, Favourite toggle, Figure, File picker, Key-value line, Logo, Note line, Prose, Segmented control, Status steps and others | every screen |
| `--text-on-plate` | - | 44 files: Badge, Button, Checkbox, Icon, Key-value line, Note line, Segmented control, Text link, Breadcrumb, Hero, Page title, Case tile and others | every screen |
| `--text-body` | - | 58 files: Badge, Button, Checkbox, Disclosure, Figure, File picker, Key-value line, Note line, Radio, Switch, Tabs, Text field and others | every screen |
| `--text-body-on-plate` | - | Key-value line, Breadcrumb, Hero, Copyable value, Event banner, Outcome card, Case stage, Footer, How this case works, Case head, Dialog | every screen |
| `--text-base` | - | 20 files: Note line, Breadcrumb, Popover menu, Case tile, Drop card, Feed tile, Outcome card, Account menu, Case grid, Commit block, Data table, Header and others | every screen |
| `--text-base-on-plate` | - | Breadcrumb, Event banner, Feed tile, Mode card, Case stage, Footer, Case head | every screen |
| `--text-meta` | - | 24 files: Button, Figure, Key-value line, Note line, Status steps, Text area, Text field, Hero, Popover menu, Case tile, Daily ladder, Item card and others | every screen |
| `--text-lead` | - | Prose, `home.css`, `legal.css` | Home, Case catalogue, Responsible play, Cookie consent, Legal and policy |
| `--text-link` | - | Disclosure, Favourite toggle, Figure, Prose, Tabs, Text link, Popover menu, Field, Commit block, `fair.css`, `home.css`, `legal.css` | every screen |
| `--text-link-on-plate` | - | Money strip, Bottom bar, Footer, Case head | every screen |
| `--text-money` | - | Figure, Key-value line, Case tile, Daily ladder, Empty state, Account head, Copy card, Data table, Deposit dock, Copy picker, `account.css` | every screen |
| `--text-money-on-plate` | - | Button, Key-value line, Case tile, Daily ladder, Money strip, Case stage, Payment panel | every screen |
| `--text-up` | - | Deposit dock, Copy picker, `case.css` | Sign in, Case screen, Deposit, Withdrawal, Geo gate; in a layer: Home, Provably fair, Case catalogue, Responsible play, My items, Profile, Settings, Public profile, History, Public result, System pages, Cookie consent, Legal and policy, Support and contact |
| `--text-down` | - | `case.css` | Sign in, Case screen, Deposit, Geo gate |
| `--text-match` | - | Copyable value, Account menu, Status notice, Verify form, Cookie consent, `home.css`, `settings.css`, `support.css` | every screen |
| `--text-match-on-plate` | - | Copyable value, Daily ladder, Money strip, `account.css` | Home, Provably fair, Case catalogue, Sign in, Case screen, Deposit, My items, Withdrawal, History, Public result, System pages, Cookie consent, Geo gate, Support and contact; in a layer: Responsible play, Profile, Settings, Public profile, Legal and policy |
| `--text-error` | - | Button, Account menu | every screen |
| `--text-on-accent` | - | Badge, Copyable value, Account head | every screen |
| `--text-on-plate-soft` | - | Money strip, Payment panel | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate; in a layer: Provably fair, Case catalogue, Responsible play, My items, Withdrawal, Profile, Settings, Public profile, History, Public result, System pages, Legal and policy, Support and contact |
| `--text-risk-low` | - | Case tile, Commit block, `catalogue.css` | Home, Case catalogue, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--text-risk-mid` | - | Case tile, Commit block, `catalogue.css` | Home, Case catalogue, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--text-risk-high` | - | Case tile, Commit block, `catalogue.css` | Home, Case catalogue, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--text-risk-off` | - | Case tile, `catalogue.css` | Home, Case catalogue, Cookie consent |
| `--bg-page` | - | Wear bar, Category bar, Item card, Withdraw item, Share card, Header, Ticker, Settlement, `base.css`, `history.css`, `result.css` | every screen |
| `--bg-card` | - | Item card, Withdraw item, Account head, Copy card, How this case works, Copy picker, `fair.css`, `history.css` | Provably fair, Sign in, Case screen, Deposit, My items, Withdrawal, Profile, Settings, Public profile, History, Geo gate |
| `--bg-card-deep` | - | Drop card, Outcome card, Recent drop card, Share card, Data table, Status notice, `case.css`, `history.css`, `legal.css`, `result.css`, `support.css`, `system.css` | Sign in, Case screen, Deposit, My items, Withdrawal, Profile, Settings, History, Public result, System pages, Geo gate, Legal and policy, Support and contact |
| `--bg-before-plate` | - | `case.css` | Sign in, Case screen, Deposit, Geo gate |
| `--bg-menu` | - | Media slot, Text field, Popover menu | every screen |
| `--bg-tile` | - | 15 files: Badge, Button, Checkbox, File picker, Radio, Range, Switch, Text area, Text field, Popover menu, Case tile, Item card and others | every screen |
| `--bg-toggle` | - | Header, Rail | every screen |
| `--bg-veil` | - | Avatar, Favourite toggle, Item card, Account menu, Account head, Header, Payment panel, `account.css`, `settings.css` | every screen |
| `--bg-tile-veil` | - | Favourite toggle, Segmented control, Copyable value, Filter chip, Verify form, Payment panel, `catalogue.css`, `deposit.css`, `history.css` | Home, Provably fair, Case catalogue, Sign in, Case screen, Deposit, My items, Withdrawal, History, Public result, System pages, Cookie consent, Geo gate, Support and contact; in a layer: Responsible play, Profile, Settings, Public profile, Legal and policy |
| `--bg-plate-veil` | - | Daily ladder, `home.css`, `player.css` | Home, Case catalogue, Public profile, Cookie consent |
| `--bg-well` | - | Disclosure, Deposit dock, Limits panel, Copy picker, `profile.css`, `support.css` | Home, Provably fair, Responsible play, Deposit, Withdrawal, Profile, Cookie consent, Legal and policy, Support and contact; in a layer: Case catalogue, Sign in, Case screen, My items, Settings, Public profile, History, Public result, System pages, Geo gate |
| `--bg-hash-well` | - | Verify form, `fair.css` | Provably fair |
| `--bg-price-plate` | - | Case tile, Dialog | Home, Case catalogue, Sign in, Cookie consent; in a layer: all but Home, Case catalogue, Sign in, Cookie consent |
| `--bg-hash-well-on-plate` | - | Money strip, Proof fields, `fair.css` | Home, Provably fair, Sign in, Case screen, Deposit, Public result, Cookie consent, Geo gate |
| `--bg-note-plate` | - | Status notice, Sign-in block | Sign in, Deposit, My items, Withdrawal, Profile, Settings, History, Legal and policy, Support and contact; in a layer: Home, Provably fair, Case catalogue, Responsible play, Case screen, Public profile, Public result, System pages, Cookie consent, Geo gate |
| `--bg-scrim` | - | Event banner, Rail, Dialog | every screen |
| `--bg-wash` | - | Account menu, Status notice, Sign-in block, `player.css` | every screen |
| `--bg-track` | - | Drop card, Rail | every screen |
| `--bg-foil` | - | Outcome card, Account head | Case screen, My items, Profile, Settings, Public profile, History |
| `--bg-panel` | - | Rail | every screen |
| `--bg-row` | - | 14 files: Disclosure, Empty state, Field, Limits panel, Dialog, `deposit.css`, `legal.css`, `player.css`, `profile.css`, `result.css`, `settings.css`, `support.css` and others | all but Case screen, Geo gate; in a layer: Case screen, Geo gate |
| `--bg-layer` | - | Popover menu, Account menu, Header, Verify form, Dialog, Cookie consent, `layout.css`, `account.css` | every screen |
| `--bg-plate` | - | Tabs, Category bar, Payment record, Commit block, Deposit dock, Settlement | Case catalogue, Sign in, Case screen, Deposit, My items, Withdrawal, Profile, Settings, Public profile, History, Geo gate; in a layer: Home, Provably fair, Responsible play, Public result, System pages, Cookie consent, Legal and policy, Support and contact |
| `--bg-daily-panel` | - | Daily ladder, `home.css`, `profile.css` | Home, Case catalogue, Profile, Cookie consent |
| `--bg-feed-plate` | - | Feed tile | all but Responsible play, System pages |
| `--bg-act` | - | Badge, Button, Checkbox, Radio, Range, Segmented control, Switch, Case stage | every screen |
| `--bg-lit` | - | Button, Icon, Status steps, Tabs, Popover menu, Case tile, Feed tile, Account menu, Section head, Dialog, `legal.css`, `profile.css` | every screen |
| `--bg-match` | - | Badge, Icon, Status steps | every screen |
| `--bg-mark` | - | Header, Rail, `case.css` | every screen |
| `--bg-mark-on-plate` | - | 16 files: Icon, Switch, Rare mark, Hero, Copyable value, Daily ladder, Drop card, Feed tile, Recent drop card, Money strip, Case stage, Footer and others | every screen |
| `--bg-prose-light` | - | How this case works, `fair.css` | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--bg-burger-bars` | - | Header, Rail | every screen |
| `--bg-rarity-1` | - | Drop card, Feed tile, Outcome card, Recent drop card | all but Responsible play, System pages |
| `--bg-rarity-2` | - | Drop card, Feed tile, Outcome card, Recent drop card, Case stage, How this case works, `case.css` | all but Responsible play, System pages |
| `--bg-rarity-3` | - | Drop card, Feed tile, Outcome card, Recent drop card, Case stage, How this case works, `case.css` | all but Responsible play, System pages |
| `--bg-rarity-4` | - | Feed tile, Account head | all but Responsible play, System pages |
| `--bg-rarity-4-lit` | - | Drop card, Outcome card, Recent drop card, Case stage, How this case works, `case.css` | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--bg-rarity-5` | - | Feed tile, Item card, Withdraw item, Account head, Copy card, Share card, Data table, Copy picker, `history.css`, `result.css` | all but Responsible play, System pages |
| `--bg-rarity-5-lit` | - | Drop card, Outcome card, Recent drop card, Case stage, How this case works, `case.css` | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--bg-rarity-6` | - | Drop card, Feed tile, Outcome card, Recent drop card, Case stage | all but Responsible play, System pages |
| `--bg-rarity-7` | - | Drop card, Feed tile, Outcome card, Recent drop card, How this case works, `case.css` | all but Responsible play, System pages |
| `--bg-mode-cases` | - | Case tile, Empty state, Account menu, Section head, Footer, Rail, `case.css`, `history.css`, `support.css` | every screen |
| `--bg-mode-cases-card` | - | Mode card, Account head, `catalogue.css` | Home, Case catalogue, My items, Profile, Settings, Public profile, History, Cookie consent |
| `--bg-mode-battles` | - | 14 files: Case tile, Daily ladder, Mode card, Account menu, Section head, Rail, Status notice, Sign-in block, Dialog, `case.css`, `player.css`, `responsible.css` and others | every screen |
| `--bg-mode-showdowns` | - | Case tile, Mode card, Section head, Footer, Rail | every screen |
| `--bg-mode-upgrade` | - | Daily ladder, Mode card, Section head, Footer | every screen |
| `--bg-case-gold` | - | Case tile, Rail | every screen |
| `--bg-fair` | - | Money strip, Proof fields, Proof block, `fair.css` | Home, Provably fair, Sign in, Case screen, Deposit, Public result, Cookie consent, Geo gate |
| `--bg-steam` | - | Sign-in block, `account.css`, `settings.css` | Sign in, My items, Settings; in a layer: all but Sign in, My items, Settings |
| `--bg-spend-strip` | - | Money strip, Payment panel | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate; in a layer: Provably fair, Case catalogue, Responsible play, My items, Withdrawal, Profile, Settings, Public profile, History, Public result, System pages, Legal and policy, Support and contact |
| `--bg-case-violet` | - | Case tile, Daily ladder | Home, Case catalogue, Cookie consent |
| `--bg-ring-deep` | - | Drop card, Outcome card, Recent drop card, Case stage, How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--bg-act-stripes` | - | 14 files: Button, Range, Segmented control, Case tile, Daily ladder, Account menu, Money strip, Proof fields, Proof block, Payment panel, Dialog, `catalogue.css` and others | every screen |
| `--bg-stripes` | - | Daily ladder, Empty state, Section head, Account head, Footer, Rail, Payment panel, `case.css`, `player.css`, `settings.css`, `support.css`, `system.css` | every screen |
| `--bg-stripes-m` | - | Account menu, Footer, `responsible.css`, `support.css` | every screen |
| `--bg-stripes-s` | - | Status notice, Sign-in block, `history.css`, `player.css` | Sign in, Deposit, My items, Withdrawal, Profile, Settings, Public profile, History, Legal and policy, Support and contact; in a layer: Home, Provably fair, Case catalogue, Responsible play, Case screen, Public result, System pages, Cookie consent, Geo gate |
| `--bg-sweep` | - | Hero, Payment panel | Home, Deposit, Cookie consent; in a layer: all but Home, Deposit, Cookie consent |
| `--line-soft` | - | 16 files: Key-value line, Tabs, Item card, Withdraw item, Account head, Figure group, Deposit dock, Sign-in block, Settlement, Copy picker, Cookie consent, `catalogue.css` and others | all but Home, System pages, Cookie consent; in a layer: Home, System pages, Cookie consent |
| `--line-faint` | - | `home.css` | Home, Cookie consent |
| `--line-error` | - | File picker, Text area, Text field, Field, Data table, `history.css` | Provably fair, Responsible play, Sign in, Case screen, Deposit, Withdrawal, Settings, History, Geo gate, Support and contact; in a layer: Home, Case catalogue, My items, Profile, Public profile, Public result, System pages, Cookie consent, Legal and policy |
| `--line-panel` | - | Status steps, Popover menu, Item card | every screen |
| `--bg-bar` | - | Bottom bar, Rail | every screen |
| `--accent-cool` | - | Icon, Case tile, Daily ladder, Rail | every screen |
| `--accent-gold` | - | Icon, Case tile, Daily ladder, Feed tile | every screen |
| `--text-sending` | - | Item card | My items, Public profile, History |
| `--line-field` | - | File picker, Text area, Text field, Popover menu, `catalogue.css` | every screen |
| `--line-edge` | - | 48 files: Badge, Button, Disclosure, Favourite toggle, Range, Segmented control, Tabs, Popover menu, Copyable value, Daily ladder, Drop card, Empty state and others | every screen |
| `--line-edge-lit` | - | Button, Disclosure, Segmented control, Case tile, Daily ladder, Copy card, Verify form, Cookie consent, `fair.css`, `result.css`, `system.css` | every screen |
| `--line-lit-top` | - | 15 files: Daily ladder, Section head, Money strip, Account head, Footer, Proof fields, Proof block, Payment panel, `account.css`, `case.css`, `fair.css`, `history.css` and others | every screen |
| `--line-lit-top-soft` | - | Account menu, `home.css`, `responsible.css`, `support.css` | every screen |
| `--line-plate-edge` | - | Category bar, Payment record, Commit block, Deposit dock, Settlement | Case catalogue, Sign in, Case screen, Deposit, Withdrawal, Geo gate; in a layer: Home, Provably fair, Responsible play, My items, Profile, Settings, Public profile, History, Public result, System pages, Cookie consent, Legal and policy, Support and contact |
| `--line-pink-fade` | - | Disclosure, Footer | every screen |
| `--line-ring-soft` | - | Avatar | every screen |
| `--depth-card` | - | 17 files: Drop card, Empty state, Item card, Recent drop card, Withdraw item, Case stage, Data table, Status notice, Settlement, Copy picker, `layout.css`, `history.css` and others | every screen |
| `--depth-shell` | - | Tabs, Header, Rail, `account.css` | every screen |
| `--depth-fair` | - | Money strip, Proof fields, Proof block, `fair.css` | Home, Provably fair, Sign in, Case screen, Deposit, Public result, Cookie consent, Geo gate |
| `--depth-plate-deep` | - | Money strip, Payment panel | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate; in a layer: Provably fair, Case catalogue, Responsible play, My items, Withdrawal, Profile, Settings, Public profile, History, Public result, System pages, Legal and policy, Support and contact |
| `--depth-mode-card` | - | Mode card, `catalogue.css` | Home, Case catalogue, Cookie consent |
| `--depth-mode-art` | - | Mode card, `catalogue.css` | Home, Case catalogue, Cookie consent |
| `--depth-avatar` | - | Avatar | every screen |
| `--depth-act-glow` | - | Button, Range, Segmented control | every screen |
| `--depth-skin-drop` | - | Media slot, Item card, Withdraw item, Copy card, `history.css` | all but Responsible play, System pages |
| `--depth-skin-card` | - | Drop card, Recent drop card, Case stage, How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--depth-skin-prize` | - | Outcome card, Account head, Share card, `result.css` | Case screen, My items, Profile, Settings, Public profile, History, Public result |
| `--depth-case-lift` | - | Money strip, `home.css` | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--depth-skin-lift` | - | Money strip, `home.css` | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--depth-figure-text` | - | Money strip, Account head, Payment panel, `account.css`, `player.css`, `system.css` | Home, Sign in, Case screen, Deposit, My items, Profile, Settings, Public profile, History, System pages, Cookie consent, Geo gate; in a layer: Provably fair, Case catalogue, Responsible play, Withdrawal, Public result, Legal and policy, Support and contact |
| `--depth-stub-text` | - | Money strip, Payment panel | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate; in a layer: Provably fair, Case catalogue, Responsible play, My items, Withdrawal, Profile, Settings, Public profile, History, Public result, System pages, Legal and policy, Support and contact |
| `--bg-hover` | - | Button, Segmented control, Tabs, Popover menu, Account menu, `result.css`, `system.css` | every screen |
| `--bg-active` | - | Button, Segmented control, Tabs, `result.css`, `system.css` | every screen |
| `--depth-card-hover` | - | Drop card, Recent drop card | Sign in, Case screen, Deposit, Geo gate |
| `--depth-before-plate` | - | `case.css` | Sign in, Case screen, Deposit, Geo gate |
| `--depth-observed-row` | - | `case.css` | Sign in, Case screen, Deposit, Geo gate |
| `--bg-toggle-hover` | - | Header, Rail | every screen |
| `--line-focus` | - | 34 files: Button, Checkbox, Disclosure, Favourite toggle, Figure, Radio, Range, Segmented control, Switch, Tabs, Text link, Breadcrumb and others | every screen |
| `--line-act` | - | Button, Checkbox, Radio, Popover menu, Account menu, Payment panel, `deposit.css` | every screen |
| `--line-lit` | - | Button, Favourite toggle, File picker, Text area, Text field, Popover menu, Case tile, Item card, Account menu, Copy card, `catalogue.css` | every screen |
| `--line-control` | - | Button, Checkbox, Radio, Wear bar, Copy picker, `profile.css` | every screen |
| `--bg-error` | - | Badge, Note line | every screen |
| `--line-focus-on-plate` | - | Feed tile, Money strip, Bottom bar, Footer, Ticker, Proof block | every screen |
| `--line-focus-on-plate-pair` | - | Feed tile, Money strip, Ticker | all but Responsible play, System pages |
| `--text-meta-on-plate` | - | Key-value line, Daily ladder, Feed tile, Bottom bar, Footer | every screen |
| `--bg-scrim-sheet` | - | Popover menu, Account menu | every screen |
| `--bg-handle` | - | Popover menu, Account menu | every screen |
| `--depth-menu` | - | Popover menu, Account menu, Cookie consent | every screen |
| `--text-fail` | - | Note line, Account menu, Status notice, `support.css` | every screen |
| `--bg-fail-wash` | - | Account menu, Status notice, `support.css` | every screen |
| `--text-risk-extreme` | - | Case tile, Commit block | Home, Case catalogue, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--bg-error-wash` | - | Account menu, Data table, `history.css` | every screen |
| `--line-edge-lit-on-plate` | - | Money strip, Proof fields, `fair.css` | Home, Provably fair, Sign in, Case screen, Deposit, Public result, Cookie consent, Geo gate |
| `--line-edge-on-plate` | - | Copyable value, Case stage, Footer, Case head, Dialog, `account.css`, `settings.css` | every screen |
| `--line-lit-on-plate` | - | Case stage, Footer, `case.css` | every screen |
| `--text-lead-on-plate` | - | Proof fields, `fair.css` | Provably fair, Public result |
| `--text-on-error` | - | Badge | every screen |
| `--bg-match-wash` | - | Account menu, Status notice, `support.css` | every screen |
| `--text-time` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--button-primary-bg-hover` | - | Button | every screen |
| `--button-ghost-bg` | - | Button | every screen |
| `--button-ghost-bg-hover` | - | Button, File picker | every screen |
| `--button-ghost-depth-hover` | - | Button | every screen |
| `--button-depth-active` | - | Button | every screen |
| `--button-close-bg` | - | Button | every screen |
| `--button-bg-disabled` | - | Button | every screen |
| `--account-head-contact-bg` | - | Account head | My items, Profile, Settings, Public profile, History |
| `--avatar-bg-bot` | - | Avatar | every screen |
| `--badge-bg-bonus` | - | Badge | every screen |
| `--bottom-bar-edge` | - | Bottom bar | every screen |
| `--case-head-depth` | - | Case head | Sign in, Case screen, Deposit, Geo gate |
| `--case-stage-card-bg` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--case-stage-tier-1` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--case-stage-tier-7` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--copy-value-bg-on-plate` | - | Copyable value | Provably fair, Sign in, Case screen, Deposit, My items, Withdrawal, History, Public result, System pages, Geo gate, Support and contact; in a layer: Home, Case catalogue, Responsible play, Profile, Settings, Public profile, Cookie consent, Legal and policy |
| `--daily-hue-legend` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--daily-tier-lit-hover` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--daily-tier-lift-hover` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--daily-tier-lift-live-hover` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--data-table-row-edge` | - | Data table | Sign in, Case screen, Deposit, History, Geo gate |
| `--banner-edge` | - | Event banner, `layout.css` | every screen |
| `--feed-tile-ring-mid` | - | Feed tile | all but Responsible play, System pages |
| `--feed-tile-ring-foot` | - | Feed tile | all but Responsible play, System pages |
| `--footer-pay-bg-hover` | - | Footer | every screen |
| `--footer-panel-bg` | - | Footer | every screen |
| `--footer-note-bg` | - | Footer | every screen |
| `--footer-pay-bg` | - | Footer | every screen |
| `--footer-live-dot` | - | Footer | every screen |
| `--footer-target-ring` | - | Footer | every screen |
| `--hero-trust-depth-hover` | - | Hero | Home, Cookie consent |
| `--item-card-wash` | - | Item card | My items, Public profile, History |
| `--media-case-glow` | - | Media slot | all but Responsible play, System pages |
| `--money-strip-panel-bg-hover` | - | Money strip | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--money-strip-card-filter-hover` | - | Money strip | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--outcome-tab-edge` | - | Outcome card | Case screen |
| `--outcome-tab-up-ink` | - | Outcome card | Case screen |
| `--outcome-card-depth` | - | Outcome card | Case screen |
| `--pay-panel-prov-ring` | - | Payment panel | Deposit; in a layer: all but Deposit |
| `--rail-foot-line` | - | Rail | every screen |
| `--rail-drawer-depth-open` | - | Rail | every screen |
| `--range-thumb-line` | - | Range | Withdrawal; in a layer: Case catalogue |
| `--steps-halo-now` | - | Status steps, Dialog | Sign in, Deposit, Withdrawal; in a layer: all but Sign in, Deposit, Withdrawal |
| `--switch-line` | - | Switch | Settings |
| `--switch-thumb` | - | Switch | Settings |
| `--ticker-chip-lit` | - | Ticker | all but Responsible play, System pages |
| `--case-how-ruler-under` | - | How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |

## If a primitive changes

The raw values. A colour reaches the screens through the roles it carries; the rest is read directly.

| Token | Carries | Read by | What may move |
|---|---|---|---|
| `--color-ground` | `--gradient-banner-foot`, `--gradient-banner-foot-narrow`, `--gradient-burger-ink`, `--text-on-accent`, `--bg-page`, `--line-focus-on-plate-pair`, `--text-on-error`, `--account-head-contact-bg` | through the tokens beside it | every screen |
| `--color-ticker` | `--bg-bar` | through the tokens beside it | every screen |
| `--color-card` | `--gradient-feed-plate`, `--bg-card`, `--bg-hover` | through the tokens beside it | every screen |
| `--color-card-2` | `--bg-menu` | through the tokens beside it | every screen |
| `--color-raised` | - | Avatar | every screen |
| `--color-pink` | `--gradient-mode-cases`, `--gradient-edge-pink`, `--gradient-trust-edge`, `--gradient-daily-legend`, `--color-pink-on-dark`, `--color-ticker-halo`, `--gradient-spend-stub`, `--gradient-stage-bam`, `--shadow-stage-wave`, `--text-link`, `--text-link-on-plate`, `--bg-lit`, `--line-lit`, `--line-lit-on-plate`, `--daily-hue-legend`, `--media-case-glow`, `--ticker-chip-lit` | `motion.js` | every screen |
| `--color-blue` | `--color-rail-icon-cyan`, `--accent-cool`, `--text-time` | `motion.js` | every screen |
| `--color-gold` | `--accent-gold` | through the tokens beside it | every screen |
| `--color-money` | `--text-money`, `--text-money-on-plate`, `--badge-bg-bonus` | `motion.js` | every screen |
| `--color-green` | `--text-match`, `--text-match-on-plate`, `--bg-match`, `--footer-live-dot` | through the tokens beside it | every screen |
| `--color-text-hi` | `--color-rail-icon-red`, `--color-rail-icon-cyan`, `--color-pink-on-dark`, `--gradient-burger`, `--gradient-stage-bam`, `--gradient-paper`, `--gradient-paper-panel`, `--gradient-paper-feed`, `--text-hi`, `--text-on-plate`, `--bg-mark`, `--bg-mark-on-plate`, `--line-focus`, `--line-focus-on-plate`, `--pay-panel-prov-ring`, `--range-thumb-line` | Feed tile | every screen |
| `--color-text` | `--text-base`, `--text-base-on-plate` | through the tokens beside it | every screen |
| `--color-text-muted` | `--text-meta`, `--line-control`, `--text-meta-on-plate` | through the tokens beside it | every screen |
| `--color-rarity-1` | `--bg-rarity-1`, `--case-stage-tier-1` | through the tokens beside it | all but Responsible play, System pages |
| `--color-rarity-2` | `--color-rail-icon-red`, `--color-plate-r2-a`, `--gradient-mode-showdowns`, `--bg-rarity-2` | a page's own `style` | every screen |
| `--color-rarity-3` | `--bg-rarity-3` | a page's own `style` | all but Responsible play, System pages |
| `--color-rarity-4` | `--color-plate-r4-a`, `--bg-rarity-4` | a page's own `style` | all but Responsible play, System pages |
| `--color-rarity-5` | `--gradient-mode-battles`, `--bg-rarity-5` | a page's own `style` | every screen |
| `--color-rarity-6` | `--bg-rarity-6` | through the tokens beside it | all but Responsible play, System pages |
| `--size-xl` | - | Figure, Payment panel | every screen |
| `--size-l` | - | Tabs, Case tile, Daily ladder, Empty state, Mode card, Money strip, Dialog, `system.css` | all but Provably fair, Responsible play, Legal and policy, Support and contact; in a layer: Provably fair, Responsible play, Legal and policy, Support and contact |
| `--size-m` | - | 17 files: Figure, Tabs, Daily ladder, Drop card, Event banner, Recent drop card, Money strip, Copy card, Commit block, Verify form, Sign-in block, Dialog and others | every screen |
| `--size-s` | - | 14 files: Segmented control, Tabs, Daily ladder, Outcome card, Account menu, Recent drop card, Field, Case stage, Footer, `base.css`, `case.css`, `history.css` and others | every screen |
| `--size-xs` | - | 19 files: Button, Text link, Hero, Popover menu, Case tile, Daily ladder, Drop card, Event banner, Feed tile, Mode card, Outcome card, Money strip and others | every screen |
| `--radius-s` | - | 26 files: Badge, Button, Disclosure, Favourite toggle, Popover menu, Case tile, Copyable value, Daily ladder, Event banner, Feed tile, Item card, Account menu and others | every screen |
| `--radius-m` | - | 40 files: Popover menu, Case tile, Category bar, Daily ladder, Drop card, Empty state, Feed tile, Item card, Outcome card, Account menu, Recent drop card, Withdraw item and others | every screen |
| `--radius-l` | - | Tabs, Popover menu, Account menu, Account head, Footer, Case head, `player.css`, `result.css`, `system.css` | every screen |
| `--radius-pill` | - | Range, Switch, Wear bar, Ticker | all but Responsible play, System pages |
| `--font-family` | - | 14 files: Daily ladder, Feed tile, Mode card, Money strip, Account head, Bottom bar, Data table, Footer, Header, Rail, Ticker, Cookie consent and others | every screen |
| `--space-1` | - | 62 files: Button, Favourite toggle, Figure, File picker, Key-value line, Range, Status steps, Switch, Tabs, Text link, Popover menu, Wear bar and others | every screen |
| `--space-2` | `--gradient-burger`, `--gradient-burger-ink` | 72 files: Badge, Button, Favourite toggle, Figure, File picker, Key-value line, Logo, Note line, Range, Segmented control, Tabs, Hero and others | every screen |
| `--space-3` | `--gradient-burger`, `--gradient-burger-ink` | 77 files: Button, Checkbox, Disclosure, File picker, Key-value line, Radio, Segmented control, Status steps, Switch, Text area, Text field, Text link and others | every screen |
| `--space-4` | `--grid-gap` | 63 files: Disclosure, Prose, Tabs, Hero, Popover menu, Case tile, Category bar, Copyable value, Daily ladder, Drop card, Empty state, Event banner and others | every screen |
| `--space-5` | - | 50 files: Badge, Disclosure, Tabs, Text link, Hero, Popover menu, Case tile, Daily ladder, Empty state, Event banner, Item card, Outcome card and others | every screen |
| `--space-6` | - | 23 files: Popover menu, Category bar, Chosen method, Payment record, Account head, Footer, Mode row, How this case works, Payment panel, Dialog, Settlement, `layout.css` and others | every screen |
| `--space-7` | - | Withdraw item, `layout.css`, `legal.css`, `system.css` | every screen |
| `--color-line-soft` | `--line-soft`, `--bottom-bar-edge` | through the tokens beside it | every screen |
| `--color-line` | `--line-panel`, `--switch-line` | through the tokens beside it | every screen |
| `--shadow-panel` | - | Popover menu | every screen |
| `--size-unit` | - | 40 files: Button, Figure, Key-value line, Amount field, Case tile, Category bar, Chosen method, Copyable value, Daily ladder, Drop card, Event banner, Item card and others | every screen |
| `--size-chip` | - | 44 files: Badge, Button, Figure, Key-value line, Note line, Segmented control, Status steps, Text field, Breadcrumb, Hero, Popover menu, Case tile and others | every screen |
| `--size-label` | - | 49 files: Button, Checkbox, Favourite toggle, Figure, File picker, Key-value line, Note line, Radio, Status steps, Switch, Tabs, Text area and others | every screen |
| `--size-text` | - | 61 files: Button, Disclosure, Note line, Prose, Text area, Text field, Text link, Breadcrumb, Hero, Popover menu, Case tile, Daily ladder and others | every screen |
| `--size-title` | - | 20 files: Favourite toggle, Figure, Case tile, Daily ladder, Drop card, Mode card, Account menu, Recent drop card, Section head, Money strip, Footer, Status notice and others | every screen |
| `--size-stat` | - | Figure, Outcome card, Dialog | every screen |
| `--size-ticker` | - | Ticker | all but Responsible play, System pages |
| `--size-banner` | - | Event banner | Home, Cookie consent |
| `--size-edge` | - | 52 files: Button, Checkbox, Disclosure, Favourite toggle, Figure, File picker, Key-value line, Radio, Range, Segmented control, Status steps, Switch and others | every screen |
| `--color-text-soft` | `--text-body`, `--text-body-on-plate`, `--switch-thumb` | through the tokens beside it | every screen |
| `--color-risk-low` | `--text-risk-low` | through the tokens beside it | Home, Case catalogue, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--color-risk-mid` | `--text-risk-mid` | through the tokens beside it | Home, Case catalogue, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--color-risk-high` | `--text-risk-high` | through the tokens beside it | Home, Case catalogue, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--color-skull-off` | `--text-risk-off` | through the tokens beside it | Home, Case catalogue, Cookie consent |
| `--size-micro` | - | `case.css` | Sign in, Case screen, Deposit, Geo gate |
| `--shape-hex-fill` | - | Drop card, Feed tile, Item card, Outcome card, Recent drop card, Withdraw item, Share card, Case stage, How this case works, `case.css`, `history.css`, `result.css` | all but Responsible play, System pages |
| `--color-mode-light` | `--bg-prose-light` | through the tokens beside it | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--color-card-hover` | `--bg-active` | through the tokens beside it | every screen |
| `--blur-mode` | - | Item card | My items, Public profile, History |
| `--motion-drift` | - | Event banner | Home, Cookie consent |
| `--motion-sway` | - | Event banner | Home, Cookie consent |
| `--motion-snow` | - | Event banner | Home, Cookie consent |
| `--size-rail` | - | Rail, Cookie consent, `layout.css` | every screen |
| `--size-rail-collapsed` | - | Rail, Cookie consent, `layout.css` | every screen |
| `--size-header` | - | Header, Rail, `layout.css` | every screen |
| `--size-content` | - | Event banner | Home, Cookie consent |
| `--size-bar` | - | Bottom bar, Settlement, Cookie consent, `layout.css`, `account.css` | every screen |
| `--size-measure` | - | 18 files: Note line, Prose, Daily ladder, Empty state, Section head, Money strip, Commit block, Status notice, Proof block, Dialog, `case.css`, `deposit.css` and others | every screen |
| `--size-tap` | - | 40 files: Button, Checkbox, Favourite toggle, File picker, Key-value line, Range, Segmented control, Tabs, Text link, Breadcrumb, Popover menu, Acts row and others | every screen |
| `--bp-layer-float` | - | nobody | nowhere |
| `--bp-shell-wide` | - | nobody | nowhere |
| `--container-page` | - | `layout.css` | every screen |
| `--grid-gap` | - | Case grid | Home, Case catalogue, Cookie consent |
| `--grid-col-min` | - | Item grid | My items, Public profile, History |
| `--size-page-title` | - | Page title, `catalogue.css`, `result.css` | Provably fair, Case catalogue, Responsible play, Public profile, Public result, System pages, Legal and policy, Support and contact |
| `--size-block-title` | - | Chosen method, Account head | Deposit, My items, Profile, Settings, Public profile, History; in a layer: Home, Provably fair, Case catalogue, Responsible play, Sign in, Case screen, Withdrawal, Public result, System pages, Cookie consent, Geo gate, Legal and policy, Support and contact |
| `--icon-box` | - | Icon | every screen |
| `--icon-battle` | - | Icon | every screen |
| `--icon-target` | - | Icon | every screen |
| `--icon-arrow-up` | - | Icon | every screen |
| `--icon-users` | - | Icon | every screen |
| `--icon-pulse` | - | Icon | every screen |
| `--icon-star` | - | Icon | every screen |
| `--icon-home` | - | Icon | every screen |
| `--icon-user` | - | Icon | every screen |
| `--icon-history` | - | Icon | every screen |
| `--icon-mail` | - | Icon | every screen |
| `--icon-send` | - | Icon | every screen |
| `--icon-share` | - | Icon | every screen |
| `--icon-search` | - | Icon | every screen |
| `--icon-filter` | - | Icon | every screen |
| `--icon-settings` | - | Icon | every screen |
| `--icon-shield` | - | Icon | every screen |
| `--icon-out` | - | Icon | every screen |
| `--icon-like` | - | Icon | every screen |
| `--icon-cup` | - | Icon | every screen |
| `--icon-calendar` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--icon-sound` | - | Icon | every screen |
| `--icon-mute` | - | Icon | every screen |
| `--icon-gift` | - | Icon | every screen |
| `--icon-dollar` | - | Icon | every screen |
| `--icon-swap` | - | Icon | every screen |
| `--icon-diamond` | - | Icon | every screen |
| `--icon-pistol` | - | Icon | every screen |
| `--icon-facebook` | - | Icon | every screen |
| `--icon-youtube` | - | Icon | every screen |
| `--icon-instagram` | - | Icon | every screen |
| `--icon-tiktok` | - | Icon | every screen |
| `--icon-telegram` | - | Icon | every screen |
| `--icon-steam` | - | Icon | every screen |
| `--icon-google` | - | Icon | every screen |
| `--icon-discord` | - | Icon | every screen |
| `--icon-x` | - | Icon | every screen |
| `--color-button` | `--gradient-mode-cases-deep`, `--gradient-mode-cases-card`, `--gradient-spend-stub`, `--bg-act`, `--line-act` | through the tokens beside it | every screen |
| `--color-button-hover` | `--button-primary-bg-hover` | through the tokens beside it | every screen |
| `--color-fair` | `--gradient-fair`, `--gradient-footer-fair` | through the tokens beside it | every screen |
| `--color-tile` | `--bg-tile`, `--footer-pay-bg` | through the tokens beside it | every screen |
| `--color-rail-icon-red` | - | Icon | every screen |
| `--color-rail-icon-cyan` | - | Icon | every screen |
| `--color-plate-r2-a` | - | a page's own `style` | Home, Cookie consent |
| `--color-plate-r2-b` | - | a page's own `style` | Home, Cookie consent |
| `--color-plate-r4-a` | - | a page's own `style` | Home, Cookie consent |
| `--color-plate-r4-b` | - | a page's own `style` | Home, Cookie consent |
| `--size-drop-v4` | - | Feed tile, Item card, Withdraw item | all but Responsible play, System pages |
| `--size-tile` | - | Button, Logo, Popover menu, Section head, Footer, Header, Rail, Status notice, Payment panel, `player.css`, `support.css` | every screen |
| `--size-button-l` | - | Button, Text field, Daily ladder, Event banner, Header, `history.css` | every screen |
| `--size-field` | - | Text area, Text field, Popover menu, Field, Limits panel, Payment panel, `settings.css` | every screen |
| `--size-button-m` | - | Button, Favourite toggle, Text area, Popover menu, Case tile, Mode card, Account menu, Footer, Header, `history.css`, `settings.css` | every screen |
| `--size-button-s` | - | Button, Segmented control, Filter chip, Item card, Account head, Header, `account.css`, `player.css`, `profile.css` | every screen |
| `--radius-card` | `--radius-tile` | 36 files: Disclosure, Media slot, Hero, Popover menu, Copyable value, Daily ladder, Empty state, Event banner, Filter chip, Mode card, Outcome card, Account menu and others | every screen |
| `--radius-tile` | - | Button, Popover menu, Section head, Footer, Header, Rail, Status notice, `case.css`, `player.css`, `support.css` | every screen |
| `--radius-button` | - | 13 files: Button, Favourite toggle, File picker, Segmented control, Text area, Text field, Popover menu, Daily ladder, Mode card, `layout.css`, `catalogue.css`, `home.css` and others | every screen |
| `--shadow-button` | `--depth-act-glow` | through the tokens beside it | every screen |
| `--shadow-tile-edge` | `--shadow-shell`, `--shadow-shell-paper` | through the tokens beside it | every screen |
| `--motion-ease-pop` | - | Case tile, Drop card, Feed tile, Item card, Mode card, Recent drop card, Money strip, How this case works | all but Responsible play, System pages |
| `--gradient-mode-cases` | `--bg-mode-cases` | through the tokens beside it | every screen |
| `--gradient-mode-cases-deep` | - | Payment panel | Deposit; in a layer: all but Deposit |
| `--gradient-mode-battles` | `--bg-mode-battles` | through the tokens beside it | every screen |
| `--gradient-mode-showdowns` | `--bg-mode-showdowns` | through the tokens beside it | every screen |
| `--gradient-mode-upgrade` | `--bg-mode-upgrade` | through the tokens beside it | every screen |
| `--gradient-panel` | `--bg-panel`, `--footer-panel-bg` | through the tokens beside it | every screen |
| `--gradient-stripes` | `--bg-stripes` | through the tokens beside it | every screen |
| `--gradient-button-stripes` | `--bg-act-stripes` | through the tokens beside it | every screen |
| `--gradient-button-sheen` | - | Button | every screen |
| `--shape-arrow` | - | Text link | every screen |
| `--shape-tick` | - | Verify form | Provably fair |
| `--shape-hex-inner` | - | Drop card, Feed tile, Item card, Outcome card, Recent drop card, Withdraw item, Share card, Case stage, Data table, How this case works, `history.css`, `result.css` | all but Responsible play, System pages |
| `--shape-feed-ring` | - | Feed tile | all but Responsible play, System pages |
| `--shape-ring-mask` | - | Rare mark | all but Responsible play, System pages |
| `--shape-hex-glow` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--icon-heart` | - | Favourite toggle, Icon | every screen |
| `--icon-crown` | - | Feed tile | all but Responsible play, System pages |
| `--icon-bolt` | - | Icon | every screen |
| `--icon-question` | - | Icon | every screen |
| `--radius-xs` | - | 32 files: Button, Checkbox, Figure, Range, Tabs, Text link, Breadcrumb, Hero, Popover menu, Wear bar, Case tile, Chosen method and others | every screen |
| `--color-up` | `--text-up`, `--outcome-tab-up-ink` | through the tokens beside it | Sign in, Case screen, Deposit, Withdrawal, Geo gate; in a layer: Home, Provably fair, Case catalogue, Responsible play, My items, Profile, Settings, Public profile, History, Public result, System pages, Cookie consent, Legal and policy, Support and contact |
| `--color-down` | `--text-down` | through the tokens beside it | Sign in, Case screen, Deposit, Geo gate |
| `--color-button-ghost` | `--button-ghost-bg` | through the tokens beside it | every screen |
| `--color-button-ghost-hover` | `--button-ghost-bg-hover`, `--steps-halo-now` | through the tokens beside it | every screen |
| `--shadow-button-ghost` | `--button-ghost-depth-hover` | through the tokens beside it | every screen |
| `--shadow-button-press` | `--button-depth-active` | through the tokens beside it | every screen |
| `--color-disabled` | `--button-bg-disabled` | Case tile | every screen |
| `--shadow-edge` | `--line-edge`, `--line-edge-on-plate`, `--banner-edge` | through the tokens beside it | every screen |
| `--shadow-field` | `--line-field` | through the tokens beside it | every screen |
| `--color-veil` | `--bg-veil` | through the tokens beside it | every screen |
| `--color-veil-soft` | `--button-close-bg` | through the tokens beside it | every screen |
| `--color-error` | `--text-error`, `--line-error`, `--bg-error` | through the tokens beside it | every screen |
| `--color-badge-ink` | - | Badge | every screen |
| `--gradient-row` | `--bg-row` | through the tokens beside it | all but Case screen, Geo gate; in a layer: Case screen, Geo gate |
| `--shadow-avatar` | - | Avatar | every screen |
| `--shadow-avatar-s` | - | Avatar | every screen |
| `--size-hairline` | `--shadow-rail-drawer` | 51 files: Checkbox, Disclosure, Favourite toggle, Key-value line, Note line, Radio, Tabs, Hero, Popover menu, Case tile, Category bar, Daily ladder and others | every screen |
| `--tracking-caps` | - | Badge, Button, Breadcrumb, Feed tile, Money strip, Rail, Proof fields, Proof block, Payment panel | every screen |
| `--tracking-label` | - | 34 files: Key-value line, Amount field, Category bar, Chosen method, Copyable value, Drop card, Event banner, Feed tile, Item card, Outcome card, Recent drop card, Withdraw item and others | every screen |
| `--size-button-l-pad` | - | Button | every screen |
| `--size-button-m-pad` | - | Button | every screen |
| `--size-button-s-pad` | - | Button, Segmented control, Mode card | every screen |
| `--size-badge` | - | Badge, Tabs, `layout.css` | every screen |
| `--size-avatar-s` | - | Avatar | every screen |
| `--size-avatar-m` | - | Avatar | every screen |
| `--size-close` | - | Button | every screen |
| `--size-row` | - | Disclosure, Field, Settlement, `deposit.css` | Home, Provably fair, Responsible play, Sign in, Deposit, Withdrawal, Settings, Cookie consent, Legal and policy, Support and contact; in a layer: Case catalogue, Case screen, My items, Profile, Public profile, History, Public result, System pages, Geo gate |
| `--size-mark` | - | Disclosure | Home, Provably fair, Deposit, Withdrawal, Cookie consent, Legal and policy, Support and contact; in a layer: Case catalogue, Responsible play, Sign in, Case screen, My items, Profile, Settings, Public profile, History, Public result, System pages, Geo gate |
| `--size-check` | - | Checkbox, Disclosure, Radio, Range, Status steps, Popover menu, Case tile, Item card, Cookie consent, `catalogue.css` | every screen |
| `--size-switch-w` | - | Switch | Settings |
| `--size-lead` | - | Button, Disclosure, Prose, Account menu, `fair.css`, `home.css`, `support.css` | every screen |
| `--color-text-lead` | `--text-lead`, `--text-lead-on-plate` | through the tokens beside it | Home, Provably fair, Case catalogue, Responsible play, Public result, Cookie consent, Legal and policy |
| `--color-well` | `--bg-well` | through the tokens beside it | Home, Provably fair, Responsible play, Deposit, Withdrawal, Profile, Cookie consent, Legal and policy, Support and contact; in a layer: Case catalogue, Sign in, Case screen, My items, Settings, Public profile, History, Public result, System pages, Geo gate |
| `--color-tile-veil` | `--bg-tile-veil`, `--copy-value-bg-on-plate` | through the tokens beside it | Home, Provably fair, Case catalogue, Sign in, Case screen, Deposit, My items, Withdrawal, History, Public result, System pages, Cookie consent, Geo gate, Support and contact; in a layer: Responsible play, Profile, Settings, Public profile, Legal and policy |
| `--gradient-edge-pink` | `--line-pink-fade` | through the tokens beside it | every screen |
| `--tracking-link` | - | Button, Segmented control, Text link, Outcome card, Account menu, Money strip, Account head, `player.css` | every screen |
| `--size-switch-h` | - | Switch | Settings |
| `--size-badge-text` | - | Badge | every screen |
| `--size-badge-pad` | - | Badge, Daily ladder | every screen |
| `--size-tile-icon` | - | Button, Popover menu, Category bar, Empty state, Section head, Status notice, `case.css`, `player.css`, `support.css` | every screen |
| `--color-case-violet` | `--bg-case-violet` | through the tokens beside it | Home, Case catalogue, Cookie consent |
| `--shadow-skin-drop` | `--depth-skin-drop` | through the tokens beside it | all but Responsible play, System pages |
| `--shape-case-rim` | - | Media slot, Money strip, `home.css` | all but Responsible play, System pages |
| `--color-scrim` | `--bg-scrim` | through the tokens beside it | every screen |
| `--color-rare-fire` | - | Case tile | Home, Case catalogue, Cookie consent |
| `--color-rare-zap` | - | Feed tile | all but Responsible play, System pages |
| `--color-rarity-7` | `--bg-rarity-7`, `--case-stage-tier-7` | a page's own `style` | all but Responsible play, System pages |
| `--color-risk-extreme` | `--text-risk-extreme` | through the tokens beside it | Home, Case catalogue, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--color-plate-r1-a` | - | the light theme | nothing in the product |
| `--color-plate-r1-b` | `--gradient-daily-elite` | through the tokens beside it | Home, Case catalogue, Cookie consent |
| `--color-plate-r5-b` | `--gradient-rail-giveaways` | through the tokens beside it | every screen |
| `--motion-rail-icon` | - | Icon, Rail | every screen |
| `--motion-ease-rail-icon` | - | Icon, Rail | every screen |
| `--space-hair` | `--gradient-burger`, `--gradient-burger-ink` | 26 files: Favourite toggle, Figure, Icon, Segmented control, Popover menu, Wear bar, Case tile, Event banner, Money strip, Commit block, Footer, Header and others | every screen |
| `--space-thin` | - | Hero, Case tile, Event banner, Money strip, Account head, Bottom bar, Commit block, Footer, Header, How this case works, `case.css` | every screen |
| `--space-1-5` | `--gradient-burger`, `--gradient-burger-ink` | 37 files: Button, Figure, Breadcrumb, Popover menu, Case tile, Daily ladder, Drop card, Event banner, Feed tile, Item card, Mode card, Outcome card and others | every screen |
| `--space-1-75` | - | Feed tile, Outcome card, Account menu, Case stage, Header, Rail, How this case works, `case.css`, `home.css` | every screen |
| `--space-2-5` | - | 33 files: Button, Hero, Popover menu, Case tile, Chosen method, Daily ladder, Drop card, Event banner, Outcome card, Account menu, Recent drop card, Money strip and others | every screen |
| `--space-3-5` | - | 26 files: Button, Case tile, Daily ladder, Drop card, Account menu, Recent drop card, Section head, Money strip, Field, Case stage, Commit block, Data table and others | every screen |
| `--space-4-25` | - | Button, Drop card, Outcome card, Recent drop card, Commit block, Footer, How this case works, Case head, Sign-in block, `home.css` | every screen |
| `--space-5-5` | - | Daily ladder, Event banner, Footer, Header, Mode row, Dialog, `layout.css`, `case.css`, `home.css` | every screen |
| `--size-head-l` | - | Figure, Hero, Daily ladder, Event banner, Section head, Money strip, Deposit dock | every screen |
| `--size-lift` | - | Drop card, Recent drop card, Footer, Rail, Payment panel, `deposit.css` | every screen |
| `--size-tier-bar` | - | Drop card, Outcome card, Recent drop card, Case stage, `result.css` | Sign in, Case screen, Deposit, Public result, Geo gate |
| `--size-tier-bar-w` | - | Drop card, Outcome card, Recent drop card, `result.css` | Sign in, Case screen, Deposit, Public result, Geo gate |
| `--size-ring-stroke` | - | Drop card, Outcome card, Recent drop card, Case stage, How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--size-ring-glow-near` | - | Drop card, Outcome card, Recent drop card, How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--size-ring-glow-far` | - | Drop card, Outcome card, Recent drop card, How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--size-card-art` | - | Drop card, Recent drop card, How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--size-card-art-s` | - | Item card, Outcome card, Recent drop card | Sign in, Case screen, Deposit, My items, Public profile, History, Geo gate |
| `--tracking-title` | - | Hero, Footer | every screen |
| `--tracking-case-name` | - | Case tile | Home, Case catalogue, Cookie consent |
| `--tracking-score` | - | Hero, Page title, Money strip, Account head, Share card, `catalogue.css`, `result.css`, `system.css` | all but Withdrawal |
| `--color-head-upgrade` | - | Section head | all but Public result, System pages; in a layer: Public result, System pages |
| `--color-head-battles` | `--gradient-edge-blue` | Section head | every screen |
| `--color-head-showdowns` | - | Section head | all but Public result, System pages; in a layer: Public result, System pages |
| `--color-trustpilot` | `--gradient-trust-edge` | Hero | Home, Cookie consent |
| `--color-trust-plate` | - | Hero | Home, Cookie consent |
| `--color-trust-off` | - | Hero | Home, Cookie consent |
| `--color-trust-rule` | - | Hero | Home, Cookie consent |
| `--color-fav-plate` | - | Case tile | Home, Case catalogue, Cookie consent |
| `--color-price-plate` | `--bg-price-plate` | through the tokens beside it | Home, Case catalogue, Sign in, Cookie consent; in a layer: all but Home, Case catalogue, Sign in, Cookie consent |
| `--gradient-trust` | - | Hero | Home, Cookie consent |
| `--gradient-trust-edge` | - | Hero | Home, Cookie consent |
| `--gradient-trust-sweep` | `--bg-sweep` | through the tokens beside it | Home, Deposit, Cookie consent; in a layer: all but Home, Deposit, Cookie consent |
| `--gradient-case-gold` | `--bg-case-gold` | through the tokens beside it | every screen |
| `--gradient-case-violet` | - | Case tile | Home, Case catalogue, Cookie consent |
| `--gradient-fade-up` | - | Case tile | Home, Case catalogue, Cookie consent |
| `--shadow-tile-lit` | `--shadow-footer-plate`, `--line-lit-top` | through the tokens beside it | every screen |
| `--shadow-edge-lit` | `--shadow-trust`, `--line-edge-lit`, `--line-edge-lit-on-plate` | through the tokens beside it | every screen |
| `--shadow-price-edge` | - | Case tile | Home, Case catalogue, Cookie consent |
| `--shadow-trust` | - | Hero | Home, Cookie consent |
| `--shadow-trust-hover` | `--hero-trust-depth-hover` | through the tokens beside it | Home, Cookie consent |
| `--shadow-tip` | - | Case tile | Home, Case catalogue, Cookie consent |
| `--shape-tip-tail` | - | Case tile | Home, Case catalogue, Cookie consent |
| `--motion-ease-settle` | - | Event banner, Case stage, Payment panel | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate; in a layer: Provably fair, Case catalogue, Responsible play, My items, Withdrawal, Profile, Settings, Public profile, History, Public result, System pages, Legal and policy, Support and contact |
| `--motion-ease-bounce` | - | Case tile | Home, Case catalogue, Cookie consent |
| `--motion-trust-sweep` | - | Hero | Home, Cookie consent |
| `--motion-stagger` | - | Hero | Home, Cookie consent |
| `--motion-stagger-bolt` | - | Case tile | Home, Case catalogue, Cookie consent |
| `--color-daily-silver` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--color-plate-veil` | `--bg-plate-veil` | through the tokens beside it | Home, Case catalogue, Public profile, Cookie consent |
| `--color-daily-chip` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--shadow-tile-lit-hover` | `--daily-tier-lit-hover` | through the tokens beside it | Home, Case catalogue, Cookie consent |
| `--shadow-tile-lit-live` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--shadow-daily-lift` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--shadow-daily-lift-hover` | `--daily-tier-lift-hover` | through the tokens beside it | Home, Case catalogue, Cookie consent |
| `--shadow-daily-lift-live-hover` | `--daily-tier-lift-live-hover` | through the tokens beside it | Home, Case catalogue, Cookie consent |
| `--shadow-daily-name` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--shadow-daily-skin` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--gradient-daily-panel` | `--bg-daily-panel` | through the tokens beside it | Home, Case catalogue, Profile, Cookie consent |
| `--gradient-daily-fade` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--gradient-daily-fade-s` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--gradient-daily-silver` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--gradient-daily-guardian` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--gradient-daily-legend` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--gradient-daily-elite` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--tracking-tight` | - | Mode card | Home, Cookie consent |
| `--shape-daily-rim` | - | Daily ladder | Home, Case catalogue, Cookie consent |
| `--color-banner` | - | Event banner | Home, Cookie consent |
| `--color-banner-clock-narrow` | - | Event banner | Home, Cookie consent |
| `--color-banner-cell` | - | Event banner | Home, Cookie consent |
| `--color-banner-rule` | - | Event banner | Home, Cookie consent |
| `--shadow-banner` | - | `layout.css` | every screen |
| `--shadow-banner-clock` | - | Event banner | Home, Cookie consent |
| `--shadow-banner-title` | - | Event banner | Home, Cookie consent |
| `--filter-banner-plate` | - | Event banner | Home, Cookie consent |
| `--filter-banner-flare` | - | Event banner | Home, Cookie consent |
| `--filter-banner-flare-still` | - | Event banner | Home, Cookie consent |
| `--blur-banner-clock` | - | Event banner, Ticker | all but Responsible play, System pages |
| `--tracking-banner-unit-narrow` | - | Event banner | Home, Cookie consent |
| `--gradient-banner-shade` | - | Event banner | Home, Cookie consent |
| `--gradient-banner-shade-narrow` | - | Event banner | Home, Cookie consent |
| `--gradient-banner-foot` | - | Event banner | Home, Cookie consent |
| `--gradient-banner-foot-narrow` | - | Event banner | Home, Cookie consent |
| `--gradient-banner-hero-mask` | - | Event banner | Home, Cookie consent |
| `--gradient-banner-hero-mask-narrow` | - | Event banner | Home, Cookie consent |
| `--gradient-banner-story-mask-narrow` | - | Event banner | Home, Cookie consent |
| `--gradient-banner-art-mask` | - | Event banner | Home, Cookie consent |
| `--gradient-banner-sweep` | - | Event banner | Home, Cookie consent |
| `--gradient-banner-snow-near` | - | Event banner | Home, Cookie consent |
| `--gradient-banner-snow-far` | - | Event banner | Home, Cookie consent |
| `--motion-banner-pulse` | - | Event banner | Home, Cookie consent |
| `--motion-banner-pulse-fast` | - | Event banner | Home, Cookie consent |
| `--motion-banner-snow-near` | - | Event banner | Home, Cookie consent |
| `--motion-banner-snow-far` | - | Event banner | Home, Cookie consent |
| `--motion-banner-sweep` | - | Event banner | Home, Cookie consent |
| `--motion-banner-sweep-fast` | - | Event banner | Home, Cookie consent |
| `--motion-banner-lean` | - | Event banner | Home, Cookie consent |
| `--motion-banner-fade` | - | Event banner | Home, Cookie consent |
| `--gradient-feed-plate` | `--bg-feed-plate` | through the tokens beside it | all but Responsible play, System pages |
| `--gradient-feed-back` | - | Feed tile | all but Responsible play, System pages |
| `--shadow-feed-tile` | - | Feed tile | all but Responsible play, System pages |
| `--shadow-feed-skin` | - | Feed tile | all but Responsible play, System pages |
| `--shadow-feed-text` | - | Feed tile | all but Responsible play, System pages |
| `--color-feed-ring-deep` | `--feed-tile-ring-foot` | through the tokens beside it | all but Responsible play, System pages |
| `--color-avatar-bot` | `--avatar-bg-bot` | through the tokens beside it | every screen |
| `--shadow-avatar-bot` | `--line-ring-soft`, `--footer-target-ring` | through the tokens beside it | every screen |
| `--gradient-mode-cases-card` | `--bg-mode-cases-card` | through the tokens beside it | Home, Case catalogue, My items, Profile, Settings, Public profile, History, Cookie consent |
| `--gradient-mode-foot` | - | Mode card | Home, Cookie consent |
| `--shadow-mode-card` | `--depth-mode-card` | through the tokens beside it | Home, Case catalogue, Cookie consent |
| `--shadow-mode-art` | `--depth-mode-art` | through the tokens beside it | Home, Case catalogue, Cookie consent |
| `--shadow-mode-art-warm` | - | Mode card | Home, Cookie consent |
| `--shadow-mode-knife` | - | Mode card | Home, Cookie consent |
| `--shadow-mode-name` | - | Mode card | Home, Cookie consent |
| `--shadow-mode-line` | - | Mode card | Home, Cookie consent |
| `--color-mode-later` | - | Mode card | Home, Cookie consent |
| `--shadow-mode-later` | - | Mode card | Home, Cookie consent |
| `--blur-mode-later` | - | Mode card | Home, Cookie consent |
| `--color-mode-scrim` | - | Mode card | Home, Cookie consent |
| `--blur-mode-scrim` | - | Mode card | Home, Cookie consent |
| `--tracking-mode-name` | - | Mode card, Rail, Case head | every screen |
| `--motion-mode-float` | - | Mode card, Account head, `catalogue.css` | Home, Case catalogue, My items, Profile, Settings, Public profile, History, Cookie consent |
| `--motion-mode-burst` | - | Mode card | Home, Cookie consent |
| `--motion-mode-strike` | - | Mode card | Home, Cookie consent |
| `--blur-bolt` | - | Case tile | Home, Case catalogue, Cookie consent |
| `--blur-bolt-strike` | - | Case tile | Home, Case catalogue, Cookie consent |
| `--blur-tier-bar` | - | Drop card, Feed tile, Outcome card, Recent drop card, Case stage | all but Responsible play, System pages |
| `--tracking-feed-sub` | - | Feed tile | all but Responsible play, System pages |
| `--tracking-tile` | - | Account menu | every screen |
| `--tracking-snug` | - | Drop card, Account menu, Money strip, Data table, Footer, Rail | every screen |
| `--color-rarity-4-lit` | `--bg-rarity-4-lit` | through the tokens beside it | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--color-rarity-5-lit` | `--bg-rarity-5-lit` | through the tokens beside it | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--color-card-deep` | `--bg-card-deep`, `--case-stage-card-bg` | through the tokens beside it | Sign in, Case screen, Deposit, My items, Withdrawal, Profile, Settings, History, Public result, System pages, Geo gate, Legal and policy, Support and contact |
| `--color-ring-deep` | `--bg-ring-deep` | through the tokens beside it | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--color-track` | `--bg-track`, `--data-table-row-edge`, `--outcome-tab-edge`, `--rail-foot-line` | through the tokens beside it | every screen |
| `--color-foil` | `--bg-foil` | through the tokens beside it | Case screen, My items, Profile, Settings, Public profile, History |
| `--color-tab` | - | Outcome card | Case screen |
| `--color-up-tab` | - | Outcome card | Case screen |
| `--color-wash` | `--bg-wash` | through the tokens beside it | every screen |
| `--color-done-wash` | `--bg-match-wash` | through the tokens beside it | every screen |
| `--color-fail` | `--text-fail` | through the tokens beside it | every screen |
| `--color-fail-wash` | `--bg-fail-wash` | through the tokens beside it | every screen |
| `--color-error-wash` | `--bg-error-wash` | through the tokens beside it | every screen |
| `--color-scrim-sheet` | `--bg-scrim-sheet` | through the tokens beside it | every screen |
| `--color-handle` | `--bg-handle` | through the tokens beside it | every screen |
| `--shadow-card` | `--depth-card` | through the tokens beside it | every screen |
| `--shadow-card-hover` | `--depth-card-hover` | through the tokens beside it | Sign in, Case screen, Deposit, Geo gate |
| `--shadow-outcome` | `--outcome-card-depth` | through the tokens beside it | Case screen |
| `--shadow-skin-card` | `--depth-skin-card` | through the tokens beside it | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--shadow-skin-prize` | `--depth-skin-prize` | through the tokens beside it | Case screen, My items, Profile, Settings, Public profile, History, Public result |
| `--shadow-up-tab` | - | Outcome card | Case screen |
| `--shadow-menu` | `--depth-menu` | through the tokens beside it | every screen |
| `--shadow-avatar-l` | `--depth-avatar` | through the tokens beside it | every screen |
| `--gradient-menu` | `--bg-layer` | through the tokens beside it | every screen |
| `--gradient-stripes-m` | `--bg-stripes-m` | through the tokens beside it | every screen |
| `--blur-ring-glow-near` | - | Drop card, Outcome card, Recent drop card, How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--blur-ring-glow-far` | - | Drop card, Outcome card, Recent drop card, How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--blur-card-hover` | - | Drop card, Recent drop card | Sign in, Case screen, Deposit, Geo gate |
| `--blur-winner-ring` | - | Recent drop card | Sign in, Case screen, Deposit, Geo gate |
| `--blur-outcome` | - | Outcome card | Case screen |
| `--font-mono` | - | Copyable value, Money strip, Data table, Verify form, `fair.css`, `history.css` | Home, Provably fair, Sign in, Case screen, Deposit, My items, Withdrawal, History, Public result, System pages, Cookie consent, Geo gate, Support and contact; in a layer: Case catalogue, Responsible play, Profile, Settings, Public profile, Legal and policy |
| `--gradient-plate` | `--bg-plate` | through the tokens beside it | Case catalogue, Sign in, Case screen, Deposit, My items, Withdrawal, Profile, Settings, Public profile, History, Geo gate; in a layer: Home, Provably fair, Responsible play, Public result, System pages, Cookie consent, Legal and policy, Support and contact |
| `--shadow-plate-edge` | `--line-plate-edge` | through the tokens beside it | Case catalogue, Sign in, Case screen, Deposit, Withdrawal, Geo gate; in a layer: Home, Provably fair, Responsible play, My items, Profile, Settings, Public profile, History, Public result, System pages, Cookie consent, Legal and policy, Support and contact |
| `--color-pink-edge` | - | Field | Provably fair, Responsible play, Sign in, Deposit, Withdrawal, Settings, Support and contact; in a layer: Home, Case catalogue, Case screen, My items, Profile, Public profile, History, Public result, System pages, Cookie consent, Geo gate, Legal and policy |
| `--color-pink-on-dark` | `--text-sending` | through the tokens beside it | My items, Public profile, History |
| `--size-refuse-mark` | - | Note line | all but Home, Cookie consent; in a layer: Home, Cookie consent |
| `--shadow-lift` | `--shadow-shell`, `--rail-drawer-depth-open` | through the tokens beside it | every screen |
| `--shadow-shell` | `--depth-shell` | through the tokens beside it | every screen |
| `--color-burger` | `--bg-toggle` | through the tokens beside it | every screen |
| `--color-burger-hover` | `--bg-toggle-hover` | through the tokens beside it | every screen |
| `--size-burger-w` | - | Header, Rail | every screen |
| `--size-burger-h` | `--gradient-burger`, `--gradient-burger-ink` | Header, Rail | every screen |
| `--gradient-burger` | `--bg-burger-bars` | through the tokens beside it | every screen |
| `--size-nav-mark` | - | Bottom bar, Rail | every screen |
| `--tracking-wide` | - | Figure, Footer | every screen |
| `--shadow-fig-stat` | - | Figure | every screen |
| `--color-stage` | - | Case head | Sign in, Case screen, Deposit, Geo gate |
| `--shadow-stage` | `--case-head-depth` | through the tokens beside it | Sign in, Case screen, Deposit, Geo gate |
| `--shadow-case-name` | - | Case head | Sign in, Case screen, Deposit, Geo gate |
| `--gradient-stage-band` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--gradient-stage-edge` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--gradient-stage-cell` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--color-pointer-deep` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--shadow-case-stage` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--color-price-chip` | - | Button | every screen |
| `--color-skull-off-plate` | - | Commit block | Sign in, Case screen, Deposit, Geo gate |
| `--motion-ease-unfold` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--motion-ease-fold` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--motion-ease-open` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--gradient-fair` | `--bg-fair` | through the tokens beside it | Home, Provably fair, Sign in, Case screen, Deposit, Public result, Cookie consent, Geo gate |
| `--shadow-fair` | `--depth-fair` | through the tokens beside it | Home, Provably fair, Sign in, Case screen, Deposit, Public result, Cookie consent, Geo gate |
| `--color-hash-well` | `--bg-hash-well`, `--bg-hash-well-on-plate` | through the tokens beside it | Home, Provably fair, Sign in, Case screen, Deposit, Public result, Cookie consent, Geo gate |
| `--shadow-dialog` | - | Dialog | Sign in; in a layer: all but Sign in |
| `--color-note-plate` | `--bg-note-plate`, `--footer-note-bg` | through the tokens beside it | every screen |
| `--gradient-stripes-s` | `--bg-stripes-s` | through the tokens beside it | Sign in, Deposit, My items, Withdrawal, Profile, Settings, Public profile, History, Legal and policy, Support and contact; in a layer: Home, Provably fair, Case catalogue, Responsible play, Case screen, Public result, System pages, Cookie consent, Geo gate |
| `--gradient-steam` | `--bg-steam` | through the tokens beside it | Sign in, My items, Settings; in a layer: all but Sign in, My items, Settings |
| `--gradient-rail-giveaways` | - | Rail | every screen |
| `--shadow-rail-peek` | - | Rail | every screen |
| `--shadow-rail-chip` | - | Rail | every screen |
| `--color-rail-chip-sub` | - | Rail | every screen |
| `--color-rail-tile-chip` | - | Rail | every screen |
| `--shadow-rail-drawer` | - | Rail | every screen |
| `--gradient-header-light` | - | Header | every screen |
| `--gradient-header-edge` | - | Header | every screen |
| `--shadow-header-edge` | - | Header | every screen |
| `--shadow-header-fall` | - | Header | every screen |
| `--gradient-footer-light` | - | Footer | every screen |
| `--shadow-footer-lift` | - | Footer | every screen |
| `--gradient-footer-band` | - | Footer | every screen |
| `--gradient-footer-fade` | - | Footer | every screen |
| `--gradient-edge-blue` | - | Footer | every screen |
| `--shadow-footer-plate` | - | Footer | every screen |
| `--gradient-footer-fair` | - | Footer | every screen |
| `--color-footer-pt` | - | Footer | every screen |
| `--color-footer-age` | - | Footer | every screen |
| `--shadow-footer-age` | - | Footer | every screen |
| `--tracking-footer-age` | - | Footer | every screen |
| `--color-footer-pay` | - | Footer | every screen |
| `--color-footer-pay-hover` | `--footer-pay-bg-hover` | through the tokens beside it | every screen |
| `--shadow-footer-pay` | - | Footer | every screen |
| `--color-ticker-chip` | - | Daily ladder, Ticker | all but Responsible play, System pages |
| `--shadow-ticker-chip` | - | Ticker | all but Responsible play, System pages |
| `--color-ticker-halo` | - | Ticker | all but Responsible play, System pages |
| `--icon-percent` | - | Icon | every screen |
| `--gradient-spend-strip` | `--bg-spend-strip` | through the tokens beside it | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate; in a layer: Provably fair, Case catalogue, Responsible play, My items, Withdrawal, Profile, Settings, Public profile, History, Public result, System pages, Legal and policy, Support and contact |
| `--gradient-spend-stub` | - | Money strip | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--shadow-plate-deep` | `--depth-plate-deep` | through the tokens beside it | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate; in a layer: Provably fair, Case catalogue, Responsible play, My items, Withdrawal, Profile, Settings, Public profile, History, Public result, System pages, Legal and policy, Support and contact |
| `--shadow-card-drop` | - | Money strip | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--shadow-stub-text` | `--depth-stub-text` | through the tokens beside it | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate; in a layer: Provably fair, Case catalogue, Responsible play, My items, Withdrawal, Profile, Settings, Public profile, History, Public result, System pages, Legal and policy, Support and contact |
| `--shadow-figure-text` | `--depth-figure-text` | through the tokens beside it | Home, Sign in, Case screen, Deposit, My items, Profile, Settings, Public profile, History, System pages, Cookie consent, Geo gate; in a layer: Provably fair, Case catalogue, Responsible play, Withdrawal, Public result, Legal and policy, Support and contact |
| `--shadow-word-text` | - | Money strip | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--color-plate-rule` | - | Money strip | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--color-plate-say` | `--text-on-plate-soft` | through the tokens beside it | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate; in a layer: Provably fair, Case catalogue, Responsible play, My items, Withdrawal, Profile, Settings, Public profile, History, Public result, System pages, Legal and policy, Support and contact |
| `--color-plate-ticket` | - | Money strip | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--color-ruler` | - | Money strip | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--color-ruler-range` | - | Money strip | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--shadow-ruler-mark` | - | Money strip | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--color-plate-hover` | `--money-strip-panel-bg-hover` | through the tokens beside it | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--filter-case-lift` | `--depth-case-lift` | through the tokens beside it | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--filter-skin-lift` | `--depth-skin-lift` | through the tokens beside it | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--filter-card-skin` | - | Money strip | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--filter-card-hover` | `--money-strip-card-filter-hover` | through the tokens beside it | Home, Sign in, Case screen, Deposit, Cookie consent, Geo gate |
| `--gradient-involves-stage` | - | `home.css` | Home, Cookie consent |
| `--shadow-tile-lit-soft` | `--line-lit-top-soft` | through the tokens beside it | every screen |
| `--shadow-edge-bright` | - | `home.css` | Home, Cookie consent |
| `--color-rule-faint` | `--line-faint` | through the tokens beside it | Home, Cookie consent |
| `--color-rare-volt-light` | - | Feed tile | all but Responsible play, System pages |
| `--color-rare-orbit-light` | - | Feed tile | all but Responsible play, System pages |
| `--color-rare-orbit-deep` | - | Feed tile | all but Responsible play, System pages |
| `--color-rare-plasma-light` | - | Feed tile | all but Responsible play, System pages |
| `--color-rare-chance` | - | Feed tile | all but Responsible play, System pages |
| `--color-crown-light` | - | Feed tile | all but Responsible play, System pages |
| `--color-crown-deep` | - | Feed tile | all but Responsible play, System pages |
| `--shadow-rare-volt` | - | Feed tile | all but Responsible play, System pages |
| `--shadow-rare-orbit` | - | Feed tile | all but Responsible play, System pages |
| `--shadow-rare-plasma-glow` | - | Feed tile | all but Responsible play, System pages |
| `--filter-rare-skin` | - | Feed tile | all but Responsible play, System pages |
| `--gradient-before-plate` | `--bg-before-plate` | through the tokens beside it | Sign in, Case screen, Deposit, Geo gate |
| `--shadow-before-plate` | `--depth-before-plate` | through the tokens beside it | Sign in, Case screen, Deposit, Geo gate |
| `--color-head-steam` | - | `case.css` | Sign in, Case screen, Deposit, Geo gate |
| `--shadow-observed-row` | `--depth-observed-row` | through the tokens beside it | Sign in, Case screen, Deposit, Geo gate |
| `--color-bar-track` | - | `case.css` | Sign in, Case screen, Deposit, Geo gate |
| `--shadow-bar-inset` | - | `case.css` | Sign in, Case screen, Deposit, Geo gate |
| `--shadow-tick` | - | `case.css` | Sign in, Case screen, Deposit, Geo gate |
| `--color-ruler-ground` | - | How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--shadow-ruler-plate` | - | How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--color-ruler-track` | - | How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--color-ruler-gap` | - | How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--color-ruler-notch` | - | How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--color-ruler-tear` | - | How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--color-ruler-step` | - | How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--color-ruler-quarter` | - | How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--shadow-ruler-pin` | - | How this case works | Provably fair, Sign in, Case screen, Deposit, Geo gate |
| `--gradient-stage-bam` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--shadow-stage-wave` | - | Case stage | Sign in, Case screen, Deposit, Geo gate |
| `--gradient-button-sweep` | - | Button | every screen |
| `--color-paper` | `--gradient-paper`, `--gradient-paper-panel`, `--gradient-paper-plate` | the light theme | nothing in the product |
| `--color-paper-2` | `--gradient-paper-panel`, `--gradient-paper-plate`, `--gradient-paper-feed` | the light theme | nothing in the product |
| `--color-paper-3` | - | the light theme | nothing in the product |
| `--color-ink-soft` | - | the light theme | nothing in the product |
| `--color-ink-grey` | - | the light theme | nothing in the product |
| `--color-ink-lavender` | - | the light theme | nothing in the product |
| `--color-ink-lead` | - | the light theme | nothing in the product |
| `--color-pink-deep` | - | the light theme | nothing in the product |
| `--color-money-deep` | - | the light theme | nothing in the product |
| `--color-green-deep` | - | the light theme | nothing in the product |
| `--color-green-mid` | - | the light theme | nothing in the product |
| `--color-grey-mid` | - | the light theme | nothing in the product |
| `--color-skull-off-light` | - | the light theme | nothing in the product |
| `--color-line-light` | - | the light theme | nothing in the product |
| `--color-paper-veil` | - | the light theme | nothing in the product |
| `--color-paper-veil-tile` | - | the light theme | nothing in the product |
| `--color-paper-veil-plate` | - | the light theme | nothing in the product |
| `--color-navy-05` | - | the light theme | nothing in the product |
| `--color-navy-06` | - | the light theme | nothing in the product |
| `--color-navy-08` | - | the light theme | nothing in the product |
| `--gradient-paper` | - | the light theme | nothing in the product |
| `--gradient-paper-panel` | - | the light theme | nothing in the product |
| `--gradient-paper-plate` | - | the light theme | nothing in the product |
| `--gradient-paper-feed` | - | the light theme | nothing in the product |
| `--gradient-burger-ink` | - | the light theme | nothing in the product |
| `--shadow-edge-ink` | - | the light theme | nothing in the product |
| `--shadow-field-ink` | - | the light theme | nothing in the product |
| `--shadow-edge-lit-ink` | - | the light theme | nothing in the product |
| `--shadow-ring-ink` | - | the light theme | nothing in the product |
| `--color-green-wash-paper` | - | the light theme | nothing in the product |
| `--color-mode-light-paper` | - | the light theme | nothing in the product |
| `--shadow-card-paper` | - | the light theme | nothing in the product |
| `--shadow-card-hover-paper` | - | the light theme | nothing in the product |
| `--shadow-shell-paper` | - | the light theme | nothing in the product |
| `--shadow-fair-paper` | - | the light theme | nothing in the product |
| `--shadow-plate-deep-paper` | - | the light theme | nothing in the product |
| `--shadow-mode-card-paper` | - | the light theme | nothing in the product |
| `--shadow-avatar-l-paper` | - | the light theme | nothing in the product |
| `--shadow-menu-paper` | - | the light theme | nothing in the product |
| `--shadow-outcome-paper` | - | the light theme | nothing in the product |
| `--shadow-stage-paper` | - | the light theme | nothing in the product |
| `--shadow-before-plate-paper` | - | the light theme | nothing in the product |
| `--shadow-observed-row-paper` | - | the light theme | nothing in the product |
| `--dur-fast` | - | 39 files: Button, Checkbox, Disclosure, Favourite toggle, File picker, Radio, Range, Segmented control, Switch, Tabs, Text area, Text field and others | every screen |
| `--dur-base` | - | Disclosure, Hero, Popover menu, Case tile, Feed tile, Account menu, Field, Rail, Payment panel, Dialog, `base.css` | every screen |
| `--dur-slow` | - | Button, Case tile, Drop card, Feed tile, Item card, Mode card, Recent drop card, Money strip, Account head, Payment panel | every screen |
| `--ease-standard` | - | 38 files: Button, Checkbox, Disclosure, Favourite toggle, File picker, Radio, Range, Segmented control, Switch, Tabs, Text area, Text field and others | every screen |
| `--ease-enter` | - | Button, Disclosure, Hero, Popover menu, Case tile, Feed tile, Account menu, Field, Rail, Dialog, Settlement, `base.css` | every screen |
| `--ease-exit` | - | Rail, Dialog, Settlement, Cookie consent | every screen |
| `--move-sm` | - | Popover menu | every screen |
| `--move-md` | - | Popover menu, Dialog, Settlement, Cookie consent | every screen |
