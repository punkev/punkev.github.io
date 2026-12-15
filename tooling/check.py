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
    'scanner-research.html': '/scanner-research.html',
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
        self.last_level = 0
        self.visible_text = []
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

        if re.fullmatch('h[1-6]', tag):
            level = int(tag[1])
            assert level <= self.last_level + 1, f'{filename}: skipped heading level at {tag}'
            self.last_level = level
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
        if not self.in_schema and not self.in_title:
            self.visible_text.append(data.strip())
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
    assert graph['Person']['name'] == 'Kevin Dsouza' and graph['Person']['url'] == SITE + '/'
    person_id = SITE + '/#kevin-dsouza'
    assert graph['Person']['@id'] == graph['WebSite']['publisher']['@id'] == person_id
    assert graph['WebSite']['url'] == SITE + '/'
    entity = schema['@graph'][0]
    assert entity['url'] == expected_url and entity['isPartOf']['@id'] == graph['WebSite']['@id']
    assert page.title == page.meta['og:title'] == page.meta['twitter:title'] == entity['name']
    assert page.meta['description'] == page.meta['og:description'] == page.meta['twitter:description'] == entity['description']
    if name in ('index.html', 'about.html'):
        assert entity['@type'] == ('ProfilePage' if name == 'index.html' else 'AboutPage')
        assert entity['mainEntity']['@id'] == person_id
        person = graph['Person']
        for profile in person['sameAs']:
            assert ('a', profile) in page.refs, f'{name}: profile missing from HTML'
        badges = [c for c in person['hasCredential'] if c['credentialCategory'] == 'Certification']
        assert len(badges) == 3 and {c['alternateName'] for c in badges} == {'GAIPS', 'GWAPT', 'GWEB'}
        for badge in badges:
            assert badge['@type'] == 'EducationalOccupationalCredential'
            assert ('a', badge['url']) in page.refs and badge['alternateName'] in page.visible_text
            assert badge['url'].startswith('https://www.credly.com/badges/')
        if name == 'about.html':
            assert len(person['alumniOf']) == 2
            assert all(c['name'] in page.visible_text for c in person['hasCredential'])
    if name != 'index.html':
        breadcrumbs = graph['BreadcrumbList']['itemListElement']
        trail = [SITE + '/'] + ([SITE + '/blogs.html'] if name == 'scanner-research.html' else []) + [expected_url]
        assert [item['item'] for item in breadcrumbs] == trail, f'{name}: incorrect breadcrumbs'
        assert [item['position'] for item in breadcrumbs] == list(range(1, len(trail) + 1))
    if name == 'projects.html':
        entries = entity['mainEntity']['itemListElement']
        assert {item['url'] for item in entries} == {expected_url + '#' + key for key in PROJECT_IDS}
    if name == 'scanner-research.html':
        article = graph['Article']
        assert article['headline'] in page.visible_text and article['author']['@id'] == person_id
        assert article['mainEntityOfPage']['@id'] == entity['@id']
        assert article['@id'] == entity['mainEntity']['@id'] == expected_url + '#article'
        assert article['isBasedOn']['@type'] == 'Report'
        assert ('a', urlsplit(article['isBasedOn']['url']).path.lstrip('/')) in page.refs
    if name == 'blogs.html':
        reports = [entry for entry in schema['@graph'] if entry['@type'] == 'Report']
        report_ids = {report['@id'] for report in reports}
        assert len(reports) == len(report_ids) == 3, f'{name}: missing report metadata'
        assert report_ids | {SITE + '/scanner-research.html#article'} == {part['@id'] for part in graph['CollectionPage']['hasPart']}, f'{name}: invalid report references'
        for report in reports:
            pdf = local_target(report['url'], page.path)
            assert report['url'] == report['@id'] and pdf.suffix == '.pdf' and report.get('headline'), f'{name}: invalid report document'
            assert any(author.get('@id') == person_id for author in report['author']), f'{name}: missing report credit'
            assert ', '.join(a['name'] for a in report['author']) in page.visible_text
            relative_url = urlsplit(report['url']).path.lstrip('/')
            assert ('a', relative_url) in page.refs, f'{name}: structured report missing from visible links'


