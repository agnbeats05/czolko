#!/usr/bin/env python3
"""Skleja src/app.html i skrypty z src/ w jeden samodzielny plik index.html."""
import re, pathlib
d = pathlib.Path(__file__).parent
html = (d / 'src/app.html').read_text()
def inline(m):
    js = (d / 'src' / m.group(1)).read_text()
    return '<script>\n' + js + '\n</script>'
html = re.sub(r'<script src="([\w.]+)"></script>', inline, html)
(d / 'index.html').write_text(html)
print('index.html:', len(html), 'bajtów')
