# Skleja aplikację w jeden plik pianino-offline.html (do otwarcia bezpośrednio w Chrome/Edge, z obsługą MIDI)
import re, pathlib
d = pathlib.Path(__file__).parent
h = (d / 'index.html').read_text()
h = re.sub(r'<script src="([\w.]+)"></script>', lambda m: '<script>\n' + (d / m.group(1)).read_text().replace('</script', '<\\/script') + '\n</script>', h)
(d / 'pianino-offline.html').write_text(h)
print('ok', len(h))
