"""Build independent static pages from shared, reviewable HTML content."""
from pathlib import Path
from html import escape
import re

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'
BASE = 'https://kerolos-fotografi.samuel-96.chatgpt.site'

def read(path): return (ROOT / 'content' / path).read_text()

PAGES = {
    '': ('Kerolos — Bröllopsfotografi med känsla', 'Bröllopsfotografi av Kerolos. Upptäck bilderna och hitta ett upplägg för er dag.', ['hero', 'stories', 'intro', 'package-teaser', 'interlude'], ['gallery', 'stack', 'photo-trail'], ['lightbox']),
    'bilder': ('Bildbibliotek — Kerolos', 'Utforska dokumentära, editoriala och cinematiska referensbilder för Kerolos fotografi.', ['library', 'albums'], ['gallery'], ['lightbox']),
    'om': ('Om Kerolos — Bröllopsfotografi', 'Lär känna tanken bakom Kerolos bröllopsfotografi och vägen från första samtal till färdiga bilder.', ['about', 'journey', 'page-cta'], [], []),
    'paket': ('Bröllopspaket — Kerolos', 'Jämför exempelpaket för fyra, åtta eller tolv timmars bröllopsfotografering.', ['packages', 'faq'], ['packages'], []),
    'kontakt': ('Planera er bröllopsdag — Kerolos', 'Välj datum, paket och bildstil. Granska och ladda ned ett förfrågningsutkast.', ['contact'], ['inquiry', 'experience', 'calendar'], ['date-dialog', 'inquiry-dialog']),
    'integritet': ('Integritet — Kerolos', 'Information om formuläret, personuppgifter och den privata förhandsversionen.', ['privacy'], [], []),
    'kakor': ('Kakor och lokal lagring — Kerolos', 'Information om lokal lagring och den privata publiceringsplattformen.', ['cookies'], [], []),
    'upplevelse': ('Kameran — Kerolos', 'En filmisk genomgång: kameran monteras, skärpan landar och kontaktkartan rullar förbi.', ['cinema-hero', 'cinema-viewfinder', 'cinema-strip', 'cinema-aperture', 'cinema-selected', 'cinema-closing'], ['cinema'], []),
    'villkor': ('Om förhandsversionen och bokning — Kerolos', 'Vad förhandsversionen gör och vad som behöver bekräftas inför en riktig bokning.', ['terms'], [], []),
}

CSS = ['assets/fonts', 'vendor/lenis', 'style', 'gallery', 'refinements', 'annnimate', 'stack', 'packages', 'calendar', 'materials', 'pages', 'polish', 'landing', 'icons', 'depth', 'photo-trail', 'studio', 'viewfinder', 'cinema', 'effects/islands']
COMMON_JS = ['vendor/gsap.min', 'vendor/ScrollTrigger.min', 'vendor/SplitText.min', 'vendor/lenis.min', 'routes', 'app', 'annnimate', 'viewfinder']
ROUTES = {'bildbibliotek': '/bilder/', 'om': '/om/', 'paket': '/paket/', 'kontakt': '/kontakt/'}
PACKAGE_KEYS = {'Det lilla': 'det-lilla', 'Berättelsen': 'berattelsen', 'Allt': 'allt'}

def links(html, slug):
    # Package links work without JavaScript and carry only a nonpersonal choice.
    html = re.sub(r'<a href="#kontakt" data-package="([^"]+)"', lambda m: '<a href="/kontakt/?paket='+PACKAGE_KEYS[m.group(1)]+'" data-package="'+m.group(1)+'"', html)
    for old, route in ROUTES.items():
        target = '#'+old if slug == route.strip('/') else route
        html = html.replace('href="#'+old+'"', 'href="'+target+'"')
    return html

for slug, (title, description, sections, scripts, dialogs) in PAGES.items():
    route = '/'+slug+'/' if slug else '/'
    header = read('layout/header.html').replace('href="#toppen"', 'href="/"')
    for old, target in ROUTES.items():
        header = header.replace('href="#'+old+'"', 'href="'+target+'"'+(' aria-current="page"' if route == target else ''))
    header = header.replace('Ögonblick som känns. för alltid.', 'Bröllopsfotografi av Kerolos')
    footer = links(read('layout/footer.html'), slug)
    body = '\n'.join(links(read('sections/'+key+'.html'), slug) for key in sections)
    if slug in ['bilder', 'om', 'paket', 'kontakt']:
        title_id = {'bilder':'library-title','om':'about-title','paket':'packages-title','kontakt':'contact-title'}[slug]
        body = re.sub(r'<h2([^>]*id="'+title_id+r'"[^>]*)>(.*?)</h2>', r'<h1\1>\2</h1>', body, count=1, flags=re.S)
    files = COMMON_JS[:]
    if 'gallery' in scripts: files.insert(4, 'vendor/Flip.min')
    files.extend(scripts)
    styles = '\n'.join('  <link rel="stylesheet" href="/'+p+'.css">' for p in CSS)
    js = '\n'.join('  <script defer src="/'+p+'.js"></script>' for p in files)
    preload = '  <link rel="preload" as="image" href="/assets/horizon.jpg" fetchpriority="high">' if not slug else ''
    html = f'''<!doctype html>
<html lang="sv">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f5f5f7">
  <meta name="robots" content="noindex">
  <meta name="description" content="{escape(description, quote=True)}">
  <meta property="og:title" content="{escape(title, quote=True)}">
  <meta property="og:description" content="{escape(description, quote=True)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{BASE+route}">
  <meta property="og:image" content="{BASE}/assets/hero.jpg">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>{escape(title)}</title>
  <link rel="canonical" href="{BASE+route}">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
{preload}
{styles}
{js}
  <script type="module" src="/effects/materials.js"></script>
  <script type="module" src="/effects/islands.js"></script>
</head>
<body class="page-{slug or 'home'}">
  <a class="skip-link" href="#innehall">Hoppa till innehållet</a>
  {header}
  <main id="innehall">{body}</main>
  {footer}
  {''.join(read('dialogs/'+name+'.html') for name in dialogs)}
  {read('dialogs/info-dialog.html')}
</body>
</html>
'''
    target = DIST / slug / 'index.html' if slug else DIST / 'index.html'
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(html)
    print(route, 'built')
