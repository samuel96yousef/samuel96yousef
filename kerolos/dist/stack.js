/* Large automatic photo stack. Card depth and the resizing control are informed by
 * Dqnamo Kitchen; the stack-to-grid composition follows the user's video.
 * GSAP is shared with the existing site. Images counter-scale to stay undistorted.
 */
(() => {
  'use strict';
  const stage = document.querySelector('.stack-stage');
  if (!stage) return;
  const grid = stage.querySelector('.stack-grid');
  const cards = [...grid.querySelectorAll('[data-anm-stk-card]')];
  const images = cards.map(card => card.querySelector('img'));
  const imageSizes = images.map(image => ({
    width: Number(image.getAttribute('width')) || image.naturalWidth || 1400,
    height: Number(image.getAttribute('height')) || image.naturalHeight || 1050
  }));
  const frames = cards.map(card => card.querySelector('.photo-button'));
  const openIcons = cards.map(card => card.querySelector('.photo-open'));
  const controls = document.querySelector('#stack-controls');
  const play = document.querySelector('#stack-play'), expand = document.querySelector('#stack-expand');
  const gsap = window.gsap;
  if (!gsap) return;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const rotations = [0, -2.8, 2.4, -4, 3.8, -1.8];
  const gridAt = 3.25, foldAt = 8.75, cycle = 11.35;
  let reduced = document.documentElement.classList.contains('reduced-motion');
  let motion = null, generation = 0, resizeFrame = 0;
  let visible = false, hovered = false, userPaused = false, lockedGrid = false, lastLabel = '';
  let cornerRadius = 24;

  function frame() {
    const styles = getComputedStyle(stage);
    const height = stage.clientHeight - parseFloat(styles.paddingTop || 0) - parseFloat(styles.paddingBottom || 0);
    return { width: stage.clientWidth * .92, height: Math.max(160, height) * .88 };
  }
  function packed(card, index) {
    const size = frame(), depth = 1 - index * .012;
    return {
      x: grid.clientWidth / 2 - card.offsetLeft - card.offsetWidth / 2 + (index % 2 ? -1 : 1) * index * 2,
      y: grid.clientHeight / 2 - card.offsetTop - card.offsetHeight / 2 + index * 2,
      scaleX: size.width / Math.max(1, card.offsetWidth) * depth,
      scaleY: size.height / Math.max(1, card.offsetHeight) * depth,
      rotation: rotations[index],
    };
  }
  function fanned(card, index) {
    const pose = packed(card, index);
    return { ...pose, x: pose.x + (index - 2.5) * stage.clientWidth * .025,
      y: pose.y - Math.sin((index + .5) / cards.length * Math.PI) * 18,
      scaleX: pose.scaleX * .82, scaleY: pose.scaleY * .82, rotation: (index - 2.5) * 4 };
  }
  function poseVars(card, index, measure) {
    return Object.fromEntries(['x','y','scaleX','scaleY','rotation'].map(key => [key, () => measure(card, index)[key]]));
  }
  function setLabel(label) {
    if (label === lastLabel) return;
    lastLabel = label;
    const span = play.querySelector('span'), oldWidth = play.getBoundingClientRect().width;
    gsap.killTweensOf([play, span]);
    span.textContent = label;
    const style = getComputedStyle(play);
    const iconWidth = play.querySelector('.ui-icon')?.getBoundingClientRect().width || 16;
    const width = span.scrollWidth + iconWidth + (parseFloat(style.columnGap) || 8) + parseFloat(style.paddingLeft) + parseFloat(style.paddingRight) + 2;
    if (!reduced && oldWidth && width) {
      gsap.fromTo(play, { width: oldWidth }, { width, duration: .28, ease: 'power3.out', clearProps: 'width' });
      gsap.fromTo(span, { opacity: .3, y: 6 }, { opacity: 1, y: 0, duration: .2, ease: 'power3.out', clearProps: 'transform,opacity' });
    } else gsap.set([play, span], { clearProps: 'width,transform,opacity' });
  }
  function updateControl() {
    setLabel(lockedGrid ? 'Spela igen' : userPaused ? 'Spela' : 'Pausa');
    play.setAttribute('aria-label', lockedGrid ? 'Spela animationen igen' : userPaused ? 'Spela animationen' : 'Pausa animationen');
    play.setAttribute('aria-pressed', String(userPaused || lockedGrid));
    play.querySelector('use')?.setAttribute('href', `/assets/icons/lucide.svg#${userPaused || lockedGrid ? 'play' : 'pause'}`);
  }
  function canPlay() {
    return visible && !reduced && !userPaused && !lockedGrid && !document.hidden &&
      !document.querySelector('dialog[open]') && !grid.contains(document.activeElement) &&
      !(hovered && stage.dataset.state === 'grid');
  }
  function updatePlayback() {
    if (motion) { if (canPlay()) motion.play(); else motion.pause(); }
    updateControl();
  }
  function syncAccess() {
    const time = motion?.time() ?? gridAt;
    const open = reduced || lockedGrid || (time >= gridAt && time < foldAt);
    cards.forEach((card, i) => {
      card.inert = !open && i !== 0;
      const x = Number(gsap.getProperty(card, 'scaleX')) || 1, y = Number(gsap.getProperty(card, 'scaleY')) || 1;
      // Fit the whole source to the visible frame. Scaling an already-cropped grid
      // thumbnail loses detail and crops faces twice, especially on portrait screens.
      const width = card.offsetWidth * x, height = card.offsetHeight * y;
      const source = imageSizes[i], cover = Math.max(width / source.width, height / source.height);
      const focalY = frames[i].dataset.photo === 'embrace' ? .28 : .5;
      const offsetX = (width - source.width * cover) * .5 / x;
      const offsetY = (height - source.height * cover) * focalY / y;
      images[i].style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${cover / x}, ${cover / y})`;
      // Keep the visible corners circular while the outer card scales nonuniformly.
      frames[i].style.borderRadius = `${cornerRadius / x}px / ${cornerRadius / y}px`;
      // The button keeps its 44px visual size and 16px inset at every card scale.
      if (openIcons[i]) {
        openIcons[i].style.transform = `scale(${1 / x}, ${1 / y})`;
        openIcons[i].style.right = `${16 / x}px`;
        openIcons[i].style.bottom = `${16 / y}px`;
      }
    });
    expand.hidden = open;
    stage.dataset.state = open ? 'grid' : time < .85 || time > cycle - .7 ? 'stack' : 'unfolding';
    if (open && (hovered || grid.contains(document.activeElement))) motion?.pause();
  }
  function clear() {
    ++generation;
    motion?.kill(); motion = null;
    gsap.killTweensOf([play, play.querySelector('span')]);
    gsap.set(cards, { clearProps: 'transform,zIndex' });
    images.forEach(img => {
      ['transform','width','height','max-width','position','top','left','transform-origin'].forEach(property => img.style.removeProperty(property));
    });
    frames.forEach(frame => { frame.style.borderRadius = ''; });
    openIcons.forEach(icon => { if (icon) { icon.style.transform = ''; icon.style.right = ''; icon.style.bottom = ''; } });
    gsap.set([play, play.querySelector('span')], { clearProps: 'width,transform,opacity' });
    cards.forEach(card => { card.inert = false; });
    controls.hidden = true; expand.hidden = true;
    stage.classList.remove('is-animated'); stage.dataset.state = 'grid';
  }
  async function build(preserveTime = false) {
    const time = preserveTime ? motion?.totalTime() || 0 : 0;
    clear();
    if (reduced) return;
    const token = generation;
    await (document.fonts?.ready || Promise.resolve());
    if (token !== generation || reduced) return;
    stage.classList.add('is-animated'); controls.hidden = false;
    images.forEach((image, i) => Object.assign(image.style, {
      width: `${imageSizes[i].width}px`, height: `${imageSizes[i].height}px`, maxWidth: 'none',
      position: 'absolute', top: '0px', left: '0px', transformOrigin: '0 0'
    }));
    cornerRadius = parseFloat(getComputedStyle(stage).getPropertyValue('--stack-radius')) || 24;
    motion = gsap.timeline({ id: 'kerolos-photo-stack', paused: true, repeat: -1, onUpdate: syncAccess });
    motion.to({ value: 0 }, { value: 1, duration: cycle, ease: 'none' }, 0);
    cards.forEach((card, index) => {
      gsap.set(card, { zIndex: cards.length - index });
      motion.fromTo(card, poseVars(card, index, packed), { ...poseVars(card, index, fanned), duration: .8, ease: 'power2.inOut', force3D: false }, .85)
        .to(card, { x: 0, y: 0, scaleX: 1, scaleY: 1, rotation: 0, duration: 1.25, ease: 'power3.inOut' }, 1.5 + index * .07)
        .to(card, { ...poseVars(card, index, packed), duration: 1.65, ease: 'power3.inOut' }, foldAt + (cards.length - 1 - index) * .06);
    });
    motion.addLabel('grid', gridAt);
    if (lockedGrid) motion.time(gridAt); else motion.totalTime(time);
    syncAccess(); updatePlayback();
    window.ScrollTrigger?.refresh(true);
  }
  play.addEventListener('click', () => {
    if (!motion) return;
    if (lockedGrid) { lockedGrid = false; userPaused = false; motion.time(0); }
    else userPaused = !userPaused;
    updatePlayback();
  });
  expand.addEventListener('click', () => {
    if (!motion) return;
    lockedGrid = true; userPaused = true;
    motion.pause().time(gridAt); syncAccess(); updateControl();
    cards[0].querySelector('button').focus({ preventScroll: true });
  });
  grid.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse' && finePointer.matches) { hovered = true; updatePlayback(); } });
  grid.addEventListener('pointerleave', () => { hovered = false; updatePlayback(); });
  grid.addEventListener('focusin', updatePlayback);
  grid.addEventListener('focusout', () => queueMicrotask(updatePlayback));
  document.addEventListener('visibilitychange', updatePlayback);
  document.addEventListener('kerolos:dialog-change', updatePlayback);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const entry = entries[0]; visible = entry.isIntersecting && (entry.intersectionRatio ?? 1) >= .5; updatePlayback();
    }, { threshold: [0, .5, 1] });
    observer.observe(stage);
  } else visible = true;
  let measured = '';
  function resized() {
    const signature = `${stage.clientWidth}:${stage.clientHeight}:${grid.clientWidth}:${grid.clientHeight}`;
    if (signature === measured) return;
    measured = signature;
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => build(true));
  }
  if ('ResizeObserver' in window) { const observer = new ResizeObserver(resized); observer.observe(stage); observer.observe(grid); }
  else window.addEventListener('resize', resized, { passive: true });
  document.addEventListener('kerolos:motion', event => { reduced = event.detail.reduced; build(); });
  build();
})();
