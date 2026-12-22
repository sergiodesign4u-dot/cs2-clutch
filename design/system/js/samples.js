/* design/system/js/samples.js, stage 12 step 6 (D-325): THE SAMPLES A LINK CAN NAME, the twelve cases, the rounds and the winners, declared once, and
   the three pages that read them. Until step 6 a link to another case, round or winner went back to the grey prototype; now one page answers for
   all of them, as the product will, and as wireframes/_nav.js does (WF_CASES, caseTable, ROUNDS, FEED_WHO, D-155, D-160, D-177).
   - case.html?case=      the case screen is rebuilt for that case before stage.js reads it: name, art, price, risk, contents, best drops, figures.
   - result.html?round=   the prize, its case, the proof and the winner of that round; an address naming no round is result-gone.html.
   - player.html?u=       another winner's page: the rounds of theirs the Ticker shows; nobody by that name is player-gone.html.
   A page without the query is left as it is drawn. Loaded FIRST, before kit.js, so every later script reads the page already rebuilt.
   All of it is samples (D-124): in the product this is the server's answer, and this file goes.
   Three cases have contents of their own; the other nine are Ironbound's items at values scaled to their price, chances and tickets the same.
   A row: weapon, skin, wear, tier, chance %, value, first ticket, last ticket, and on the first row its Steam price. */
