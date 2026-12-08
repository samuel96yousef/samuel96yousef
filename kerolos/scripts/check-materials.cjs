const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const settle = () => new Promise(resolve => setImmediate(resolve));

async function run() {
  const { watchMaterial } = await import('../effects/src/lifecycle.js');
  const { createGlass } = await import('../effects/src/glass.js');
  const { createLiquidLogo } = await import('../effects/src/liquid-logo.js');
  const dom = new JSDOM('<a id="cta" href="#kontakt">Planera er dag</a><div class="hero-photo"><img></div><span class="footer-logo"><span class="footer-logo-copy">kerolos</span></span><div id="mobile-menu" hidden></div><dialog></dialog>', { pretendToBeVisual: true });
  const w = dom.window, d = w.document;
  Object.assign(global, { window: w, document: d, MutationObserver: w.MutationObserver });
  Object.defineProperty(global, 'navigator', { configurable: true, value: w.navigator });
  Object.defineProperty(w.navigator, 'connection', { value: { saveData: false } });
  let hidden = false;
  Object.defineProperty(d, 'hidden', { get: () => hidden });
  const mediaListeners = new Set();
  const media = { matches: false, addEventListener: (_, fn) => mediaListeners.add(fn), removeEventListener: (_, fn) => mediaListeners.delete(fn) };
  w.matchMedia = () => media;
  const observers = [];
  global.IntersectionObserver = class {
    constructor(callback) { this.callback = callback; observers.push(this); }
    observe(element) { this.element = element; }
    disconnect() { this.disconnected = true; }
    enter(visible) { this.callback([{ target: this.element, isIntersecting: visible, intersectionRatio: visible ? 1 : 0 }]); }
  };
  const cta = d.getElementById('cta');
  const instances = [];
  function makeRenderer() {
    const renderer = { active: false, disposed: false,
      start() { assert(!this.disposed); this.active = true; },
      stop() { this.active = false; },
      dispose() { this.active = false; this.disposed = true; }
    };
    instances.push(renderer); return renderer;
  }
  const controller = watchMaterial(cta, async () => makeRenderer());
  await settle(); assert.equal(instances.length, 0, 'Offscreen materials do not allocate resources');
  observers[0].enter(true); await settle();
  assert(instances[0].active);
  observers[0].enter(false); await settle();
  assert(!instances[0].active && !instances[0].disposed, 'Leaving the viewport pauses the same renderer');
  observers[0].enter(true); await settle();
  assert(instances[0].active && instances.length === 1);
  hidden = true; d.dispatchEvent(new w.Event('visibilitychange')); await settle();
  assert(!instances[0].active, 'Hidden tabs stop drawing');
  hidden = false; d.dispatchEvent(new w.Event('visibilitychange')); await settle();
  assert(instances[0].active);
  d.querySelector('dialog').setAttribute('open', ''); await settle();
  assert(!instances[0].active, 'The calendar and lightbox pause decorative renderers');
  d.querySelector('dialog').removeAttribute('open'); await settle();
  d.getElementById('mobile-menu').hidden = false; await settle();
  assert(!instances[0].active, 'The mobile navigation pauses decorative renderers');
  d.getElementById('mobile-menu').hidden = true; await settle();
  assert(instances[0].active);
  d.documentElement.classList.add('reduced-motion');
  d.dispatchEvent(new w.Event('kerolos:motion')); await settle();
  assert(instances[0].disposed, 'The site motion control releases GPU resources');
  d.documentElement.classList.remove('reduced-motion');
  d.dispatchEvent(new w.Event('kerolos:motion')); await settle();
  assert(instances[1].active && instances.length === 2, 'Re-enabling creates a fresh renderer');
  media.matches = true; mediaListeners.forEach(fn => fn()); await settle();
  assert(instances[1].disposed, 'OS motion preferences are respected');
  controller.destroy(); assert(observers[0].disconnected && mediaListeners.size === 0);

  media.matches = false;
  w.navigator.connection.saveData = true;
  const saved = watchMaterial(cta, async () => makeRenderer());
  observers.at(-1).enter(true); await settle();
  assert.equal(instances.length, 2, 'Data saver avoids downloading the deferred material');
  saved.destroy(); w.navigator.connection.saveData = false;

  let finish;
  const pending = watchMaterial(cta, () => new Promise(resolve => { finish = resolve; }));
  observers.at(-1).enter(true); await settle();
  d.documentElement.classList.add('reduced-motion'); d.dispatchEvent(new w.Event('kerolos:motion'));
  const late = makeRenderer(); finish(late); await settle();
  assert(late.disposed && !late.active, 'Late downloads cannot re-enable motion');
  pending.destroy(); d.documentElement.classList.remove('reduced-motion');

  let finishDestroyed;
  const abandoned = watchMaterial(cta, () => new Promise(resolve => { finishDestroyed = resolve; }));
  observers.at(-1).enter(true); await settle(); abandoned.destroy();
  const stale = makeRenderer(); finishDestroyed(stale); await settle();
  assert(stale.disposed && !stale.active, 'Navigation during creation releases the stale renderer');

  // Exercise the real material factories with WebGL unavailable, not a mock failure.
  w.HTMLCanvasElement.prototype.getContext = () => null;
  d.querySelector('img').decode = () => Promise.resolve();
  Object.defineProperty(d, 'fonts', { value: { ready: Promise.resolve() } });
  const unavailable = watchMaterial(cta, () => createGlass(cta));
  observers.at(-1).enter(true); await settle();
  assert.equal(cta.dataset.materialState, 'unavailable');
  assert.equal(cta.getAttribute('href'), '#kontakt');
  assert.equal(cta.textContent, 'Planera er dag');
  assert.equal(cta.querySelector('canvas'), null, 'Unavailable WebGL retains the functional CSS button');
  await assert.rejects(createLiquidLogo(d.querySelector('.footer-logo')), /WebGL unavailable/);
  assert.equal(d.querySelector('.footer-logo-copy').textContent, 'kerolos');
  assert(!d.querySelector('.footer-logo').classList.contains('is-metal-ready'), 'The ordinary wordmark remains visible');
  unavailable.destroy(); dom.window.close();
  console.log('PASS: material visibility, overlay/tab pauses, reduced motion, data saver, asynchronous cleanup and usable WebGL fallbacks.');
}
run().catch(error => { console.error(error); process.exitCode = 1; });
