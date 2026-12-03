/* Camera sequence checks. Needs a real browser, so it is not part of
   `npm test`, which stays dependency-light.

     python -m http.server 8080 --directory dist &
     node scripts/check-cinema.cjs [baseURL]

   Requires Playwright and a Chromium build on the machine running it. */
const { chromium, devices } = require('playwright');

const base = (process.argv[2] || 'http://localhost:8080').replace(/\/$/, '');
const page_url = base + '/upplevelse/';
let failures = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
};
const TITLES = ['cine-hero-title', 'cine-vf-title', 'cine-strip-title', 'cine-aperture-title', 'cine-closing-title'];
const visibility = ids => ids.map(id => {
  const el = document.getElementById(id);
  if (!el) return id + ':missing';
  const box = el.getBoundingClientRect();
  const style = getComputedStyle(el);
  const seen = box.width > 0 && box.height > 0 && style.visibility !== 'hidden' && Number(style.opacity) > 0;
  return seen ? null : id + ':hidden';
}).filter(Boolean);

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });

  // The opening assembles, counts to 100, then hands the page over.
  let context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  let page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto(page_url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(900);
  const opening = await page.evaluate(() => ({
    counter: Number(document.querySelector('[data-cine-count]').textContent),
    locked: document.documentElement.style.overflow,
    overlay: getComputedStyle(document.querySelector('[data-cinema-hero]')).position
  }));
  check('opening counts up while the camera assembles', opening.counter > 0 && opening.counter < 100, opening.counter + '%');
  check('opening holds the page still', opening.locked === 'hidden' && opening.overlay === 'fixed');
  await page.waitForTimeout(5200);
  const after = await page.evaluate(() => ({
    hero: !!document.querySelector('[data-cinema-hero]'),
    flash: !!document.querySelector('[data-cine-flash]'),
    locked: document.documentElement.style.overflow
  }));
  check('shutter hands over: camera and flash are gone, scroll released',
    !after.hero && !after.flash && !after.locked);

  // Scrolling drives the readouts, the strip and the iris.
  let sharp = false, leaned = false, travelled = false, irisOpened = false;
  for (let step = 0; step < 90; step++) {
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(55);
    const state = await page.evaluate(() => {
      const box = document.querySelector('[data-cine-focusbox]');
      const film = document.querySelector('[data-cine-film]');
      const iris = document.querySelector('[data-cine-iris]');
      const matrix = film ? new DOMMatrixReadOnly(getComputedStyle(film).transform) : null;
      const radius = iris ? (getComputedStyle(iris).clipPath.match(/circle\(([\d.]+)%/) || [])[1] : null;
      return {
        sharp: box ? box.classList.contains('is-sharp') : false,
        skew: matrix ? Math.abs(matrix.c) : 0,
        x: matrix ? matrix.e : 0,
        radius: radius === undefined ? null : Number(radius)
      };
    });
    if (state.sharp) sharp = true;
    if (state.skew > 0.004) leaned = true;
    if (state.x < -200) travelled = true;
    if (state.radius !== null && state.radius > 99) irisOpened = true;
  }
  check('focus box reports a sharp frame', sharp);
  check('contact sheet travels sideways', travelled);
  check('contact sheet leans with scroll speed', leaned);
  check('iris opens to the full frame', irisOpened);
  const counters = await page.evaluate(() => [...document.querySelectorAll('[data-cine-counter]')]
    .map(node => node.textContent === node.dataset.cineCounter));
  check('counters settle on their figures', counters.every(Boolean));
  check('no console errors', errors.length === 0, errors.slice(0, 2).join(' | '));
  await context.close();

  // Less motion: five plain sections, nothing withheld.
  context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  page = await context.newPage();
  await page.goto(page_url, { waitUntil: 'load' });
  await page.waitForTimeout(1600);
  const quiet = await page.evaluate(([ids, source]) => {
    const hidden = new Function('ids', 'return (' + source + ')(ids)')(ids);
    const hero = document.querySelector('[data-cinema-hero]');
    return {
      hidden,
      overlay: hero ? getComputedStyle(hero).position : 'missing',
      locked: document.documentElement.style.overflow,
      iris: getComputedStyle(document.querySelector('[data-cine-iris]')).clipPath,
      counters: [...document.querySelectorAll('[data-cine-counter]')].map(n => n.textContent === n.dataset.cineCounter)
    };
  }, [TITLES, visibility.toString()]);
  check('reduced: every section is visible', quiet.hidden.length === 0, quiet.hidden.join(', '));
  check('reduced: no overlay and no scroll lock', quiet.overlay === 'relative' && !quiet.locked, quiet.overlay);
  check('reduced: iris is not clipped', quiet.iris === 'none', quiet.iris);
  check('reduced: counters show their figures', quiet.counters.every(Boolean));
  await context.close();

  // Mobile: the sequence must not widen the page.
  context = await browser.newContext({ ...devices['iPhone 13'] });
  page = await context.newPage();
  const small = [];
  page.on('pageerror', error => small.push(error.message));
  await page.goto(page_url, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(6500);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check('mobile: no horizontal overflow', overflow === 0, overflow + 'px');
  check('mobile: no errors', small.length === 0, small.slice(0, 2).join(' | '));
  await context.close();

  await browser.close();
  console.log(failures ? `\n${failures} failing` : '\nCamera sequence: all checks pass');
  process.exit(failures ? 1 : 0);
})();
