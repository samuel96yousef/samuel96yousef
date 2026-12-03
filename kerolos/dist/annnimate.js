/* Adapted from the user-supplied Annnimate Starter Pack.
 * text-reveal, accordion, multi-level-drawer-menu, elastic-divider.
 * See docs/annnimate.md for provenance and the integration changes.
 */
(() => {
  'use strict';
  const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger, SplitText = window.SplitText;
  if (!gsap) return; // Semantic HTML remains visible and usable without the library.
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  let reduced = document.documentElement.classList.contains('reduced-motion');
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  // Masked character/word/line reveals, resplit when fonts or line wrapping change.
  // No CSS-hidden initial state: a missing font/plugin must never hide the copy.
  let textGeneration = 0;
  const splits = [], textTweens = new Set(), revealed = new WeakSet();
  function clearText() {
    ++textGeneration;
    textTweens.forEach(tween => { tween.scrollTrigger?.kill(); tween.kill(); });
    textTweens.clear();
    splits.splice(0).forEach(split => split.revert());
  }
  async function initText(restoring = false) {
    clearText();
    if (reduced || !ScrollTrigger || !SplitText) return;
    const generation = textGeneration;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    await (document.fonts?.ready || Promise.resolve());
    if (generation !== textGeneration || reduced) return;
    $$('[data-anm-scroll-text-reveal]').forEach(element => {
      const scrub = parseFloat(element.dataset.anmScrub) || false;
      if (!scrub && (revealed.has(element) || (restoring && element.getBoundingClientRect().top < innerHeight * .9))) return;
      const type = ['chars', 'words'].includes(element.dataset.anmType) ? element.dataset.anmType : 'lines';
      const characters = type === 'chars';
      const duration = parseFloat(element.dataset.anmDuration) || .9;
      const stagger = parseFloat(element.dataset.anmStagger) || (type === 'lines' ? .09 : .065);
      let previousTween;
      const split = SplitText.create(element, {
        type: characters ? 'lines,words,chars' : type === 'words' ? 'lines,words' : 'lines',
        mask: 'lines', autoSplit: true,
        linesClass: 'anm-line', wordsClass: 'anm-word', charsClass: 'anm-char', aria: 'auto',
        onSplit(instance) {
          previousTween?.scrollTrigger?.kill();
          if (previousTween) textTweens.delete(previousTween);
          instance.masks?.forEach(mask => mask.classList.add('anm-text-mask'));
          if (!scrub && revealed.has(element)) return gsap.set(instance[type], { yPercent: 0, opacity: 1 });
          const tween = gsap.fromTo(instance[type], {
            yPercent: parseFloat(element.dataset.anmYPercent) || 110,
            opacity: characters ? 0 : scrub ? .25 : 1,
          }, {
            yPercent: 0, opacity: 1, duration, stagger,
            ease: characters ? 'power2.out' : scrub ? 'none' : 'expo.out',
            scrollTrigger: {
              trigger: element, start: () => `clamp(${element.dataset.anmStart || 'top 90%'})`,
              ...(scrub ? { end: element.dataset.anmEnd || 'bottom 48%', scrub } : { once: true }),
              invalidateOnRefresh: true,
            },
            onComplete: () => { if (!scrub) revealed.add(element); },
          });
          previousTween = tween;
          textTweens.add(tween);
          return tween;
        },
      });
      splits.push(split);
    });
    ScrollTrigger.refresh(true);
  }

  // Annnimate Accordion: the height/icon timeline is adapted to native details/summary.
  // Native keyboard activation and no-JS disclosure remain intact; interrupted clicks start
  // from the current height rather than from a cached "auto" measurement.
  const accordions = $$('[data-anm-accordion-item]').map(item => {
    const trigger = $('summary', item), content = $('[data-anm-accordion-content]', item);
    const icon = $('[data-anm-accordion-icon]', item), vertical = $('[data-anm-accordion-icon-vertical]', item);
    let expanded = item.open, timeline = null, revision = 0, animating = false;
    function semantics() {
      trigger.setAttribute('aria-expanded', String(expanded));
      content.setAttribute('aria-hidden', String(!expanded));
      content.inert = !expanded;
    }
    function settle() {
      ++revision; timeline?.kill(); timeline = null; animating = false;
      item.open = expanded; semantics();
      gsap.set([content, ...$$('p', content)], { clearProps: 'height,opacity,transform,overflow' });
      gsap.set(icon, { rotation: expanded ? 180 : 0 });
      gsap.set(vertical, { opacity: expanded ? 0 : 1 });
      ScrollTrigger?.refresh(true);
    }
    function setOpen(open) {
      const token = ++revision;
      timeline?.kill();
      expanded = open; semantics();
      if (reduced) { settle(); return; }
      const wasClosed = !item.open;
      item.open = true;
      if (wasClosed) gsap.set(content, { height: 0, overflow: 'hidden' });
      else gsap.set(content, { height: content.getBoundingClientRect().height, overflow: 'hidden' });
      animating = true;
      timeline = gsap.timeline({
        defaults: { duration: .48, ease: 'expo.inOut' },
        onComplete: () => { if (token === revision) settle(); },
      });
      timeline.to(content, { height: open ? 'auto' : 0 }, 0)
        .to(icon, { rotation: open ? 180 : 0 }, 0)
        .to(vertical, { opacity: open ? 0 : 1, duration: .24, ease: 'power2.inOut' }, .1);
      if (open) timeline.fromTo($$('p', content), { opacity: .25, y: 8 }, { opacity: 1, y: 0, duration: .45, ease: 'expo.out' }, .12);
    }
    trigger.addEventListener('click', event => {
      if (reduced) return; // Let the browser perform its native instant disclosure.
      event.preventDefault(); setOpen(!expanded);
    });
    item.addEventListener('toggle', () => {
      if (!animating) { expanded = item.open; semantics(); gsap.set(icon, { rotation: expanded ? 180 : 0 }); gsap.set(vertical, { opacity: expanded ? 0 : 1 }); }
    });
    gsap.set(icon, { rotation: expanded ? 180 : 0 });
    gsap.set(vertical, { opacity: expanded ? 0 : 1 });
    semantics();
    return { settle };
  });

  // Annnimate Drawer: retain the paired reveal/close timing and stagger, using only the
  // first panel because Kerolos has a single navigation level. The app owns focus/scroll lock.
  const panel = $('#mobile-menu'), links = $$('a', panel);
  let menuOpen = !panel.hidden, menuTimeline = null, menuRevision = 0;
  const clipHidden = 'inset(0 100% 0 0)', clipVisible = 'inset(0 0% 0 0)';
  function settleMenu() {
    ++menuRevision; menuTimeline?.kill(); menuTimeline = null;
    panel.hidden = !menuOpen; panel.inert = !menuOpen;
    gsap.set([panel, ...links], { clearProps: 'clipPath,opacity,transform' });
  }
  function setMenu(open, immediate = false) {
    menuOpen = open;
    if (reduced || immediate || (!open && panel.hidden)) { settleMenu(); return; }
    const token = ++menuRevision;
    menuTimeline?.kill();
    const wasHidden = panel.hidden;
    panel.hidden = false; panel.inert = !open;
    if (open && wasHidden) {
      gsap.set(panel, { clipPath: clipHidden });
      gsap.set(links, { opacity: 0, x: -16 });
    }
    menuTimeline = gsap.timeline({ onComplete: () => { if (token === menuRevision) settleMenu(); } });
    if (open) {
      menuTimeline.to(panel, { clipPath: clipVisible, duration: .7, ease: 'expo.out' }, 0)
        .to(links, { opacity: 1, x: 0, duration: .5, stagger: .055, ease: 'expo.out' }, .15);
    } else {
      menuTimeline.to(links, { opacity: 0, duration: .15, stagger: .015 }, 0)
        .to(panel, { clipPath: clipHidden, duration: .36, ease: 'expo.out' }, .04);
    }
  }
  window.KerolosAnnnimate = { setMenu };

  // Annnimate Elastic Divider: the source's pinned quadratic curve and two-stage flick.
  // No demo/autoplay; mouse only, so it never competes with touch scrolling.
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const dividers = $$('[data-anm-elastic-divider]').map(container => {
    const svg = $('svg', container), path = $('path', container);
    const bend = { x: 0, y: 0 };
    const maxAmplitude = 18, sensitivity = .7, damping = .55, frequency = 2.6;
    const ringDuration = damping * 4.5;
    const ringEase = `elastic.out(1, ${clamp(1 / (frequency * ringDuration), .05, 1).toFixed(3)})`;
    let width = 0, midY = 0, previous = null, live = null;
    function draw() { path.setAttribute('d', `M0,${midY} Q${bend.x.toFixed(2)},${(midY + bend.y * 2).toFixed(2)} ${width},${midY}`); }
    function stop() { live?.kill(); live = null; bend.y = 0; bend.x = width / 2; previous = null; draw(); }
    function measure() {
      stop(); width = container.clientWidth; const height = container.clientHeight;
      midY = Math.round(height / 2) + .5; bend.x = width / 2;
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`); draw();
    }
    function flick(x, amplitude) {
      live?.kill();
      live = gsap.timeline({ onUpdate: draw })
        .to(bend, { x: clamp(x, width * .12, width * .88), y: amplitude, duration: .09, ease: 'sine.out' })
        .to(bend, { y: 0, duration: ringDuration, ease: ringEase });
    }
    container.addEventListener('pointermove', event => {
      if (reduced || !finePointer.matches || event.pointerType !== 'mouse' || document.hidden) return;
      const rect = container.getBoundingClientRect();
      const point = { x: event.clientX - rect.left, y: event.clientY - rect.top, t: event.timeStamp / 1000 };
      if (previous && (previous.y - midY) * (point.y - midY) < 0) {
        const speed = Math.hypot(point.x - previous.x, point.y - previous.y) / Math.max(point.t - previous.t, .004);
        flick(point.x, clamp(speed * .014 * sensitivity, 3, maxAmplitude) * (point.y > previous.y ? 1 : -1));
      }
      previous = point;
    }, { passive: true });
    container.addEventListener('pointerleave', () => { previous = null; });
    container.addEventListener('pointercancel', () => { previous = null; });
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(container);
    else window.addEventListener('resize', measure);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
    measure();
    return { stop };
  });

  document.addEventListener('kerolos:motion', event => {
    reduced = event.detail.reduced;
    settleMenu(); accordions.forEach(item => item.settle()); dividers.forEach(item => item.stop());
    initText(true);
  });
  initText();
})();