verification = 'google6a3f517e961ec9d9.html'
assert (ROOT / verification).read_bytes() == (REPO / verification).read_bytes()
assert (ROOT / verification).read_text(encoding='utf8').strip() == f'google-site-verification: {verification}'
pages = {path.name: Page(path) for path in ROOT.glob('*.html') if path.name != verification}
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
        if tag == 'a':
            assert parsed.path not in ('index.html', '/index.html', 'background.html', '/background.html'), f'{name}: alias in navigation'
        target = local_target(ref, page.path)
        if parsed.fragment and target.suffix == '.html':
            assert unquote(parsed.fragment) in pages[target.name].ids, f'{name}: missing anchor: {ref}'
        checked += 1

    assert (('link', 'assets/css/career.css') in page.refs) == (name in ('experience.html', 'background.html'))
    if name in ('experience.html', 'background.html'):
        assert tuple(tab['data-role'] for tab in page.tabs) == ROLE_IDS, f'{name}: missing experience roles'
        assert len(page.panels) == len(ROLE_IDS), f'{name}: missing experience panels'
        for tab, panel in zip(page.tabs, page.panels):
            role = tab['data-role']
            assert tab['id'] == f'tab-{role}' and panel['id'] == f'panel-{role}', f'{name}: missing career ids'
            assert tab['href'] == f'#panel-{role}' and role in page.ids, f'{name}: career link target mismatch'

assert PROJECT_IDS <= pages['projects.html'].ids, 'Missing project deep links'
assert 'skills' in pages['about.html'].ids, 'Missing skills deep link'

for stylesheet in (ROOT / 'assets/css').glob('*.css'):
    for ref in re.findall(r'url\([\'\"]?([^\)\'\"]+)', stylesheet.read_text(encoding='utf-8')):
        assert not urlsplit(ref).scheme and not urlsplit(ref).netloc, f'External CSS asset: {ref}'
        local_target(ref, stylesheet)

sitemap = ROOT / 'sitemap.xml'
urls = [node.text for node in ElementTree.parse(sitemap).findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
assert sorted(urls) == sorted(page.canonical[0] for name, page in pages.items() if name not in ('404.html', 'background.html')), 'Sitemap must list exactly the indexable canonical URLs'
robots = (ROOT / 'robots.txt').read_text(encoding='utf-8')
assert f'Sitemap: {SITE}/sitemap.xml' in robots and 'User-agent: *' in robots and 'Allow: /' in robots
assert not re.search(r'^Disallow:\s*/', robots, re.M | re.I), 'Unexpected crawler restriction'

# Follow links in the initial HTML only. Sitemap entries alone cannot rescue an orphan.
found = set()
pending = ['index.html']
while pending:
    name = pending.pop()
    if name in found:
        continue
    found.add(name)
    for tag, ref in pages[name].refs:
        parsed = urlsplit(ref)
        if tag == 'a' and not parsed.scheme and parsed.path:
            target = local_target(ref, pages[name].path)
            if target.suffix == '.html':
                pending.append(target.name)
expected = {n for n in CANONICAL_PATHS if n != 'background.html'}
assert found == expected, f'Unexpected or orphaned pages: {found ^ expected}'
for name in ('sitemap.xml', 'robots.txt'):
    assert (ROOT / name).read_bytes() == (REPO / name).read_bytes(), f'{name}: root and dist differ'
config = (REPO / '_config.yml').read_text(encoding='utf-8')
for internal in (NOTES, 'SEO_AUDIT_REPORT.md', 'SEO_KEYWORD_STRATEGY.md', 'SEO_GROWTH_ROADMAP.md'):
    assert not list(ROOT.rglob(internal)), f'{internal} leaked into generated output'
    assert internal in config, f'{internal} must be excluded from Jekyll'

print(f'PASS: {len(found)} canonical pages reachable from home, verified credential links, authors, and heading hierarchy.')
print(f'PASS: {len(pages)} pages, {checked} local links and assets, document landmarks, anchors, and 6 career panels.')
print('PASS: unique metadata, canonicals, schema graphs, social image, sitemap, robots, and deployment parity.')
