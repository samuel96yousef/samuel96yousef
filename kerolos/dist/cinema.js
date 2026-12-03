/* The camera sequence.

   Four scroll-driven scenes behind one opening animation: the camera assembles
   while a counter fills, the view dollies into the lens glass, and a shutter
   flash hands over to the viewfinder.

   State comes from the html.reduced-motion class that app.js keeps current and
   from its kerolos:motion event, so this follows the footer motion toggle both
   ways. Everything here is applied from JavaScript, so without it the page is
   simply its five sections, in order, fully visible. */
(() => {
  const hero = document.querySelector('[data-cinema-hero]');
  const gsap = window.gsap;
  if (!hero || !gsap) return;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const root = document.documentElement;
  const body = document.body;
  const fine = window.matchMedia('(pointer: fine)');
  const reduced = () => root.classList.contains('reduced-motion');

  const SHUTTER = ['1/30', '1/60', '1/125', '1/250', '1/500'];
  const APERTURE = ['f/16', 'f/11', 'f/8', 'f/5.6', 'f/4', 'f/2.8', 'f/1.8'];
  const ISO = ['3200', '1600', '800', '400', '200'];
  // The counter narrates the build rather than just counting.
  const STAGES = [[0, 'Monterar stommen'], [26, 'Fäster topplattan'], [46, 'Sätter ratten'],
                  [64, 'Monterar avtryckaren'], [80, 'Fäster objektivet'], [98, 'Klar']];

  let context = null;
  let introPlayed = false;
  const cleanup = [];

  const pick = (list, value) => list[Math.min(list.length - 1, Math.floor(value * list.length))];

  function teardown() {
    cleanup.splice(0).forEach(fn => fn());
    context?.revert();
    context = null;
    unlock();
  }

  /* ---- Opening: the camera assembles, then the shutter fires ------------ */

  function unlock() {
    body.classList.remove('js-cinema');
    root.style.overflow = '';
  }

  // The flash outlives the camera: it is moved to the body before the dolly, so
  // the overlay can be removed underneath it while the frame is still white.
  function handOver() {
    unlock();
    hero.remove();
    window.ScrollTrigger?.refresh(true);
  }

  function playIntro(done) {
    const parts = $$('.cine-part', hero);
    const counter = $('[data-cine-count]', hero);
    const label = $('[data-cine-stage-label]', hero);
    const bar = $('[data-cine-boot-bar]', hero);
    const progress = { value: 0 };
    // Each part arrives from its own direction and locks into place.
    const entries = [
      ['body', { x: -260, y: 90, rotation: -14 }],
      ['plate', { y: -200, rotation: 8 }],
      ['dial', { x: -150, y: -160, rotation: -120 }],
      ['shutter', { y: -170, rotation: 90 }],
      ['lens', { x: 320, y: 120, rotation: 150 }]
    ];

    const flash = $('[data-cine-flash]', hero);
    body.classList.add('js-cinema');
    root.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    body.appendChild(flash);
    gsap.set('#cine-tilt', { svgOrigin: '268 176' });

    const timeline = gsap.timeline({ onComplete: done });
    entries.forEach(([part, from], index) => {
      const node = parts.find(element => element.dataset.part === part);
      if (!node) return;
      gsap.set(node, { opacity: 0, transformOrigin: '50% 50%', ...from });
      timeline.to(node, { opacity: 1, duration: .3, ease: 'none' }, index * .26)
        .to(node, { x: 0, y: 0, rotation: 0, duration: 1.05, ease: 'back.out(1.5)' }, index * .26);
    });

    timeline
      .to(progress, {
        value: 100, duration: 1.9, ease: 'power1.inOut',
        onUpdate() {
          const value = Math.round(progress.value);
          counter.textContent = value;
          gsap.set(bar, { scaleX: value / 100 });
          const stage = STAGES.filter(([at]) => value >= at).pop();
          if (stage && label.textContent !== stage[1]) label.textContent = stage[1];
        }
      }, .1)
      .to('.cine-boot, .cine-hero-copy', { opacity: 1, duration: .7, ease: 'power2.out' }, .25)
      .from('.cine-hero-copy h1 .line > span', { yPercent: 112, duration: 1.2, ease: 'expo.out', stagger: .1 }, 1.25)
      // A beat to look at the finished camera, and to tilt it.
      .to('.cine-boot', { opacity: 0, duration: .5, ease: 'power1.in' }, 2.65)
      .to('.cine-hero-copy', { opacity: 0, y: -16, duration: .6, ease: 'power2.in' }, 2.75)
      // Dolly into the glass, then fire the shutter.
      .to('#cine-tilt', { scale: 16, duration: 1.35, ease: 'power3.in' }, 2.8)
      .to(flash, { opacity: 1, duration: .14, ease: 'power2.in' }, 4.0)
      .call(handOver, null, 4.16)
      .to(flash, { opacity: 0, duration: .8, ease: 'power2.out' }, 4.22)
      .call(() => flash.remove(), null, 5.05);

    const skip = $('[data-cine-skip]', hero);
    const onSkip = () => timeline.progress(1);
    skip.addEventListener('click', onSkip);

    // The camera answers the cursor while it is on screen.
    if (fine.matches) {
      const camera = $('.cine-camera', hero);
      const rx = gsap.quickTo(camera, 'rotationX', { duration: .9, ease: 'power3.out' });
      const ry = gsap.quickTo(camera, 'rotationY', { duration: .9, ease: 'power3.out' });
      const move = event => {
        rx((event.clientY / window.innerHeight - .5) * -9);
        ry((event.clientX / window.innerWidth - .5) * 13);
      };
      window.addEventListener('pointermove', move, { passive: true });
      cleanup.push(() => window.removeEventListener('pointermove', move));
    }
    return timeline;
  }

  /* ---- Scenes ----------------------------------------------------------- */

  function buildScenes() {
    const ScrollTrigger = window.ScrollTrigger;
    const narrow = window.innerWidth < 760;
    const scale = narrow ? .62 : 1;
    const pin = (trigger, length) => ({
      trigger, start: 'top top', end: '+=' + length, pin: true, pinSpacing: true,
      anticipatePin: 1, scrub: 1, invalidateOnRefresh: true
    });

    // Viewfinder: the photograph pulls into focus while the readouts move.
    const vf = $('[data-cinema-vf]');
    if (vf) {
      const state = $('[data-cine-state]', vf);
      const box = $('[data-cine-focusbox]', vf);
      const shutter = $('[data-cine-shutter]', vf);
      const aperture = $('[data-cine-aperture]', vf);
      const iso = $('[data-cine-iso]', vf);
      const focus = { value: 0 };
      gsap.fromTo($('.cine-hud', vf), { opacity: 0 }, {
        opacity: 1, ease: 'none',
        scrollTrigger: { trigger: vf, start: 'top 55%', end: 'top top', scrub: true }
      });
      gsap.timeline({ scrollTrigger: pin(vf, 2600 * scale) })
        .fromTo($('.cine-vf-photo img', vf),
          { scale: 1.2, filter: 'blur(16px)' },
          { scale: 1, filter: 'blur(0px)', duration: 3, ease: 'none' }, 0)
        .to(focus, {
          value: 1, duration: 3, ease: 'none',
          onUpdate() {
            shutter.textContent = pick(SHUTTER, focus.value);
            aperture.textContent = pick(APERTURE, focus.value);
            iso.textContent = pick(ISO, focus.value);
            const sharp = focus.value > .86;
            box.classList.toggle('is-sharp', sharp);
            state.classList.toggle('is-sharp', sharp);
            state.textContent = sharp ? '● I fokus' : 'Söker fokus';
          }
        }, 0)
        .fromTo($('.cine-vf-copy', vf), { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, 1.2)
        .to(box, { scale: .84, duration: .45, ease: 'back.out(3)' }, 2.6)
        .to(box, { scale: 1, duration: .45, ease: 'power2.out' }, 3.05);
    }

    // Contact sheet: the strip travels sideways and leans with the scroll.
    const strip = $('[data-cinema-strip]');
    const film = $('[data-cine-film]');
    if (strip && film) {
      const images = $$('.cine-frame img', film);
      const setX = images.map(image => gsap.quickSetter(image, 'x', 'px'));
      const lean = gsap.quickTo(film, 'skewX', { duration: .7, ease: 'power3.out' });
      const travel = () => Math.max(0, film.scrollWidth - window.innerWidth);
      // Each frame drifts against the strip, so the sheet has depth.
      const parallax = () => {
        const middle = window.innerWidth / 2;
        images.forEach((image, index) => {
          const box = image.parentNode.getBoundingClientRect();
          setX[index](((box.left + box.width / 2 - middle) / window.innerWidth) * -32);
        });
      };
      gsap.fromTo(film, { y: 80, opacity: 0 }, {
        y: 0, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: strip, start: 'top 85%', end: 'top 25%', scrub: true }
      });
      gsap.fromTo($('.cine-strip-head', strip), { y: 36, opacity: 0 }, {
        y: 0, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: strip, start: 'top 72%', end: 'top 20%', scrub: true }
      });
      ScrollTrigger.create({
        ...pin(strip, 0),
        end: () => '+=' + travel() * (narrow ? .95 : 1.1),
        animation: gsap.fromTo(film, { x: () => window.innerWidth * .22 }, { x: () => -travel(), ease: 'none' }),
        onUpdate: self => { lean(gsap.utils.clamp(-5, 5, -self.getVelocity() / 340)); parallax(); }
      });
      parallax();
    }

    // Aperture: the iris opens onto the portrait, and the counters settle.
    const aperture = $('[data-cinema-aperture]');
    if (aperture) {
      const timeline = gsap.timeline({ scrollTrigger: pin(aperture, 2200 * scale) });
      timeline
        .fromTo($('[data-cine-iris]', aperture),
          { clipPath: 'circle(0% at 50% 50%)' },
          { clipPath: 'circle(100% at 50% 50%)', duration: 2.2, ease: 'power3.inOut' }, 0)
        .fromTo($('.cine-iris-ring', aperture),
          { width: 0, height: 0, opacity: 1 },
          { width: '22vmax', height: '22vmax', opacity: 0, duration: 1.7, ease: 'power2.out' }, 0)
        .fromTo($('.cine-iris img', aperture), { scale: 1.3 }, { scale: 1, duration: 3.2, ease: 'none' }, 0)
        .fromTo($('.cine-aperture-copy', aperture), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: 'power3.out' }, 1.4)
        .fromTo($('.cine-counters, .cine-note', aperture), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: 'power3.out' }, 1.65);
      $$('[data-cine-counter]', aperture).forEach(node => {
        const target = Number(node.dataset.cineCounter) || 0;
        const value = { current: 0 };
        // The markup carries the final figure; zero it only to count up to it.
        node.textContent = '0';
        timeline.to(value, {
          current: target, duration: 1.4, ease: 'power2.out',
          onUpdate: () => { node.textContent = Math.round(value.current); }
        }, 1.65);
      });
    }
  }

  function selectedWorks() {
    const section = $('[data-cinema-selected]');
    if (!section) return;
    const frames = $$('.cine-arc figure', section);
    // The crescendo builds from its own middle outwards, so the tallest frame
    // lands first and the edges follow it off the page.
    const middle = (frames.length - 1) / 2;
    const outwards = [...frames].sort((a, b) =>
      Math.abs(frames.indexOf(a) - middle) - Math.abs(frames.indexOf(b) - middle));
    gsap.from($$('.cine-selected-head > *', section), {
      y: 26, opacity: 0, duration: .9, stagger: .09, ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 80%', once: true },
      clearProps: 'transform,opacity'
    });
    gsap.from(outwards, {
      y: 54, opacity: 0, duration: 1, stagger: .075, ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 72%', once: true },
      clearProps: 'transform,opacity'
    });
  }

  function setup() {
    teardown();
    // Asked for less motion: the camera stays as a plain first screen and the
    // opening never fires, now or after a later toggle.
    if (reduced() || !window.ScrollTrigger) { introPlayed = true; unlock(); return; }
    gsap.registerPlugin(window.ScrollTrigger);
    context = gsap.context(() => {
      if (!introPlayed) { introPlayed = true; playIntro(() => window.ScrollTrigger.refresh(true)); }
      buildScenes();
      selectedWorks();
    });
  }

  document.addEventListener('kerolos:motion', setup);
  setup();
})();
