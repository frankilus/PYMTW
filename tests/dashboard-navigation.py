"""Run with python3 tests/dashboard-navigation.py after adding or regenerating a page."""
from hashlib import sha256
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin
from xml.etree import ElementTree
import re

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://pymtw.com/'
ACCOUNT = 'https://app.pymtw.com/my/'
DASHBOARD = 'https://app.pymtw.com/dashboard/'
# These files do not render a main site page.
SPECIAL = {
    'assets/wealth/illustration.html': '/assets/wealth/transfer.js',
    'googlea70c61482c1a9eed.html': 'google-site-verification:',
    'business/calculators/widget.html': 'id="org"',
    'try/reply.html': 'id="reply"',
    'try/index.html': '/try/start.js',
    **{p: 'http-equiv="refresh"' for p in (
        'dashboard.html', 'members.html', 'services.html', 'starter-kit.html'
    )},
}


class Header(HTMLParser):
    """Extract just the global navigation. Keep local tabs and footer links separate."""

    def __init__(self):
        super().__init__()
        self.open_nav = False
        self.nav_end = None
        self.nav_depth = 0
        self.count = 0
        self.link = None
        self.links = []
        self.footer = False
        self.account_access = False
        self.mobile_menu = 0
        self.styles = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        classes = a.get('class', '').split()
        if tag == 'link' and 'stylesheet' in a.get('rel', ''):
            self.styles.append(a.get('href', ''))
        if tag == 'footer':
            self.footer = True
        if self.footer and tag == 'a' and a.get('href') == ACCOUNT:
            self.account_access = True
        if 'pytop' in classes:
            self.count += 1
            self.open_nav = True
        if not self.open_nav:
            return
        if 'pylinks' in classes:
            self.nav_end = tag
        if tag == self.nav_end:
            self.nav_depth += 1
        if tag == 'button' and a.get('aria-controls') == 'py-links':
            self.mobile_menu += 1
        if tag == 'a':
            self.link = [a.get('href'), '', classes, a.get('aria-current')]

    def handle_data(self, data):
        if self.link is not None:
            self.link[1] += data

    def handle_endtag(self, tag):
        if tag == 'a' and self.link is not None:
            self.link[1] = ' '.join(self.link[1].split())
            self.links.append(self.link)
            self.link = None
        if tag == self.nav_end:
            self.nav_depth -= 1
            if self.nav_depth:
                return
            self.open_nav = False
            self.nav_end = None
        if tag == 'footer':
            self.footer = False


def check():
    markup = {}
    for path in ROOT.rglob('*.html'):
        name = path.relative_to(ROOT).as_posix()
        if any(part.startswith('.') or part in ('tests', 'node_modules', '_site', 'vendor')
               for part in path.relative_to(ROOT).parts):
            continue
        markup[name] = path.read_text(encoding='utf-8')

    shared = {}
    for name, text in markup.items():
        assert not re.search(r'\bMy\s+(?:PYMTW|Put Your Money to Work)\b', text, re.I), name
        if name in SPECIAL:
            assert SPECIAL[name] in text, f'{name} changed purpose. Check navigation.'
            continue
        if name.startswith('tools/preview/'):
            assert text.count('href="' + DASHBOARD + '"') == 1, name
            assert 'class="preview-dashboard"' in text, name
            continue
        h = Header()
        h.feed(text)
        assert h.count == h.mobile_menu == 1, name
        assert [label for url, label, _, _ in h.links if url == DASHBOARD] == [
            'My Dashboard', 'My Dashboard'
        ], name
        assert [label for _, label, c, _ in h.links if 'my-mobile' in c] == ['My Dashboard'], name
        assert [label for _, label, c, _ in h.links if 'plan-return' in c] == ['My Dashboard'], name
        assert [label for _, label, _, _ in h.links[2:-1]] == [
            'Money Tools', 'Build Wealth', 'Bitcoin', 'Family Binder',
            'Daily Brief', 'Newsletter', 'For Business', 'About Frank'
        ], name
        assert [urljoin(SITE, url) for url, _, _, _ in h.links[2:-1]] == [
            SITE+'tools/', SITE+'build-wealth/', SITE+'bitcoin/',
            'https://app.pymtw.com/tools/family-binder/', SITE+'brief/',
            SITE+'#newsletters', SITE+'business/', SITE+'about.html'
        ], name
        js = (ROOT/'assets/brand/navigation.js').read_bytes()
        assert text.count('/assets/brand/navigation.js?v='+sha256(js).hexdigest()[:12]) == 1, name
        assert all(url != ACCOUNT for url, *_ in h.links), name
        if '<footer class="py-footer"' in text:
            assert h.account_access, f'{name} must retain My Account in the footer'
        if name.startswith('brief/'):
            assert any(label == 'Daily Brief' and current == 'page'
                       for _, label, _, current in h.links), name
        styles = [x for x in h.styles if x.startswith('/assets/brand/navigation.css')]
        assert len(styles) == 1 and re.search(r'\?v=[\w-]+$', styles[0]), name
        shared[name] = ([(urljoin(SITE, url), label, c) for url, label, c, _ in h.links], styles[0])

    expected = shared['index.html']
    for name, value in shared.items():
        assert value == expected, f'{name} has drifted from the homepage'
    css = (ROOT / 'assets/brand/navigation.css').read_bytes()
    assert expected[1].endswith('?v=' + sha256(css).hexdigest()[:12]), 'Update the navigation cache key'
    for file in ('sitemap.xml', 'tools/sitemap.xml'):
        for url in ElementTree.parse(ROOT / file).iterfind('.//{*}loc'):
            target = url.text.removeprefix(SITE)
            if not target or target.endswith('/'):
                target += 'index.html'
            assert target in shared, f'Missing header at {url.text}'
    print(f'Checked {len(shared)} shared headers and both sitemaps, including all dated Brief pages.')


if __name__ == '__main__':
    check()
