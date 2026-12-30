/* design/_nav.js
 * THE ONE LIST OF SCREENS IN COLOUR, stage 07. Nothing else holds it.
 *
 * The same job wireframes/_nav.js does for the grey prototype, at the size the colour
 * product has today: a registry of the screens drawn in colour and their states, read by
 * three places that must never disagree. The root /_nav.js reads it for the inner panel
 * every coloured screen shows, a list of screens and states with the way back to the hub,
 * as ia/structure.html's node pages do (SIBLINGS['design/overview.html']); the hub,
 * design/overview.html, reads it for its cards and its coverage map; and the counts on the
 * hub are computed from it and from WF_NAV, never typed. Founder of 12 Nov 2026: Visual in
 * the side menu should work as the wireframes do, inner pages, a way back to the list, the
 * finished pages to look at.
 *
 * A state is a page or an address that forces it: ?account, ?guest, ?count= and ?land=
 * are the switches the pages already read (case-page.js, the WF_SHELL lines). `grey` is the
 * grey page the state is the coloured copy of, so the coverage map counts pages, not hopes.
 * `also` names the grey pages the same address becomes when Open is pressed: the grey drew the open and the outcome as pages, the colour plays them.
 * Labs are not listed here: they stay in the roadmap under Concept v4, and the hub reads
 * them from window.NAV, the one place they are registered.
 *
 * Own namespace on purpose, DESIGN_NAV and dz-*: the root file owns NAV_* and nav-*.
 *
 * ONE THEME ON THE SCREENS, stage 08 step 8. The screens ship dark only (D-276, Q7: no light theme in the product, design
 * principle 4). The light pair stays in design/system/tokens.css as the stress test and is switched on the stand alone
 * (design/kit/_nav.js); the switch D-275 put on the screens left with D-277, and a light theme picked on the stand no longer
 * reaches them.
 */
