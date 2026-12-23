"""Split the single-file IELTS Speaking page into markup, scoped CSS and a JS module for the React site."""
import re, sys
src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf8').read()

# ---------- CSS: scope everything under .sp ----------
css = re.search(r'<style>(.*?)</style>', s, re.S).group(1)
css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)

def split_top(sel):
    parts, depth, cur = [], 0, ''
    for ch in sel:
        if ch in '([': depth += 1
        if ch in ')]': depth -= 1
        if ch == ',' and depth == 0: parts.append(cur); cur = ''
        else: cur += ch
    parts.append(cur)
    return [p.strip() for p in parts if p.strip()]

def scope_sel(sel):
    out = []
    for p in split_top(sel):
        if p.startswith('body[data-view') or p.startswith('html:root') or re.match(r':root\[', p) or p == 'html' or p.startswith('body::before'):
            return None  # drop: theme switches, grid backdrop and home-only nav hiding
        if p in (':root', 'body'): out.append('.sp'); continue
        p = re.sub(r'(^|[\s>+~])main(?=[:\[.\s]|$)', r'\1.sp-view', p)
        out.append('.sp ' + p)
    return ', '.join(out)

def scope(block):
    res, i = '', 0
    while i < len(block):
        j = block.find('{', i)
        if j < 0: res += block[i:]; break
        head = block[i:j].strip()
        # find matching brace
        depth, k = 1, j + 1
        while depth:
            if block[k] == '{': depth += 1
            elif block[k] == '}': depth -= 1
            k += 1
        body = block[j + 1:k - 1]
        if head.startswith('@keyframes') or head.startswith('@font-face'):
            res += f'{head}{{{body}}}\n'
        elif head.startswith('@'):
            res += f'{head}{{\n{scope(body)}}}\n'
        else:
            sel = scope_sel(head)
            if sel:
                if sel == '.sp':
                    body = re.sub(r'color-scheme:[^;}]*;?', '', body)
                    body = re.sub(r'(^|;)\s*(margin|background|overflow-x|position):[^;}]*', r'\1', body)
                res += f'{sel}{{{body}}}\n'
        i = k
    return res

scoped = scope(css)
# keyframes live in one global namespace: prefix them so they cannot collide with the site's own
for name in sorted(set(re.findall(r'@keyframes ([\w-]+)', scoped)), key=len, reverse=True):
    scoped = re.sub(r'@keyframes ' + name + r'\b', '@keyframes sp-' + name, scoped)
    scoped = re.sub(r'(animation(?:-name)?:\s*)' + name + r'\b', r'\1sp-' + name, scoped)
scoped += '''
/* ---- fitted into the portfolio: its header, container and black-and-yellow palette ---- */
.sp { --acc: light-dark(#c2470e, #ffd400); --note: light-dark(#ffc890, #ffd400); --kick: light-dark(#c2470e, #ffd400); }
.sp .wrap { max-width: none; padding-inline: 0; }
.sp #top { min-height: 0; padding: 0; margin: 0 0 8px; position: static; }
.sp #top nav { margin-left: 0; gap: 2px; visibility: visible !important; display: flex !important; }
.sp #top nav a:first-child { padding-left: 0; }
.sp #top nav a:first-child::after { left: 0; }
.sp .hero { display: none; }
.sp #v-home .cols { margin-top: 24px; }
'''
open(f'{out}/speaking.css', 'w', encoding='utf8').write(scoped)

# ---------- markup ----------
b0 = s.index('>', s.index('<body')) + 1
d0 = s.index('<script type="text/plain"')
m0 = s.index('<script>', d0)
body, data = s[b0:d0], s[d0:m0]
hdr = re.search(r'<header id="top">.*?</header>', body, re.S).group(0)
nav = re.search(r'<nav id="hd".*?</nav>', hdr, re.S).group(0)
sub = f'<div id="top"><div class="lgs" id="lgs" hidden></div>{nav}<button id="mode" type="button" hidden><span id="ml"></span></button></div>'
body = body.replace(hdr, sub)
body = re.sub(r'<section class="hero">.*?</section>', '', body, count=1, flags=re.S)
body = body.replace('<main id="v-home" hidden>', '<section id="v-home" class="sp-view" hidden>')
body = re.sub(r'<main id="([\w-]+)" class="', r'<section id="\1" class="sp-view ', body)
body = body.replace('</main>', '</section>')
assert '<main' not in body
open(f'{out}/markup.html', 'w', encoding='utf8').write(body.strip() + '\n' + data.strip() + '\n')

# ---------- script ----------
js = re.search(r'<script>(.*?)</script>', s[m0:], re.S).group(1)
open(f'{out}/app.js', 'w', encoding='utf8').write(
    '// @ts-nocheck\n/* The IELTS Speaking app (generated from the single-file page; edit the original and regenerate). */\n'
    'export function start() {\n' + js.strip() + '\n}\n')
print('css', len(scoped), 'markup', len(body) + len(data), 'js', len(js))
