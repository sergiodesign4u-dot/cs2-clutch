# design/kit/tools/snap-diff.py: two records of snap-screens.js compared element for element, stage 08 steps 8 and 9.
#   python3 design/kit/tools/snap-diff.py <a.json> <b.json> [noise.json]
# Elements are paired by their place in the page (the tag must match); the stand's and the roadmap's side panels (a class or an ancestor
# with nav-) are left out of both sides, so a control added there does not shift the pairing. Every computed property that differs is
# grouped by (class in b, ancestors, property, value a -> value b) with the pages and widths it stands on. A third record, a second "before",
# removes the cells that differ between a and it: the noise. A structure mismatch (another element count or tag) is printed first.
import json, sys, collections
P = ['display','position','color','background-color','background-image','box-shadow','border-top-width','border-top-color','border-bottom-color','border-left-color','border-top-style','border-top-left-radius','opacity','font-size','font-weight','font-family','letter-spacing','line-height','text-transform','text-align','text-decoration-line','padding-top','padding-right','padding-bottom','padding-left','margin-top','margin-right','margin-bottom','margin-left','row-gap','column-gap','grid-template-columns','flex-direction','flex-wrap','justify-content','align-items','width','height','max-width','overflow-x','z-index','transform','filter','mask-image','visibility','white-space','object-fit','outline-style','top','left','clip-path','backdrop-filter','cursor','fill','stroke']
if len(sys.argv) < 3: sys.exit('usage: snap-diff.py <a.json> <b.json> [noise.json]')
A = json.load(open(sys.argv[1])); B = json.load(open(sys.argv[2]))
N = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else None
side = lambda e: 'nav-' in (e[1] or '') or 'nav-' in (e[2] or '')
G = collections.OrderedDict(); bad = []; cells = 0
for k in A:
    if k not in B: bad.append((k, 'missing in b')); continue
    a = [e for e in A[k]['els'] if not side(e)]; b = [e for e in B[k]['els'] if not side(e)]
    n = [e for e in N[k]['els'] if not side(e)] if N and k in N else None
    if len(a) != len(b): bad.append((k, len(a), len(b)))
    for i, (x, y) in enumerate(zip(a, b)):
        if x[0] != y[0]: bad.append((k, i, x[0], y[0])); break
        if not (x[3] or y[3]): continue
        for j, p in enumerate(P):
            cells += 1
            if x[4][j] != y[4][j] and not (n and i < len(n) and n[i][4][j] != x[4][j]):
                g = G.setdefault((y[1] or y[0], y[2], p, x[4][j][:80], y[4][j][:80]), {'n': 0, 'pages': set()}); g['n'] += 1; g['pages'].add(k)
print('loads', len(A), 'cells', cells, 'groups', len(G), 'structure mismatches', bad[:8])
for (cls, anc, p, va, vb), g in sorted(G.items(), key=lambda kv: (kv[0][2], kv[0][0])):
    pages = sorted({x.split('|')[0] for x in g['pages']}); ws = sorted({x.split('|')[1] for x in g['pages']})
    print(f"{g['n']:4} {p:16} {cls[:50]:50} <{anc[:40]}> | {va} -> {vb} | {len(pages)}p {','.join(ws)} {pages[:3]}")
