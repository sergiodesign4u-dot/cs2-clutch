/* design/system/js/samples.js, stage 12 step 6 (D-325): THE SAMPLES A LINK CAN NAME, the thirteen cases, the rounds and the winners, declared once, and
   the three pages that read them. Until step 6 a link to another case, round or winner went back to the grey prototype; now one page answers for
   all of them, as the product will, and as wireframes/_nav.js does (WF_CASES, caseTable, ROUNDS, FEED_WHO, D-155, D-160, D-177).
   - case.html?case=      the case screen is rebuilt for that case before stage.js reads it: name, art, price, risk, contents, best drops, figures.
   - result.html?round=   the prize, its case, the proof and the winner of that round; an address naming no round is result-gone.html.
   - player.html?u=       another winner's page: the rounds of theirs the Ticker shows; nobody by that name is player-gone.html.
   A page without the query is left as it is drawn. Loaded FIRST, before kit.js, so every later script reads the page already rebuilt.
   All of it is samples (D-124): in the product this is the server's answer, and this file goes.
   Every case has contents of its own since D-326: one price for a skin in a wear, the same in every case; a rare tier drops rarely; expected value is 94.2% of
   the price. Every round is a real one: the hash is the SHA-256 of the seed as printed, and the ticket is what the recipe on Provably fair gives for it.
   design/kit/tools/samples-check.js proves both; run it after a figure changes.
   A row: weapon, skin, wear, tier, chance %, value, first ticket, last ticket, and on the first row its Steam price. */
