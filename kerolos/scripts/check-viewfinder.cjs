/* Viewfinder motion checks. Needs a real browser, so it is not part of
   `npm test`, which stays dependency-light.

     python -m http.server 8080 --directory dist &
     node scripts/check-viewfinder.cjs [baseURL]

   Requires Playwright and a Chromium build on the machine running it. */
const { chromium } = require('playwright');

const base = process.argv[2] || 'http://localhost:8080';
let failures = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' \u2014 ' + detail : ''}`);
};
const style = (page, selector, property) =>
  page.evaluate(([s, p]) => getComputedStyle(document.querySelector(s))[p], [selector, property]);
const radius = text => parseFloat((text.match(/circle\(([\d.]+)%/) || [])[1] ?? NaN);

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });

  // Full motion: the hero resolves, and answers the pointer.
  let context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  let page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto(base + '/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(120);
  const soft = await style(page, '.cinema-photo img', 'filter');
  check('focus pull starts soft', /blur\((?!0px)/.test(soft), soft);
  await page.waitForTimeout(2600);
  const sharp = await style(page, '.cinema-photo img', 'filter');
  const flagged = await page.evaluate(() => document.querySelector('.cinema-photo').classList.contains('is-sharp'));
  check('focus pull resolves to sharp', (sharp === 'none' || /blur\(0px\)/.test(sharp)) && flagged, sharp + ', is-sharp=' + flagged);
  const before = await style(page, '.cinema-photo', 'transform');
  await page.mouse.move(120, 160);
  await page.waitForTimeout(900);
  const after = await style(page, '.cinema-photo', 'transform');
  check('pointer drift displaces the hero frame', before !== after, before + ' -> ' + after);
  check('hero frame has bleed, so no edge is exposed', parseFloat(await style(page, '.cinema-photo', 'top')) < 0);
  check('no console errors on the home page', errors.length === 0, errors.slice(0, 2).join(' | '));
  await context.close();

  // The iris opens from nothing to the full frame.
  context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  page = await context.newPage();
  await page.goto(base + '/om/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(90);
  const closed = await style(page, '.about-image', 'clipPath');
  await page.waitForTimeout(2200);
  const open = await style(page, '.about-image', 'clipPath');
  check('iris opens from a closed aperture to the full frame',
    radius(closed) < 40 && radius(open) > 99, closed + ' -> ' + open);
  await context.close();

  // Reduced motion leaves every frame as itself.
  context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  page = await context.newPage();
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  check('reduced motion: no blur', await style(page, '.cinema-photo img', 'filter') === 'none');
  check('reduced motion: no bleed offset', parseFloat(await style(page, '.cinema-photo', 'top')) === 0);
  await page.goto(base + '/om/', { waitUntil: 'load' });
  await page.waitForTimeout(1200);
  check('reduced motion: no iris clip', await style(page, '.about-image', 'clipPath') === 'none');
  await context.close();

  await browser.close();
  console.log(failures ? '\n' + failures + ' failing' : '\nViewfinder motion: all checks pass');
  process.exit(failures ? 1 : 0);
})();
