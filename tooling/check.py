"""Validate generated HTML, public routes, assets, and search metadata."""

from html.parser import HTMLParser
from pathlib import Path
from struct import unpack
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree
import json
import re


REPO = Path(__file__).resolve().parents[1]
ROOT = REPO / 'dist'
SITE = 'https://punkev.github.io'
CANONICAL_PATHS = {
    'index.html': '/',
    'about.html': '/about.html',
    'experience.html': '/experience.html',
    'projects.html': '/projects.html',
    'blogs.html': '/blogs.html',
    'background.html': '/experience.html',
}
ROLE_IDS = ('citi', 'netbrain', 'neu-research', 'neu-ta', 'scoutflo', 'tcs')
PROJECT_IDS = {'sage', 'scanner', 'security-pipelines', 'burp-tooling', 'covert-channel', 'wireless', 'job-portal'}
NOTES = 'NetBrain_Technologies_Detailed_Experience.md'


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = set()
        self.id_refs = set()
        self.refs = []
        self.headings = 0
        self.main = 0
        self.current_nav = 0
        self.tabs = []
        self.panels = []
        self.title = ''
        self.in_title = False
        self.meta = {}
        self.canonical = []
        self.schema = []
        self.in_schema = False
        self.feed(path.read_text(encoding='utf-8'))

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        filename = self.path.name
        if 'id' in attrs:
            assert attrs['id'] not in self.ids, f'{filename}: duplicate id {attrs["id"]}'
            self.ids.add(attrs['id'])
        for attribute in ('aria-controls', 'aria-labelledby', 'aria-describedby', 'for'):
            self.id_refs.update(attrs.get(attribute, '').split())
        assert all(not name.startswith('on') for name in attrs), f'{filename}: inline event handler'

        self.headings += tag == 'h1'
        self.main += tag == 'main'
        self.current_nav += attrs.get('aria-current') == 'page'
        if tag == 'img':
            assert 'alt' in attrs, f'{filename}: image missing alt'
            assert all(attrs.get(d, '').isdigit() for d in ('width', 'height')), f'{filename}: image missing dimensions'
        if tag in ('a', 'link') and 'href' in attrs:
            self.refs.append((tag, attrs['href']))
        if tag in ('img', 'script', 'source') and 'src' in attrs:
            self.refs.append((tag, attrs['src']))
        if tag in ('img', 'source') and 'srcset' in attrs:
            self.refs.extend((tag, candidate.split()[0]) for candidate in attrs['srcset'].split(','))
        if tag == 'a' and attrs.get('target') == '_blank':
            assert 'noopener' in attrs.get('rel', '').split(), f'{filename}: unsafe external tab'
        if 'data-role' in attrs:
            self.tabs.append(attrs)
        if 'data-role-panel' in attrs:
            self.panels.append(attrs)
        if tag == 'title':
            self.in_title = True
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonical.append(attrs['href'])
        if tag == 'meta':
            key = attrs.get('name', attrs.get('property'))
            if key:
                assert key not in self.meta, f'{filename}: duplicate metadata key {key}'
                self.meta[key] = attrs.get('content', '')
        if tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.in_schema = True

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False
        if tag == 'script':
            self.in_schema = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_schema:
            self.schema.append(json.loads(data))


def local_target(ref, context):
    parsed = urlsplit(ref)
    path = unquote(parsed.path)
    if parsed.netloc or path.startswith('/'):
        target = ROOT / path.lstrip('/')
    elif path:
        target = context.parent / path
    else:
        target = context
    if path.endswith('/') or (parsed.netloc and not path):
        target /= 'index.html'
    target = target.resolve()
    assert target.is_relative_to(ROOT.resolve()), f'{context.name}: path outside output: {ref}'
    assert target.is_file(), f'{context.name}: missing asset or route: {ref}'
    return target