window.DESIGN_NAV = {
  // The nodes round 1 leaves out on purpose, LATER in ia/docs/sitemap.md: no grey page was drawn, so there was nothing to give a colour. The coverage map
  // shows them in a state of their own and counts them, D-325; an empty place nobody names reads as a place nobody missed.
  later: [
    ['2.7', 'Identity verification'],
    ['2.8', 'Identity pending review'],
    ['2.9', 'Identity failed, appeal and exit'],
    ['8.1', 'Battle list'],
    ['8.2', 'Battle lobby'],
    ['8.3', 'Upgrade'],
    ['8.4', 'Exchange'],
    ['8.5', 'Rakeback and loyalty'],
    ['8.6', 'Leaderboard'],
    ['8.7', 'Showdowns'],
    ['8.8', 'Giveaways'],
    ['8.9', 'Race and prize pot'],
    ['8.10', 'Rewards hub'],
    ['8.11', 'Top wins'],
    ['8.12', 'Gift cards'],
    ['8.13', 'Referral and affiliate']
  ],
  screens: [
    { node: '1.0', name: 'Home', page: 'design/index.html',
      about: 'The first screen and every block under it in colour, assembled from the kit since D-234: the shell, the kit\'s components and Home\'s four one-off blocks, compared beside Home v4, the founder\'s picks of D-209 checked in stage 06 step 8; v4\'s motion carried with it by D-235. Accepted at its gate, 20 Nov 2026.',
      labsOf: ['design/v4/index.html'],
      states: [
        { node: '1.0', label: 'Guest',     file: 'index.html',         grey: 'index.html' },
        { node: '1.1', label: 'Signed in', file: 'index.html?account', grey: 'index-account.html' },
        { node: '1.0', label: 'No event running', file: 'index.html?event=ended', grey: null }
      ] },
    { node: '1.2', name: 'Provably fair', page: 'design/fair.html',
      about: 'The public page that says what a proof proves and what it does not, then lets anyone recompute a round, in colour since D-245, assembled from the kit: the Verify form in its six states, the case screen ruler in How a round is fixed, and four one-off blocks of 1.2 on the provably fair blue of the Proof block, played by design/system/js/fair.js. No verified mark in any state. Accepted at its gate, 22 Nov 2026.',
      labsOf: [],
      states: [
        { node: '1.2', label: 'The verifier idle',            file: 'fair.html',             grey: 'fair.html' },
        { node: '1.2', label: 'Prefilled, nothing computed',  file: 'fair-prefilled.html',   grey: 'fair-prefilled.html' },
        { node: '1.2', label: 'Checked and matched',          file: 'fair-matched.html',     grey: 'fair-matched.html' },
        { node: '1.2', label: 'Proof not available yet',      file: 'fair-unavailable.html', grey: 'fair-unavailable.html' },
        { node: '1.3', label: 'Malformed round',              file: 'fair-malformed.html',   grey: 'fair-malformed.html' },
        { node: '1.4', label: 'Our own proof failed',         file: 'fair-proof-failed.html', grey: 'fair-proof-failed.html' }
      ] },
    { node: '3.1', name: 'Case catalogue', page: 'design/catalogue.html',
      about: 'The whole shelf in colour since D-246, assembled from the kit: the sticky category bar with Search and Filters, the Daily ladder, thirteen cases in three sections, Emberforge joining Featured by D-247, eight of the covers new, and the filter drawer, played by design/system/js/catalogue.js. Accepted by the founder on 23 November 2026.',
      labsOf: [],
      states: [
        { node: '3.1', label: 'Guest, unfiltered',  file: 'catalogue.html',          grey: 'catalogue.html' },
        { node: '3.1', label: 'Account',            file: 'catalogue-account.html',  grey: 'catalogue-account.html' },
        { node: '3.1', label: 'Filter drawer open', file: 'catalogue-filter.html',   grey: 'catalogue-filter.html' },
        { node: '3.1', label: 'Filtered',           file: 'catalogue-filtered.html', grey: 'catalogue-filtered.html' },
        { node: '3.1', label: 'Loading',            file: 'catalogue-loading.html',  grey: 'catalogue-loading.html' },
        { node: '3.1', label: 'Degraded',           file: 'catalogue-degraded.html', grey: 'catalogue-degraded.html' },
        { node: '3.2', label: 'Nothing matches',    file: 'catalogue-empty.html',    grey: 'catalogue-empty.html' }
      ] },
    { node: '6.1', name: 'Responsible play', page: 'design/responsible.html',
      about: 'The four limits a person sets over their own spending and time, in colour since D-248, assembled from the kit: the Limits panel with its periods as Select menus and every press answered under its row, the confirmation of a self exclusion, the head on the account menu\'s Responsible play blue, played by design/system/js/rp.js. No ticker, no bonus, no countdown. The head\'s words at the band\'s left and the panel in the middle of the column by D-249 and D-250. Accepted at its gate, 24 Nov 2026.',
      labsOf: [],
      states: [
        { node: '6.1', label: 'Guest',                       file: 'responsible.html',            grey: 'responsible-guest.html' },
        { node: '6.1', label: 'Signed in, nothing set',      file: 'responsible.html?account',    grey: 'responsible.html' },
        { node: '6.2', label: 'Self exclusion confirmation', file: 'responsible-confirm.html',    grey: 'responsible-confirm.html' },
        { node: '6.3', label: 'A limit in force',            file: 'responsible-in-force.html',   grey: 'responsible-in-force.html' },
        { node: '6.3', label: 'Session ended',               file: 'responsible-session.html' },
        { node: '6.3', label: 'Self excluded',               file: 'responsible-excluded.html',   grey: 'responsible-excluded.html' }
      ] },
    { node: '2.4', name: 'Sign in', page: 'design/signin.html',
      about: 'Sign in with Steam in colour since D-251, assembled from the kit: the dialog over the case screen, the layer every page with the shell carries, and the address /signin as the same card on the page with its H1 and the way back to reading, the Dialog in its sign in form and the Sign-in block in each state. Two declarations, no press disabled: a press with one missing is refused and names it (D-26, D-58). Steam refused and Steam unavailable say which side failed. Played by kit.js. Accepted at its gate, 24 Nov 2026.',
      labsOf: ['design/v4/signin-lab.html'],
      states: [
        { node: '2.4', label: 'The dialog, over the case screen', file: 'signin-dialog.html',           grey: 'signin-dialog.html' },
        { node: '2.4', label: 'Cold arrival at /signin',          file: 'signin.html',                  grey: 'signin.html' },
        { node: '2.4', label: 'One of two given',                 file: 'signin-consent-partial.html',  grey: 'signin-consent-partial.html' },
        { node: '2.4', label: 'Press refused, nothing declared',  file: 'signin-blocked.html',          grey: 'signin-blocked.html' },
        { node: '2.4', label: 'Consent given',                    file: 'signin-consent-given.html',    grey: 'signin-consent-given.html' },
        { node: '2.5', label: 'Steam refused',                    file: 'signin-steam-refused.html',    grey: 'signin-steam-refused.html' },
        { node: '2.5', label: 'Google refused, or Discord, or X', file: 'signin-steam-refused.html?by=google' },
        { node: '2.6', label: 'Steam unavailable',                file: 'signin-steam-unavailable.html', grey: 'signin-steam-unavailable.html' },
        { node: '2.6', label: 'Google unavailable, or Discord, or X', file: 'signin-steam-unavailable.html?by=google' }
      ] },
    { node: '3.3', name: 'Case screen', page: 'design/case.html',
      about: 'The case, the open and the outcome on one page, assembled from the kit since D-236: the shell, the Case stage and the Commit block played by design/system/js/stage.js, the kit\'s drop table and best drops, and the case\'s four one-off blocks, compared beside the case screen v4, the founder\'s picks of D-213 and D-214, its motion carried whole. Press Open signed in; ?land= decides what lands. The three states D-215 owed are pages of their own. Passed its gate on 20 Nov 2026.',
      labsOf: ['design/v4/case.html', 'design/v4/open-lab.html', 'design/v4/win-lab.html'],
      states: [
        { node: '3.3', label: 'Guest',                           file: 'case.html',                    grey: 'case.html' },
        { node: '3.3', label: 'Signed in, funded',               file: 'case.html?account',            grey: 'case-account.html', also: ['case-open.html'] },
        { node: '3.3', label: 'Another case, Warsteel', file: 'case.html?case=warsteel' }, // every case of the catalogue is this address, samples.js, D-325
        { node: '3.3', label: 'A daily case, Nova',              file: 'case.html?case=nova',          grey: null }, // the five tiers are this address too, D-344
        { node: '3.3', label: 'A daily case, ready to open',     file: 'case.html?account&case=nova',  grey: null },
        { node: '3.3', label: 'A daily case, not reached',       file: 'case.html?account&case=guardian', grey: null },
        { node: '3.3', label: 'A daily case, opened today',      file: 'case.html?account&case=silver', grey: null },
        { node: '3.3', label: 'Two at once, press Open',         file: 'case.html?account&count=2',    grey: 'case-account-2.html', also: ['case-open-2.html', 'case-outcome-2.html'] },
        { node: '3.5', label: 'Five at once, press Open',        file: 'case.html?account&count=5',    grey: 'case-account-5.html', also: ['case-open-5.html', 'case-outcome-5.html'] },
        { node: '3.6', label: 'A gain, press Open: the knife',   file: 'case.html?case=nightfall&account&land=k',     grey: 'case-outcome.html' },
        { node: '3.6', label: 'A loss, press Open: the P250',    file: 'case.html?account&land=8',     grey: null },
        { node: '3.3', label: 'Values degraded',                 file: 'case-degraded.html',           grey: 'case-degraded.html' },
        { node: '3.3', label: 'No observed counter',             file: 'case-nocounter.html',          grey: 'case-nocounter.html' },
        { node: '3.7', label: 'Reveal interrupted',              file: 'case-interrupted.html',        grey: 'case-interrupted.html' }
      ] },
    { node: '4.1', name: 'Deposit', page: 'design/deposit-dialog.html',
      about: 'Add funds in colour since D-237, accepted at its gate on 20 Nov 2026 after D-238, assembled from the kit: the Payment panel, the Status notice and the Dialog, the ways to pay and two blocks of its own as one-offs, played by design/system/js/pay.js. Every Add funds now leads here: on Home and the case screen it opens this layer over the page, as the grey does; at its own addresses each route is a page, the method in ?m=. Drawn only in grey before, so built from its nearest relatives in colour. Corrected at its gate by D-238: the bonus as a strip, the Select menu for the country and the network, each way to pay its own mark, step 2 headed by Back and the chosen name, provider tiles, the dock with the rate on a chip and the terms over Pay.',
      labsOf: [],
      states: [
        { node: '4.1', label: 'The dialog, over the case screen', file: 'deposit-dialog.html',          grey: 'deposit-dialog.html' },
        { node: '4.1', label: 'Cold arrival at /deposit',         file: 'deposit.html',                 grey: 'deposit.html' },
        { node: '4.1', label: 'Card and wallets',                 file: 'deposit-card.html',            grey: 'deposit-card.html' },
        { node: '4.1', label: 'Crypto',                           file: 'deposit-crypto.html',          grey: 'deposit-crypto.html' },
        { node: '4.1', label: 'Crypto, no address yet',           file: 'deposit-crypto-nowallet.html', grey: 'deposit-crypto-nowallet.html' },
        { node: '4.1', label: 'Gift cards',                       file: 'deposit-giftcards.html',       grey: 'deposit-giftcards.html' },
        { node: '4.1', label: 'CS2 skins',                        file: 'deposit-skins.html',           grey: 'deposit-skins.html' },
        { node: '4.2', label: 'Deposit limit reached',            file: 'deposit-ceiling-reached.html', grey: 'deposit-ceiling-reached.html' },
        { node: '4.3', label: 'Limit raise pending',              file: 'deposit-ceiling-pending.html', grey: 'deposit-ceiling-pending.html' },
        { node: '4.4', label: 'Crediting, named timer',           file: 'deposit-crediting.html',       grey: 'deposit-crediting.html' },
        { node: '4.5', label: 'Payment declined',                 file: 'deposit-declined.html',        grey: 'deposit-declined.html' }
      ] },
    { node: '5.1', name: 'My items', page: 'design/account.html',
      about: 'The inventory in colour since D-239, its head and the inventory head made live after the gate by D-240, its best item on the band and every card in its grade by D-241, its head a stage for the best item by D-242 (B1, picked by the founder in the lab), assembled from the kit: the Account head, the Item grid and its cards, the Empty state and the cash out Dialog, the Selection bar a one-off of 5.1, played by design/system/js/items.js. Tick items and the bar counts and sums them; sell, send to Steam or cash out; the sort keys reorder the grid. Drawn only in grey before, so built from its nearest relatives in colour. Accepted at its gate, 21 Nov 2026.',
      labsOf: ['design/v4/myitems-lab.html'],
      states: [
        { node: '5.1', label: 'Items held',              file: 'account.html',          grey: 'account.html' },
        { node: '5.1', label: 'Values degraded',         file: 'account-degraded.html', grey: 'account-degraded.html' },
        { node: '5.1', label: 'Balance not read afresh', file: 'account.html?stale', grey: null },
        { node: '5.1', label: 'Withdrawals paused',      file: 'account-restricted.html', grey: null },
        { node: '5.1', label: 'Cash out, the layer',     file: 'cashout-dialog.html',   grey: 'cashout-dialog.html' },
        { node: '5.2', label: 'Inventory empty',         file: 'account-empty.html',    grey: 'account-empty.html' }
      ] },
    { node: '5.3', name: 'Withdrawal', page: 'design/withdraw.html',
      about: 'Send to Steam, the first screen built in colour from the system alone at stage 09 step 5 (D-285): every block a system class, nothing drawn on the screen. Since D-323 on the Copy picker and the Settlement: one card an item, the sum beside Send, the clock and its states in two columns; played by design/system/js/copy-picker.js.',
      labsOf: [],
      states: [
        { node: '5.3', label: 'Before the request',         file: 'withdraw.html',                    grey: 'withdraw.html' },
        { node: '5.3', label: 'Several items at once',      file: 'withdraw-many.html',               grey: 'withdraw-many.html' },
        { node: '5.3', label: 'Our checks, can be canceled', file: 'withdraw-checks.html',           grey: null },
        { node: '5.3', label: 'Requested, the clock running', file: 'withdraw-clock.html',            grey: 'withdraw-clock.html' },
        { node: '5.4', label: 'Not eligible, limit stated', file: 'withdraw-not-eligible.html',       grey: 'withdraw-not-eligible.html' },
        { node: '5.5', label: 'Steam degraded',             file: 'withdraw-steam-degraded.html',     grey: 'withdraw-steam-degraded.html' },
        { node: '5.6', label: 'Account restricted, appeal', file: 'withdraw-restricted.html',         grey: 'withdraw-restricted.html' },
        { node: '5.7', label: 'Restriction upheld',         file: 'withdraw-restriction-upheld.html', grey: 'withdraw-restriction-upheld.html' },
        { node: '5.8', label: 'Trade offer expired',        file: 'withdraw-offer-expired.html',      grey: 'withdraw-offer-expired.html' }
      ] },
    { node: '5.10', name: 'Profile', page: 'design/profile.html',
      about: 'What waits for the person: the daily case with what is open now, the messages, the way to the public page. In colour since D-314, batch 1 of the rollout, built by a builder from the system alone; played by design/system/js/profile.js.',
      labsOf: [],
      states: [
        { node: '5.10', label: 'Messages waiting',  file: 'profile.html',            grey: 'profile.html' },
        { node: '5.10', label: 'No messages',       file: 'profile-quiet.html',      grey: 'profile-quiet.html' },
        { node: '5.10', label: 'Steam unreadable',  file: 'profile-steam-down.html', grey: 'profile-steam-down.html' }
      ] },
    { node: '5.11', name: 'Settings', page: 'design/settings.html',
      about: 'The account\'s own switches and the one field a withdrawal waits for, the Steam trade URL, checked when it is typed. In colour since D-314, batch 1 of the rollout; played by design/system/js/settings.js.',
      labsOf: [],
      states: [
        { node: '5.11', label: 'Everything set',        file: 'settings.html',          grey: 'settings.html' },
        { node: '5.11', label: 'No trade URL yet',      file: 'settings-no-trade.html', grey: 'settings-no-trade.html' },
        { node: '5.11', label: 'Trade URL refused',     file: 'settings-refused.html',  grey: 'settings-refused.html' },
        { node: '5.11', label: 'No Steam account',      file: 'settings-no-steam.html', grey: 'settings-no-steam.html' }
      ] },
    { node: '7.3', name: 'Public profile', page: 'design/player.html',
      about: 'What a stranger sees of one account: the name, the public ID and every item won with its round. Its head is blue, so the owner never takes it for their own. In colour since D-314, batch 1 of the rollout. Other winners\' pages (?u=) stay grey until step 6.',
      labsOf: [],
      states: [
        { node: '7.3', label: 'A stranger looks',         file: 'player.html',        grey: 'player.html' },
        { node: '7.3', label: 'Another winner', file: 'player.html?u=kestrel' }, // D-325
        { node: '7.3', label: 'Nothing opened yet',       file: 'player-empty.html',  grey: 'player-empty.html' },
        { node: '7.3', label: 'Not available',            file: 'player-gone.html',   grey: 'player-gone.html' },
        { node: '7.3', label: 'The owner looks',          file: 'player-owner.html',  grey: 'player-owner.html' },
        { node: '7.3', label: 'Hidden by the owner',      file: 'player-hidden.html', grey: 'player-hidden.html' }
      ] },
    { node: '5.9', name: 'History', page: 'design/history.html',
      about: 'Every round with its proof, and the ledgers of deposits, withdrawals and cash out. In colour since D-316, batch 2 of the rollout; the filters are played by design/system/js/history.js.',
      labsOf: [],
      states: [
        { node: '5.9', label: 'Rounds', file: 'history.html', grey: 'history.html' },
        { node: '5.9', label: 'No rounds yet', file: 'history-empty.html', grey: 'history-empty.html' },
        { node: '5.9', label: 'A proof that does not match', file: 'history-mismatch.html', grey: 'history-mismatch.html' },
        { node: '5.9', label: 'Proofs that cannot be read right now', file: 'history-unreadable.html', grey: null },
        { node: '5.9', label: 'Nothing to check', file: 'history-no-seed.html', grey: 'history-no-seed.html' },
        { node: '5.9', label: 'An open that did not finish', file: 'history-unfinished.html', grey: 'history-unfinished.html' },
        { node: '5.9', label: 'Items', file: 'history-items.html', grey: 'history-items.html' },
        { node: '5.9', label: 'No items yet', file: 'history-items-empty.html', grey: 'history-items-empty.html' },
        { node: '5.9', label: 'Deposits', file: 'history-deposits.html', grey: 'history-deposits.html' },
        { node: '5.9', label: 'No deposits yet', file: 'history-deposits-empty.html', grey: 'history-deposits-empty.html' },
        { node: '5.9', label: 'Deposits, a limit in force', file: 'history-deposits-blocked.html', grey: 'history-deposits-blocked.html' },
        { node: '5.9', label: 'Withdrawals', file: 'history-withdrawals.html', grey: 'history-withdrawals.html' },
        { node: '5.9', label: 'Nothing sent to Steam', file: 'history-withdrawals-empty.html', grey: 'history-withdrawals-empty.html' },
        { node: '5.9', label: 'Past our published time', file: 'history-withdrawals-overdue.html', grey: 'history-withdrawals-overdue.html' },
        { node: '5.9', label: 'Withdrawals paused', file: 'history-withdrawals-restricted.html', grey: 'history-withdrawals-restricted.html' },
        { node: '5.9', label: 'Cash out', file: 'history-cashout.html', grey: 'history-cashout.html' },
        { node: '5.9', label: 'No cash out yet', file: 'history-cashout-empty.html', grey: 'history-cashout-empty.html' }
      ] },
    { node: '7.1', name: 'Public result', page: 'design/result.html',
      about: 'What a shared link opens: the skin, its value then and now, the case, the round and how to check it. In colour since D-316, batch 2 of the rollout. It draws one round; the others (?round=) stay grey until step 6.',
      labsOf: [],
      states: [
        { node: '7.1', label: 'A stranger looks', file: 'result.html', grey: 'result.html' },
        { node: '7.1', label: 'Another round, a winner of the feed', file: 'result.html?round=fawp' }, // every round a link names, D-325
        { node: '7.1', label: 'Recomputed, it matches', file: 'result-checked.html', grey: 'result-checked.html' },
        { node: '7.1', label: 'Recomputed, it does not match', file: 'result-mismatched.html', grey: 'result-mismatched.html' },
        { node: '7.1', label: 'No proof was kept', file: 'result-noproof.html', grey: 'result-noproof.html' },
        { node: '7.1', label: 'The owner looks', file: 'result-owner.html', grey: 'result-owner.html' },
        { node: '7.2', label: 'Not available', file: 'result-gone.html', grey: 'result-gone.html' }
      ] },
    { node: '0.3', name: 'System pages', page: 'design/system.html',
      about: 'What a wrong address, a failure of ours and a maintenance window say: what happened, who it waits on, two ways out. In colour since D-318, batch 3 of the rollout, built by a builder from the system alone.',
      labsOf: [],
      states: [
        { node: '0.3', label: 'A wrong address', file: 'system.html', grey: 'system.html' },
        { node: '0.3', label: 'A link of ours was wrong', file: 'system-404-internal.html', grey: 'system-404-internal.html' },
        { node: '0.3', label: 'A retired case', file: 'system-404-retired.html', grey: 'system-404-retired.html' },
        { node: '0.3', label: 'Our failure', file: 'system-500.html', grey: 'system-500.html' },
        { node: '0.3', label: 'Our failure, no menu or header', file: 'system-500-noshell.html', grey: 'system-500-noshell.html' },
        { node: '0.3', label: 'Planned maintenance', file: 'system-503-planned.html', grey: 'system-503-planned.html' },
        { node: '0.3', label: 'Overloaded', file: 'system-503-unplanned.html', grey: 'system-503-unplanned.html' }
      ] },
    { node: '0.4', name: 'Cookie consent', page: 'design/cookie.html',
      about: 'The question about cookies over Home, and the purposes Cookie settings opens from every footer. In colour since D-318, batch 3 of the rollout: Home with one word on the body, the rest drawn by design/system/js/kit.js.',
      labsOf: [],
      states: [
        { node: '0.4', label: 'No answer yet', file: 'cookie.html', grey: 'cookie.html' },
        { node: '0.4', label: 'The purposes, nothing chosen', file: 'cookie-manage.html', grey: 'cookie-manage.html' },
        { node: '0.4', label: 'Everything accepted', file: 'cookie-accepted.html', grey: 'cookie-accepted.html' },
        { node: '0.4', label: 'Everything rejected', file: 'cookie-rejected.html', grey: 'cookie-rejected.html' },
        { node: '0.4', label: 'One on, one off', file: 'cookie-partial.html', grey: 'cookie-partial.html' },
        { node: '0.4', label: 'The answer just changed', file: 'cookie-changed.html', grey: 'cookie-changed.html' },
        { node: '0.4', label: 'The answer ran out', file: 'cookie-expired.html', grey: 'cookie-expired.html' },
        { node: '0.4', label: 'The answer could not be saved', file: 'cookie-nostore.html', grey: 'cookie-nostore.html' }
      ] },
    { node: '2.1', name: 'Geo gate', page: 'design/gate.html',
      about: 'The check of the country, over the case it interrupts, before Sign in. In colour since D-318, batch 3 of the rollout; the case screen fires it, and an open country passes straight on to sign in.',
      labsOf: [],
      states: [
        { node: '2.1', label: 'The check runs', file: 'gate.html', grey: 'gate.html' },
        { node: '2.1', label: 'Open with one cap', file: 'gate-staged.html', grey: 'gate-staged.html' },
        { node: '2.2', label: 'Blocked, with its ground', file: 'gate-blocked.html', grey: 'gate-blocked.html' },
        { node: '2.1', label: 'Not launched yet', file: 'gate-notlaunched.html', grey: 'gate-notlaunched.html' },
        { node: '2.1', label: 'The check failed', file: 'gate-unavailable.html', grey: 'gate-unavailable.html' }
      ] },
    { node: '0.9', name: 'Legal and policy', page: 'design/legal.html',
      about: 'One template for every document: the short version, the contents beside the text, the version history, who we are. In colour since D-320, batch 4 of the rollout; played by design/system/js/legal.js.',
      labsOf: [],
      states: [
        { node: '0.9', label: 'Terms of use, a guest', file: 'legal.html', grey: 'legal-guest.html' },
        { node: '0.9', label: 'Terms of use, signed in', file: 'legal.html?account', grey: 'legal.html' },
        { node: '0.9', label: 'Privacy policy', file: 'legal-privacy.html?account' },
        { node: '0.9', label: 'Cookie policy', file: 'legal-cookie.html?account' },
        { node: '0.9', label: 'Refund and payments policy', file: 'legal-refund.html?account', grey: 'legal-refund.html' },
        { node: '0.9', label: 'Changed since you agreed', file: 'legal-changed.html', grey: 'legal-changed.html' },
        { node: '0.9', label: 'An earlier version', file: 'legal-superseded.html?account', grey: 'legal-superseded.html' },
        { node: '0.9', label: 'Not published yet', file: 'legal-unpublished.html?account', grey: 'legal-unpublished.html' }
      ] },
    { node: '0.10', name: 'Support and contact', page: 'design/support.html',
      about: 'Questions by topic, one form, the appeal, the ticket and its answer, each with the deadline we publish. In colour since D-320, batch 4 of the rollout; played by design/system/js/support.js.',
      labsOf: [],
      states: [
        { node: '0.10', label: 'Support', file: 'support.html?account', grey: 'support.html' },
        { node: '0.10', label: 'The appeal', file: 'support-appeal.html?account', grey: 'support-appeal.html' },
        { node: '0.10', label: 'The appeal, a country closed by mistake', file: 'support-appeal.html?d=region' },
        { node: '0.10', label: 'The appeal, any decision, no account', file: 'support-appeal.html?d=other' },
        { node: '0.10', label: 'Sent', file: 'support-submitted.html?account', grey: 'support-submitted.html' },
        { node: '0.10', label: 'Sent, about a country', file: 'support-submitted.html?d=region' },
        { node: '0.10', label: 'Waiting on you', file: 'support-waiting.html', grey: 'support-waiting.html' },
        { node: '0.10', label: 'Answered', file: 'support-answered.html', grey: 'support-answered.html' },
        { node: '0.10', label: 'Past our deadline', file: 'support-deadline.html', grey: 'support-deadline.html' },
        { node: '0.10', label: 'Refused, with its reason', file: 'support-refused.html', grey: 'support-refused.html' },
        { node: '0.10', label: 'Lifted', file: 'support-upheld.html', grey: 'support-upheld.html' },
        { node: '0.10', label: 'Nothing to appeal', file: 'support-nodispute.html', grey: 'support-nodispute.html' },
        { node: '0.10', label: 'No such ticket', file: 'support-notfound.html', grey: 'support-notfound.html' }
      ] }
  ]
};

