/* Kerolos Photography · progressive enhancement, local assets, no tracking. */
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let manualReduced = false;
  try { manualReduced = localStorage.getItem('kerolos-reduced-motion') === 'true'; } catch (_) { /* Storage is optional. */ }
  let reduced = manualReduced || motionPreference.matches;
  let lenis = null, motionContext = null, mediaContext = null, ticker = null;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const hasMotion = Boolean(gsap && ScrollTrigger && window.Lenis);
  let lastFocused = null;
  const entered = new WeakSet();
  let entranceCleanup = [];
  const navigationOffset = () => -($('.header').offsetHeight + 24);

  // A quiet sticky header; no page progress meter or extra navigation controls.
  const header = $('.header');
  let scheduled = false;
  function updateHeader() { header.classList.toggle('is-scrolled', window.scrollY > 12); scheduled = false; }
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateHeader); }
  }, { passive: true });
  updateHeader();

  $('#year').textContent = new Date().getFullYear();
  function setMotionButton() {
    document.documentElement.classList.toggle('reduced-motion', reduced);
    $('#motion-toggle').textContent = reduced ? 'Rörelse: minskad' : 'Minska rörelse';
    $('#motion-toggle').setAttribute('aria-pressed', String(reduced));
  }
  function scrollToTarget(target, focus = false) {
    const node = typeof target === 'string' ? $(target) : null;
    const destination = target === '#toppen' ? 0 : target;
    const done = () => {
      if (focus && node) {
        if (!node.hasAttribute('tabindex')) node.setAttribute('tabindex', '-1');
        node.focus({ preventScroll: true });
      }
    };
    if (lenis) lenis.scrollTo(destination, { offset: typeof destination === 'number' ? 0 : navigationOffset(), duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4), onComplete: done });
    else if (typeof destination === 'number') { window.scrollTo({ top: destination, behavior: reduced ? 'instant' : 'smooth' }); done(); }
    else if (node) { node.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' }); done(); }
  }
  document.addEventListener('kerolos:scroll-to', event => {
    if (Number.isFinite(event.detail?.top)) scrollToTarget(event.detail.top);
  });

  // Navigation stays native when the enhancement libraries are unavailable.
  const menuToggle = $('.menu-toggle');
  function closeMenu(immediate = false) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Öppna menyn');
    $('#mobile-menu').setAttribute('aria-hidden', 'true');
    $('#mobile-menu').inert = true;
    if (window.KerolosAnnnimate) window.KerolosAnnnimate.setMenu(false, immediate);
    else $('#mobile-menu').hidden = true;
    $('#innehall').inert = false; $('.footer').inert = false;
    document.body.classList.remove('modal-open');
    lenis?.start();
  }
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Stäng menyn' : 'Öppna menyn');
    $('#mobile-menu').setAttribute('aria-hidden', String(!open));
    $('#mobile-menu').inert = !open;
    if (window.KerolosAnnnimate) window.KerolosAnnnimate.setMenu(open);
    else $('#mobile-menu').hidden = !open;
    $('#innehall').inert = open; $('.footer').inert = open;
    document.body.classList.toggle('modal-open', open);
    if (open) lenis?.stop(); else lenis?.start();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') { closeMenu(); menuToggle.focus(); }
    if (event.key === 'Tab' && menuToggle.getAttribute('aria-expanded') === 'true') {
      const links = $$('#mobile-menu a');
      if (event.shiftKey && document.activeElement === menuToggle) { event.preventDefault(); links.at(-1).focus(); }
      else if (!event.shiftKey && document.activeElement === links.at(-1)) { event.preventDefault(); menuToggle.focus(); }
    }
  });
  window.matchMedia('(min-width: 851px)').addEventListener('change', event => { if (event.matches) closeMenu(true); });
  // Real document navigation; only in-page anchors are enhanced.
  $$('a[href]').forEach(link => link.addEventListener('click', event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    let id = link.getAttribute('href');
    if ($('#inquiry-form') && (link.dataset.chooseStyle || link.dataset.package)) {
      if (link.dataset.chooseStyle) $('#style').value = link.dataset.chooseStyle;
      const choice = $$('input[name="package"]').find(input => input.value === link.dataset.package);
      if (choice) choice.checked = true;
      document.dispatchEvent(new Event('kerolos:inquiry-choice'));
      id = '#kontakt';
    }
    if (!/^#[\w-]+$/.test(id) || !$(id)) return;
    event.preventDefault(); closeMenu();
    history.replaceState(history.state, '', id);
    scrollToTarget(id, true);
  }));

  // Accessible dialogs provide focus trapping, Escape and focus restoration.
  function openDialog(dialog) {
    if (!dialog) return;
    lastFocused = document.activeElement;
    if (gsap) { gsap.killTweensOf(dialog); gsap.set(dialog, { clearProps: 'transform,opacity' }); }
    lenis?.stop();
    document.body.classList.add('modal-open');
    dialog.showModal();
    document.dispatchEvent(new Event('kerolos:dialog-change'));
    if (hasMotion && !reduced) gsap.fromTo(dialog, { opacity: 0, y: 10, scale: .97 }, { opacity: 1, y: 0, scale: 1, duration: .38, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: true });
  }
  $$('dialog').forEach(dialog => {
    dialog.addEventListener('close', () => {
      if (gsap) { gsap.killTweensOf(dialog); gsap.set(dialog, { clearProps: 'transform,opacity' }); }
      document.body.classList.remove('modal-open');
      lenis?.start();
      lastFocused?.focus({ preventScroll: true });
      document.dispatchEvent(new Event('kerolos:dialog-change'));
    });
    dialog.addEventListener('click', event => {
      const r = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) dialog.close();
    });
  });
  $$('[data-close]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.close).close()));
  document.addEventListener('kerolos:open-photo', () => openDialog($('#lightbox')));
  document.addEventListener('kerolos:open-calendar', () => openDialog($('#date-dialog')));
  document.addEventListener('kerolos:open-inquiry', () => openDialog($('#inquiry-dialog')));
  document.addEventListener('kerolos:choose-style', event => {
    $('#lightbox')?.close();
    if (!$('#style')) { window.KerolosRoutes.navigate(window.KerolosRoutes.inquiryURL({ style: event.detail.style })); return; }
    $('#style').value = event.detail.style;
    document.dispatchEvent(new Event('kerolos:inquiry-choice'));
    history.replaceState(history.state, '', '#kontakt');
    scrollToTarget('#kontakt', true);
  });

  $$('.faq-list details').forEach(detail => detail.addEventListener('toggle', () => ScrollTrigger?.refresh(true)));

  const info = {
    concept: { title: 'En första känsla.', body: '<p>Detta är ett webbplatskoncept för fotografen Kerolos. Bilder, presentationstext, arbetssätt, paket och priser är exempel som ska stämmas av och ersättas med fotografens eget material.</p><p>Kontaktuppgifterna är ännu inte anslutna. Formuläret låter er granska och ladda ned ett utkast, men skickar ingen förfrågan och bokar inget datum.</p><p>Sidan använder GSAP ScrollTrigger och Lenis för mjuka, scrollstyrda rörelser. Den stora bildstapeln öppnas automatiskt till ett rutnät när den syns. Rörelsen kan pausas med kontrollen under bilderna. Text, meny och FAQ använder anpassade animationer från Annnimate. Ni kan när som helst välja mindre rörelse i sidfoten.</p>' },
    privacy: { title: 'Era uppgifter.', body: '<p>Formuläret i den här förhandsversionen skickar inga uppgifter till en server, e-posttjänst eller till Kerolos. Utkastet finns i formuläret och i en fil om ni laddar ned det. Om ni uttryckligen väljer att spara utkastet används webbläsarens tillfälliga lagring för den här fliken. Ni kan när som helst rensa utkastet.</p><p>Webbplatsens egen kod innehåller inga analysverktyg eller marknadsföringskakor. Ert rörelseval kan sparas lokalt. Publiceringsplattformens inloggning och drift kan behandla tekniska uppgifter separat. Bilder, typsnitt och animationsbibliotek serveras från samma webbplats.</p><p>Mer information finns på <a href="/integritet/">integritetssidan</a>. Företagsuppgifter och information för riktig bokningshantering behöver kompletteras.</p>' },
    credits: { title: 'Bilder med känsla.', body: '<p>Exempelbilder från <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">Unsplash</a>. De visar en visuell riktning och är inte Kerolos egen portfolio.</p><p>Den fullständiga listan med bildadresser och inspirationskällor finns i projektets <a href="/credits.html">källförteckning</a>.</p>' }
  };
  $$('[data-info]').forEach(button => button.addEventListener('click', () => {
    const item = info[button.dataset.info]; $('#info-title').textContent = item.title; $('#info-body').innerHTML = item.body; openDialog($('#info-dialog'));
  }));

  function setupMotion(animateEntrance = false) {
    entranceCleanup.splice(0).forEach(cleanup => cleanup());
    if (ticker && gsap) gsap.ticker.remove(ticker);
    lenis?.destroy(); lenis = null;
    mediaContext?.revert(); mediaContext = null;
    motionContext?.revert(); motionContext = null;
    setMotionButton();
    document.dispatchEvent(new CustomEvent('kerolos:motion', { detail: { reduced } }));
    if (reduced && gsap) {
      gsap.killTweensOf($$('dialog'));
      gsap.set($$('dialog'), { clearProps: 'transform,opacity' });
    }
    if (!hasMotion || reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    lenis = new window.Lenis({ lerp: .085, smoothWheel: true, syncTouch: false, anchors: false, prevent: node => node.hasAttribute('data-lenis-prevent') });
    lenis.on('scroll', ScrollTrigger.update);
    ticker = time => lenis?.raf(time * 1000);
    gsap.ticker.add(ticker); gsap.ticker.lagSmoothing(0);
    motionContext = gsap.context(() => {
      if ($('.hero') && animateEntrance && window.scrollY < 50) {
        gsap.from('.hero h1 .line>span', { yPercent: 112, duration: 1.3, ease: 'power4.out', stagger: .12, delay: .12, clearProps: 'transform' });
        gsap.from('.hero-top,.hero-lead,.hero-actions', { opacity: 0, y: 14, duration: .95, stagger: .07, delay: .35, ease: 'power3.out', clearProps: 'opacity,transform' });
        if ($('.hero .hero-portrait')) gsap.from('.hero .hero-portrait', { opacity: 0, y: 16, scale: .97, duration: 1.15, delay: .12, ease: 'power3.out', clearProps: 'opacity,transform' });
        if ($('.hero .hero-detail')) gsap.from('.hero .hero-detail', { opacity: 0, y: 24, scale: .97, duration: 1.2, delay: .3, ease: 'power3.out', clearProps: 'opacity,transform' });
      }
      if ($('.hero-art:not([data-photo-trail])')) {
        const travel = () => window.innerWidth <= 720 ? 44 : 88;
        gsap.to('.hero-plane-main', { y: () => -travel() * .3, ease: 'none', scrollTrigger: { id: 'hero-depth-main', trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .8, invalidateOnRefresh: true } });
        gsap.to('.hero-plane-detail', { y: () => -travel(), ease: 'none', scrollTrigger: { id: 'hero-depth-detail', trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .8, invalidateOnRefresh: true } });
        gsap.to('.hero-atmosphere img', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
      }
      if ($('.cinema-photo img')) gsap.to('.cinema-photo img', { scale: 1.045, ease: 'none', scrollTrigger: { id: 'cinema-depth', trigger: '.hero-cinema', start: 'top top', end: 'bottom top', scrub: .85 } });
      if ($('.hero-photo')) gsap.to('.hero-photo', { yPercent: 9, scale: 1.035, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .8 } });
      // Each section has one entrance rhythm. Text, supporting copy and its
      // action arrive in reading order; already seen content stays settled.
      const grouped = new Set();
      const entranceGroups = [
        ['.gallery-heading', '.gallery-aside'],
        ['.intro-copy', '.intro-meta,.intro-bottom>p,.intro-bottom>.text-link'],
        ['.package-teaser', '.package-teaser>div>p,.package-teaser>div>.text-link'],
        ['.about-copy', '.lead,p:not(.lead),.text-link'],
        ['.contact-copy', ':scope>p,.contact-preview'],
        ['.interlude-content', ':scope>.eyebrow,:scope>p,:scope>.text-link'],
        ['.section-heading', ':scope>p'],
        ['.library-heading', '.library-intro'],
      ];
      entranceGroups.forEach(([selector, children]) => {
        const group = $(selector);
        if (!group) return;
        const targets = $$(children, group);
        targets.forEach(target => grouped.add(target));
        if (!targets.length || entered.has(group) || (!animateEntrance && group.getBoundingClientRect().top < innerHeight * .9)) return;
        const tween = gsap.from(targets, {
          y: 18, opacity: 0, duration: .85, stagger: .105, ease: 'power3.out',
          scrollTrigger: { id: `entrance-${selector.slice(1)}`, trigger: group, start: 'clamp(top 86%)', once: true },
          clearProps: 'transform,opacity', onComplete: () => entered.add(group)
        });
        // Keyboard navigation must never land on a transparent action.
        const revealFocused = () => { tween.scrollTrigger?.kill(); tween.progress(1); };
        group.addEventListener('focusin', revealFocused);
        entranceCleanup.push(() => group.removeEventListener('focusin', revealFocused));
      });
      $$('[data-reveal]:not([data-anm-scroll-text-reveal]):not(.package-card):not(.journey-grid article)').filter(element => !grouped.has(element)).forEach(element => gsap.from(element, { y: 20, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'clamp(top 90%)', once: true }, clearProps: 'transform,opacity' }));
      $$('[data-photo-reveal]').forEach(frame => {
        if (entered.has(frame) || (!animateEntrance && frame.getBoundingClientRect().top < innerHeight * .9)) return;
        const image = $('img', frame);
        gsap.timeline({ scrollTrigger: { id: 'photographic-reveal', trigger: frame, start: 'clamp(top 86%)', once: true }, onComplete: () => entered.add(frame) })
          .from(frame, { clipPath: 'inset(7% 0 7% 0 round 24px)', opacity: 0, duration: 1.15, ease: 'power3.out', clearProps: 'clipPath,opacity' }, 0)
          .from(image, { scale: 1.055, duration: 1.45, ease: 'power3.out', clearProps: 'transform' }, 0);
      });
      ['.journey-grid'].forEach(selector => {
        const group = $(selector);
        if (!group) return;
        gsap.from(group.children, { y: 26, opacity: 0, duration: .85, stagger: .09, ease: 'power3.out', scrollTrigger: { trigger: group, start: 'top 90%', once: true }, clearProps: 'transform,opacity' });
      });
      if ($('.interlude')) gsap.fromTo('.interlude', { clipPath: 'inset(0 5% round 12px)' }, { clipPath: 'inset(0 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.interlude', start: 'top 85%', end: 'top 24%', scrub: .7 } });
      if ($('.interlude-photo')) gsap.fromTo('.interlude-photo', { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.interlude', start: 'top bottom', end: 'bottom top', scrub: .8 } });
      if ($('.about-image img')) gsap.fromTo('.about-image img', { scale: 1.08, yPercent: -3 }, { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.about-visual', start: 'top bottom', end: 'bottom center', scrub: .7 } });
    });
    mediaContext = gsap.matchMedia();
    mediaContext.add('(pointer: fine)', () => {
      const cleanup = [];
      const art = $('.hero-art:not([data-photo-trail])'), tilt = $('.hero-tilt');
      if (art && tilt) {
        // Small physical tilt follows the pointer; scroll depth belongs to outer planes.
        const xTo = gsap.quickTo(tilt, 'rotationX', { duration: .65, ease: 'power3.out' });
        const yTo = gsap.quickTo(tilt, 'rotationY', { duration: .65, ease: 'power3.out' });
        const reset = () => { xTo(0); yTo(0); };
        const move = event => {
          if (event.pointerType === 'touch' || document.hidden || $('dialog[open]') || art.contains(document.activeElement)) return;
          const box = art.getBoundingClientRect();
          if (!box.width || !box.height) return;
          const x = Math.max(-.5, Math.min(.5, (event.clientX - box.left) / box.width - .5));
          const y = Math.max(-.5, Math.min(.5, (event.clientY - box.top) / box.height - .5));
          xTo(-y * 4); yTo(x * 4);
        };
        art.addEventListener('pointermove', move);
        art.addEventListener('pointerleave', reset);
        art.addEventListener('focusin', reset);
        document.addEventListener('visibilitychange', reset);
        document.addEventListener('kerolos:dialog-change', reset);
        cleanup.push(() => {
          art.removeEventListener('pointermove', move); art.removeEventListener('pointerleave', reset); art.removeEventListener('focusin', reset);
          document.removeEventListener('visibilitychange', reset); document.removeEventListener('kerolos:dialog-change', reset);
          xTo.tween.kill(); yTo.tween.kill(); gsap.set(tilt, { clearProps: 'transform' });
        });
      }
      $$('.magnetic').forEach(button => {
        const onMove = event => { const box = button.getBoundingClientRect(); gsap.to(button, { x: (event.clientX - box.left - box.width / 2) * .09, y: (event.clientY - box.top - box.height / 2) * .12, duration: .6, ease: 'power3.out' }); };
        const onLeave = () => gsap.to(button, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.5)' });
        button.addEventListener('pointermove', onMove); button.addEventListener('pointerleave', onLeave);
        cleanup.push(() => { button.removeEventListener('pointermove', onMove); button.removeEventListener('pointerleave', onLeave); gsap.set(button, { clearProps: 'transform' }); });
      });
      return () => cleanup.forEach(fn => fn());
    });
    ScrollTrigger.refresh();
    if (menuToggle.getAttribute('aria-expanded') === 'true') lenis.stop();
  }
  $('#motion-toggle').addEventListener('click', () => {
    manualReduced = !reduced; reduced = manualReduced || motionPreference.matches;
    try { localStorage.setItem('kerolos-reduced-motion', String(manualReduced)); } catch (_) { /* Optional preference. */ }
    setupMotion();
    if (motionPreference.matches) $('#motion-toggle').textContent = 'Minskad rörelse enligt din enhet';
  });
  motionPreference.addEventListener('change', () => { reduced = manualReduced || motionPreference.matches; setupMotion(); });
  setupMotion(true);
  if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger?.refresh(true));
  window.addEventListener('load', () => {
    ScrollTrigger?.refresh(true);
    // Correct deep links after images and fonts are measured.
    if (location.hash && /^#[\w-]+$/.test(location.hash) && $(location.hash)) {
      requestAnimationFrame(() => { if (lenis) lenis.scrollTo(location.hash, { immediate: true, offset: navigationOffset() }); else $(location.hash).scrollIntoView(); });
    }
  }, { once: true });
})();
