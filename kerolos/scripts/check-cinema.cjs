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
const TITLES = ['cine-hero-title', 'cine-vf-title', 'cine-strip-title', 'cine-aperture-title', 'cine-selected-title', 'cine-closing-title'];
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
  // Viewfinder: hunt, lock, open up, expose — and re-arm on the way back up.
  const vfState = () => ({
    ap: document.querySelector('[data-cine-aperture]').textContent,
    frame: document.querySelector('[data-cine-exposure]').textContent,
    state: document.querySelector('[data-cine-state]').textContent,
    sharp: document.querySelector('[data-cine-focusbox]').classList.contains('is-sharp'),
    top: document.querySelector('[data-cine-focusbox]').style.top,
    active: [...document.querySelectorAll('.cine-af-point')].findIndex(n => n.classList.contains('is-active')),
    farOpacity: Number(getComputedStyle(document.querySelector('[data-cine-far]')).opacity),
    farBlur: getComputedStyle(document.querySelector('[data-cine-far]')).filter,
    blackout: Number(getComputedStyle(document.querySelector('[data-cine-blackout]')).opacity)
  });
  const atVf = async (fraction, source) => {
    await page.evaluate(f => {
      const trigger = window.ScrollTrigger.getAll().find(t => t.pin && t.trigger.hasAttribute('data-cinema-vf'));
      window.scrollTo(0, trigger.start + (trigger.end - trigger.start) * f);
    }, fraction);
    await page.waitForTimeout(1200);
    return page.evaluate(new Function('return (' + source + ')()'));
  };
  const source = vfState.toString();
  const hunting = await atVf(0.15, source);
  const hunting2 = await atVf(0.30, source);
  check('viewfinder: hunts with the lens stopped down', !hunting.sharp && hunting.ap === 'f/16' && hunting.farOpacity === 0, JSON.stringify(hunting));
  check('viewfinder: the focus point moves while hunting', hunting2.active !== hunting.active, `${hunting.active} -> ${hunting2.active}`);
  const locked = await atVf(0.52, source);
  check('viewfinder: locks on the couple', locked.sharp && locked.top === '80%' && locked.active === 7, JSON.stringify(locked));
  const opened = await atVf(0.80, source);
  check('viewfinder: the lens opens and the far field goes soft',
    opened.ap !== 'f/16' && opened.farOpacity === 1 && /blur\([1-9]/.test(opened.farBlur), `${opened.ap} ${opened.farBlur}`);
  const exposedFrame = await atVf(0.99, source);
  check('viewfinder: the frame is exposed and the mirror returns',
    exposedFrame.frame === '024' && /Exponerad/.test(exposedFrame.state) && exposedFrame.blackout === 0, JSON.stringify(exposedFrame));
  const rearmed = await atVf(0.60, source);
  check('viewfinder: scrolling back re-arms the shutter',
    rearmed.frame === '023' && !/Exponerad/.test(rearmed.state), JSON.stringify(rearmed));
  check('viewfinder: and it fires again', (await atVf(0.99, source)).frame === '024');

  // Selected works: a crescendo of frames on one axis, bleeding off both edges.
  await page.evaluate(() => document.querySelector('[data-cinema-selected]').scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(1400);
  const arc = await page.evaluate(() => {
    const frames = [...document.querySelectorAll('.cine-arc figure')];
    const boxes = frames.map(f => f.getBoundingClientRect());
    return {
      count: frames.length,
      heights: boxes.map(b => Math.round(b.height)),
      axes: boxes.map(b => Math.round(b.top + b.height / 2)),
      left: Math.round(boxes[0].left),
      right: Math.round(boxes[boxes.length - 1].right),
      width: document.documentElement.clientWidth,
      settled: frames.every(f => Number(getComputedStyle(f).opacity) === 1)
    };
  });
  const middle = (arc.count - 1) / 2;
  const rises = arc.heights.every((h, i) => i >= middle || h < arc.heights[i + 1]);
  const mirrors = arc.heights.every((h, i) => h === arc.heights[arc.count - 1 - i]);
  check('selected works: seven frames', arc.count === 7, String(arc.count));
  check('selected works: heights crescendo to the middle', rises, arc.heights.join(' / '));
  check('selected works: the crescendo is symmetric', mirrors);
  check('selected works: frames share one axis', new Set(arc.axes).size === 1, arc.axes.join(','));
  check('selected works: outer frames bleed off both edges', arc.left < 0 && arc.right > arc.width,
    `left=${arc.left} right=${arc.right} vw=${arc.width}`);
  check('selected works: frames settle fully opaque', arc.settled);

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
  const still = await page.evaluate(() => ({
    far: getComputedStyle(document.querySelector('[data-cine-far]')).display,
    sharp: document.querySelector('[data-cine-focusbox]').classList.contains('is-sharp'),
    readout: [...document.querySelectorAll('.cine-readout b')].map(n => n.textContent).join(' ')
  }));
  check('reduced: one frame, locked and framed', still.far === 'none' && still.sharp && still.readout === '1/500 f/1.8 200 023',
    JSON.stringify(still));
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
  const vfNarrow = await page.evaluate(() => {
    const readout = document.querySelector('.cine-readout').getBoundingClientRect();
    const points = [...document.querySelectorAll('.cine-af-point')].filter(n => getComputedStyle(n).display !== 'none').length;
    return { fits: readout.width <= innerWidth, points, width: Math.round(readout.width) };
  });
  check('mobile: the readout fits the frame', vfNarrow.fits, vfNarrow.width + 'px');
  check('mobile: a single column of focus points', vfNarrow.points === 3, String(vfNarrow.points));
  const narrow = await page.evaluate(() => {
    const row = document.querySelector('.cine-arc');
    const heights = [...row.querySelectorAll('figure')].map(f => Math.round(f.getBoundingClientRect().height));
    return { uniform: new Set(heights).size === 1, height: heights[0], scrolls: row.scrollWidth > row.clientWidth };
  });
  check('mobile: one uniform height in a scroller', narrow.uniform && narrow.scrolls, String(narrow.height));
  check('mobile: no errors', small.length === 0, small.slice(0, 2).join(' | '));
  await context.close();

  await browser.close();
  console.log(failures ? `\n${failures} failing` : '\nCamera sequence: all checks pass');
  process.exit(failures ? 1 : 0);
})();
