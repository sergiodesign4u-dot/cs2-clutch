# design/kit/tools/unread-tokens.py: the primitives of tokens.css that no product file reads, stage 08 step 9 (D-279, finding R3).
#   python3 design/kit/tools/unread-tokens.py
# A reader is a var() in design/system (any css), a screen's style attribute in design/*.html, or a name a product script reads as a string
# (getPropertyValue). The stand, kit.html and design/archive/ are not readers. At the close of stage 08 there were none; a name printed here
# is a value the product carries and never draws: a decision deletes it or names why it stays.
import re, glob, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
clean = lambda s: re.sub(r'/\*.*?\*/', '', s, flags=re.S)
t = clean(open(os.path.join(R, 'system/tokens.css')).read())
root = re.search(r'(?m)^:root \{(.*?)\n\}', t, flags=re.S).group(1); prim = re.findall(r'(--[\w-]+)\s*:', root)
src = ''.join(clean(open(f).read()) for f in glob.glob(os.path.join(R, 'system/**/*.css'), recursive=True))
src += ''.join(open(f).read() for f in glob.glob(os.path.join(R, '*.html')) + glob.glob(os.path.join(R, 'system/js/*.js')))
orph = [n for n in prim if not re.search(r'var\(' + re.escape(n) + r'(?![\w-])', src) and not re.search(r"['\"]" + re.escape(n) + r"['\"]", src)]
print(len(prim), 'primitives;', len(orph), 'read by no product file' + (': ' + ' '.join(orph) if orph else ''))
