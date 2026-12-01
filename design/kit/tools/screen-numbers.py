# design/kit/tools/screen-numbers.py: every pixel number in a declaration of design/system/screens/*.css, stage 08 step 9 (D-278, Q1).
#   python3 design/kit/tools/screen-numbers.py
# Comments, @media and @container preludes and custom-property declarations are left out (a breakpoint is stage 10's; a named block
# variable already carries its origin). Beside each number, the primitives of the same value. Read one only where its job is the same:
# 20px of padding equal to --size-title is chance, not the same value. At the close: 37 numbers, 36 named in their file's head, one a 0px fallback.
import re, glob, collections, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'system') + '/'
tok = open(R + 'tokens.css').read(); prim = collections.defaultdict(list)
for m in re.finditer(r'(--(?:space|size|radius)[\w-]*)\s*:\s*([0-9.]+)px\s*;', tok): prim[float(m.group(2))].append(m.group(1))
tot = 0; per = collections.Counter()
for f in sorted(glob.glob(R + 'screens/*.css')):
    clean = re.sub(r'/\*.*?\*/', lambda m: re.sub(r'[^\n]', ' ', m.group(0)), open(f).read(), flags=re.S)
    for m in re.finditer(r'([\w-]+)\s*:\s*([^;{}]+)', clean):
        prop, val = m.group(1), m.group(2)
        if prop.startswith('--') or clean[max(0, m.start() - 1):m.start()] == '(': continue
        line = clean.count('\n', 0, m.start()) + 1
        for n in re.finditer(r'(?<![\w.-])(-?[0-9]+(?:\.[0-9]+)?)px', val):
            tot += 1; per[os.path.basename(f)] += 1
            print(f"{os.path.basename(f)}:{line} {prop}: {n.group(0)} -> {','.join(prim.get(abs(float(n.group(1))), [])) or '-'}")
print(tot, dict(per))