(function () {
  var D = window.DESIGN_NAV;
  var BASE = typeof window.NAV_BASE === 'string' ? window.NAV_BASE : '';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // Rows for the root sidebar's inner panel: a head per screen, its states, and the grey original.
  D.rows = function () {
    var out = [];
    D.screens.forEach(function (sc) {
      out.push({ head: sc.node + ' ' + sc.name });
      sc.states.forEach(function (st) { out.push({ node: st.node, label: st.label, file: st.file }); });
      if (sc.states[0].grey) out.push({ node: 'grey', label: 'Grey original', file: '../wireframes/' + sc.states[0].grey });
    });
    // The kit the screens are assembled from, stage 07 step 3: its own row, so it is one click from any screen in colour.
    out.push({ head: 'Kit' });
    out.push({ node: 'kit', label: 'Kit of components', file: 'kit/kit.html' });
    return out;
  };

  // Which row is the page we stand on: the address with its switch first, the bare page second.
  // A row fits when the page is its page and every switch it names is on the address with
  // its value; the row naming the most switches wins, so ?guest&v=1 is still Guest and an
  // address no state names, ?stage=h from a lab, falls back to the bare page.
  function fit(row) {
    if (!row.file || row.file.indexOf('../') === 0) return -1;
    var parts = row.file.split('?');
    var tail = '/design/' + parts[0];
    if (location.pathname.slice(-tail.length) !== tail) return -1;
    var want = new URLSearchParams(parts[1] || ''), have = new URLSearchParams(location.search), n = 0, ok = true;
    want.forEach(function (v, k) { if (!have.has(k) || have.get(k) !== v) ok = false; n++; });
    return ok ? n : -1;
  }
  D.isCurrent = function (row, rows) {
    var best = null, top = -1;
    rows.forEach(function (r) { var f = fit(r); if (f > top) { top = f; best = r; } });
    return best === row;
  };

  // ---- the hub, design/overview.html ----

  function labsOf(sc) {
    var out = [];
    (window.NAV || []).forEach(function (stage) {
      (stage.children || []).forEach(function (c) {
        (c.items || [c]).forEach(function (leaf) {
          if (sc.labsOf.indexOf(leaf.page) < 0) return;
          if (leaf.page !== sc.page) out.push(leaf);
          (leaf.parts || []).forEach(function (p) { out.push(p); });
        });
      });
    });
    return out;
  }

  function greyPages() {
    var all = [];
    ((window.WF_NAV && window.WF_NAV.screens) || []).forEach(function (sc) {
      if (sc.status === 'built') all.push({ sc: sc, file: sc.file });
      (sc.states || []).forEach(function (st) { if (st.status === 'built') all.push({ sc: sc, file: st.file }); });
    });
    return all;
  }

  function coveredGrey() {
    var set = {};
    D.screens.forEach(function (sc) { sc.states.forEach(function (st) { if (st.grey) set[st.grey] = true; (st.also || []).forEach(function (f) { set[f] = true; }); }); });
    return set;
  }

  function renderStats(host) {
    if (!host) return;
    var cov = coveredGrey(), grey = greyPages();
    var greyScreens = ((window.WF_NAV && window.WF_NAV.screens) || []).filter(function (s) { return s.status === 'built'; });
    var withColour = greyScreens.filter(function (s) { return grey.some(function (p) { return p.sc === s && cov[p.file]; }); });
    var states = 0;
    D.screens.forEach(function (sc) { states += sc.states.length; });
    [
      [String(D.screens.length), 'screens in colour'],
      [String(states), 'states in colour, each one address'],
      [withColour.length + ' of ' + greyScreens.length, 'grey screens with a coloured copy'],
      [grey.filter(function (p) { return cov[p.file]; }).length + ' of ' + grey.length, 'grey pages with a coloured copy']
    ].forEach(function (s) {
      var d = el('div', 'hero-stat');
      d.appendChild(el('div', 'hero-stat-value', s[0]));
      d.appendChild(el('div', 'hero-stat-label', s[1]));
      host.appendChild(d);
    });
  }

  function renderScreens(host) {
    if (!host) return;
    D.screens.forEach(function (sc) {
      var card = el('article', 'dz-screen');
      var head = el('div', 'dz-screen-head');
      head.appendChild(el('span', 'dz-node', sc.node));
      var h = el('h3', null);
      var a = el('a', null, sc.name);
      a.href = BASE + sc.page;
      h.appendChild(a);
      head.appendChild(h);
      card.appendChild(head);
      card.appendChild(el('p', 'dz-about', sc.about));

      card.appendChild(el('h4', null, 'States'));
      var states = el('div', 'dz-states');
      sc.states.forEach(function (st) {
        var s = el('a', 'dz-state');
        s.href = BASE + 'design/' + st.file;
        s.appendChild(el('span', 'dz-snode', st.node));
        s.appendChild(el('span', 'dz-slabel', st.label));
        s.appendChild(el('span', 'dz-sgrey', st.grey ? 'copy of grey ' + [st.grey].concat(st.also || []).join(', ') : 'no grey page of its own'));
        states.appendChild(s);
      });
      card.appendChild(states);

      var labs = labsOf(sc);
      if (labs.length) {
        card.appendChild(el('h4', null, 'Its blocks, in their labs (' + labs.length + ')'));
        var lw = el('div', 'dz-labs');
        labs.forEach(function (l) {
          var b = el('a', 'dz-lab', l.label);
          b.href = BASE + l.page;
          lw.appendChild(b);
        });
        card.appendChild(lw);
      }
      if (sc.states[0].grey) {
        var g = el('a', 'dz-grey', 'Grey original, ' + sc.node + ' ' + sc.name);
        g.href = BASE + 'wireframes/' + sc.states[0].grey;
        card.appendChild(g);
      }
      host.appendChild(card);
    });
  }

  function renderCoverage(host) {
    if (!host || !window.WF_NAV) return;
    var cov = coveredGrey();
    window.WF_NAV.clusters.forEach(function (cl) {
      var screens = window.WF_NAV.screens.filter(function (s) { return s.cluster === cl.key && s.status === 'built'; });
      if (!screens.length) return;
      var g = el('div', 'wf-cov-group');
      g.appendChild(el('div', 'wf-cov-head', cl.key + '. ' + cl.label));
      var grid = el('div', 'wf-cov-grid');
      screens.forEach(function (sc) {
        var pages = [sc.file].concat((sc.states || []).filter(function (s) { return s.status === 'built'; }).map(function (s) { return s.file; }));
        var n = pages.filter(function (f) { return cov[f]; }).length;
        var colour = n ? D.screens.filter(function (c) { return c.states.some(function (s) { return pages.indexOf(s.grey) >= 0; }); })[0] : null;
        var tile = el(colour ? 'a' : 'div', 'wf-cov ' + (colour ? 'is-built' : 'is-spec'));
        if (colour) tile.href = BASE + colour.page;
        tile.appendChild(el('span', 'wf-cov-node', sc.node));
        tile.appendChild(el('span', 'wf-cov-name', sc.name));
        tile.appendChild(el('span', 'wf-cov-meta', colour ? n + ' of ' + pages.length + ' pages in colour' : 'grey only, ' + pages.length + (pages.length === 1 ? ' page' : ' pages')));
        grid.appendChild(tile);
      });
      g.appendChild(grid);
      host.appendChild(g);
    });
    // built after wireframes/ froze, from its node and with no grey page (D-330): the groups above are drawn from the grey registry, so it needs its own
    var own = D.screens.filter(function (c) { return !c.states.some(function (s) { return s.grey; }); });
    if (own.length) {
      var og = el('div', 'wf-cov-group'), ogrid = el('div', 'wf-cov-grid');
      og.appendChild(el('div', 'wf-cov-head', 'Built with no grey page, ' + own.length));
      own.forEach(function (c) {
        var t = el('a', 'wf-cov is-built'); t.href = BASE + c.page;
        t.appendChild(el('span', 'wf-cov-node', c.node)); t.appendChild(el('span', 'wf-cov-name', c.name)); t.appendChild(el('span', 'wf-cov-meta', c.states.length + ' pages in colour'));
        ogrid.appendChild(t);
      });
      og.appendChild(ogrid); host.appendChild(og);
    }
    var lg = el('div', 'wf-cov-group'), lgrid = el('div', 'wf-cov-grid');
    lg.appendChild(el('div', 'wf-cov-head', 'Left out of round 1 on purpose, ' + D.later.length));
    D.later.forEach(function (n) {
      var t = el('div', 'wf-cov is-spec');
      t.appendChild(el('span', 'wf-cov-node', n[0]));
      t.appendChild(el('span', 'wf-cov-name', n[1]));
      t.appendChild(el('span', 'wf-cov-meta', n[0].charAt(0) === '2' ? 'later, with withdrawal checks (D-26)' : 'later, not launched yet'));
      lgrid.appendChild(t);
    });
    lg.appendChild(lgrid);
    host.appendChild(lg);
  }

  document.addEventListener('DOMContentLoaded', function () {
    BASE = typeof window.NAV_BASE === 'string' ? window.NAV_BASE : ''; // read again: a screen loads this file in its <head>, before it declares NAV_BASE
    renderStats(document.getElementById('dz-stats'));
    renderScreens(document.getElementById('dz-screens'));
    renderCoverage(document.getElementById('dz-coverage'));
  });
})();
