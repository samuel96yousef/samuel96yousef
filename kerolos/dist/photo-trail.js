/* A continuous photographic trail, using the site's shared GSAP clock.
 * Distance-based history keeps the spacing independent of pointer-event frequency.
 * The mounted photographs remain the accessible no-JS / reduced-motion fallback.
 */
(() => {
  'use strict';
  const art = document.querySelector('[data-photo-trail]'), gsap = window.gsap;
  if (!art || !gsap?.ticker) return;
  const trail = art.querySelector('.hero-trail'), controls = art.querySelector('.hero-trail-controls');
  const play = controls.querySelector('.hero-trail-play'), open = controls.querySelector('.hero-trail-open');
  const fallback = [...art.querySelectorAll('.hero-plane-main,.hero-plane-detail')];
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const photographs = [...document.querySelectorAll('.stack-card img')].map(image => image.getAttribute('src'));
  photographs.push('/assets/couple.jpg','/assets/details.jpg','/assets/celebration.jpg','/assets/lakeside.jpg');
  if (photographs.length < 2) return;
  const count = Math.min(10, photographs.length), perspective = 1100;
  const returnDuration = 1.55, idleDelay = 2.8;
  let width = 600, height = 600, cardWidth = 300, measured = false;
  let ready = false, running = false, visible = false, userPaused = false, overControls = false, pageHidden = false, disposed = false;
  let reduced = document.documentElement.classList.contains('reduced-motion');
  let generation = 0, elapsed = 0, lastInput = 0, returnStarted = 0, mode = 'auto', cursor = null, imageReadiness;
  const states = [], base = [], path = [], offsets = [], returnFrom = [], cleanups = [];
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const distance = (a, b) => Math.hypot((a.x-b.x)*width, (a.y-b.y)*height);
  const mix = (a, b, t) => ({ x: a.x+(b.x-a.x)*t, y: a.y+(b.y-a.y)*t });
  const smooth = t => t*t*t*(t*(t*6-15)+10);

  // Equal screen-space distances, rather than equal Bézier parameters. The tail
  // stays in the photographic column, leaving the headline and CTA undisturbed.
  function buildCurve() {
    const samples = [], lengths = [0];
    for (let i = 0; i <= 80; i++) {
      const t = i/80, u = 1-t;
      const point = {
        x: u*u*u*.63 + 3*u*u*t*.99 + 3*u*t*t*.62 + t*t*t*.20,
        y: u*u*u*.25 + 3*u*u*t*.62 + 3*u*t*t*1.02 + t*t*t*.83
      };
      if (i) lengths.push(lengths[i-1]+distance(point,samples[i-1]));
      samples.push(point);
    }
    let segment = 1;
    for (let i = 0; i < count; i++) {
      const position = lengths[80]*i/(count-1);
      while (segment < 80 && lengths[segment] < position) segment++;
      base[i] = mix(samples[segment-1],samples[segment],(position-lengths[segment-1])/(lengths[segment]-lengths[segment-1]));
    }
  }
  function idlePoint(index) {
    const depth = index/(count-1), phase = elapsed*.33-depth*.7;
    return {
      x: base[index].x+Math.sin(phase)*.022,
      y: base[index].y+Math.sin(elapsed*.41-depth*.9)*.018
    };
  }
  const cards = Array.from({ length: count }, (_, index) => {
    const card = document.createElement('div'), image = document.createElement('img');
    const depth = index/(count-1);
    card.className = 'hero-trail-card';
    card.style.zIndex = String(count-index);
    card.style.opacity = String(1-Math.pow(depth,1.4)*.72);
    card.style.filter = index < 2 ? 'none' : `blur(${(Math.pow(depth,1.8)*3.2).toFixed(2)}px)`;
    image.alt = ''; image.draggable = false; image.decoding = 'async'; image.loading = 'lazy';
    image.dataset.src = photographs[index];
    card.append(image); trail.append(card);
    states.push({ x: 0, y: 0, vx: 0, vy: 0, angle: -index*.3 });
    return card;
  });

  function render() {
    states.forEach((point, index) => {
      const z = -index*86, projection = perspective/(perspective-z);
      // Compensate projection so path distances are measured in the visible plane.
      const x = width*.5+(point.x*width-width*.5)/projection;
      const y = height*.5+(point.y*height-height*.5)/projection;
      cards[index].style.transform = `translate3d(${x.toFixed(3)}px, ${y.toFixed(3)}px, ${z}px) translate(-50%, -50%) rotate(${point.angle.toFixed(3)}deg) rotateY(${-index*.5}deg)`;
    });
  }
  function seedPath() {
    path.length = 0;
    let travelled = 0;
    states.forEach((point, index) => {
      if (index) travelled += distance(point,states[index-1]);
      offsets[index] = travelled;
      path.push({ x: point.x, y: point.y, at: -travelled });
    });
  }
  function recordHead() {
    const head = states[0], travelled = distance(head,path[0]);
    // Subpixel residuals are retained against the last sample, never discarded.
    if (travelled >= 1) path.unshift({ x: head.x, y: head.y, at: path[0].at+travelled });
    const cutoff = path[0].at-offsets[count-1]-cardWidth;
    while (path.length > 2 && path[path.length-2].at < cutoff) path.pop();
  }
  function historyPoint(index) {
    const head = states[0];
    const newest = { x: head.x, y: head.y, at: path[0].at+distance(head,path[0]) };
    const position = newest.at-offsets[index];
    let previous = newest;
    for (const point of path) {
      if (point.at <= position) {
        const span = previous.at-point.at;
        return span > .0001 ? mix(point,previous,(position-point.at)/span) : point;
      }
      previous = point;
    }
    return path[path.length-1];
  }
  function beginReturn() {
    if (mode !== 'pointer') return;
    mode = 'return'; returnStarted = elapsed;
    states.forEach((point,index) => { returnFrom[index] = { x: point.x, y: point.y }; });
    art.dataset.trailMode = mode;
  }
  function measure() {
    const rect = art.getBoundingClientRect();
    width = rect.width || art.clientWidth || 600;
    height = rect.height || art.clientHeight || 600;
    cardWidth = clamp(width*.62,200,370);
    art.style.setProperty('--trail-card-width',`${cardWidth}px`);
    buildCurve();
    if (!measured) {
      states.forEach((point,index) => Object.assign(point,idlePoint(index)));
      measured = true;
    }
    if (mode === 'pointer') { seedPath(); beginReturn(); }
    render();
  }
  // Exact critically damped spring solution: stable across frame rates, with
  // release velocity preserved and no sustained oscillation.
  function spring(point,target,seconds,frequency) {
    const decay = Math.exp(-frequency*seconds);
    for (const [axis,velocity] of [['x','vx'],['y','vy']]) {
      const displacement = point[axis]-target[axis];
      const momentum = point[velocity]+frequency*displacement;
      point[axis] = target[axis]+(displacement+momentum*seconds)*decay;
      point[velocity] = (point[velocity]-frequency*momentum*seconds)*decay;
    }
  }
  function tick(_, delta = 16.67) {
    if (!running) return;
    const seconds = clamp(delta/1000,0,.05);
    elapsed += seconds;
    if (mode === 'pointer' && elapsed-lastInput > idleDelay) beginReturn();
    const returning = mode === 'return';
    const blend = returning ? smooth(clamp((elapsed-returnStarted)/returnDuration,0,1)) : 1;
    states.forEach((point,index) => {
      let target;
      if (mode === 'pointer') target = index ? historyPoint(index) : cursor;
      else target = returning ? mix(returnFrom[index],idlePoint(index),blend) : idlePoint(index);
      spring(point,target,seconds,17-index*.45);
      if (mode === 'pointer' && index === 0) recordHead();
      const tilt = -index*.3+clamp(point.vx*14-point.vy*3,-4.5,4.5);
      point.angle += (tilt-point.angle)*(1-Math.exp(-seconds*9));
    });
    if (returning && blend === 1) { mode = 'auto'; art.dataset.trailMode = mode; }
    render();
  }
  function blocked() {
    return reduced || userPaused || overControls || !visible || document.hidden || pageHidden ||
      Boolean(document.querySelector('dialog[open]')) || Boolean(art.closest('[inert]')) || document.activeElement === open;
  }
  function reconcile() {
    const shouldRun = ready && !disposed && !blocked();
    if (shouldRun !== running) {
      running = shouldRun;
      if (running) gsap.ticker.add(tick); else gsap.ticker.remove(tick);
    }
    art.dataset.trailState = !ready ? 'fallback' : running ? 'playing' : 'paused';
    play.setAttribute('aria-pressed',String(userPaused));
    play.setAttribute('aria-label',userPaused ? 'Spela bildspåret' : 'Pausa bildspåret');
    play.querySelector('use').setAttribute('href',`/assets/icons/lucide.svg#${userPaused ? 'play' : 'pause'}`);
  }
  function restore() {
    const returnFocus = controls.contains(document.activeElement);
    generation++; ready = false; mode = 'auto'; overControls = false;
    reconcile();
    art.classList.remove('has-photo-trail');
    trail.hidden = true; controls.hidden = true;
    fallback.forEach(element => { element.inert = false; element.removeAttribute('aria-hidden'); });
    if (returnFocus) art.querySelector('.hero-image').focus({ preventScroll: true });
  }
  function loadImage(image,index) {
    image.loading = 'eager'; image.fetchPriority = index ? 'low' : 'high'; image.src = image.dataset.src;
    if (image.decode) return image.decode();
    if (image.complete) return image.naturalWidth ? Promise.resolve() : Promise.reject(new Error('Image unavailable'));
    return new Promise((resolve,reject) => {
      image.onload = () => { image.onload = image.onerror = null; resolve(); };
      image.onerror = () => { image.onload = image.onerror = null; reject(new Error('Image unavailable')); };
    });
  }
  async function enable() {
    if (ready || reduced || disposed || fallback.some(element => element.contains(document.activeElement))) return;
    const token = ++generation;
    // Decode the complete composition before revealing it; never show blank cards.
    try {
      imageReadiness ||= Promise.all(cards.map((card,index) => loadImage(card.firstElementChild,index)));
      await imageReadiness;
    } catch (_) { imageReadiness = null; return; }
    if (token !== generation || reduced || disposed || fallback.some(element => element.contains(document.activeElement))) return;
    ready = true; mode = 'auto'; trail.hidden = false; controls.hidden = false;
    states.forEach((point,index) => Object.assign(point,idlePoint(index),{ vx: 0, vy: 0 }));
    fallback.forEach(element => { element.inert = true; element.setAttribute('aria-hidden','true'); });
    art.classList.add('has-photo-trail'); art.dataset.trailMode = mode;
    measure(); reconcile();
  }
  function move(event) {
    if (!ready || !fine.matches || blocked() || event.pointerType === 'touch' || controls.contains(event.target)) return;
    const rect = art.getBoundingClientRect();
    const marginX = Math.min(.44,(cardWidth/2+12)/width), marginY = Math.min(.36,(cardWidth/3+12)/height);
    const next = { x: clamp((event.clientX-rect.left)/width,marginX,1-marginX), y: clamp((event.clientY-rect.top)/height,marginY,1-marginY) };
    if (mode === 'pointer' && distance(next,cursor) < .5) return;
    if (mode !== 'pointer') { seedPath(); mode = 'pointer'; art.dataset.trailMode = mode; }
    cursor = next; lastInput = elapsed;
  }
  function listen(target,type,callback,options) {
    target.addEventListener(type,callback,options);
    cleanups.push(() => target.removeEventListener(type,callback,options));
  }
  listen(art,'pointermove',move,{ passive: true });
  listen(art,'pointerleave',() => { beginReturn(); overControls = false; reconcile(); });
  listen(controls,'pointerenter',event => { if (fine.matches && event.pointerType !== 'touch') { overControls = true; reconcile(); } });
  listen(controls,'pointerleave',() => { overControls = false; reconcile(); });
  listen(art,'focusin',reconcile);
  listen(art,'focusout',() => queueMicrotask(() => { if (!ready) enable(); reconcile(); }));
  listen(play,'click',() => { userPaused = !userPaused; reconcile(); });
  listen(document,'visibilitychange',() => { if (document.hidden) overControls = false; reconcile(); });
  listen(document,'kerolos:dialog-change',reconcile);
  listen(document,'kerolos:motion',event => {
    reduced = Boolean(event.detail?.reduced ?? document.documentElement.classList.contains('reduced-motion'));
    if (reduced) restore(); else enable();
  });
  listen(window,'pageshow',() => { pageHidden = false; reconcile(); });
  listen(window,'pagehide',event => {
    pageHidden = true; reconcile();
    if (!event.persisted) { disposed = true; generation++; cleanups.forEach(cleanup => cleanup()); }
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; reconcile(); },{ threshold: 0 });
    observer.observe(art); cleanups.push(() => observer.disconnect());
  } else visible = true;
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure); observer.observe(art); cleanups.push(() => observer.disconnect());
  } else listen(window,'resize',measure,{ passive: true });
  const main = art.closest('main');
  if (main && 'MutationObserver' in window) {
    const observer = new MutationObserver(reconcile);
    observer.observe(main,{ attributes: true, attributeFilter: ['inert'] });
    cleanups.push(() => observer.disconnect());
  }
  measure(); enable();
})();
