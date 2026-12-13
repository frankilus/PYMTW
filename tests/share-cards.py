"""Validate static link previews without any browser, network or external modules."""
from pathlib import Path
from html.parser import HTMLParser
from hashlib import sha256
from collections import defaultdict
from struct import unpack_from
import re

root = Path(__file__).resolve().parents[1]
origin = 'https://pymtw.com'
class Metadata(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.tags = defaultdict(list)
        self.feed(text)
    def handle_starttag(self, name, attrs):
        a = dict(attrs)
        if name == 'meta':
            self.tags[a.get('name') or a.get('property')].append(a.get('content', ''))

def jpeg_size(data):
    assert data[:2] == b'\xff\xd8' and data[-2:] == b'\xff\xd9'
    i = 2
    while i < len(data):
        assert data[i] == 255
        if data[i+1] in (192,193,194):
            return unpack_from('>HH',data,i+5)[::-1]
        i += 2 + unpack_from('>H',data,i+2)[0]
    raise AssertionError('No JPEG frame')

seen = set()
for file in root.rglob('*.html'):
    rel = file.relative_to(root).as_posix()
    if re.fullmatch('google[0-9a-f]+.html',rel) or any(p in file.parts for p in ('node_modules','_site','vendor','tests')): continue
    head = file.read_text().partition('</head>')[0]
    tags = Metadata(head).tags
    if any('noindex' in v for v in tags['robots']): continue
    route = '/' + rel.removesuffix('index.html')
    path = 'assets/og/scenes/' + (route.rstrip('/').removesuffix('.html').strip('/').replace('/','-') or 'home') + '.jpg'
    for k in ('og:title','og:type','og:site_name','og:description','twitter:title','twitter:description','og:image:alt'):
        assert len(tags[k]) == 1 and tags[k][0].strip(), (route,k,tags[k])
    assert tags['og:url'] == [origin+route], route
    source = file.read_text()
    app = file.with_name('app.js')
    sharing = ('id="sh-x"' in source or 'id="wm-copy"' in source or
               (app.exists() and re.search(r'PT\.shareButton|share:\s*\[', app.read_text())))
    suffix = '?v='+sha256((root/path).read_bytes()).hexdigest()[:10] if sharing else ''
    assert tags['og:image'] == tags['twitter:image'] == [origin+'/'+path+suffix], route
    assert tags['og:image:alt'] == tags['twitter:image:alt'], route
    assert tags['og:image:width'] == ['1200'] and tags['og:image:height'] == ['630'], route
    assert tags['og:image:type'] == ['image/jpeg'] and tags['twitter:card'] == ['summary_large_image'],route
    data = (root/path).read_bytes()
    assert len(data) < 300000 and jpeg_size(data) == (1200,630), path
    digest = sha256(data).digest()
    assert digest not in seen, path
    seen.add(digest)
assert seen
print('PASS',len(seen),'unique page-specific share cards with matching social metadata')