(function () {
  var d = document;
  var CASES = {
    ironbound: { n: 'Ironbound', p: 12.4,
      rows: [["AK-47", "Redline", "Field-Tested · StatTrak", 0, 0.64, 47.3, 1, 640, "50.43"],
        ["AWP", "Asiimov", "Well-Worn", 0, 1.15, 38.9, 641, 1790],
        ["M4A1-S", "Hyper Beast", "Well-Worn", 1, 2.1, 24.6, 1791, 3890],
        ["Desert Eagle", "Blaze", "Factory New", 1, 2.9, 21.8, 3891, 6790],
        ["USP-S", "Kill Confirmed", "Minimal Wear", 2, 3.7, 14.2, 6791, 10490],
        ["Glock-18", "Water Elemental", "Minimal Wear", 2, 4.6, 12.9, 10491, 15090],
        ["Nova", "Koi", "Factory New", 3, 24, 10.9, 15091, 39090],
        ["MP9", "Rose Iron", "Field-Tested", 3, 28, 10.3, 39091, 67090],
        ["P250", "Asiimov", "Battle-Scarred", 3, 32.91, 9.6, 67091, 100000]] },
    warsteel: { n: 'Warsteel', p: 4.9,
      rows: [["AK-47", "Gold Arabesque", "Battle-Scarred", 0, 0.42, 240, 1, 420, "255.84"],
        ["AWP", "Asiimov", "Field-Tested", 0, 1.1, 66.05, 421, 1520],
        ["AK-47", "Vulcan", "Field-Tested", 0, 1.2, 52.4, 1521, 2720],
        ["AK-47", "Redline", "Field-Tested", 0, 1.3, 21.4, 2721, 4020],
        ["M4A1-S", "Hyper Beast", "Field-Tested", 1, 3, 29.9, 4021, 7020],
        ["USP-S", "Cortex", "Minimal Wear", 1, 3.5, 7.35, 7021, 10520],
        ["Glock-18", "Water Elemental", "Field-Tested", 2, 9.185, 4.2, 10521, 19705],
        ["SG 553", "Cyrex", "Field-Tested", 2, 17, 1.4, 19706, 36705],
        ["P250", "Sand Dune", "Battle-Scarred", 4, 63.295, 0.31, 36706, 100000]] },
    coldfront: { n: 'Coldfront', p: 2.1,
      rows: [["★ Karambit", "Tiger Tooth", "Factory New", 5, 0.008, 1940, 1, 8, "2068.04"],
        ["Desert Eagle", "Blaze", "Minimal Wear", 1, 0.4, 12.05, 9, 408],
        ["USP-S", "Cortex", "Minimal Wear", 1, 1.2, 7.35, 409, 1608],
        ["Five-SeveN", "Monkey Business", "Minimal Wear", 1, 1.5, 3.6, 1609, 3108],
        ["USP-S", "Kill Confirmed", "Minimal Wear", 2, 3.768, 14.2, 3109, 6876],
        ["SG 553", "Cyrex", "Field-Tested", 2, 6, 1.4, 6877, 12876],
        ["P250", "Asiimov", "Battle-Scarred", 3, 5, 9.6, 12877, 17876],
        ["MP9", "Rose Iron", "Battle-Scarred", 3, 18, 1.86, 17877, 35876],
        ["P250", "Sand Dune", "Battle-Scarred", 4, 64.124, 0.31, 35877, 100000]] },
    nightfall: { n: 'Nightfall', p: 31,
      rows: [["★ Karambit", "Tiger Tooth", "Factory New", 5, 0.842, 1940, 1, 842, "2068.04"],
        ["AK-47", "Redline", "Field-Tested · StatTrak", 0, 1.4, 47.3, 843, 2242],
        ["AWP", "Neo-Noir", "Field-Tested", 0, 1.6, 38.2, 2243, 3842],
        ["M4A4", "The Emperor", "Field-Tested", 0, 2.4, 33.6, 3843, 6242],
        ["M4A1-S", "Hyper Beast", "Field-Tested", 1, 7, 29.9, 6243, 13242],
        ["Desert Eagle", "Blaze", "Factory New", 1, 9, 21.8, 13243, 22242],
        ["USP-S", "Kill Confirmed", "Minimal Wear", 2, 16, 14.2, 22243, 38242],
        ["Glock-18", "Water Elemental", "Minimal Wear", 2, 17, 12.9, 38243, 55242],
        ["P250", "Asiimov", "Battle-Scarred", 3, 21, 9.6, 55243, 76242],
        ["MP9", "Rose Iron", "Battle-Scarred", 3, 11.758, 1.86, 76243, 88000],
        ["P250", "Sand Dune", "Battle-Scarred", 4, 12, 0.31, 88001, 100000]] },
    emberforge: { n: 'Emberforge', p: 7.5,
      rows: [["AK-47", "Vulcan", "Field-Tested", 0, 0.9, 52.4, 1, 900, "55.86"],
        ["AWP", "Asiimov", "Well-Worn", 0, 1.3, 38.9, 901, 2200],
        ["M4A1-S", "Hyper Beast", "Well-Worn", 1, 2.6, 24.6, 2201, 4800],
        ["Desert Eagle", "Blaze", "Minimal Wear", 1, 4, 12.05, 4801, 8800],
        ["Glock-18", "Water Elemental", "Minimal Wear", 2, 9, 12.9, 8801, 17800],
        ["Five-SeveN", "Case Hardened", "Field-Tested", 2, 13.972, 8.4, 17801, 31772],
        ["Nova", "Koi", "Minimal Wear", 3, 26, 7.1, 31773, 57772],
        ["MP9", "Rose Iron", "Battle-Scarred", 3, 42.228, 1.86, 57773, 100000]] },
    emberline: { n: 'Emberline', p: 7.6,
      rows: [["AWP", "Asiimov", "Field-Tested", 0, 0.7, 66.05, 1, 700, "70.41"],
        ["AK-47", "Redline", "Field-Tested", 0, 1.6, 21.4, 701, 2300],
        ["Desert Eagle", "Blaze", "Factory New", 1, 2.4, 21.8, 2301, 4700],
        ["USP-S", "Cortex", "Minimal Wear", 1, 5, 7.35, 4701, 9700],
        ["USP-S", "Kill Confirmed", "Minimal Wear", 2, 9, 14.2, 9701, 18700],
        ["Five-SeveN", "Case Hardened", "Field-Tested", 2, 18.446, 8.4, 18701, 37146],
        ["Nova", "Koi", "Minimal Wear", 3, 28, 7.1, 37147, 65146],
        ["MP9", "Rose Iron", "Battle-Scarred", 3, 34.854, 1.86, 65147, 100000]] },
    saltmarsh: { n: 'Saltmarsh', p: 1.35,
      rows: [["AK-47", "Redline", "Field-Tested", 0, 0.6, 21.4, 1, 600, "22.81"],
        ["USP-S", "Cortex", "Minimal Wear", 1, 1.4, 7.35, 601, 2000],
        ["Five-SeveN", "Monkey Business", "Minimal Wear", 1, 3, 3.6, 2001, 5000],
        ["Glock-18", "Water Elemental", "Field-Tested", 2, 5.781, 4.2, 5001, 10781],
        ["SG 553", "Cyrex", "Field-Tested", 2, 14, 1.4, 10782, 24781],
        ["AK-47", "Elite Build", "Field-Tested", 3, 31, 1.15, 24782, 55781],
        ["P250", "Sand Dune", "Battle-Scarred", 4, 44.219, 0.31, 55782, 100000]] },
    blacklight: { n: 'Blacklight', p: 18.9,
      rows: [["★ Karambit", "Tiger Tooth", "Factory New", 5, 0.174, 1940, 1, 174, "2068.04"],
        ["AWP", "Asiimov", "Field-Tested", 0, 1.1, 66.05, 175, 1274],
        ["AK-47", "Redline", "Field-Tested · StatTrak", 0, 1.6, 47.3, 1275, 2874],
        ["M4A1-S", "Hyper Beast", "Field-Tested", 1, 6, 29.9, 2875, 8874],
        ["Desert Eagle", "Blaze", "Factory New", 1, 9, 21.8, 8875, 17874],
        ["USP-S", "Kill Confirmed", "Minimal Wear", 2, 20, 14.2, 17875, 37874],
        ["Nova", "Koi", "Factory New", 3, 30, 10.9, 37875, 67874],
        ["P250", "Asiimov", "Battle-Scarred", 3, 32.126, 9.6, 67875, 100000]] },
    riftwork: { n: 'Riftwork', p: 55,
      rows: [["★ Karambit", "Tiger Tooth", "Factory New", 5, 1.718, 1940, 1, 1718, "2068.04"],
        ["AWP", "Asiimov", "Field-Tested", 0, 3.2, 66.05, 1719, 4918],
        ["AK-47", "Vulcan", "Field-Tested", 0, 4, 52.4, 4919, 8918],
        ["M4A1-S", "Hyper Beast", "Field-Tested", 1, 11, 29.9, 8919, 19918],
        ["Desert Eagle", "Blaze", "Factory New", 1, 14, 21.8, 19919, 33918],
        ["USP-S", "Kill Confirmed", "Minimal Wear", 2, 22, 14.2, 33919, 55918],
        ["Nova", "Koi", "Factory New", 3, 44.082, 10.9, 55919, 100000]] },
    deadbolt: { n: 'Deadbolt', p: 3.2,
      rows: [["AK-47", "Vulcan", "Field-Tested", 0, 0.9, 52.4, 1, 900, "55.86"],
        ["M4A1-S", "Hyper Beast", "Well-Worn", 1, 2.4, 24.6, 901, 3300],
        ["USP-S", "Cortex", "Minimal Wear", 1, 4.5, 7.35, 3301, 7800],
        ["Glock-18", "Water Elemental", "Field-Tested", 2, 16.87, 4.2, 7801, 24670],
        ["SG 553", "Cyrex", "Field-Tested", 2, 14, 1.4, 24671, 38670],
        ["MP9", "Rose Iron", "Battle-Scarred", 3, 34, 1.86, 38671, 72670],
        ["P250", "Sand Dune", "Battle-Scarred", 4, 27.33, 0.31, 72671, 100000]] },
    overcast: { n: 'Overcast', p: 9.75,
      rows: [["AK-47", "Redline", "Field-Tested · StatTrak", 0, 1.1, 47.3, 1, 1100, "50.43"],
        ["M4A4", "The Emperor", "Field-Tested", 0, 1.5, 33.6, 1101, 2600],
        ["Desert Eagle", "Blaze", "Factory New", 1, 4, 21.8, 2601, 6600],
        ["Glock-18", "Vogue", "Field-Tested", 1, 5, 5.8, 6601, 11600],
        ["USP-S", "Kill Confirmed", "Minimal Wear", 2, 13.27, 14.2, 11601, 24870],
        ["Five-SeveN", "Case Hardened", "Field-Tested", 2, 14, 8.4, 24871, 38870],
        ["P250", "Asiimov", "Battle-Scarred", 3, 24, 9.6, 38871, 62870],
        ["Nova", "Koi", "Minimal Wear", 3, 18, 7.1, 62871, 80870],
        ["MP9", "Rose Iron", "Battle-Scarred", 3, 19.13, 1.86, 80871, 100000]] },
    tinderbox: { n: 'Tinderbox', p: 24.5,
      rows: [["★ Karambit", "Tiger Tooth", "Factory New", 5, 0.561, 1940, 1, 561, "2068.04"],
        ["AK-47", "Redline", "Field-Tested · StatTrak", 0, 1.8, 47.3, 562, 2361],
        ["AWP", "Neo-Noir", "Field-Tested", 0, 2.2, 38.2, 2362, 4561],
        ["M4A1-S", "Hyper Beast", "Well-Worn", 1, 7, 24.6, 4562, 11561],
        ["Desert Eagle", "Blaze", "Minimal Wear", 1, 8, 12.05, 11562, 19561],
        ["Glock-18", "Water Elemental", "Minimal Wear", 2, 18, 12.9, 19562, 37561],
        ["Nova", "Koi", "Factory New", 3, 28, 10.9, 37562, 65561],
        ["Nova", "Koi", "Minimal Wear", 3, 34.439, 7.1, 65562, 100000]] },
    halfmoon: { n: 'Halfmoon', p: 0.8,
      rows: [["USP-S", "Cortex", "Minimal Wear", 1, 0.6, 7.35, 1, 600, "7.84"],
        ["Five-SeveN", "Monkey Business", "Minimal Wear", 1, 1.6, 3.6, 601, 2200],
        ["Glock-18", "Water Elemental", "Field-Tested", 2, 0.795, 4.2, 2201, 2995],
        ["USP-S", "Ticket to Hell", "Field-Tested", 2, 14, 0.9, 2996, 16995],
        ["AK-47", "Elite Build", "Field-Tested", 3, 28, 1.15, 16996, 44995],
        ["P250", "Sand Dune", "Battle-Scarred", 4, 55.005, 0.31, 44996, 100000]] },
    /* THE FIVE DAILY CASES (D-344): no price, one open a day each once `daily` coins are wagered since 00:00 UTC. What a tier and every tier under it give
       back together stays under what that wager costs on average, 5.8% of it, so reaching a tier is never a way to win; samples-check.js holds them to
       that. `over` is the round figure the page gives a chance for, `n0` the opens counted so far */
    silver: { n: 'Silver', p: 0, daily: 5, over: 1, n0: 48610,
      rows: [["SG 553", "Cyrex", "Field-Tested", 2, 0.5, 1.4, 1, 500, "1.49"],
        ["USP-S", "Ticket to Hell", "Field-Tested", 2, 1, 0.9, 501, 1500],
        ["AK-47", "Elite Build", "Field-Tested", 3, 1, 1.15, 1501, 2500],
        ["MP9", "Goo", "Battle-Scarred", 3, 80, 0.09, 2501, 82500],
        ["P250", "Sand Dune", "Battle-Scarred", 4, 17.5, 0.31, 82501, 100000]] },
    nova: { n: 'Nova', p: 0, daily: 25, over: 1, n0: 31270,
      rows: [["AK-47", "Redline", "Field-Tested", 0, 0.05, 21.4, 1, 50, "22.81"],
        ["USP-S", "Cortex", "Minimal Wear", 1, 0.3, 7.35, 51, 350],
        ["Glock-18", "Water Elemental", "Field-Tested", 2, 1.5, 4.2, 351, 1850],
        ["SG 553", "Cyrex", "Field-Tested", 2, 4, 1.4, 1851, 5850],
        ["AK-47", "Elite Build", "Field-Tested", 3, 8, 1.15, 5851, 13850],
        ["P250", "Sand Dune", "Battle-Scarred", 4, 86.15, 0.31, 13851, 100000]] },
    guardian: { n: 'Guardian', p: 0, daily: 100, over: 4, n0: 24480,
      rows: [["M4A1-S", "Hyper Beast", "Field-Tested", 1, 0.3, 29.9, 1, 300, "31.87"],
        ["Five-SeveN", "Monkey Business", "Minimal Wear", 1, 3, 3.6, 301, 3300],
        ["USP-S", "Kill Confirmed", "Minimal Wear", 2, 1, 14.2, 3301, 4300],
        ["Glock-18", "Water Elemental", "Field-Tested", 2, 6, 4.2, 4301, 10300],
        ["MP9", "Rose Iron", "Battle-Scarred", 3, 20, 1.86, 10301, 30300],
        ["AK-47", "Elite Build", "Field-Tested", 3, 69.7, 1.15, 30301, 100000]] },
    legend: { n: 'Legend', p: 0, daily: 500, over: 10, n0: 17905,
      rows: [["AWP", "Asiimov", "Field-Tested", 0, 0.3, 66.05, 1, 300, "70.41"],
        ["AK-47", "Vulcan", "Field-Tested", 0, 0.4, 52.4, 301, 700, "55.86"],
        ["Desert Eagle", "Blaze", "Factory New", 1, 3, 21.8, 701, 3700],
        ["USP-S", "Cortex", "Minimal Wear", 1, 8, 7.35, 3701, 11700],
        ["Glock-18", "Water Elemental", "Minimal Wear", 2, 6, 12.9, 11701, 17700],
        ["Five-SeveN", "Case Hardened", "Field-Tested", 2, 12, 8.4, 17701, 29700],
        ["MP9", "Rose Iron", "Battle-Scarred", 3, 70.3, 1.86, 29701, 100000]] },
    elite: { n: 'Elite', p: 0, daily: 2000, over: 20, n0: 12160,
      rows: [["★ Karambit", "Tiger Tooth", "Factory New", 5, 0.2, 1940, 1, 200, "2068.04"],
        ["AK-47", "Gold Arabesque", "Battle-Scarred", 0, 0.5, 240, 201, 700, "255.84"],
        ["AWP", "Neo-Noir", "Field-Tested", 0, 2, 38.2, 701, 2700],
        ["M4A4", "The Emperor", "Field-Tested", 0, 1.3, 33.6, 2701, 4000],
        ["M4A1-S", "Hyper Beast", "Field-Tested", 1, 6, 29.9, 4001, 10000],
        ["USP-S", "Kill Confirmed", "Minimal Wear", 2, 15, 14.2, 10001, 25000],
        ["Nova", "Koi", "Minimal Wear", 3, 75, 7.1, 25001, 100000]] }
  };
  /* the risk band is counted, not typed (D-327): the chance that one open gives back its price or more. Under 15 in 100 is High, 15 to under 30 Medium, 30 and
     over Low; the rule is printed on Cases, and samples-check.js holds every tile to it */
  Object.keys(CASES).forEach(function (k) { var C = CASES[k]; C.back = C.rows.reduce(function (a, r) { return a + (r[5] >= C.p ? r[4] : 0); }, 0); C.risk = C.back < 15 ? 'High' : C.back < 30 ? 'Medium' : 'Low'; });
  var ROUNDS = {
    ak: {"w": "AK-47", "s": "Redline", "axes": ["Field-Tested", "StatTrak", "Covert"], "won": "47.30", "now": "46.85", "at": "18 Aug 2026, 14:44", "hash": "6274651bcd963b8b7f046243cf4fc620644674d679aedfe001523f26188609a0", "seed": "b60717b439eca83fc0d2d282df5693e3a8760a755e84f8548c6aee4a882b79a4", "client": "7d19f4a2", "nonce": "41 207", "ticket": "417", "range": "1 to 640", "kase": "Ironbound"},
    glock: {"w": "Glock-18", "s": "Water Elemental", "axes": ["Minimal Wear", "Restricted"], "won": "12.90", "now": "12.60", "at": "18 Aug 2026, 14:58", "hash": "7d6af3b38f3ffd2395303a28a9bebec0c8a15cfbcf4a5898e199792438fe38fb", "seed": "bedf686448203f4364c9d6a70079d6a82dac063268da7b750358c17b70809727", "client": "7d19f4a2", "nonce": "41 208", "ticket": "12 684", "range": "10 491 to 15 090", "kase": "Ironbound"},
    m4: {"w": "M4A1-S", "s": "Hyper Beast", "axes": ["Well-Worn", "Classified"], "won": "24.60", "now": "24.10", "at": "18 Aug 2026, 15:06", "hash": "f19187a0dd83dd5eff3c2ab4425c8dc04f438a2be37197cfbf7484ec3cb7d1ab", "seed": "93efd6f40eb2cee886df06b6a7640975e1fc8bf51fafff6f17700dc90e1933ab", "client": "e3a0c95b", "nonce": "27 044", "ticket": "2 612", "range": "1 791 to 3 890", "kase": "Ironbound"},
    usp: {"w": "USP-S", "s": "Kill Confirmed", "axes": ["Minimal Wear", "Restricted"], "won": "14.20", "now": "13.95", "at": "18 Aug 2026, 14:22", "hash": "2394249059d837a73bf070110aa79c11745fda9d55cd41f245d7efed04c07529", "seed": "2abaa6961d454ecaa1529dc20eb44e36bcbce9329c8c5d287be81e9557f14755", "client": "594a88b8", "nonce": "30 411", "ticket": "8 843", "range": "6 791 to 10 490", "kase": "Ironbound"},
    nova: {"w": "Nova", "s": "Koi", "axes": ["Factory New", "Mil-Spec"], "won": "10.90", "now": "10.80", "at": "18 Aug 2026, 14:39", "hash": "8849b7e71b4728742346c9897cc663017e7f0909f2e3735110118cc378817d9d", "seed": "0b6ae28b2bea3f92efdc58c551e8930e7d648c8306e0109e5dd1d31e23da48a8", "client": "b7cdedf4", "nonce": "31 388", "ticket": "31 377", "range": "15 091 to 39 090", "kase": "Ironbound"},
    mp9: {"w": "MP9", "s": "Rose Iron", "axes": ["Field-Tested", "Mil-Spec"], "won": "10.30", "now": "10.25", "at": "18 Aug 2026, 14:51", "hash": "b46b1e7a501ef0e289ecdc48cc392693b7119c9e5101f266798250f0866b3d1a", "seed": "7dbc4ea1e1f2fb4ed7204a352b0c17635f82b2ba20ee725ba939da39cf85fa69", "client": "a4ba1130", "nonce": "32 365", "ticket": "44 902", "range": "39 091 to 67 090", "kase": "Ironbound"},
    p250: {"w": "P250", "s": "Asiimov", "axes": ["Battle-Scarred", "Mil-Spec"], "won": "9.60", "now": "9.40", "at": "18 Aug 2026, 14:31", "hash": "cab57abb9270d3c1e69e1d13b9fde1c1faae4a283d90ea66e00373d83849bb8d", "seed": "27e65514aaea5066204e3cc37a7b6edd0f644ad28824d912007f642b2db2e6b1", "client": "1abaa223", "nonce": "33 342", "ticket": "86 019", "range": "67 091 to 100 000", "kase": "Ironbound"},
    tkoi: {"w": "Nova", "s": "Koi", "axes": ["Minimal Wear", "Mil-Spec"], "won": "7.10", "now": "7.10", "at": "21 Aug 2026, 08:38", "hash": "c98697df5bb0bc8e2566ac4ef1dacbe8277d28102e821d69b80b8cd1a43ca44e", "seed": "a123824ab9883ff4b12c76cfe2f14c7200d11dd9d7ac28c2e9e32c7785ffb330", "client": "7d19f4a2", "nonce": "41 221", "ticket": "66 431", "range": "65 562 to 100 000", "kase": "Tinderbox"},
    tglock: {"w": "Glock-18", "s": "Water Elemental", "axes": ["Minimal Wear", "Restricted"], "won": "12.90", "now": "12.90", "at": "21 Aug 2026, 08:41", "hash": "87bd0a30e4b0146eea898a256322a9d2adc7a9a0716e0ef7e25c79d1ec0ef762", "seed": "23041c7411a62718bfccfd64f20b90d60127eaed2070ecf97dfe3f864cf93768", "client": "7d19f4a2", "nonce": "41 222", "ticket": "28 248", "range": "19 562 to 37 561", "kase": "Tinderbox"},
    tp250: {"w": "P250", "s": "Asiimov", "axes": ["Battle-Scarred", "Mil-Spec"], "won": "9.60", "now": "9.60", "at": "21 Aug 2026, 08:45", "hash": "597ca891a61d74610f7cbe51a05200a0fba8493226f7e07a7ff10e987fdc4169", "seed": "0a82619ae5486279cae6dca19d70396026a22465a4297d6aa5ff4d914d9be826", "client": "7d19f4a2", "nonce": "41 223", "ticket": "58 581", "range": "55 243 to 76 242", "kase": "Nightfall"},
    tmp9: {"w": "MP9", "s": "Rose Iron", "axes": ["Battle-Scarred", "Mil-Spec"], "won": "1.86", "now": "1.86", "at": "21 Aug 2026, 08:49", "hash": "6dd5fa7af8faf80205dcd14d92aa5c4c228822927bf7a3d1d156aa7189de60ab", "seed": "be0ea4ef90bde68f88ea614b0dc794008fb5904e7167cf5364f4cc66e7a224e8", "client": "7d19f4a2", "nonce": "41 224", "ticket": "86 771", "range": "57 773 to 100 000", "kase": "Emberforge"},
    mp9n: {"w": "MP9", "s": "Rose Iron", "axes": ["Battle-Scarred", "Mil-Spec"], "won": "1.86", "now": "1.86", "at": "20 Aug 2026, 23:02", "hash": "1e0a027fe4a2612269f7fbb66ad370aaed37035fc27cbc2df0ff08b3d21bde3a", "seed": "8468b48811e9f06b331dd29580bd2f154f2000809ff424c425c8cda0b8f06fc1", "client": "7d19f4a2", "nonce": "41 220", "ticket": "79 124", "range": "76 243 to 88 000", "kase": "Nightfall"},
    awp: {"w": "AWP", "s": "Asiimov", "axes": ["Field-Tested", "Covert"], "won": "61.40", "now": "66.05", "at": "20 Aug 2026, 18:40", "hash": "bbbcd34c27459aef5cc521dd65d5fa46312fe42c33375c0ecd5330c097fdbc75", "seed": "ed6f0565920816f63283f92d5435537dc8f1b9496a79d564de4aec27cef77968", "client": "7d19f4a2", "nonce": "41 218", "ticket": "455", "range": "421 to 1 520", "kase": "Warsteel"},
    glockfn: {"w": "Glock-18", "s": "Water Elemental", "axes": ["Field-Tested", "Restricted"], "won": "3.02", "now": "4.20", "at": "20 Aug 2026, 18:36", "hash": "8fa6b70dfa2481217ad1f79dca5e2bb83f0a5f8c9052e50108f167204cefb1a8", "seed": "cb7e58451580ba12106b5668d10f74a29eb055edc398a46c7d6499f5afeb192f", "client": "7d19f4a2", "nonce": "41 217", "ticket": "12 093", "range": "10 521 to 19 705", "kase": "Warsteel"},
    wak: {"w": "AK-47", "s": "Redline", "axes": ["Field-Tested", "Covert"], "won": "21.90", "now": "21.40", "at": "18 Aug 2026, 20:52", "hash": "6353f88bfcdb61d9394f242ca1facfb25e259eb74258656e90598b2eef44414f", "seed": "c0e2d0ad2b5afe5588591cec049bc83882263025630c2c783b2df1b088225dd6", "client": "7d19f4a2", "nonce": "41 216", "ticket": "3 999", "range": "2 721 to 4 020", "kase": "Warsteel"},
    uspc: {"w": "USP-S", "s": "Cortex", "axes": ["Minimal Wear", "Classified"], "won": "7.10", "now": "7.35", "at": "16 Aug 2026, 19:40", "hash": "fa5c852d436a5dc34ef24933ada0a1dbf855b059277be1083db3f071bf18d4a3", "seed": "f6fea4eca5267f9062f09b5467ab39190494f6c0834ae9cc417f5fd58a2342fe", "client": "7d19f4a2", "nonce": "41 201", "ticket": "551", "range": "409 to 1 608", "kase": "Coldfront"},
    m4ft: {"w": "M4A1-S", "s": "Hyper Beast", "axes": ["Field-Tested", "Classified"], "won": "28.60", "now": "29.90", "at": "14 Aug 2026, 08:55", "hash": "5e3aa7a19c0d896e449a6c2726d141b7fb36026a2ec6e86fa01b75069ff470d7", "seed": "339f5edc81fe3c2f59ae2c4dc848b6ccd2c784864ee62df0bf84ad8bd37a50a8", "client": "7d19f4a2", "nonce": "41 195", "ticket": "6 409", "range": "6 243 to 13 242", "kase": "Nightfall"},
    deagle: {"w": "Desert Eagle", "s": "Blaze", "axes": ["Minimal Wear", "Classified"], "won": "11.80", "now": "12.05", "at": "13 Aug 2026, 20:18", "hash": "ba4df97b8e0ed4caf0a025a3141fbdbfebdc1da58e6eecf74e74c2214e144cd6", "seed": "ffcc93144cc5b6f9481436c15b2b9d1d214b4cc450c6ddccce1553596249d52f", "client": "7d19f4a2", "nonce": "41 190", "ticket": "192", "range": "9 to 408", "kase": "Coldfront"},
    o2mp9: {"w": "MP9", "s": "Rose Iron", "axes": ["Field-Tested", "Mil-Spec"], "won": "10.30", "now": "10.30", "at": "18 Aug 2026, 14:58", "hash": "7cf0d56d9d598af496d4d15430e759d0b4fed7182844e5eceae9b44f52984cde", "seed": "2847ace1b8e612cd7cb7cac2b1097d8e8e519142cfc1fb7eea9e57b5196d9d5b", "client": "7d19f4a2", "nonce": "41 209", "ticket": "39 091", "range": "39 091 to 67 090", "kase": "Ironbound"},
    o5p250: {"w": "P250", "s": "Asiimov", "axes": ["Battle-Scarred", "Mil-Spec"], "won": "9.60", "now": "9.60", "at": "18 Aug 2026, 14:58", "hash": "2bfb190ea7d51ce7c3195b62cbdaf9dc13a1d839f9834c0860ef51e4e6bd1eb1", "seed": "2eb31f613cd701b4d0ed0ba62327cfa693bbf04e6b60128e792ffdeb5929d016", "client": "7d19f4a2", "nonce": "41 210", "ticket": "75 010", "range": "67 091 to 100 000", "kase": "Ironbound"},
    o5nova: {"w": "Nova", "s": "Koi", "axes": ["Factory New", "Mil-Spec"], "won": "10.90", "now": "10.90", "at": "18 Aug 2026, 14:58", "hash": "69e721c3e0fb760cb72d3c1d76e4466adf9942529c623df2c9b5486c4fdcc006", "seed": "3803e31da08018637b05d40717d143d3219795e5c1bf3c19a8adb8c62c2b0bec", "client": "7d19f4a2", "nonce": "41 211", "ticket": "30 929", "range": "15 091 to 39 090", "kase": "Ironbound"},
    o5mp9: {"w": "MP9", "s": "Rose Iron", "axes": ["Field-Tested", "Mil-Spec"], "won": "10.30", "now": "10.30", "at": "18 Aug 2026, 14:58", "hash": "a7376d2dbd53a8266ce8e87cd3b5ad6b6fcd0188dc6f99bf90a1e9cb74d9f7ad", "seed": "17c15a7dd8d34efcd9d6220dcbe66653b5aacf796aa4e4d2ea29e438f51754ce", "client": "7d19f4a2", "nonce": "41 212", "ticket": "62 848", "range": "39 091 to 67 090", "kase": "Ironbound"},
    o5usp: {"w": "USP-S", "s": "Kill Confirmed", "axes": ["Minimal Wear", "Restricted"], "won": "14.20", "now": "14.20", "at": "18 Aug 2026, 14:58", "hash": "179043bab3c02dd89289ad88d6c21a32adf5837afdbe621ae3580e32dac267f8", "seed": "8d8a6132a684a131a9cedd3c9609411dc6b0fefa15f97520ef342b747ff3ac53", "client": "7d19f4a2", "nonce": "41 213", "ticket": "8 867", "range": "6 791 to 10 490", "kase": "Ironbound"},
    o5m4: {"w": "M4A1-S", "s": "Hyper Beast", "axes": ["Well-Worn", "Classified"], "won": "24.60", "now": "24.60", "at": "18 Aug 2026, 14:58", "hash": "2d261d30f6863014db0a5da24904208dee979d1eed0acf5f7908ee6559610c34", "seed": "7406389551c2a1a2d21f04652c0a5f09fcd80bd1ac89518b44bbc17a0def60a0", "client": "7d19f4a2", "nonce": "41 214", "ticket": "3 586", "range": "1 791 to 3 890", "kase": "Ironbound"},
    ex: {"w": "USP-S", "s": "Kill Confirmed", "axes": ["Minimal Wear", "Restricted"], "won": "14.20", "now": "13.95", "at": "18 Aug 2026, 14:12", "hash": "d3e88f4fffe1e566fe5174c170aad6b47fcc2d15a9991d359515b10717c13d79", "seed": "cb2e9712b5e5cb1fb8388bc74099243a5031873205220e9805e1b5a669df9fd9", "client": "nightjar", "nonce": "412", "ticket": "8 210", "range": "6 791 to 10 490", "kase": "Ironbound"},
    fawp: {"w": "AWP", "s": "Asiimov", "axes": ["Field-Tested", "Covert"], "won": "64.80", "now": "64.80", "at": "21 Aug 2026, 09:28", "hash": "b22b5fd6e6b78b77d003cdb20fdb84e1a1b47a7eb278b532acd045d12c271932", "seed": "de15410ffc953aa262dec218188f3168b4e7161d595ed47cb3c7e388a62c169e", "client": "7d547aec", "nonce": "20 511", "ticket": "848", "range": "421 to 1 520", "kase": "Warsteel"},
    fglock: {"w": "Glock-18", "s": "Water Elemental", "axes": ["Minimal Wear", "Restricted"], "won": "12.90", "now": "12.90", "at": "21 Aug 2026, 09:26", "hash": "1463eae2e7836fb5939da321493a335d8ae6b1331ad5c34fcd23032f8ddf7ef9", "seed": "88ba243fd51d4bcb11ba75d33bb4cc936f480099615f420d6fb19dd3e910ccaa", "client": "b167b182", "nonce": "24 022", "ticket": "12 529", "range": "10 491 to 15 090", "kase": "Ironbound"},
    fusp: {"w": "USP-S", "s": "Kill Confirmed", "axes": ["Minimal Wear", "Restricted"], "won": "14.20", "now": "14.20", "at": "21 Aug 2026, 09:24", "hash": "abd116643c0d75835a8b27b70e8e1b883932a51b2ca9b46090f3ff6070e7860c", "seed": "96d5155573712f500ce22d88f37e907074617276e114b0f1f4df0eb9cef5c747", "client": "ec5d7f54", "nonce": "27 533", "ticket": "6 093", "range": "3 109 to 6 876", "kase": "Coldfront"},
    fm4: {"w": "M4A1-S", "s": "Hyper Beast", "axes": ["Field-Tested", "Classified"], "won": "29.90", "now": "29.90", "at": "21 Aug 2026, 09:22", "hash": "fba1dd3a934a3f25bd93bb1162b6e5ecce0b5abe58c4f2ca34020b0f6baecefd", "seed": "2cda3deb29c3d0ad85aba146e992905cf74c3ebc9e835b3bc82c26e62c32802c", "client": "6cd47b01", "nonce": "31 044", "ticket": "6 812", "range": "4 021 to 7 020", "kase": "Warsteel"},
    fdeagle: {"w": "Desert Eagle", "s": "Blaze", "axes": ["Factory New", "Classified"], "won": "21.80", "now": "21.80", "at": "21 Aug 2026, 09:20", "hash": "162299566e822974ea436e77aa2a1f1958038a091299ad30a56d8ac1760020c9", "seed": "5e8e3e3cc9d84b9108fa931b7cd9d19dc3073f6132235ae3f1b6459d0e33cb77", "client": "9ca2de06", "nonce": "34 555", "ticket": "5 786", "range": "3 891 to 6 790", "kase": "Ironbound"},
    fmp9: {"w": "MP9", "s": "Rose Iron", "axes": ["Battle-Scarred", "Mil-Spec"], "won": "1.86", "now": "1.86", "at": "21 Aug 2026, 09:18", "hash": "7d43606a8a29a91af5c4b1ac68782e6f0c3ca01cd780f7866b050627f3f0e1ba", "seed": "1d8a15fc62ecfd2fda3f07f35df480207d570aec4f0d85ace22c5e6d7fa3542f", "client": "ab398e6c", "nonce": "38 066", "ticket": "23 197", "range": "17 877 to 35 876", "kase": "Coldfront"},
    fp250: {"w": "P250", "s": "Asiimov", "axes": ["Battle-Scarred", "Mil-Spec"], "won": "9.60", "now": "9.60", "at": "21 Aug 2026, 09:16", "hash": "efdf35be8676123fcf135227ccdb4b1c2da74479bc485254867b26af4fea75ab", "seed": "873e16a8d3942a5eea817074ea0216ff2e4d99bf34189160fcd497acc965d1aa", "client": "e9305f97", "nonce": "41 577", "ticket": "67 161", "range": "55 243 to 76 242", "kase": "Nightfall"},
    fawpnn: {"w": "AWP", "s": "Neo-Noir", "axes": ["Field-Tested", "Covert"], "won": "38.20", "now": "38.20", "at": "21 Aug 2026, 09:14", "hash": "f27b2abb9c71f5ed0fc9140f7a2998f0bc0cb1535297dfb3dcb145d0c4810cf1", "seed": "7d4f5969d15513cc48ccfee27aa43bead82149ddd1a53e93db702eef919d7302", "client": "5b366554", "nonce": "45 088", "ticket": "2 255", "range": "2 243 to 3 842", "kase": "Nightfall"},
    fvulcan: {"w": "AK-47", "s": "Vulcan", "axes": ["Field-Tested", "Covert"], "won": "52.40", "now": "52.40", "at": "21 Aug 2026, 09:12", "hash": "14497e5c39cbaeea9241dac7f2973cfe221cd91fa9f7cdd9038c48508ea5fc34", "seed": "38edaeb818b67e419d9c3fafae3e18a0c093f0ec84769c5698a1be29180294b4", "client": "7e15bfa7", "nonce": "48 599", "ticket": "2 105", "range": "1 521 to 2 720", "kase": "Warsteel"},
    ffive: {"w": "Five-SeveN", "s": "Monkey Business", "axes": ["Minimal Wear", "Classified"], "won": "3.60", "now": "3.60", "at": "21 Aug 2026, 09:10", "hash": "87c5a36980179dcdd11cda98a64f7ded43c666d74eceb232e4be57be32eda26b", "seed": "36706dad6d8c8790231d4660e3fac2747fde34594823bb9b08b8a72de7f15e59", "client": "c2fe2e96", "nonce": "52 110", "ticket": "1 920", "range": "1 609 to 3 108", "kase": "Coldfront"},
    fsg: {"w": "SG 553", "s": "Cyrex", "axes": ["Field-Tested", "Restricted"], "won": "1.40", "now": "1.40", "at": "21 Aug 2026, 09:08", "hash": "28686509caccc045b79f83532cbe0279ae07e415e9e72d0e72fe2daf250683aa", "seed": "42e20e36e0512a2a7f1a689b514706da4fa335d0c5ebb8f9570e9c319f0e6e8f", "client": "2b58cc08", "nonce": "55 621", "ticket": "26 797", "range": "19 706 to 36 705", "kase": "Warsteel"},
    fbuild: {"w": "AK-47", "s": "Elite Build", "axes": ["Field-Tested", "Mil-Spec"], "won": "1.15", "now": "1.15", "at": "21 Aug 2026, 09:30", "hash": "f248386657c072ea5f39c670544f7b51aeb485c41ddacdf37eaa4d3591b097e9", "seed": "db91f82bc4c80a73ba421f39e2db14ff665d62e1cfb5e31e5051f384e2b82a38", "client": "3fd01c7e", "nonce": "18 220", "ticket": "41 417", "range": "16 996 to 44 995", "kase": "Halfmoon"},
    fsand: {"w": "P250", "s": "Sand Dune", "axes": ["Battle-Scarred", "Consumer Grade"], "won": "0.31", "now": "0.31", "at": "21 Aug 2026, 09:27", "hash": "09b7d41f68d76a6be185b266a86003eeb29de9198ae6b1c6b01195d6fc3010dc", "seed": "d7800bad946ffe49f481247e82bf9fd0dea4a63155f37fc979b8827ce10c17a4", "client": "7d547aec", "nonce": "20 509", "ticket": "91 341", "range": "36 706 to 100 000", "kase": "Warsteel"},
    fkoi: {"w": "Nova", "s": "Koi", "axes": ["Minimal Wear", "Mil-Spec"], "won": "7.10", "now": "7.10", "at": "21 Aug 2026, 09:13", "hash": "1815ddc4651f64ce85064b96723659c9f5d9e1605f7b0056a301b9e754a0f995", "seed": "0f07cb6b3c9c5e6aa4132ab14b2348450fd68495f7a611a9d3061a5d766ed1c9", "client": "5b366554", "nonce": "45 091", "ticket": "92 483", "range": "65 562 to 100 000", "kase": "Tinderbox"},
    femp: {"w": "M4A4", "s": "The Emperor", "axes": ["Field-Tested", "Covert"], "won": "33.60", "now": "33.60", "at": "21 Aug 2026, 09:31", "hash": "489f954761db2f3f4e73612cfafb16b8caf6c7b876906ac4b798f93153683657", "seed": "52bafff9271919f994e436351cd1e5ac74448c415feeed66a8e9a63655513c40", "client": "e9305f97", "nonce": "41 580", "ticket": "4 451", "range": "3 843 to 6 242", "kase": "Nightfall"},
    farab: {"w": "AK-47", "s": "Gold Arabesque", "axes": ["Battle-Scarred", "Covert"], "won": "240.00", "now": "240.00", "at": "21 Aug 2026, 09:31", "hash": "00c1e4ffe428071a7bff5cab35f3a1c135b7ec411c89583a9b0247dc0cdc129a", "seed": "72449bad8e7ffbe2fc2e35c453b7397e679d6023587de4feaaa52d507143d637", "client": "6cd47b01", "nonce": "31 047", "ticket": "393", "range": "1 to 420", "kase": "Warsteel"},
    fkara: {"w": "★ Karambit", "s": "Tiger Tooth", "axes": ["Factory New", "Extraordinary"], "won": "1940.00", "now": "1940.00", "at": "21 Aug 2026, 09:31", "hash": "455d4ef493b465a7684c8862716463468fa6c3ad3bbe0e15ad18e63e996541df", "seed": "3fec5880deedecc50a207245f7c21286fe2432a84ce5465dd7c3e01dd5aadbaa", "client": "9ca2de06", "nonce": "34 558", "ticket": "4", "range": "1 to 8", "kase": "Coldfront"},
    iawp: {"w": "AWP", "s": "Asiimov", "axes": ["Well-Worn", "Covert"], "won": "38.90", "now": "38.90", "at": "19 Aug 2026, 11:07", "hash": "3a030dc5de21fefc26704f2f8b5d40330e9dcd7195d630176400a1fb76ad663f", "seed": "9c1ab3df5a6d3d1abcfe20632913ec656d184f25a5aa1cc65829b6339b040a12", "client": "c41e90aa", "nonce": "18 092", "ticket": "1 204", "range": "641 to 1 790", "kase": "Ironbound"}
  };
  /* the sample person's rounds, newest first, and what became of each item (D-355): the source of History, My items and the public profile, whose rows stand in the
     markup. samples-check.js holds every row to it. OLD is the one round from before the ledger: it has no seed, so it is not among the rounds above */
  var MINE = [['tmp9', 'sold'], ['tp250', 'sold'], ['tglock', 'sold'], ['tkoi', 'sold'], ['mp9n', 'sending'], ['awp', 'held'], ['glockfn', 'held'], ['wak', 'held'],
    ['glock', 'sold'], ['ak', 'sold'], ['uspc', 'held'], ['m4ft', 'held'], ['deagle', 'held'], ['old', 'sold']];
  var OLD = { w: 'P250', s: 'Sand Dune', axes: ['Battle-Scarred', 'Consumer Grade'], won: '0.31', now: '0.31', at: '9 Jan 2026, 22:57', kase: 'Nightfall' };
  var WHO = { ex: 'tallowcs', iawp: 'saltyfox', m4: 'duskrunner', usp: 'tallowcs', nova: 'kovalskii', mp9: 'mira_fps', p250: 'deadeye_ua', fawp: 'kestrel', fglock: 'quill', fusp: 'mira_cs', fm4: 'vandal88', fdeagle: 'frostbyte', fmp9: 'okapi', fp250: 'lynx_cs', fawpnn: 'duskrunner', fvulcan: 'saltyfox', ffive: 'emberjay', fsg: 'ghostline', fbuild: 'okapi', fsand: 'kestrel', fkoi: 'duskrunner', femp: 'lynx_cs', farab: 'vandal88', fkara: 'frostbyte' }; /* a round not named here is the account's own */
  var PEOPLE = { "tallowcs": ["a1"], "kovalskii": ["a2"], "mira_fps": ["a4"], "deadeye_ua": ["a6"], "kestrel": ["a6", "p-e254b9"], "quill": ["bot"], "mira_cs": ["a1"], "vandal88": ["a2", "p-51cb45"], "frostbyte": ["a3", "p-cbf447"], "okapi": ["a4", "p-dddc36"], "lynx_cs": ["a6", "p-34519a"], "duskrunner": ["a1"], "saltyfox": ["a2", "p-7ef1ee"], "emberjay": ["a3", "p-efa00a"], "ghostline": ["bot"] }; /* the picture, and the ID of whoever has a public page */
  var ME = 'nightjar_cs', TIERS = [['Covert', 2], ['Classified', 3], ['Restricted', 4], ['Mil-Spec', 5], ['Consumer Grade', 7], ['Extraordinary', 1]];
  var NUM = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
  var SKINS = 'concept/assets/skins/', AV = 'visuals/avatars/';

  function q(k) { var m = new RegExp('[?&]' + k + '=([^&#]+)').exec(location.search); return m ? decodeURIComponent(m[1]) : null; }
  function art(w, s) { return SKINS + (w + ' ' + s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-/, '') + '.webp'; }
  function nb(s) { return String(s).replace(/ /g, '\u00a0'); }
  function sp(n) { return String(n).replace(/(\d)(\d{3})$/, '$1\u00a0$2').replace(/^(\d+)(\d{3})\u00a0/, '$1\u00a0$2\u00a0'); }
  function keyOf(name) { return String(name).toLowerCase(); }
  function rowsOf(k) { return CASES[k].rows; }
  /* SHA-256 and HMAC, plain, so a round struck here just now holds up to the recipe as the printed ones do; bytes in, words out */
  var K = [], H0 = [];
  (function () { var n = 2, c = 0; function f(x) { return ((x - Math.floor(x)) * 4294967296) | 0; } while (c < 64) { for (var p = true, i = 2; i * i <= n; i++) if (n % i === 0) { p = false; break; } if (p) { if (c < 8) H0.push(f(Math.sqrt(n))); K.push(f(Math.cbrt(n))); c++; } n++; } })();
  function bytes(t) { return [].map.call(t, function (c) { return c.charCodeAt(0); }); }
  function sha(b) {
    var h = H0.slice(), l = b.length * 8, m = b.slice(), w = []; m.push(128); while (m.length % 64 !== 56) m.push(0); for (var q = 7; q >= 0; q--) m.push(q > 3 ? 0 : (l >>> (q * 8)) & 255);
    function ro(x, n) { return (x >>> n) | (x << (32 - n)); }
    for (var o = 0; o < m.length; o += 64) {
      var v = h.slice(), i;
      for (i = 0; i < 64; i++) {
        w[i] = i < 16 ? (m[o + i * 4] << 24) | (m[o + i * 4 + 1] << 16) | (m[o + i * 4 + 2] << 8) | m[o + i * 4 + 3]
          : (w[i - 16] + (ro(w[i - 15], 7) ^ ro(w[i - 15], 18) ^ (w[i - 15] >>> 3)) + w[i - 7] + (ro(w[i - 2], 17) ^ ro(w[i - 2], 19) ^ (w[i - 2] >>> 10))) | 0;
        var a = (v[7] + (ro(v[4], 6) ^ ro(v[4], 11) ^ ro(v[4], 25)) + ((v[4] & v[5]) ^ (~v[4] & v[6])) + K[i] + w[i]) | 0, z = ((ro(v[0], 2) ^ ro(v[0], 13) ^ ro(v[0], 22)) + ((v[0] & v[1]) ^ (v[0] & v[2]) ^ (v[1] & v[2]))) | 0;
        v = [(a + z) | 0, v[0], v[1], v[2], (v[3] + a) | 0, v[4], v[5], v[6]];
      }
      for (i = 0; i < 8; i++) h[i] = (h[i] + v[i]) | 0;
    }
    return h;
  }
  function hex(h) { return h.map(function (x) { return ('0000000' + (x >>> 0).toString(16)).slice(-8); }).join(''); }
  function out(h) { return h.reduce(function (a, x) { a.push((x >>> 24) & 255, (x >>> 16) & 255, (x >>> 8) & 255, x & 255); return a; }, []); }
  function ticket(seed, client, nonce) {
    var k = bytes(client + ':' + String(nonce).replace(/\D/g, '')); while (k.length < 64) k.push(0);
    function pad(x) { return k.map(function (b) { return b ^ x; }); }
    return (sha(pad(92).concat(out(sha(pad(54).concat(bytes(seed))))))[0] >>> 0) % 100000 + 1;
  }
  /* a seed whose ticket falls in the range asked for, always the same one for the same key */
  function strike(k, lo, hi, client, nonce) { for (var i = 0, s, t; ; i++) { s = hex(sha(bytes(k + ' ' + i))); t = ticket(s, client, nonce); if (t >= lo && t <= hi) return { seed: s, hash: hex(sha(bytes(s))), ticket: sp(t) }; } }
  /* a round struck on the case screen just now, n<case><row>, a later one of the visit n<case><row>x<how many before it>, each with the next nonce: whatever was won there has a round of its own to check and to share; b<case><row> is the one
     its Best drops shows for an item no declared round holds, won by somebody else */
  function round(k) {
    if (ROUNDS[k]) return ROUNDS[k];
    var m = /^([nb])([a-z]+?)(\d+)(?:x(\d{1,3}))?$/.exec(k || ''), r = m && CASES[m[2]] && rowsOf(m[2])[+m[3]]; if (!r) return null;
    var names = Object.keys(PEOPLE).filter(function (n) { return PEOPLE[n][0] !== 'bot'; }), i = +m[3] + m[2].length * 3 + m[2].charCodeAt(0), old = m[1] === 'b', nonce = old ? sp(12000 + i * 83) : sp(41230 + (+m[4] || 0)), client = old ? hex(sha(bytes(k))).slice(0, 8) : '7d19f4a2';
    var p = strike(k, r[6], r[7], client, nonce); if (old) WHO[k] = names[i % names.length];
    return (ROUNDS[k] = { w: r[0], s: r[1], axes: r[2].split(' · ').concat(TIERS[r[3]][0]), won: r[5].toFixed(2), now: r[5].toFixed(2), at: old ? (12 + i % 7) + ' Aug 2026, ' + ('0' + (8 + i % 12)).slice(-2) + ':' + ('0' + i * 7% 60).slice(-2) : '21 Aug 2026, 09:31',
      hash: p.hash, seed: p.seed, client: client, nonce: nonce, ticket: p.ticket, range: sp(r[6]) + ' to ' + sp(r[7]), kase: CASES[m[2]].n });
  }
  /* the one form of money, voice.md C11 (D-329): two decimals, a space between thousands. kit.js declares the same where no page loads this file */
  var M2 = window.KitMoney = function (n) { return (Math.round(n * 100) / 100 || 0).toFixed(2).replace(/\B(?=(\d{3})+\.)/g, '\u00a0'); };
  /* one skin in one wear has one value now, whichever round it came from: the price its case prints (D-329) */
  var PRICE = {}; Object.keys(CASES).forEach(function (k) { rowsOf(k).forEach(function (r) { PRICE[r[0] + r[1] + r[2]] = r[5]; }); });
  Object.keys(ROUNDS).forEach(function (k) { var R = ROUNDS[k], p = PRICE[R.w + R.s + R.axes.slice(0, -1).join(' · ')]; if (p) R.now = p.toFixed(2); });
  var CASE = CASES[q('case')] ? q('case') : 'ironbound';
  round(q('round')); round(q('r'));
  window.KitCases = CASES;
  window.KitRound = round; /* the case screen fixes its round before the open and prints that round's hash (D-327) */
  window.KitMine = { rounds: MINE, old: OLD };
  window.KitRounds = ROUNDS; /* the verifier and the support ticket read a round here */
  window.KitCase = { key: CASE, items: NUM[rowsOf(CASE).length] + ' items, ', daily: CASES[CASE].daily || 0 };

  function text(sel, v, root) { var e = (root || d).querySelector(sel); if (e) e.textContent = v; return e; }
  function meta(from, to) {
    d.title = d.title.split(from).join(to);
    d.querySelectorAll('meta[name="description"], meta[property^="og:"]').forEach(function (m) { m.setAttribute('content', m.getAttribute('content').split(from).join(to)); });
  }
  function rung(tier) { var t = TIERS.filter(function (x) { return x[0] === tier; })[0]; return t ? t[1] : 5; }

  /* ---- the case screen ---- */
  /* a daily case has no price, so everything the page says against a price is said against the wager that opens it */
  function aDaily(main, C, ev, rows) {
    var at = M2(C.daily) + '\u00a0coins', one = rows.reduce(function (a, r) { return a + (r[5] >= C.over ? r[4] : 0); }, 0), fav = main.querySelector('.case-head .fav'), from = Object.keys(CASES).filter(function (k) { return CASES[k].daily && CASES[k].daily <= C.daily; }), all = Math.round(from.reduce(function (a, k) { return a + rowsOf(k).reduce(function (b, r) { return b + r[4] / 100 * r[5]; }, 0); }, 0) * 100) / 100; if (fav) fav.hidden = true;
    d.title = C.n + ' daily case: items, chances and values'; d.querySelectorAll('meta[name="description"], meta[property="og:description"]').forEach(function (m) { m.setAttribute('content', 'Every item in the ' + C.n + ' daily case with its chance, its value and its ticket range, and the wager that opens it once a day.'); }); d.querySelectorAll('meta[property="og:title"]').forEach(function (m) { m.setAttribute('content', d.title); });
    text('.before__p--price .before__say', main.querySelector('.before__p--price .before__say').textContent.replace('when the case is priced', 'when the case is put together'), main);
    main.querySelectorAll(':scope > .commit').forEach(function (c) { c.setAttribute('aria-label', 'Open this daily case'); c.querySelector('.commit__risk').remove();
      var f = c.querySelector('.commit__act .fig'); if (f) { f.querySelector('.fig__v').textContent = at; f.querySelector('.fig__c').textContent = 'Wagered in a day opens it'; }
      c.querySelector('.commit__line').innerHTML = 'Costs nothing to open · 1 coin = $1.00 · <a class="link" href="#h2-pays">Expected value ' + M2(ev) + '\u00a0coins</a>'; });
    var p = main.querySelectorAll('.money-strip--pays .money-strip__p'), set = function (n, k, v, s) { text('.money-strip__k', k, p[n]); p[n].querySelector('.money-strip__v').innerHTML = v; text('.money-strip__say', s, p[n]); };
    set(0, 'Opens at', '<span class="money-strip__money">' + M2(C.daily) + '</span>', 'Coins wagered since 00:00\u00a0UTC. The open costs nothing.');
    if (C.daily > 999) p[0].querySelector('.money-strip__v').classList.add('money-strip__v--long');
    set(2, 'Chance of ' + C.over + (C.over > 1 ? ' coins' : ' coin') + ' or more', (Math.round(one * 10 + 1e-6) / 10).toFixed(1) + '<small>%</small>', 'The other opens give an item under ' + C.over + '\u00a0' + (C.over > 1 ? 'coins.' : 'coin.'));
    text('.money-strip__note', 'On average ' + at + ' wagered on cases give back ' + M2(C.daily * .942) + '. ' + (from.length > 1 ? 'The ' + NUM[from.length].toLowerCase() + ' daily cases it opens, this one included, add ' : 'This case adds ') + M2(all) + '. Wagering to reach it costs more than it returns.', main);
    var why = main.querySelector('.observed__why'); if (why) why.innerHTML = 'More items from a tier whose average value is at least this case\'s expected value, ' + M2(ev) + '\u00a0coins, is in your favor; more from a cheaper tier is not. The arrow shows which way the rate moved.';
    var how = main.querySelector('.case-how__prose p'); how.textContent = how.textContent.replace('The price buys one round, and the round lands on one item.', 'One open is one round, and the round lands on one item.');
  }

  function aCase(k) {
    var main = d.querySelector('.shell__main'), C = CASES[k], rows = rowsOf(k), ID = 0;
    if (!main || !main.querySelector('.case-head')) return;
    var price = M2(C.p), ev = Math.round(rows.reduce(function (a, r) { return a + r[4] / 100 * r[5]; }, 0) * 100) / 100, back = rows.reduce(function (a, r) { return a + (r[5] >= C.p ? r[4] : 0); }, 0);
    function fresh(n) { n.querySelectorAll('linearGradient').forEach(function (g) { var id = 'smp' + (++ID); g.id = id; var p = g.closest('svg').querySelector('[stroke^="url"]'); if (p) p.setAttribute('stroke', 'url(#' + id + ')'); }); return n; }
    function tiered(n, base, r) { n.className = n.className.replace(new RegExp(base + '--r\\d'), base + '--r' + TIERS[r[3]][1]); return n; }
    function coin(n, v) { [].some.call(n.childNodes, function (t) { if (t.nodeType === 3) { t.nodeValue = v; return true; } }); }
    meta('Ironbound', C.n);
    text('.crumb [aria-current]', C.n, main); text('.case-head__name', C.n, main); text('.case-head__line', window.KitCase.items + (C.daily ? 'one open a day.' : 'one open.'), main);
    main.querySelectorAll('.case-stage__case').forEach(function (c) { c.style.setProperty('--case-art', 'var(--art-case-' + k + ')'); });
    var run = main.querySelector('.case-stage__run'), card0 = run.firstElementChild.cloneNode(true), order = rows.concat(rows); run.textContent = '';
    order.forEach(function (r) { var c = tiered(fresh(card0.cloneNode(true)), 'case-stage__card', r); c.setAttribute('data-chance', r[4]); c.querySelector('img').src = art(r[0], r[1]);
      text('.case-stage__card-w', r[0], c); text('.case-stage__card-s', r[1], c); coin(c.querySelector('.case-stage__card-v'), M2(r[5])); run.appendChild(c); });

    main.querySelectorAll(':scope > .commit').forEach(function (c) {
      c.setAttribute('data-price', C.p);
      var v = c.querySelector('.commit__act .fig__v'); if (v) v.textContent = price + '\u00a0coins';
      var b = c.querySelector('.button__price'); if (b) { coin(b, price); b.parentNode.setAttribute('aria-label', 'Open 1 case for ' + price + ' coins'); }
      var rk = c.querySelector('.commit__risk'); rk.setAttribute('data-risk', C.risk.toLowerCase()); text('.commit__band', C.risk, rk);
      rk.querySelectorAll('.icon--bolt').forEach(function (i, n) { i.classList.toggle('is-on', n < { Low: 1, Medium: 2, High: 3 }[C.risk]); });
      var a = c.querySelector('.commit__line a'); a.textContent = a.textContent.replace(/value \d[\d.\u00a0]*\d/, 'value ' + M2(ev));
      var t = c.querySelector('.commit__line').firstChild; if (t.nodeType === 3) t.nodeValue = t.nodeValue.replace(/After this open, \d[\d.\u00a0]*\d/, 'After this open, ' + M2(74.20 - C.p));
    });

    var strip = main.querySelector('.recent-drops__strip'), cell0 = strip.firstElementChild.cloneNode(true);
    /* the six dearest items it holds, one round each: a declared one where there is one */
    var best = rows.map(function (r, i) { return { v: r[5], k: Object.keys(ROUNDS).filter(function (x) { var R = ROUNDS[x]; return R.kase === C.n && R.w === r[0] && R.s === r[1] && R.axes.slice(0, -1).join(' · ') === r[2] && !/^[nb][a-z]+\d+(x\d+)?$/.test(x) && (PEOPLE[WHO[x]] || [])[0] !== 'bot'; })[0] || 'b' + k + i }; })
      .sort(function (a, b) { return b.v - a.v; }).slice(0, 6).map(function (x) { round(x.k); return x.k; });
    strip.setAttribute('aria-label', 'Best drops of ' + C.n + ', by value'); strip.textContent = '';
    best.forEach(function (x) {
      var R = ROUNDS[x], c = fresh(cell0.cloneNode(true)), a = c.querySelector('.recent-drop'), n = WHO[x] || ME, im = c.querySelector('.avatar');
      a.className = a.className.replace(/recent-drop--r\d/, 'recent-drop--r' + rung(R.axes[R.axes.length - 1])); a.setAttribute('href', 'result.html?round=' + x);
      coin(c.querySelector('.fig__v'), M2(+R.won)); c.querySelector('.recent-drop__art img').src = art(R.w, R.s); text('.recent-drop__w', R.w, c); text('.recent-drop__s', R.s, c); text('.recent-drop__wn', n, c);
      text('.recent-drop__t', nb(R.at).replace(',\u00a0', ', '), c);
      if (n !== ME) im.replaceWith(face(n, 'l')); strip.appendChild(c);
    });

    var tbl = main.querySelector('.data-table--drops table'), g0 = tbl.querySelector('tbody').cloneNode(true), row0 = g0.querySelectorAll('.drop-card'), mk = g0.querySelector('.drop-card__mkt').cloneNode(true), at = 0;
    row0 = row0[row0.length - 1].cloneNode(true); tbl.querySelectorAll('tbody').forEach(function (b) { b.remove(); });
    text('caption', 'Every item in ' + C.n + ' with its chance, value and ticket range', tbl); tbl.setAttribute('data-items', rows.length);
    var tiers = [5, 0, 1, 2, 3, 4].map(function (i) { var t = TIERS[i]; var of = rows.filter(function (r) { return r[3] === i; }); return { n: t[0], r: t[1], of: of, ch: of.reduce(function (a, r) { return a + r[4]; }, 0), avg: of.reduce(function (a, r) { return a + r[4] * r[5]; }, 0) }; }).filter(function (t) { return t.of.length; });
    tiers.forEach(function (t) {
      var b = g0.cloneNode(true); b.querySelectorAll('.drop-card').forEach(function (x) { x.remove(); });
      b.setAttribute('aria-label', t.n + ', ' + t.ch.toFixed(3) + ' percent'); text('.data-table__tier td', t.n + ' ' + t.ch.toFixed(3) + '%', b);
      t.of.forEach(function (r) {
        var c = tiered(fresh(row0.cloneNode(true)), 'drop-card', r); c.setAttribute('data-chance', r[4]); c.style.setProperty('--a', +at.toFixed(3)); at += r[4]; c.style.setProperty('--b', +at.toFixed(3));
        coin(c.querySelector('.fig__v'), M2(r[5])); c.querySelector('img').src = art(r[0], r[1]); text('.drop-card__w', r[0], c); text('.drop-card__s', r[1], c); text('.drop-card__ax', r[2] + ' · ' + t.n, c);
        text('.drop-card__ch .kv__v', r[4].toFixed(3) + '%', c); text('.drop-card__t .kv__v', sp(r[6]) + ' to ' + sp(r[7]), c);
        if (r === rows[0]) { mk.textContent = 'Steam ' + M2(+r[8]) + '\u00a0coins, 18\u00a0Aug\u00a02026, 14:02'; c.querySelector('.drop-card__name').appendChild(mk); }
        b.appendChild(c);
      });
      tbl.appendChild(b);
    });

    var pays = main.querySelector('.money-strip--pays');
    pays.querySelectorAll('.money-strip__case-b, .money-strip__case-f').forEach(function (x) { x.style.setProperty('--case-art', 'var(--art-case-' + k + ')'); }); pays.querySelector('.money-strip__case-sk').src = art(rows[0][0], rows[0][1]);
    text('.money-strip__p--rtp .money-strip__k', 'RTP, ' + C.n, pays); text('.money-strip__money', M2(ev), pays);
    var bk = pays.querySelectorAll('.money-strip__p')[2]; bk.querySelector('.money-strip__v').firstChild.nodeValue = back.toFixed(1); text('.money-strip__say', 'At least ' + price + '\u00a0coins back.', bk);

    var ob = main.querySelector('.observed__t tbody'), o0 = ob.firstElementChild.cloneNode(true); ob.textContent = '';
    /* what came out moves a little between neighbours and still adds to 100 */
    var shift = tiers.map(function () { return 0; }); tiers.forEach(function (t, i) { if (!i) return; var x = Math.max(C.daily ? .01 : 0, Math.round(Math.min(tiers[i - 1].ch, t.ch) * 2.2) / 100) * (i % 2 ? 1 : -1); shift[i - 1] -= x; shift[i] += x; });
    tiers.forEach(function (t, i) {
      var r = o0.cloneNode(true), seen = t.ch + shift[i], df = seen - t.ch, good = (df > 0) === (t.avg / t.ch >= (C.daily ? ev : C.p)), dl = r.querySelector('.observed__dl');
      r.className = 'observed__tier observed__tier--r' + t.r; r.querySelector('th').lastChild.nodeValue = t.n; text('.observed__pv', t.ch.toFixed(3) + '%', r);
      var bar = r.querySelector('.observed__bar'); bar.style.setProperty('--p', +t.ch.toFixed(2)); bar.style.setProperty('--o', +seen.toFixed(2));
      r.querySelector('.observed__ov').lastChild.nodeValue = seen.toFixed(2) + '%'; dl.className = 'observed__dl ' + (good ? 'is-up' : 'is-dn');
      dl.firstChild.textContent = df > 0 ? '▲' : '▼'; dl.childNodes[1].nodeValue = (df > 0 ? '+' : '−') + Math.abs(df).toFixed(2) + '%'; text('.observed__sr', good ? ', in your favor' : ', against you', dl);
      text('.observed__n', sp(C.daily ? C.n0 : Math.round(60000 / C.p)), r); ob.appendChild(r);
    });
    var why = main.querySelector('.observed__why'); if (why) why.innerHTML = why.innerHTML.replace(/12\.40/g, price);

    var ruler = main.querySelector('.case-how__ruler'), line = ruler.querySelector('.case-how__line'), top = rows[0], tk = Math.round((top[6] + top[7]) / 2), pin = line.querySelector('.case-how__pin'), sum = 0;
    ruler.className = ruler.className.replace(/case-how__ruler--r\d/, 'case-how__ruler--r' + TIERS[top[3]][1]); ruler.style.setProperty('--t', tk / 1000);
    line.querySelectorAll('.case-how__seg').forEach(function (x) { x.remove(); });
    rows.forEach(function (r, i) { var x = d.createElement('i'); x.className = 'case-how__seg case-how__seg--r' + TIERS[r[3]][1] + (i ? '' : ' is-hit'); x.style.setProperty('--a', +sum.toFixed(3)); x.style.setProperty('--w', r[4]); sum += r[4]; line.insertBefore(x, pin); });
    var no = pin.querySelector('.case-how__n'); no.setAttribute('data-to', tk); no.textContent = tk;
    ruler.querySelector('.case-how__art img').src = art(top[0], top[1]); text('.case-how__gn b', top[0] + ' ' + top[1], ruler); text('.case-how__gn span', sp(top[6]) + ' to ' + sp(top[7]), ruler);
    if (C.daily) aDaily(main, C, ev, rows);
  }

  function face(n, size) {
    var p = (PEOPLE[n] || ['a1'])[0], e = d.createElement(p === 'bot' ? 'span' : 'img'); e.className = 'avatar avatar--' + size + (p === 'bot' ? ' avatar--bot' : '');
    if (p === 'bot') e.setAttribute('aria-hidden', 'true'); else { e.alt = ''; e.src = AV + p + '.webp'; } return e;
  }

  /* ---- the public result ---- */
  function aResult(k) {
    var box = d.querySelector('.result'), R = ROUNDS[k], own = /result-owner/.test(location.pathname); if (!box) return;
    var ck = keyOf(R.kase), n = own ? ME : WHO[k] || ME, tier = R.axes[R.axes.length - 1];
    meta('AK-47 Redline, Field-Tested, from Ironbound', R.w + ' ' + R.s + ', ' + R.axes[0] + ', from ' + R.kase);
    text('#h1-result', R.w + ' | ' + R.s + ', won from ' + R.kase);
    var pz = box.querySelector('.result-prize'); pz.style.setProperty('--item-tier', 'var(--bg-rarity-' + rung(tier) + ')'); pz.querySelector('img').src = art(R.w, R.s);
    text('.result-prize__w', R.w, pz); text('.result-prize__s', R.s, pz);
    var ul = pz.querySelector('.result-prize__axes'), li = ul.firstElementChild; ul.textContent = ''; R.axes.forEach(function (a) { var x = li.cloneNode(true); x.firstElementChild.textContent = a; ul.appendChild(x); });
    var f = pz.querySelectorAll('.fig'); text('.fig__v', M2(+R.won) + '\u00a0coins', f[0]); text('.fig__c', 'Value when it was won, ' + nb(R.at), f[0]); text('.fig__v', M2(+R.now) + '\u00a0coins', f[1]);
    var ln = box.querySelector('a.result-line'), to = 'case.html' + (ck === 'ironbound' ? '' : '?case=' + ck); ln.setAttribute('href', to); ln.querySelector('img').src = CASES[ck] && CASES[ck].daily ? 'visuals/daily/' + ck + '.webp' : 'visuals/cases/' + ck + '-c.webp'; text('b', R.kase, ln); text('b + span', 'Opened ' + nb(R.at), ln);
    var pr = box.querySelector('.proof'), cv = pr.querySelectorAll('.copy-value__v'), kv = pr.querySelectorAll('.kv__v'); cv[0].textContent = R.hash; cv[1].textContent = R.seed;
    [R.client, nb(R.nonce), nb(R.ticket), R.range + ', ' + R.w + ' ' + R.s].forEach(function (v, i) { kv[i].textContent = v; });
    pr.querySelector('.proof__scope a').setAttribute('href', to + '#h2-observed'); pr.querySelector('.proof__acts a').setAttribute('href', 'fair-prefilled.html?round=' + k);
    var cl = box.querySelector('[data-copy-link]'); if (cl) cl.setAttribute('data-copy-link', 'result.html?round=' + k);
    if (n === ME) return;
    var by = box.querySelector('div.result-line'), a = by.querySelector('.link'), P = PEOPLE[n] || []; by.querySelector('.avatar').replaceWith(face(n, 'l'));
    if (P[1]) { a.textContent = n; a.setAttribute('href', 'player.html?u=' + n); } else { var b = d.createElement('b'); b.textContent = n + (P[0] === 'bot' ? ' bot' : ''); a.replaceWith(b); }
  }

  /* ---- another winner's public page ---- */
  function aPlayer(n) {
    var list = d.querySelector('.item-grid__list'), c0 = list && list.querySelector('.item-card:not(.is-sold):not(.is-sending)'); if (!c0) return;
    c0 = c0.parentNode.cloneNode(true); meta(ME, n); text('#h1-plr', n); text('.player-head__id', 'ID ' + PEOPLE[n][1]); d.querySelector('.player-head .avatar').replaceWith(face(n, 'xl')); list.textContent = '';
    Object.keys(WHO).filter(function (k) { return WHO[k] === n && k.charAt(0) === 'f'; }).forEach(function (k) {
      var R = ROUNDS[k], c = c0.cloneNode(true), kv = c.querySelectorAll('.kv__v'); c.querySelector('.item-card').style.setProperty('--item-tier', 'var(--bg-rarity-' + rung(R.axes[R.axes.length - 1]) + ')');
      c.querySelector('.item-card__art img').src = art(R.w, R.s); text('.item-card__w', R.w, c); text('.item-card__s', R.s, c); text('.item-card__wear', R.axes.slice(0, -1).join(' · '), c);
      c.querySelector('.fig__v').lastChild.nodeValue = M2(+R.won); kv[0].textContent = R.kase; kv[1].textContent = nb(R.at.slice(0, -7)); c.querySelector('a.button').setAttribute('href', 'result.html?round=' + k); list.appendChild(c);
    });
  }

  var file = location.pathname.split('/').pop(), acc = /[?&]account\b/.test(location.search) ? '?account' : '';
  if (file === 'case.html' && CASE !== 'ironbound') aCase(CASE);
  /* a round's page its owner took down stays down (D-366): kept for the visit, every way to that page then says it is not available */
  if (/^result(-owner)?\.html$/.test(file)) (function () {
    var k0 = q('round') || 'ak', list = []; try { list = JSON.parse(sessionStorage.getItem('cs2-revoked') || '[]'); } catch (e) {}
    if (list.indexOf(k0) > -1) { location.replace('result-gone.html' + acc); return; }
    var rv = d.querySelector('[data-revoke]'); if (rv) rv.addEventListener('click', function () { try { sessionStorage.setItem('cs2-revoked', JSON.stringify(list.concat(k0))); } catch (e) {} });
  })();
  var rk = q('round'); if (/^result(-owner)?\.html$/.test(file) && rk && rk !== 'ak') { if (ROUNDS[rk]) aResult(rk); else location.replace('result-gone.html' + acc); }
  /* Make me anonymous (node 5.11, D-124, D-343): the account's own name leaves the best drops of a case and the public result, with the picture and the
     way to its page. The owner still reads the name on their own view and is told what others see. It switches the public profile off with it (D-366) */
  if ((function () { try { return sessionStorage.getItem('cs2-anon') === '1'; } catch (e) { return false; } })()) {
    var noFace = function (im, size) { var s = d.createElement('span'); s.className = 'avatar avatar--' + size + ' avatar--none'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = '<span class="icon icon--user"></span>'; im.replaceWith(s); };
    d.querySelectorAll('.recent-drop__wn').forEach(function (n) { if (n.textContent !== ME) return; n.textContent = 'Anonymous'; noFace(n.parentNode.querySelector('.avatar'), 'l'); });
    var won = d.querySelector('.result div.result-line'), me = won && won.querySelector('.link');
    if (me && me.textContent === ME) {
      if (/result-owner/.test(file)) { var tip = d.createElement('span'); tip.textContent = 'Only you see your name here. Others see Anonymous.'; me.after(tip); }
      else { var an = d.createElement('b'); an.textContent = 'Anonymous'; me.replaceWith(an); noFace(won.querySelector('.avatar'), 'l'); } }
  }
  /* a name whose public page is off leads nowhere, so it is text (D-366) */
  if ((function () { try { return sessionStorage.getItem('cs2-public') === '0' || sessionStorage.getItem('cs2-anon') === '1'; } catch (e) { return false; } })()) {
    var nl = d.querySelector('.result div.result-line .link'); if (nl && nl.textContent === ME) { var nb0 = d.createElement('b'); nb0.textContent = ME; nl.replaceWith(nb0); } }
  if (window.KitGrade) KitGrade(); /* the cards drawn here say their grade too (D-366) */
  var u = q('u'); if (file === 'player.html' && u && u !== ME) { if (PEOPLE[u] && PEOPLE[u][1]) aPlayer(u); else location.replace('player-gone.html' + acc); }
})();