def check_metadata(name, page):
    assert 'Kevin Dsouza' in page.title, f'{name}: title missing name'
    assert page.meta.get('description'), f'{name}: missing description'
    assert page.meta.get('og:title') and page.meta.get('og:description'), f'{name}: incomplete Open Graph text'
    expected_url = SITE + CANONICAL_PATHS.get(name, '/404.html')
    assert page.meta.get('og:url') == expected_url, f'{name}: incorrect Open Graph URL'
    assert page.meta.get('twitter:card') == 'summary_large_image', f'{name}: missing large-image card'
    assert page.meta.get('og:image:alt') == page.meta.get('twitter:image:alt'), f'{name}: inconsistent image text'
    assert page.meta.get('og:image:alt'), f'{name}: missing image text'
    image = page.meta['og:image']
    assert image.startswith(SITE + '/assets/') and image == page.meta.get('twitter:image'), f'{name}: invalid social image URL'
    header = local_target(image, page.path).read_bytes()[:24]
    assert header[:8] == b'\x89PNG\r\n\x1a\n', f'{name}: expected PNG social image'
    assert unpack('>II', header[16:24]) == (int(page.meta['og:image:width']), int(page.meta['og:image:height'])), f'{name}: incorrect image dimensions'

    if name == '404.html':
        assert not page.canonical and 'noindex' in page.meta.get('robots', ''), f'{name}: error page must be noindex'
        assert not page.schema, f'{name}: unexpected structured data'
        return

    assert page.canonical == [expected_url], f'{name}: incorrect canonical URL'
    assert 'noindex' not in page.meta.get('robots', ''), f'{name}: page must be crawlable'
    if name == 'background.html':
        assert not page.schema, f'{name}: structured data belongs on the canonical page'
        return

    assert len(page.schema) == 1, f'{name}: expected one schema graph'
    schema = page.schema[0]
    assert schema['@context'] == 'https://schema.org', f'{name}: invalid schema context'
    graph = {entry['@type']: entry for entry in schema['@graph']}
    if name == 'index.html':
        assert {'Person', 'ProfilePage', 'WebSite'} <= graph.keys(), f'{name}: missing profile schema'
        assert graph['Person']['name'] == 'Kevin Dsouza', f'{name}: incorrect Person name'
        assert graph['ProfilePage']['mainEntity']['@id'] == graph['Person']['@id'], f'{name}: missing profile subject'
    else:
        breadcrumbs = graph['BreadcrumbList']['itemListElement']
        assert [item['item'] for item in breadcrumbs] == [SITE + '/', expected_url], f'{name}: incorrect breadcrumbs'
    if name == 'blogs.html':
        reports = [entry for entry in schema['@graph'] if entry['@type'] == 'Report']
        report_ids = {report['@id'] for report in reports}
        assert len(reports) == len(report_ids) == 3, f'{name}: missing report metadata'
        assert report_ids == {part['@id'] for part in graph['CollectionPage']['hasPart']}, f'{name}: invalid report references'
        for report in reports:
            pdf = local_target(report['url'], page.path)
            assert report['url'] == report['@id'] and pdf.suffix == '.pdf' and report.get('headline'), f'{name}: invalid report document'
            assert any(author['name'] == 'Kevin Dsouza' for author in report['author']), f'{name}: missing report credit'
            relative_url = urlsplit(report['url']).path.lstrip('/')
            assert ('a', relative_url) in page.refs, f'{name}: structured report missing from visible links'


pages = {path.name: Page(path) for path in ROOT.glob('*.html')}
assert pages.keys() == CANONICAL_PATHS.keys() | {'404.html'}, 'Missing or unexpected generated HTML routes'
assert len({page.title for page in pages.values()}) == len(pages), 'Duplicate page titles'
assert len({page.meta.get('description') for page in pages.values()}) == len(pages), 'Duplicate descriptions'

checked = 0
for name, page in pages.items():
    assert page.path.read_bytes() == (REPO / name).read_bytes(), f'{name}: root and dist differ'
    assert page.headings == page.main == 1, f'{name}: expected one h1 and one main landmark'
    assert page.current_nav == int(name != '404.html'), f'{name}: incorrect current navigation'
    assert page.id_refs <= page.ids, f'{name}: missing label or control targets {page.id_refs - page.ids}'
    check_metadata(name, page)
    for tag, ref in page.refs:
        parsed = urlsplit(ref)
        if parsed.scheme or parsed.netloc:
            assert parsed.scheme in ('https', 'mailto'), f'{name}: unsafe URL {ref}'
            if parsed.netloc != urlsplit(SITE).netloc:
                assert tag == 'a', f'{name}: external asset request {ref}'
                continue
        target = local_target(ref, page.path)
        if parsed.fragment and target.suffix == '.html':
            assert unquote(parsed.fragment) in pages[target.name].ids, f'{name}: missing anchor: {ref}'
        checked += 1

    if name in ('experience.html', 'background.html'):
        assert tuple(tab['data-role'] for tab in page.tabs) == ROLE_IDS, f'{name}: missing experience roles'
        assert len(page.panels) == len(ROLE_IDS), f'{name}: missing experience panels'
        for tab, panel in zip(page.tabs, page.panels):
            role = tab['data-role']
            assert tab['id'] == f'tab-{role}' and panel['id'] == f'panel-{role}', f'{name}: missing career ids'
            assert tab['href'] == f'#panel-{role}' and role in page.ids, f'{name}: career link target mismatch'

assert PROJECT_IDS <= pages['projects.html'].ids, 'Missing project deep links'
assert 'skills' in pages['about.html'].ids, 'Missing skills deep link'

stylesheet = ROOT / 'assets/css/site.css'
for ref in re.findall(r'url\([\'\"]?([^\)\'\"]+)', stylesheet.read_text(encoding='utf-8')):
    assert not urlsplit(ref).scheme and not urlsplit(ref).netloc, f'External CSS asset: {ref}'
    local_target(ref, stylesheet)

sitemap = ROOT / 'sitemap.xml'
urls = [node.text for node in ElementTree.parse(sitemap).findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
assert sorted(urls) == sorted(page.canonical[0] for name, page in pages.items() if name not in ('404.html', 'background.html')), 'Sitemap must list exactly the indexable canonical URLs'
assert f'Sitemap: {SITE}/sitemap.xml' in (ROOT / 'robots.txt').read_text(encoding='utf-8'), 'Missing sitemap discovery in robots.txt'
for name in ('sitemap.xml', 'robots.txt'):
    assert (ROOT / name).read_bytes() == (REPO / name).read_bytes(), f'{name}: root and dist differ'
assert not list(ROOT.rglob(NOTES)), 'Internal notes leaked into generated output'
assert NOTES in (REPO / '_config.yml').read_text(encoding='utf-8'), 'Internal notes must be excluded from Jekyll'

print(f'PASS: {len(pages)} pages, {checked} local links and assets, document landmarks, anchors, and 6 career panels.')
print('PASS: unique metadata, canonicals, schema graphs, social image, sitemap, robots, and deployment parity.')