(function () {
  var d = document;
  var CASES = {
    ironbound: { n: 'Ironbound', p: 12.4, risk: 'Medium',
      rows: [["AK-47", "Redline", "Field-Tested · StatTrak", 0, 0.64, 47.3, 1, 640, "50.43"],
        ["AWP", "Asiimov", "Well-Worn", 0, 1.15, 38.9, 641, 1790],
        ["M4A1-S", "Hyper Beast", "Factory New", 1, 2.1, 24.6, 1791, 3890],
        ["Desert Eagle", "Blaze", "Factory New", 1, 2.9, 21.8, 3891, 6790],
        ["USP-S", "Kill Confirmed", "Minimal Wear", 2, 3.7, 14.2, 6791, 10490],
        ["Glock-18", "Water Elemental", "Minimal Wear", 2, 4.6, 12.9, 10491, 15090],
        ["Nova", "Koi", "Factory New", 3, 24, 10.9, 15091, 39090],
        ["MP9", "Rose Iron", "Field-Tested", 3, 28, 10.3, 39091, 67090],
        ["P250", "Asiimov", "Battle-Scarred", 3, 32.91, 9.6, 67091, 100000]] },
    warsteel: { n: 'Warsteel', p: 4.9, risk: 'Low',
      rows: [["AWP", "Asiimov", "Field-Tested", 0, 0.11, 66.05, 1, 110, "61.20"],
        ["AK-47", "Vulcan", "Field-Tested", 0, 0.25, 52.4, 111, 360],
        ["AK-47", "Redline", "Field-Tested", 0, 0.42, 21.4, 361, 780],
        ["M4A1-S", "Hyper Beast", "Field-Tested", 1, 1.5, 23.9, 781, 2280],
        ["USP-S", "Cortex", "Minimal Wear", 1, 48.132, 7.35, 2281, 50412],
        ["Glock-18", "Water Elemental", "Factory New", 2, 5.6, 4.2, 50413, 56012],
        ["SG 553", "Cyrex", "Field-Tested", 2, 5, 1.4, 56013, 61012],
        ["P250", "Sand Dune", "Battle-Scarred", 4, 38.988, 0.31, 61013, 100000]] },
    coldfront: { n: 'Coldfront', p: 2.1, risk: 'Low',
      rows: [["Desert Eagle", "Blaze", "Minimal Wear", 1, 0.9, 12.05, 1, 900, "13.60"],
        ["USP-S", "Cortex", "Minimal Wear", 1, 2.4, 7.35, 901, 3300],
        ["Five-SeveN", "Monkey Business", "Minimal Wear", 1, 1.5, 3.6, 3301, 4800],
        ["USP-S", "Kill Confirmed", "Minimal Wear", 2, 5, 15.1, 4801, 9800],
        ["P250", "Asiimov", "Battle-Scarred", 3, 3.942, 9.6, 9801, 13742],
        ["MP9", "Rose Iron", "Minimal Wear", 3, 15, 1.9, 13743, 28742],
        ["P250", "Sand Dune", "Battle-Scarred", 4, 71.258, 0.31, 28743, 100000]] },
    nightfall: { n: 'Nightfall', p: 31, risk: 'High',
      rows: [["AK-47", "Redline", "Field-Tested · StatTrak", 0, 56.45, 47.3, 1, 56450, "50.43"],
        ["AWP", "Neo-Noir", "Field-Tested", 0, 0.25, 38.2, 56451, 56700],
        ["M4A1-S", "Hyper Beast", "Field-Tested", 1, 1.2, 29.9, 56701, 57900],
        ["P250", "Asiimov", "Battle-Scarred", 3, 15, 6.8, 57901, 72900],
        ["MP9", "Rose Iron", "Minimal Wear", 3, 7.3, 1.86, 72901, 80200],
        ["P250", "Sand Dune", "Battle-Scarred", 4, 19.8, 0.31, 80201, 100000]] },
    emberline: { n: 'Emberline', p: 7.6, risk: 'Medium' },
    saltmarsh: { n: 'Saltmarsh', p: 1.35, risk: 'Low' },
    blacklight: { n: 'Blacklight', p: 18.9, risk: 'Medium' },
    riftwork: { n: 'Riftwork', p: 55, risk: 'High' },
    deadbolt: { n: 'Deadbolt', p: 3.2, risk: 'Low' },
    overcast: { n: 'Overcast', p: 9.75, risk: 'Medium' },
    tinderbox: { n: 'Tinderbox', p: 24.5, risk: 'High' },
    halfmoon: { n: 'Halfmoon', p: 0.8, risk: 'Low' }
  };
  var ROUNDS = {
    ak: {"w": "AK-47", "s": "Redline", "axes": ["Field-Tested", "StatTrak", "Covert"], "won": "47.30", "now": "46.85", "at": "18 Aug 2026 14:44", "hash": "4f2a91c7e0b83d5619ac7f20d8e4b1663c9a05f7d21e8b4409c6fa3d7e15b208", "seed": "a71c0e4b93f6d2857e0c1a4f68b95d3027ef8c61b4a09d75e3f26c8017ab54d9", "client": "7d19f4a2", "nonce": "41 207", "ticket": "417", "range": "1 to 640", "kase": "Ironbound"},
    glock: {"w": "Glock-18", "s": "Water Elemental", "axes": ["Minimal Wear", "Restricted"], "won": "12.90", "now": "12.60", "at": "18 Aug 2026 14:58", "hash": "a3f91c58d02e4b7f6a19c3e08d5b2f7461e0c9ab38d4f25e7c61b09a3f7d20e4", "seed": "5c8e21f0a7b34d96e18f02c5b7a94d3e60f1b82c9d07a45e3b6c18f2d09e7a51", "client": "7d19f4a2", "nonce": "41 208", "ticket": "12 684", "range": "10 491 to 15 090", "kase": "Ironbound"},
    m4: {"w": "M4A1-S", "s": "Hyper Beast", "axes": ["Factory New", "Classified"], "won": "24.60", "now": "24.10", "at": "18 Aug 2026 15:06", "hash": "e04b7d2a91c65f38b0d4e17a2c96f5b308d1e7c42a6f9b05d3c8e71f4a2b69c3", "seed": "9b2f60d4e1a87c35f09b2d6e4a71c8f3052e9d7b1c4a86f30e5d2b97c1a4f608", "client": "e3a0c95b", "nonce": "27 044", "ticket": "2 612", "range": "1 791 to 3 890", "kase": "Ironbound"},
    usp: {"w": "USP-S", "s": "Kill Confirmed", "axes": ["Minimal Wear", "Restricted"], "won": "14.20", "now": "13.95", "at": "18 Aug 2026 14:22", "hash": "544a80d9d37a90f774c9863e610caacbaee90b052cd676eb605dc0adeb2e0df0", "seed": "694aa1e8b2c714371c1a5ab99056e7dd7c93279c867553131f4bcad6feec2c2a", "client": "594a88b8", "nonce": "30 411", "ticket": "8 843", "range": "6 791 to 10 490", "kase": "Ironbound"},
    nova: {"w": "Nova", "s": "Koi", "axes": ["Factory New", "Mil-Spec"], "won": "10.90", "now": "10.80", "at": "18 Aug 2026 14:39", "hash": "b2cde615e8b683a7be297f6e4ae22879059bf8774c20335dcc0f702b5bb6d9d2", "seed": "a7cdd4c498a7fb199c191f5f7fe163173b6831c2b1634d9f7040794239b0ed64", "client": "b7cdedf4", "nonce": "31 388", "ticket": "31 377", "range": "15 091 to 39 090", "kase": "Ironbound"},
    mp9: {"w": "MP9", "s": "Rose Iron", "axes": ["Field-Tested", "Mil-Spec"], "won": "10.30", "now": "10.25", "at": "18 Aug 2026 14:51", "hash": "afba22817c1f2db70aef96f244c99fa30b39e05906c6eb4fd7eb9f4debf957a8", "seed": "94b9f800dd2e812711bd71add4ebc33920de00a031e566b7ec18af569b3ab47e", "client": "a4ba1130", "nonce": "32 365", "ticket": "44 902", "range": "39 091 to 67 090", "kase": "Ironbound"},
    p250: {"w": "P250", "s": "Asiimov", "axes": ["Battle-Scarred", "Mil-Spec"], "won": "9.60", "now": "9.40", "at": "18 Aug 2026 14:31", "hash": "23bab04e90aed57d965cb4a5b3332ddb6d5b97a0fad056dbc01878984b9aa080", "seed": "0aba88f34d032fe7265bf680ee2c6ce99afdb2e9c7296b7554a9b335b0f2e5c2", "client": "1abaa223", "nonce": "33 342", "ticket": "86 019", "range": "67 091 to 100 000", "kase": "Ironbound"},
    mp9n: {"w": "MP9", "s": "Rose Iron", "axes": ["Minimal Wear", "Mil-Spec"], "won": "1.86", "now": "1.86", "at": "20 Aug 2026 23:02", "hash": "c02b7d19970984ddb9889307cb5a6416630090a93172a1e7716ac155b3c35aab", "seed": "9c098cbc82217a49f9e8a1efd9921f0f362a3252715538ef0952d7ea34bf685c", "client": "7d19f4a2", "nonce": "41 220", "ticket": "79 124", "range": "72 901 to 80 200", "kase": "Nightfall"},
    awp: {"w": "AWP", "s": "Asiimov", "axes": ["Field-Tested", "Covert"], "won": "61.40", "now": "66.05", "at": "20 Aug 2026 18:40", "hash": "5d3e8b714a1557118d3d90a73420ebaec800025348c5abfddf181fabe519836d", "seed": "4f155ef02d1eddd7339197d9a6e0c9b595a8fb5c5459227b135ea08eb6f1ac4a", "client": "7d19f4a2", "nonce": "41 218", "ticket": "8", "range": "1 to 110", "kase": "Warsteel"},
    glockfn: {"w": "Glock-18", "s": "Water Elemental", "axes": ["Factory New", "Restricted"], "won": "3.02", "now": "4.20", "at": "20 Aug 2026 18:36", "hash": "46a0f9c3bc7f57cb684e1d2346f808e8a4fbaea786719873d1720013a8bf3b07", "seed": "c57f65f6e52e7d73f8d36fb7ad73c145c761be263e4196fbc30c578c7cbbed12", "client": "7d19f4a2", "nonce": "41 217", "ticket": "52 631", "range": "50 413 to 56 012", "kase": "Warsteel"},
    wak: {"w": "AK-47", "s": "Redline", "axes": ["Field-Tested", "Covert"], "won": "21.90", "now": "21.40", "at": "18 Aug 2026 20:52", "hash": "a91f4c2ea132ef96280d139f5e6699bf0564ca994919befa95d9630b4639eb28", "seed": "9832e16b1141ae4f198630a0ba851877f1cdc91ff595b66b09166c8bba310c64", "client": "7d19f4a2", "nonce": "41 216", "ticket": "366", "range": "361 to 780", "kase": "Warsteel"},
    uspc: {"w": "USP-S", "s": "Cortex", "axes": ["Minimal Wear", "Classified"], "won": "7.10", "now": "7.35", "at": "16 Aug 2026 19:40", "hash": "9e41d7a260555f70ec6238e57e25aa67651f7fa3f07c2d6a86995c0fd0cbd3b6", "seed": "5b5557911c7f81aff3e558722460e84d9dd864e772f8f50949fcacc3a1bdc5ae", "client": "7d19f4a2", "nonce": "41 201", "ticket": "1 662", "range": "901 to 3 300", "kase": "Coldfront"},
    m4ft: {"w": "M4A1-S", "s": "Hyper Beast", "axes": ["Field-Tested", "Classified"], "won": "28.60", "now": "29.90", "at": "14 Aug 2026 08:55", "hash": "3b7c0e9517bb8a9a3358fce973f45af56b88786f09e08d7090ebde6b0169ee44", "seed": "febb633f63c2cf7fec403ef4d734ecedc7cdc9591e788379c315a53d1ee41c8e", "client": "7d19f4a2", "nonce": "41 195", "ticket": "57 803", "range": "56 701 to 57 900", "kase": "Nightfall"},
    deagle: {"w": "Desert Eagle", "s": "Blaze", "axes": ["Minimal Wear", "Classified"], "won": "11.80", "now": "12.05", "at": "13 Aug 2026 20:18", "hash": "d5f21a68a11ee51790e3aa13a46e4eacf5f5550d7220b321a89e50e16002ac95", "seed": "aa1ef3429d4b78451022e301a8aba24b5871a760aaec1ccbfc9639d863c65f10", "client": "7d19f4a2", "nonce": "41 190", "ticket": "656", "range": "1 to 900", "kase": "Coldfront"},
    o2mp9: {"w": "MP9", "s": "Rose Iron", "axes": ["Field-Tested", "Mil-Spec"], "won": "10.30", "now": "10.30", "at": "18 Aug 2026 14:58", "hash": "51b98a60d5749e83db0ccbc57e5f88316c7c3f80d283009bac3924962a6b8bc6", "seed": "6cb9b4e180d82b8f65551646f6847dcf70d87fd901cc1ec7ca513959891589fc", "client": "7d19f4a2", "nonce": "41 209", "ticket": "39 091", "range": "39 091 to 67 090", "kase": "Ironbound"},
    o5p250: {"w": "P250", "s": "Asiimov", "axes": ["Battle-Scarred", "Mil-Spec"], "won": "9.60", "now": "9.60", "at": "18 Aug 2026 14:58", "hash": "d762320afc784b8def888ee109eb62a3340ce5a838ff3eab88d965786b67b898", "seed": "de623d0f1c7f3a1babee3be40062450debbae8099d16ceb19fa2e15dd426af1e", "client": "7d19f4a2", "nonce": "41 210", "ticket": "75 010", "range": "67 091 to 100 000", "kase": "Ironbound"},
    o5nova: {"w": "Nova", "s": "Koi", "axes": ["Factory New", "Mil-Spec"], "won": "10.90", "now": "10.90", "at": "18 Aug 2026 14:58", "hash": "896389d1a079078f501496f6b2620c8d86255a07b32c67ddbf05fe2f6a58b84e", "seed": "8e6391b02971eb35ee67d6f7912352af3adbdcaa3eb2e97b97067766fe3699bc", "client": "7d19f4a2", "nonce": "41 211", "ticket": "30 929", "range": "15 091 to 39 090", "kase": "Ironbound"},
    o5mp9: {"w": "MP9", "s": "Rose Iron", "axes": ["Field-Tested", "Mil-Spec"], "won": "10.30", "now": "10.30", "at": "18 Aug 2026 14:58", "hash": "12d98a25bb0f0c07991ddb325bdc44974cf9ab0dbd737cbf19b08c9de0c4ffb4", "seed": "27d9ab34ce7842138ced17e11274f83980ea566c2a002173d31f3872eb957cfe", "client": "7d19f4a2", "nonce": "41 212", "ticket": "62 848", "range": "39 091 to 67 090", "kase": "Ironbound"},
    o5usp: {"w": "USP-S", "s": "Kill Confirmed", "axes": ["Minimal Wear", "Restricted"], "won": "14.20", "now": "14.20", "at": "18 Aug 2026 14:58", "hash": "f50a3c5da80e0ed739bd5a0ed25f303f96b0c30997c9924b723c36bdc57c0f5c", "seed": "fa0a443c52c28b33a062e8fd777a06fde57658e87225e26f62bf922269a15c3a", "client": "7d19f4a2", "nonce": "41 213", "ticket": "8 867", "range": "6 791 to 10 490", "kase": "Ironbound"},
    o5m4: {"w": "M4A1-S", "s": "Hyper Beast", "axes": ["Factory New", "Classified"], "won": "24.60", "now": "24.60", "at": "18 Aug 2026 14:58", "hash": "31898bd877534b21086f56830a79d6e39ad84546916ce3b3b64225ae468e3378", "seed": "3c899d298573f7776f5202d6b0c5be212dc1801364dc2e1935d196737a692aca", "client": "7d19f4a2", "nonce": "41 214", "ticket": "3 586", "range": "1 791 to 3 890", "kase": "Ironbound"},
    ex: {"w": "USP-S", "s": "Kill Confirmed", "axes": ["Minimal Wear", "Restricted"], "won": "14.20", "now": "13.95", "at": "18 Aug 2026 14:12", "hash": "5aa66160387720dd80abbfdf4c3bad4bc7720282b84c10ef659cde86c693f8c0", "seed": "7c1e75a68be13b04141fb57f9952f7030185e566221f79f5ae01a5cead7ba904", "client": "nightjar", "nonce": "412", "ticket": "18 210", "range": "11 001 to 23 000", "kase": "Ironbound"},
    fawp: {"w": "AWP", "s": "Asiimov", "axes": ["Field-Tested", "Covert"], "won": "64.80", "now": "64.80", "at": "21 Aug 2026 09:28", "hash": "88548c3d7af68417f3549922b46ddf19be5481e7490afb81c316d6776413be72", "seed": "8d54941c0ccdcff98af7c52f03474423f14a25cae901198300e28af2d9a6ae78", "client": "7d547aec", "nonce": "20 511", "ticket": "32", "range": "1 to 110", "kase": "Warsteel"},
    fglock: {"w": "Glock-18", "s": "Water Elemental", "axes": ["Minimal Wear", "Restricted"], "won": "12.90", "now": "12.90", "at": "21 Aug 2026 09:26", "hash": "b867bc879489005b51c357346a13bf65947d057999244ba15a1f53bd4d8a7e36", "seed": "a1679852fca3ee0dfc83e779b8420faba4bf88f0761fb6a303112510d9937710", "client": "b167b182", "nonce": "24 022", "ticket": "12 529", "range": "10 491 to 15 090", "kase": "Ironbound"},
    fusp: {"w": "USP-S", "s": "Kill Confirmed", "axes": ["Minimal Wear", "Restricted"], "won": "15.10", "now": "15.10", "at": "21 Aug 2026 09:24", "hash": "e75d7775060174676299b0f2ba8f4f51462c0ba786b45461b1f99a6f26c9211a", "seed": "dc5d6624349568a93363de17ed8d273b523cce129cb6fe131a5b9b6255ed35d0", "client": "ec5d7f54", "nonce": "27 533", "ticket": "6 093", "range": "4 801 to 9 800", "kase": "Coldfront"},
    fm4: {"w": "M4A1-S", "s": "Hyper Beast", "axes": ["Field-Tested", "Classified"], "won": "23.90", "now": "23.90", "at": "21 Aug 2026 09:22", "hash": "61d469b00a130db3b75101f93e52751580323c3c6aa6141f60a1b31642bf3ed2", "seed": "5cd461d1bd1d9a67222db3ca505894bff8b5bdbd643c4a6be51858c10f187b7c", "client": "6cd47b01", "nonce": "31 044", "ticket": "1 500", "range": "781 to 2 280", "kase": "Warsteel"},
    fdeagle: {"w": "Desert Eagle", "s": "Blaze", "axes": ["Factory New", "Classified"], "won": "21.80", "now": "21.80", "at": "21 Aug 2026 09:20", "hash": "a3a2e90b628aeb93a83fba388303be6729d989ab8627ab2b85d5a52f2a4bd3d4", "seed": "aca2f7361984e06347009da74375739d7d8bbe4ea3a6d263d1687b04379317b2", "client": "9ca2de06", "nonce": "34 555", "ticket": "5 786", "range": "3 891 to 6 790", "kase": "Ironbound"},
    fmp9: {"w": "MP9", "s": "Rose Iron", "axes": ["Minimal Wear", "Mil-Spec"], "won": "1.90", "now": "1.90", "at": "21 Aug 2026 09:18", "hash": "b6399fbd4d9d48f74e487b2651ee4f4d7580717b3a708e110af91f97797e6ffe", "seed": "bb39a79cdeb221e53a9fd4632333f6f37c1ed08664fdd6b74a3df4629c9dbbf8", "client": "ab398e6c", "nonce": "38 066", "ticket": "23 197", "range": "13 743 to 28 742", "kase": "Coldfront"},
    fp250: {"w": "P250", "s": "Asiimov", "axes": ["Battle-Scarred", "Mil-Spec"], "won": "6.80", "now": "6.80", "at": "21 Aug 2026 09:16", "hash": "e23054928047fb37ade18cebbec9ef996bb6b66662b9ca3b5a11d59cde414dce", "seed": "f93078c7b617a867848180dc35f82a478c0d183b8eb2a0fbf10c0d3f25f0a934", "client": "e9305f97", "nonce": "41 577", "ticket": "67 161", "range": "57 901 to 72 900", "kase": "Nightfall"},
    fawpnn: {"w": "AWP", "s": "Neo-Noir", "axes": ["Field-Tested", "Covert"], "won": "38.20", "now": "38.20", "at": "21 Aug 2026 09:14", "hash": "56365d755749cdc77faeee3a08f67a4db9e57ed3fd99c82ddd1376fb2675804e", "seed": "4b364c24a72daced16aa47e339780fff16e63dce66132b937fd8658aa889d11c", "client": "5b366554", "nonce": "45 088", "ticket": "56 513", "range": "56 451 to 56 700", "kase": "Nightfall"},
    fvulcan: {"w": "AK-47", "s": "Vulcan", "axes": ["Field-Tested", "Covert"], "won": "52.40", "now": "52.40", "at": "21 Aug 2026 09:12", "hash": "7715b4a2c9703a53dea64cc7c953ab053826558ac13c5ca3d59e3bb4a7ea14b2", "seed": "6e15a677c2f0501f0af0a73c3aa1610384e1bf9fc201b157ac8bd93bf2513c68", "client": "7e15bfa7", "nonce": "48 599", "ticket": "250", "range": "111 to 360", "kase": "Warsteel"},
    ffive: {"w": "Five-SeveN", "s": "Monkey Business", "axes": ["Minimal Wear", "Classified"], "won": "3.60", "now": "3.60", "at": "21 Aug 2026 09:10", "hash": "c9fe399bcfc24d0f7b7ccfd885e06a7b403eee6303b3ae87d9b07b8f27205d80", "seed": "b2fe1566ff0721d355a6a7bb5d6e74e5082d9d76c39ae01ba9ead448e3daa8c2", "client": "c2fe2e96", "nonce": "52 110", "ticket": "3 867", "range": "3 301 to 4 800", "kase": "Coldfront"},
    fsg: {"w": "SG 553", "s": "Cyrex", "axes": ["Field-Tested", "Restricted"], "won": "1.40", "now": "1.40", "at": "21 Aug 2026 09:08", "hash": "2658c42902cfe5af4c2994eedc621eebd8ad2235c6751d0b7100ae5d2ce7d790", "seed": "1b58b2d845ac875785679631de8f098d004ecdfc6fee8edbb8b7247e1a464572", "client": "2b58cc08", "nonce": "55 621", "ticket": "56 954", "range": "56 013 to 61 012", "kase": "Warsteel"}
  };
  var WHO = { usp: 'tallowcs', nova: 'kovalskii', mp9: 'mira_fps', p250: 'deadeye_ua', fawp: 'kestrel', fglock: 'quill', fusp: 'mira_cs', fm4: 'vandal88', fdeagle: 'frostbyte', fmp9: 'okapi', fp250: 'lynx_cs', fawpnn: 'duskrunner', fvulcan: 'saltyfox', ffive: 'emberjay', fsg: 'ghostline' }; /* a round not named here is the account's own */
  var PEOPLE = { "tallowcs": ["a1"], "kovalskii": ["a2"], "mira_fps": ["a4"], "deadeye_ua": ["a6"], "kestrel": ["a6", "p-e254b9"], "quill": ["bot"], "mira_cs": ["a1"], "vandal88": ["a2", "p-51cb45"], "frostbyte": ["a3", "p-cbf447"], "okapi": ["a4", "p-dddc36"], "lynx_cs": ["a6", "p-34519a"], "duskrunner": ["a1"], "saltyfox": ["a2", "p-7ef1ee"], "emberjay": ["a3", "p-efa00a"], "ghostline": ["bot"] }; /* the picture, and the ID of whoever has a public page */
  var ME = 'nightjar_cs', TIERS = [['Covert', 2], ['Classified', 3], ['Restricted', 4], ['Mil-Spec', 5], ['Consumer Grade', 7]];
  var NUM = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
  var SKINS = 'concept/assets/skins/', AV = 'visuals/avatars/';

  function q(k) { var m = new RegExp('[?&]' + k + '=([^&#]+)').exec(location.search); return m ? decodeURIComponent(m[1]) : null; }
  function art(w, s) { return SKINS + (w + ' ' + s).toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.png'; }
  function nb(s) { return String(s).replace(/ /g, '\u00a0'); }
  function sp(n) { return String(n).replace(/(\d)(\d{3})$/, '$1\u00a0$2').replace(/^(\d+)(\d{3})\u00a0/, '$1\u00a0$2\u00a0'); }
  function keyOf(name) { return String(name).toLowerCase(); }
  function hx(t, n) { var h = 2166136261, o = ''; while (o.length < n) { for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } o += ('0000000' + h.toString(16)).slice(-8); t += o.length; } return o.slice(0, n); }
  function rowsOf(k) {
    var C = CASES[k], B = CASES.ironbound; if (C.rows) return C.rows;
    return (C.rows = B.rows.map(function (r) { var x = r.slice(); x[5] = Math.round(r[5] * C.p / B.p * 100) / 100; return x; }));
  }
  /* a round struck on the case screen just now, n<case><row>: whatever was won there has a round of its own to check and to share */
  function round(k) {
    if (ROUNDS[k]) return ROUNDS[k];
    var m = /^n([a-z]+)(\d+)$/.exec(k || ''), r = m && CASES[m[1]] && rowsOf(m[1])[+m[2]]; if (!r) return null;
    return (ROUNDS[k] = { w: r[0], s: r[1], axes: r[2].split(' · ').concat(TIERS[r[3]][0]), won: r[5].toFixed(2), now: r[5].toFixed(2), at: '21 Aug 2026 09:31', hash: hx(k + 'h', 64), seed: hx(k + 's', 64),
      client: '7d19f4a2', nonce: '41\u00a0230', ticket: sp(r[6] + parseInt(hx(k, 6), 16) % (r[7] - r[6] + 1)), range: sp(r[6]) + ' to ' + sp(r[7]), kase: CASES[m[1]].n });
  }
  var CASE = CASES[q('case')] ? q('case') : 'ironbound';
  round(q('round')); round(q('r'));
  window.KitRounds = ROUNDS; /* the verifier and the support ticket read a round here */
  window.KitCase = { key: CASE, items: NUM[rowsOf(CASE).length] + ' items, ' };

  function text(sel, v, root) { var e = (root || d).querySelector(sel); if (e) e.textContent = v; return e; }
  function meta(from, to) {
    d.title = d.title.split(from).join(to);
    d.querySelectorAll('meta[name="description"], meta[property^="og:"]').forEach(function (m) { m.setAttribute('content', m.getAttribute('content').split(from).join(to)); });
  }
  function rung(tier) { var t = TIERS.filter(function (x) { return x[0] === tier; })[0]; return t ? t[1] : 5; }

  /* ---- the case screen ---- */
  function aCase(k) {
    var main = d.querySelector('.shell__main'), C = CASES[k], rows = rowsOf(k), ID = 0;
    if (!main || !main.querySelector('.case-head')) return;
    var price = C.p.toFixed(2), ev = Math.round(rows.reduce(function (a, r) { return a + r[4] / 100 * r[5]; }, 0) * 100) / 100, back = rows.reduce(function (a, r) { return a + (r[5] >= C.p ? r[4] : 0); }, 0);
    function fresh(n) { n.querySelectorAll('linearGradient').forEach(function (g) { var id = 'smp' + (++ID); g.id = id; var p = g.closest('svg').querySelector('[stroke^="url"]'); if (p) p.setAttribute('stroke', 'url(#' + id + ')'); }); return n; }
    function tiered(n, base, r) { n.className = n.className.replace(new RegExp(base + '--r\\d'), base + '--r' + TIERS[r[3]][1]); return n; }
    function coin(n, v) { [].some.call(n.childNodes, function (t) { if (t.nodeType === 3) { t.nodeValue = v; return true; } }); }
    meta('Ironbound', C.n);
    text('.crumb [aria-current]', C.n, main); text('.case-head__name', C.n, main); text('.case-head__line', window.KitCase.items + 'one open.', main);
    main.querySelectorAll('.case-stage__case').forEach(function (c) { c.style.setProperty('--case-art', 'var(--art-case-' + k + ')'); });
    var run = main.querySelector('.case-stage__run'), card0 = run.firstElementChild.cloneNode(true), order = rows.concat(rows); run.textContent = '';
    order.forEach(function (r) { var c = tiered(fresh(card0.cloneNode(true)), 'case-stage__card', r); c.setAttribute('data-chance', r[4]); c.querySelector('img').src = art(r[0], r[1]);
      text('.case-stage__card-w', r[0], c); text('.case-stage__card-s', r[1], c); coin(c.querySelector('.case-stage__card-v'), r[5].toFixed(2)); run.appendChild(c); });

    main.querySelectorAll(':scope > .commit').forEach(function (c) {
      c.setAttribute('data-price', C.p);
      var v = c.querySelector('.commit__act .fig__v'); if (v) v.textContent = price + '\u00a0coins';
      var b = c.querySelector('.button__price'); if (b) { coin(b, price); b.parentNode.setAttribute('aria-label', 'Open 1 case for ' + price + ' coins'); }
      var rk = c.querySelector('.commit__risk'); rk.setAttribute('data-risk', C.risk.toLowerCase()); text('.commit__band', C.risk, rk);
      rk.querySelectorAll('.icon--bolt').forEach(function (i, n) { i.classList.toggle('is-on', n < { Low: 1, Medium: 2, High: 3 }[C.risk]); });
      var a = c.querySelector('.commit__line a'); a.textContent = a.textContent.replace(/value [\d.]+/, 'value ' + ev.toFixed(2));
      var t = c.querySelector('.commit__line').firstChild; if (t.nodeType === 3) t.nodeValue = t.nodeValue.replace(/After this open, [\d.]+/, 'After this open, ' + (74.20 - C.p).toFixed(2));
    });

    var strip = main.querySelector('.recent-drops__strip'), cell0 = strip.firstElementChild.cloneNode(true);
    var best = Object.keys(ROUNDS).filter(function (x) { return ROUNDS[x].kase === C.n && !/^n[a-z]+\d+$/.test(x); }).sort(function (a, b) { return ROUNDS[b].won - ROUNDS[a].won; }).slice(0, 6);
    strip.setAttribute('aria-label', 'Best drops of ' + C.n + ', by value'); strip.textContent = '';
    best.forEach(function (x) {
      var R = ROUNDS[x], c = fresh(cell0.cloneNode(true)), a = c.querySelector('.recent-drop'), n = WHO[x] || ME, im = c.querySelector('.avatar');
      a.className = a.className.replace(/recent-drop--r\d/, 'recent-drop--r' + rung(R.axes[R.axes.length - 1])); a.setAttribute('href', 'result.html?round=' + x);
      coin(c.querySelector('.fig__v'), R.won); c.querySelector('.recent-drop__art img').src = art(R.w, R.s); text('.recent-drop__w', R.w, c); text('.recent-drop__s', R.s, c); text('.recent-drop__wn', n, c);
      text('.recent-drop__t', nb(R.at.replace(' 2026 ', ', ')).replace(',\u00a0', ', '), c);
      if (n !== ME) im.replaceWith(face(n, 'l')); strip.appendChild(c);
    });
    if (!best.length) { var none = d.createElement('p'); none.className = 'note'; none.textContent = 'Nothing opened from this case is on record yet.'; strip.replaceWith(none); }

    var tbl = main.querySelector('.data-table--drops table'), g0 = tbl.querySelector('tbody').cloneNode(true), row0 = g0.querySelectorAll('.drop-card'), mk = g0.querySelector('.drop-card__mkt').cloneNode(true), at = 0;
    row0 = row0[row0.length - 1].cloneNode(true); tbl.querySelectorAll('tbody').forEach(function (b) { b.remove(); });
    text('caption', 'Every item in ' + C.n + ' with its chance, value and ticket range', tbl);
    var tiers = TIERS.map(function (t, i) { var of = rows.filter(function (r) { return r[3] === i; }); return { n: t[0], r: t[1], of: of, ch: of.reduce(function (a, r) { return a + r[4]; }, 0), avg: of.reduce(function (a, r) { return a + r[4] * r[5]; }, 0) }; }).filter(function (t) { return t.of.length; });
    tiers.forEach(function (t) {
      var b = g0.cloneNode(true); b.querySelectorAll('.drop-card').forEach(function (x) { x.remove(); });
      b.setAttribute('aria-label', t.n + ', ' + t.ch.toFixed(3) + ' percent'); text('.data-table__tier td', t.n + ' ' + t.ch.toFixed(3) + '\u00a0%', b);
      t.of.forEach(function (r) {
        var c = tiered(fresh(row0.cloneNode(true)), 'drop-card', r); c.setAttribute('data-chance', r[4]); c.style.setProperty('--a', +at.toFixed(3)); at += r[4]; c.style.setProperty('--b', +at.toFixed(3));
        coin(c.querySelector('.fig__v'), r[5].toFixed(2)); c.querySelector('img').src = art(r[0], r[1]); text('.drop-card__w', r[0], c); text('.drop-card__s', r[1], c); text('.drop-card__ax', r[2] + ' · ' + t.n, c);
        text('.drop-card__ch .kv__v', r[4].toFixed(3) + '\u00a0%', c); text('.drop-card__t .kv__v', sp(r[6]) + ' to ' + sp(r[7]), c);
        if (r === rows[0]) { mk.textContent = 'Steam ' + r[8] + '\u00a0coins, 18\u00a0Aug 14:02'; c.querySelector('.drop-card__name').appendChild(mk); }
        b.appendChild(c);
      });
      tbl.appendChild(b);
    });

    var pays = main.querySelector('.money-strip--pays');
    pays.querySelectorAll('.money-strip__case-b, .money-strip__case-f').forEach(function (x) { x.style.setProperty('--case-art', 'var(--art-case-' + k + ')'); }); pays.querySelector('.money-strip__case-sk').src = art(rows[0][0], rows[0][1]);
    text('.money-strip__p--rtp .money-strip__k', 'Tested RTP, ' + C.n, pays); text('.money-strip__money', ev.toFixed(2), pays);
    var bk = pays.querySelectorAll('.money-strip__p')[2]; bk.querySelector('.money-strip__v').firstChild.nodeValue = back.toFixed(1); text('.money-strip__say', 'At least ' + price + '\u00a0coins back.', bk);

    var ob = main.querySelector('.observed__t tbody'), o0 = ob.firstElementChild.cloneNode(true); ob.textContent = '';
    tiers.forEach(function (t, i) {
      var r = o0.cloneNode(true), seen = t.ch * (1 + (i % 2 ? 1 : -1) * 0.012), df = seen - t.ch, good = (df > 0) === (t.avg / t.ch >= C.p), dl = r.querySelector('.observed__dl');
      r.className = 'observed__tier observed__tier--r' + t.r; r.querySelector('th').lastChild.nodeValue = t.n; text('.observed__pv', t.ch.toFixed(3) + '\u00a0%', r);
      var bar = r.querySelector('.observed__bar'); bar.style.setProperty('--p', +t.ch.toFixed(2)); bar.style.setProperty('--o', +seen.toFixed(2));
      r.querySelector('.observed__ov').lastChild.nodeValue = seen.toFixed(2) + '\u00a0%'; dl.className = 'observed__dl ' + (good ? 'is-up' : 'is-dn');
      dl.firstChild.textContent = df > 0 ? '▲' : '▼'; dl.childNodes[1].nodeValue = (df > 0 ? '+' : '−') + Math.abs(df).toFixed(2) + '\u00a0%'; text('.observed__sr', good ? ', in your favour' : ', against you', dl);
      text('.observed__n', sp(Math.round(60000 / C.p)), r); ob.appendChild(r);
    });
    var why = main.querySelector('.observed__why'); if (why) why.innerHTML = why.innerHTML.replace(/12\.40/g, price);

    var ruler = main.querySelector('.case-how__ruler'), line = ruler.querySelector('.case-how__line'), top = rows[0], tk = Math.round((top[6] + top[7]) / 2), pin = line.querySelector('.case-how__pin'), sum = 0;
    ruler.className = ruler.className.replace(/case-how__ruler--r\d/, 'case-how__ruler--r' + TIERS[top[3]][1]); ruler.style.setProperty('--t', tk / 1000);
    line.querySelectorAll('.case-how__seg').forEach(function (x) { x.remove(); });
    rows.forEach(function (r, i) { var x = d.createElement('i'); x.className = 'case-how__seg case-how__seg--r' + TIERS[r[3]][1] + (i ? '' : ' is-hit'); x.style.setProperty('--a', +sum.toFixed(3)); x.style.setProperty('--w', r[4]); sum += r[4]; line.insertBefore(x, pin); });
    var no = pin.querySelector('.case-how__n'); no.setAttribute('data-to', tk); no.textContent = tk;
    ruler.querySelector('.case-how__art img').src = art(top[0], top[1]); text('.case-how__gn b', top[0] + ' ' + top[1], ruler); text('.case-how__gn span', sp(top[6]) + ' to ' + sp(top[7]), ruler);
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
    var f = pz.querySelectorAll('.fig'); text('.fig__v', R.won + '\u00a0coins', f[0]); text('.fig__c', 'Value when it was won, ' + nb(R.at), f[0]); text('.fig__v', R.now + '\u00a0coins', f[1]);
    var ln = box.querySelector('a.result-line'), to = 'case.html' + (ck === 'ironbound' ? '' : '?case=' + ck); ln.setAttribute('href', to); ln.querySelector('img').src = 'visuals/cases/' + ck + '-c.webp'; text('b', R.kase, ln); text('b + span', 'Opened ' + nb(R.at), ln);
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
      c.querySelector('.item-card__art img').src = art(R.w, R.s); text('.item-card__w', R.w, c); text('.item-card__s', R.s, c); text('.item-card__wear', '(' + R.axes.slice(0, -1).join(', ') + ')', c);
      c.querySelector('.fig__v').lastChild.nodeValue = R.won; kv[0].textContent = R.kase; kv[1].textContent = nb(R.at.slice(0, -6)); c.querySelector('a.button').setAttribute('href', 'result.html?round=' + k); list.appendChild(c);
    });
  }

  var file = location.pathname.split('/').pop(), acc = /[?&]account\b/.test(location.search) ? '?account' : '';
  if (file === 'case.html' && CASE !== 'ironbound') aCase(CASE);
  var rk = q('round'); if (/^result(-owner)?\.html$/.test(file) && rk && rk !== 'ak') { if (ROUNDS[rk]) aResult(rk); else location.replace('result-gone.html' + acc); }
  var u = q('u'); if (file === 'player.html' && u && u !== ME) { if (PEOPLE[u] && PEOPLE[u][1]) aPlayer(u); else location.replace('player-gone.html' + acc); }
})();
