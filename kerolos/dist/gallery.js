/* Featured photo stack and filtered library share one accessible image viewer. */
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  if (!$('#lightbox')) return;
  const slides = $$('.stack-card');
  const gsap = window.gsap;
  const Flip = window.Flip;
  if (gsap && Flip) gsap.registerPlugin(Flip);
  let reduced = document.documentElement.classList.contains('reduced-motion');

  // The semantic HTML is also the single photo catalogue: no duplicate records or hidden clones.
  const items = $$('.portfolio-item');
  const photoData = new Map(items.map(item => [item.dataset.photoId, {
    id: item.dataset.photoId,
    src: $('img', item).getAttribute('src'),
    alt: $('img', item).alt,
    title: $('figcaption span', item).textContent,
    style: item.dataset.photoStyle
  }]));
  slides.forEach(slide => {
    const button = $('[data-photo]', slide), photo = $('img', slide);
    if (!photoData.has(button.dataset.photo)) photoData.set(button.dataset.photo, {
      id: button.dataset.photo, src: photo.getAttribute('src'), alt: photo.alt,
      title: button.dataset.photoTitle, style: button.dataset.photoStyle
    });
  });
  const filterCopy = {
    all: ['alla stilar', 'Flera uttryck, en gemensam känsla: närvaro.'],
    documentary: ['Dokumentärt', 'Det oskrivna och det spontana. En berättelse om dagen, precis som den kändes.'],
    editorial: ['Editorial', 'Ljus, linjer och omsorg om detaljerna. Ett elegant uttryck med plats för er personlighet.'],
    cinematic: ['Cinematiskt', 'Varmt motljus, stora landskap och nära stunder. Som stillbilder ur er egen film.']
  };
  let activeFilter = 'all', filterTween = null;
  function setFilter(filter) {
    if (!filterCopy[filter] || filter === activeFilter) return;
    filterTween?.progress(1);
    if (gsap) { gsap.killTweensOf(items); gsap.set(items, { clearProps: 'opacity,transform' }); }
    const previous = items.filter(item => !item.hidden);
    const state = !reduced && gsap && Flip ? Flip.getState(previous) : null;
    activeFilter = filter;
    $('#portfolio-grid').dataset.activeFilter = filter;
    items.forEach(item => { item.hidden = filter !== 'all' && item.dataset.category !== filter; });
    const visible = items.filter(item => !item.hidden);
    $$('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    syncFilterIndicator(true);
    $('#library-description').textContent = filterCopy[filter][1];
    $('#library-cta').dataset.chooseStyle = filter === 'all' ? 'En blandning' : filterCopy[filter][0];
    $('#library-cta').href = window.KerolosRoutes.inquiryURL({ style: $('#library-cta').dataset.chooseStyle });
    const finish = () => window.ScrollTrigger?.refresh(true);
    if (state) {
      filterTween = Flip.from(state, { targets: visible, duration: .65, ease: 'power3.inOut', scale: true, onComplete: finish });
      const incoming = visible.filter(item => !previous.includes(item));
      if (incoming.length) gsap.fromTo(incoming, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .55, stagger: .045, ease: 'power3.out', clearProps: 'opacity,transform', overwrite: true });
    } else finish();
  }
  $$('[data-filter]').forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));

  // The viewer retains the current photo while loading and ignores stale responses.
  const lightbox = $('#lightbox'), image = $('#lightbox-image'), visual = $('#lightbox-visual');
  const thumbnails = $('#lightbox-thumbnails'), chooseStyle = $('#choose-photo-style');
  const previousImage = image.cloneNode(false);
  previousImage.id = 'lightbox-image-previous'; previousImage.alt = '';
  previousImage.setAttribute('aria-hidden', 'true'); previousImage.hidden = true;
  visual.insertBefore(previousImage, image);
  let activeIds = [], photoIndex = 0, photoLoad = 0, displayedId = null;
  let lightboxContext = '', imageTransition = null, pendingImage = null;
  // Dqnamo's scroll-fade pattern: fade depth follows the remaining scroll distance.
  function edgeFades(element, target = element) {
    const max = Math.max(0, element.scrollWidth - element.clientWidth);
    const left = Math.max(0, Math.min(max, element.scrollLeft));
    target.style.setProperty('--fade-start', `${Math.min(24, left)}px`);
    target.style.setProperty('--fade-end', `${Math.min(24, max - left)}px`);
  }
  let fadeFrame = 0;
  thumbnails.addEventListener('scroll', () => {
    cancelAnimationFrame(fadeFrame);
    fadeFrame = requestAnimationFrame(() => edgeFades(thumbnails));
  }, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(() => edgeFades(thumbnails)).observe(thumbnails);

  function settleImage() {
    imageTransition?.kill(); imageTransition = null;
    gsap?.killTweensOf([image, previousImage]);
    [image, previousImage].forEach(el => { el.style.opacity = ''; el.style.transform = ''; });
    previousImage.hidden = true;
  }
  function cancelLoad() {
    ++photoLoad;
    if (pendingImage) { pendingImage.onload = null; pendingImage.onerror = null; pendingImage = null; }
  }
  function syncThumbnails() {
    const buttons = $$('button', thumbnails);
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === photoIndex));
      button.tabIndex = i === photoIndex ? 0 : -1;
    });
    const active = buttons[photoIndex];
    if (active) thumbnails.scrollTo({ left: active.offsetLeft - thumbnails.clientWidth / 2 + active.offsetWidth / 2, behavior: reduced ? 'instant' : 'smooth' });
    edgeFades(thumbnails);
  }
  function buildThumbnails() {
    thumbnails.replaceChildren();
    activeIds.forEach((id, index) => {
      const photo = photoData.get(id), button = document.createElement('button'), thumb = document.createElement('img');
      button.type = 'button'; button.dataset.photoIndex = index;
      button.setAttribute('aria-label', `Visa: ${photo.title}`);
      thumb.src = photo.src; thumb.alt = ''; thumb.width = 80; thumb.height = 54; thumb.decoding = 'async';
      button.append(thumb); thumbnails.append(button);
      button.addEventListener('click', () => { if (index !== photoIndex) updateLightbox(index, index > photoIndex ? 1 : -1); });
      button.addEventListener('keydown', event => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
        event.preventDefault(); event.stopPropagation();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? activeIds.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + activeIds.length) % activeIds.length;
        updateLightbox(next, event.key === 'ArrowLeft' || event.key === 'Home' ? -1 : 1);
        thumbnails.children[next].focus({ preventScroll: true });
      });
    });
    thumbnails.hidden = activeIds.length < 2;
  }
  function updateLightbox(index, direction = 0) {
    if (!activeIds.length) return;
    cancelLoad(); settleImage();
    photoIndex = (index + activeIds.length) % activeIds.length;
    const photo = photoData.get(activeIds[photoIndex]), token = photoLoad;
    $('#lightbox-count').textContent = `${photoIndex + 1} / ${activeIds.length} · ${lightboxContext}`;
    $('#photo-error').hidden = true;
    image.hidden = !displayedId;
    if (!displayedId) { $('#lightbox-caption').textContent = ''; $('#lightbox-style').textContent = ''; }
    $('.photo-loading').hidden = false;
    visual.setAttribute('aria-busy', 'true');
    chooseStyle.disabled = true;
    syncThumbnails();
    const ready = new Image(); pendingImage = ready;
    ready.onload = () => {
      if (token !== photoLoad || !lightbox.open) return;
      pendingImage = null;
      const animatePrevious = displayedId && displayedId !== photo.id && gsap && !reduced;
      if (animatePrevious) { previousImage.src = image.src; previousImage.hidden = false; }
      image.src = photo.src; image.alt = photo.alt; image.hidden = false; displayedId = photo.id;
      $('#lightbox-caption').textContent = photo.title;
      $('#lightbox-style').textContent = photo.style;
      $('.photo-loading').hidden = true;
      visual.setAttribute('aria-busy', 'false'); chooseStyle.disabled = false;
      if (gsap && !reduced) {
        imageTransition = gsap.timeline({ onComplete: settleImage });
        if (animatePrevious) imageTransition.to(previousImage, { opacity: 0, x: -direction * 24, duration: .45, ease: 'power2.inOut' }, 0);
        imageTransition.fromTo(image, { opacity: 0, x: direction * 32, scale: direction ? 1 : .985 }, { opacity: 1, x: 0, scale: 1, duration: .65, ease: 'power3.out', clearProps: 'transform,opacity' }, 0);
      }
    };
    ready.onerror = () => {
      if (token !== photoLoad || !lightbox.open) return;
      pendingImage = null; displayedId = null; image.hidden = true;
      $('#lightbox-caption').textContent = photo.title; $('#lightbox-style').textContent = photo.style;
      $('.photo-loading').hidden = true; $('#photo-error').hidden = false;
      visual.setAttribute('aria-busy', 'false');
    };
    ready.src = photo.src;
  }
  $$('[data-photo]').forEach(button => button.addEventListener('click', () => {
    const fromLibrary = button.hasAttribute('data-library-photo');
    activeIds = fromLibrary ? items.filter(item => !item.hidden).map(item => item.dataset.photoId) : slides.map(slide => $('[data-photo]', slide).dataset.photo);
    lightboxContext = fromLibrary ? filterCopy[activeFilter][0] : 'Utvalda bilder';
    displayedId = null;
    buildThumbnails();
    document.dispatchEvent(new Event('kerolos:open-photo'));
    updateLightbox(activeIds.indexOf(button.dataset.photo));
  }));
  $('#photo-prev').addEventListener('click', () => updateLightbox(photoIndex - 1, -1));
  $('#photo-next').addEventListener('click', () => updateLightbox(photoIndex + 1, 1));
  $('#photo-retry').addEventListener('click', () => updateLightbox(photoIndex));
  lightbox.addEventListener('close', () => {
    cancelLoad(); settleImage(); displayedId = null; touchStart = null;
    $('.photo-loading').hidden = true; visual.setAttribute('aria-busy', 'false');
  });
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); updateLightbox(photoIndex + (event.key === 'ArrowRight' ? 1 : -1), event.key === 'ArrowRight' ? 1 : -1); }
  });
  let touchStart = null;
  visual.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' || !lightbox.open) return;
    // A second finger belongs to native pinch zoom, never to photo navigation.
    if (event.isPrimary === false || touchStart) { touchStart = null; return; }
    touchStart = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp };
  });
  visual.addEventListener('pointerup', event => {
    if (!touchStart) return;
    const start = touchStart;
    touchStart = null;
    if (event.pointerId !== start.id || event.timeStamp - start.time > 650 || activeIds.length < 2) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) updateLightbox(photoIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
  visual.addEventListener('pointercancel', () => { touchStart = null; });
  chooseStyle.addEventListener('click', () => {
    if (!displayedId || chooseStyle.disabled) return;
    document.dispatchEvent(new CustomEvent('kerolos:choose-style', { detail: { style: photoData.get(displayedId).style } }));
  });

  // Keep the current style controls reachable on long mobile galleries.
  const filters = $('.library-filters'), toolbar = $('.library-toolbar');
  // A shared selection surface keeps the eye on the chosen style. Measurements
  // happen only on selection/resize; the transition itself uses transforms.
  let filterIndicator = null;
  function syncFilterIndicator(animate = false) {
    if (!filterIndicator) return;
    const button = $('[aria-pressed=true]', filters);
    const width = button.offsetWidth, height = button.offsetHeight;
    if (!width || !height) return;
    const hadPosition = filters.classList.contains('has-indicator');
    const current = {
      x: Number(gsap.getProperty(filterIndicator, 'x')) || 0,
      y: Number(gsap.getProperty(filterIndicator, 'y')) || 0,
      scaleX: (parseFloat(filterIndicator.style.width) || width) * Number(gsap.getProperty(filterIndicator, 'scaleX')) / width,
      scaleY: (parseFloat(filterIndicator.style.height) || height) * Number(gsap.getProperty(filterIndicator, 'scaleY')) / height
    };
    gsap.killTweensOf(filterIndicator);
    gsap.set(filterIndicator, { width, height, x: button.offsetLeft, y: button.offsetTop, scaleX: 1, scaleY: 1 });
    filters.classList.add('has-indicator');
    if (animate && hadPosition && !reduced) gsap.fromTo(filterIndicator, current, {
      x: button.offsetLeft, y: button.offsetTop, scaleX: 1, scaleY: 1,
      duration: .5, ease: 'power4.out', overwrite: true
    });
  }
  function filterEdges() {
    edgeFades(filters, toolbar);
    toolbar.classList.toggle('can-scroll-start', filters.scrollLeft > 4);
    toolbar.classList.toggle('can-scroll-end', filters.scrollWidth - filters.clientWidth - filters.scrollLeft > 4);
  }
  if (filters && toolbar) {
  if (gsap) {
    filterIndicator = document.createElement('span');
    filterIndicator.className = 'library-filter-indicator';
    filterIndicator.setAttribute('aria-hidden', 'true');
    filters.prepend(filterIndicator);
    syncFilterIndicator();
    if ('ResizeObserver' in window) new ResizeObserver(() => syncFilterIndicator()).observe(filters);
  }
  filters.addEventListener('scroll', filterEdges, { passive: true });
  filters.addEventListener('focusin', event => {
    const button = event.target.closest('button');
    if (button) filters.scrollTo({ left: button.offsetLeft - filters.clientWidth / 2 + button.offsetWidth / 2, behavior: reduced ? 'instant' : 'smooth' });
  });
  if ('ResizeObserver' in window) new ResizeObserver(filterEdges).observe(filters);
  filterEdges();
  }
  document.addEventListener('kerolos:motion', event => {
    reduced = event.detail.reduced;
    syncFilterIndicator();
    if (reduced) { settleImage(); filterTween?.progress(1); gsap?.killTweensOf(items); items.forEach(item => { item.style.transform = ''; item.style.opacity = ''; }); }
  });
})();
