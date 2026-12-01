# design/kit/tools/recount-roles.py: the readers of every semantic role, counted, stage 08 step 9 (D-278, finding C1).
#   python3 design/kit/tools/recount-roles.py           prints each role whose figure in tokens.css is out of date, and the roles with none
#   python3 design/kit/tools/recount-roles.py --write   writes "N rules in M blocks (the three that read it most)" into the comments
#   python3 design/kit/tools/recount-roles.py --add     gives a role with no figure one, "Read by N rules in M blocks (...)."
# A rule is one selector block that reads var(--role) in design/system/components, screens, base.css, layout.css or art.css (tokens.css
# itself left out). A block is a component file, or a part of a screen file opened by a capitalised header comment. Run it after any
# change that moves a read: a figure that silently counts the past is what C1 found.
import re, glob, sys, collections, os
import os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'system') + '/'
tok = open(R + 'tokens.css').read()
def sentence(s):
    s = s.strip().rstrip('.').lower(); return s[:1].upper() + s[1:]
rules = []  # (block, declarations text)
files = sorted(glob.glob(R + 'components/*.css')) + sorted(glob.glob(R + 'screens/*.css')) + [R + f for f in ('base.css', 'layout.css', 'art.css')]
for f in files:
    src = open(f).read()
    if '/components/' in f:
        m = re.match(r'/\*\s*([^,.(]+)', src); default = sentence(m.group(1)) if m else os.path.basename(f)
    else: default = os.path.basename(f)
    # walk: header comments switch the block in screen files
    pos = 0; block = default; depth = 0; buf = ''
    i = 0; n = len(src)
    tokens = re.split(r'(/\*.*?\*/)', src, flags=re.S)
    for t in tokens:
        if t.startswith('/*'):
            if '/screens/' in f and depth == 0:
                h = re.match(r'/\*\s*([A-Z][A-Z0-9 \'’,-]{3,}?)(?:[:,(]|\s+[a-z])', t)
                if h and h.group(1).strip() == h.group(1).strip().upper() and not h.group(1).startswith('D-'): block = sentence(h.group(1)).replace('clutch', 'Clutch')
            continue
        for ch in t:
            if ch == '{': depth += 1; buf = ''
            elif ch == '}':
                if buf.strip(): rules.append((block, buf))
                depth -= 1; buf = ''
            else: buf += ch
roles = re.findall(r'^\s*(--[\w-]+)\s*:\s*var\(--color[^;]*;\s*/\*(.*?)\*/', tok.split('[data-theme="light"]')[0], flags=re.M | re.S)
sem = re.search(r':root, \[data-theme="dark"\] \{(.*?)\n\}', tok, flags=re.S).group(1)
names = re.findall(r'^\s*(--[\w-]+)\s*:', sem, flags=re.M)
res = {}
for name in names:
    pat = re.compile(r'var\(' + re.escape(name) + r'[,)]')
    bl = collections.Counter(b for b, d in rules if pat.search(d))
    res[name] = (sum(bl.values()), bl)
out = tok; changed = 0; same = 0; nofig = []
for name in names:
    m = re.search(r'(^\s*' + re.escape(name) + r'\s*:[^;]*;\s*/\*(?:(?!\*/).)*?)(\d+) rules? in (\d+) blocks? \(([^)]*)\)', out[out.index(':root, [data-theme="dark"]'):], flags=re.M | re.S)
    n, bl = res[name]
    if not m: nofig.append((name, n, len(bl))); continue
    old = (int(m.group(2)), int(m.group(3)))
    top = ', '.join(b for b, _ in bl.most_common(3))
    new = f"{n} rule{'s' if n != 1 else ''} in {len(bl)} block{'s' if len(bl) != 1 else ''} ({top})"
    if old == (n, len(bl)): same += 1
    else: changed += 1; print(f"{name}: {old[0]}/{old[1]} -> {n}/{len(bl)}  [{top}]")
    if '--write' in sys.argv:
        seg_start = out.index(':root, [data-theme="dark"]')
        s = seg_start + m.start(2); e = seg_start + m.end(4) + 1
        out = out[:s] + new + out[e:]
print('roles', len(names), 'with a figure', changed + same, 'changed', changed, 'same', same)
print('no figure:', [(a, b, c) for a, b, c in nofig])
if '--write' in sys.argv: open(R + 'tokens.css', 'w').write(out)

# --add: the roles whose comment has no figure take one, "Read by N rules in M blocks (A, B, C).", before the comment's end
if '--add' in sys.argv:
    s = open(R + 'tokens.css').read(); start = s.index(':root, [data-theme="dark"]'); end = s.index('[data-theme="light"]', start)
    seg = s[start:end]
    for name, n, b in nofig:
        bl = res[name][1]; top = ', '.join(x for x, _ in bl.most_common(3))
        fig = f" Read by {n} rule{'s' if n != 1 else ''} in {b} block{'s' if b != 1 else ''} ({top})."
        m = re.search(r'^\s*' + re.escape(name) + r'\s*:[^;]*;\s*/\*((?:(?!\*/).)*?)\s*\*/', seg, flags=re.M | re.S)
        if not m: print('no comment', name); continue
        body = m.group(1).rstrip()
        sep = '' if body.endswith('.') else '.'
        seg = seg[:m.start(1)] + body + sep + fig + ' ' + seg[m.end(1):].lstrip()
        seg = seg  # keep
    open(R + 'tokens.css', 'w').write(s[:start] + seg + s[end:])
    print('added', len(nofig))
