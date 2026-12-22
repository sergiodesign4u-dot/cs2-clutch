#!/usr/bin/env python3
"""design/kit/tools/census-fold.py: the fold of census.js into the three lists of stage 12 step 5 (D-324).

  python3 design/kit/tools/census-fold.py <census.json> [jobs|drift|missing|classes]

jobs     the same words on a control, digits folded, drawn by different classes
drift    the same classes, rank and state, at one width, drawn with a different computed style
missing  words on a visible control of a grey page's main part that no control of its coloured states carries
classes  a class the css draws and no page wears (and whether a script writes it); a class a page wears and no css draws
"""
import json, re, sys, glob, os
from collections import defaultdict
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..'); L = json.load(open(sys.argv[1])); WHAT = sys.argv[2:] or ['jobs', 'drift', 'missing', 'classes']
P = ['font-size', 'weight', 'tracking', 'case', 'pad-t', 'pad-r', 'pad-b', 'pad-l', 'radius', 'bt-w', 'bt-c', 'bb-w', 'bl-w', 'fill', 'image', 'color', 'transform', 'shadow', 'underline']
norm = lambda t: re.sub(r'\d+', '#', re.sub(r'\s+', ' ', t.lower())).strip(' .')
col = [l for l in L if not l.get('isGrey')]; page = lambda l: l['url'].split('/')[-1]
look = lambda c: ' '.join(x for x in c['cls'].split() if not x.startswith(('is-', 'js-')))
if 'jobs' in WHAT:
    J = defaultdict(lambda: defaultdict(lambda: [0, set()]))
    for l in col:
        for c in l['ctrls']:
            if c['vis'] and c['text'] and re.search('[a-z]', c['text'].lower()): x = J[norm(c['text'])][(c['tag'] + '.' + look(c)) or c['anc']]; x[0] += 1; x[1].add(l['screen'])
    rows = [(t, f) for t, f in J.items() if len(f) > 1]; print('## jobs:', len(J), 'texts,', len(rows), 'with more than one form')
    for t, f in sorted(rows, key=lambda r: -len(r[1])): print('-', t[:60], '|', ' ;; '.join(f'{k[:70]} x{v[0]} ({", ".join(sorted(v[1])[:3])}{"..." if len(v[1]) > 3 else ""})' for k, v in sorted(f.items(), key=lambda q: -q[1][0])))
if 'drift' in WHAT:
    D = defaultdict(lambda: defaultdict(lambda: [0, set()]))
    for l in col:
        for c in l['ctrls']:
            if c['vis'] and c['cls']: x = D[(c['tag'] + '.' + look(c), l['w'], c['on'], c['off'])][tuple(c['s'])]; x[0] += 1; x[1].add(page(l) + ' < ' + c['anc'].split(' < ')[0])
    rows = [(k, f) for k, f in D.items() if len(f) > 1]; print('## drift:', len(D), 'forms,', len(rows), 'drawn more than one way')
    for k, f in sorted(rows): d = [i for i in range(len(P)) if len({s[i] for s in f}) > 1]; print('-', k[0][:80], k[1], k[2], 'off' if k[3] else '', '|', '; '.join(P[i] + ': ' + ' / '.join(sorted({s[i][:46] for s in f})[:5]) for i in d), '|', ' ;; '.join(f'x{v[0]} {sorted(v[1])[0]}' for v in list(f.values())[:4]))
if 'missing' in WHAT:
    have = defaultdict(set); every = set()
    for l in col:
        for c in l['ctrls']:
            for t in (c['text'], c['name']): have[l['grey']].add(norm(t)); every.add(norm(t))
    print('## missing in colour, by the grey page')
    for l in L:
        if not l.get('isGrey'): continue
        h = have[l['grey']]; m = {c['text'] for c in l['ctrls'] if c['vis'] and c['main'] and norm(c['text']) and not any(norm(c['text']) in x or (x and len(x) > 3 and x in norm(c['text'])) for x in h)}
        if m: print('-', page(l), '|', ' ;; '.join((t[:60] + ('' if norm(t) not in every else ' [elsewhere]')) for t in sorted(m)))
if 'classes' in WHAT:
    css = defaultdict(set)
    for f in glob.glob(ROOT + '/design/system/**/*.css', recursive=True):
        for c in re.findall(r'\.(-?[a-zA-Z_][\w-]*)', re.sub(r'url\([^)]*\)|"[^"]*"|\'[^\']*\'', '', re.sub(r'/\*.*?\*/', '', open(f).read(), flags=re.S))): css[c].add(os.path.relpath(f, ROOT + '/design/system'))
    worn = set().union(*[set(l['cls']) for l in col]); js = ' '.join(open(f).read() for f in glob.glob(ROOT + '/design/system/js/*.js')); wrote = lambda c: re.search(r'(?<![\w-])' + re.escape(c) + r'(?![\w-])', js)
    d = defaultdict(list)
    for c, f in css.items():
        if c not in worn: d[sorted(f)[0]].append(c + (' (script)' if wrote(c) else ''))
    print('## classes the css draws and no page wears at load:', sum(map(len, d.values())), 'of', len(css), '; with no script either:', sum(1 for v in d.values() for c in v if '(script)' not in c))
    for f, v in sorted(d.items()): print('-', f, ':', ', '.join(sorted(v)))
    un = sorted(c for c in worn if c not in css); print('## worn, not in the css:', len(un), ', '.join(un))
