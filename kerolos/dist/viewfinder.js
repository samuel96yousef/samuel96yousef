/* Focus pull, aperture iris and pointer drift.
   Motion inspired by a supplied reference portfolio, rebuilt for this site's
   quieter cadence: no viewfinder chrome, no loader, no page progress meter.

   State comes from the html.reduced-motion class that app.js keeps current,
   and from its kerolos:motion event, so this file works whatever order the
   deferred scripts run in and follows the footer motion toggle both ways. */
(() => {
  const gsap = window.gsap;
  if (!gsap) return;
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const root = document.documentElement;
  const fine = window.matchMedia('(pointer: fine)');
  // Heavy blur is skipped on a metered connection, as the material effects are.
  const saveData = Boolean(navigator.connection?.saveData);
  let context = null;
  const cleanup = [];

  function teardown() {
    cleanup.splice(0).forEach(fn => fn());
    context?.revert();
    context = null;
  }

  // A frame already on screen at setup has no entrance left to wait for: the
  // hero and the portrait are both above the fold, so a scroll trigger there
  // would arm and never fire. Play those at once, trigger the rest.
  function onceInView(element, play) {
    const box = element.getBoundingClientRect();
    if (box.top < window.innerHeight * .88 && box.bottom > 0) { play(); return; }
    window.ScrollTrigger.create({ trigger: element, start: 'top 88%', once: true, onEnter: play });
  }

  function focusPull(frame) {
    // A frame arrives a touch soft and resolves, the way a lens settles before
    // the shutter. Filter only: the scroll scale on the photograph is app.js's.
    const image = frame.querySelector('img');
    if (!image) return;
    if (saveData) { frame.classList.add('is-sharp'); return; }
    const depth = frame.dataset.focusPull === 'deep' ? 14 : 9;
    gsap.set(image, { filter: `blur(${depth}px)` });
    onceInView(frame, () => gsap.to(image, {
      filter: 'blur(0px)', duration: 1.6, ease: 'power3.out',
      onComplete: () => { frame.classList.add('is-sharp'); gsap.set(image, { clearProps: 'filter' }); }
    }));
  }

  function iris(frame) {
    // The aperture opens once, on arrival. At full radius the circle clears the
    // corners and the frame's own rounding takes over again.
    gsap.set(frame, { clipPath: 'circle(0% at 50% 50%)' });
    onceInView(frame, () => gsap.to(frame, {
      clipPath: 'circle(100% at 50% 50%)', duration: 1.5, ease: 'power2.out'
    }));
  }

  function drift(frame) {
    // Parallax that answers the pointer, not the scroll. Small enough to read
    // as depth rather than as a moving picture.
    const xTo = gsap.quickTo(frame, 'x', { duration: 1.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(frame, 'y', { duration: 1.4, ease: 'power3.out' });
    const reset = () => { xTo(0); yTo(0); };
    const move = event => {
      if (event.pointerType === 'touch' || document.hidden || document.querySelector('dialog[open]')) return;
      xTo((event.clientX / window.innerWidth - .5) * -18);
      yTo((event.clientY / window.innerHeight - .5) * -12);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('visibilitychange', reset);
    document.addEventListener('kerolos:dialog-change', reset);
    cleanup.push(() => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', reset);
      document.removeEventListener('kerolos:dialog-change', reset);
      xTo.tween.kill(); yTo.tween.kill();
      gsap.set(frame, { clearProps: 'transform' });
    });
  }

  function setup() {
    teardown();
    if (root.classList.contains('reduced-motion') || !window.ScrollTrigger) return;
    gsap.registerPlugin(window.ScrollTrigger);
    context = gsap.context(() => {
      $$('[data-focus-pull]').forEach(focusPull);
      $$('[data-iris]').forEach(iris);
      if (fine.matches) $$('[data-pointer-drift]').forEach(drift);
    });
  }

  document.addEventListener('kerolos:motion', setup);
  fine.addEventListener('change', setup);
  setup();
})();
