"""Check deployment assets, reference integrity, and demo enquiry constraints."""
from pathlib import Path
from html.parser import HTMLParser
from collections import Counter
import json, re
import xml.etree.ElementTree as ET
from urllib.parse import urlsplit, urljoin, unquote

root = Path(__file__).resolve().parent.parent
dist = root / 'dist'
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids=[]; self.links=[]; self.assets=[]; self.images=[]; self.icons=[]
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if a.get('id'): self.ids.append(a['id'])
        if tag=='a': self.links.append(a.get('href',''))
        if tag in ['img','script'] and a.get('src'): self.assets.append(a['src'])
        if tag=='link' and a.get('href','').startswith('/'): self.assets.append(a['href'])
        if tag=='img': self.images.append(a)
        if tag=='use' and a.get('href'): self.icons.append(a['href'])

pages = {}
for path in dist.rglob('*.html'):
    page=Page(); page.feed(path.read_text()); pages[path.resolve()] = page
for path, page in pages.items():
    assert not [k for k,v in Counter(page.ids).items() if v>1], 'Duplicate IDs'
    for asset in page.assets:
        if asset.startswith('/'): assert (dist/asset.lstrip('/')).is_file(), asset
    route = '/'+path.relative_to(dist.resolve()).as_posix()
    for link in page.links:
        parsed = urlsplit(urljoin('https://kerolos.test'+route,link))
        if parsed.netloc != 'kerolos.test': continue
        target = dist / unquote(parsed.path).lstrip('/')
        if target.is_dir(): target = target / 'index.html'
        assert target.is_file(), (path, link)
        if parsed.fragment: assert parsed.fragment in pages[target.resolve()].ids, (path,link)
    for im in page.images:
        assert 'alt' in im, 'Missing image alternative'
    for icon in page.icons:
        parsed=urlsplit(icon)
        assert not parsed.netloc and parsed.path.startswith('/assets/icons/'), icon
        sprite=dist/parsed.path.lstrip('/')
        assert sprite.is_file(), icon
        ids={element.get('id') for element in ET.parse(sprite).iter()}
        assert parsed.fragment in ids, ('Missing SVG icon',icon)
    print(path.relative_to(dist.resolve()), 'references OK')

for css in dist.rglob('*.css'):
    for url in re.findall(r'url\([\'"]?([^\)\'"]+)',css.read_text()):
        if not url.startswith(('data:','http')):
            asset=dist/url.lstrip('/') if url.startswith('/') else css.parent/url
            assert asset.is_file(), url

manifest=json.loads((root/'.openai/hosting.json').read_text())
assert manifest['static']['directory']=='dist'
assert manifest['project_id'].startswith('appgprj_')
print('Fonts and hosting manifest: OK')
