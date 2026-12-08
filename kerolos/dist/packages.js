/* One editorial package at a time; native articles remain the no-script fallback. */
(() => {
  'use strict';
  const showcase = document.querySelector('.package-showcase');
  if (!showcase) return;
  const tablist = showcase.querySelector('.package-tabs');
  const tabs = [...tablist.querySelectorAll('[role=tab]')];
  const panels = [...showcase.querySelectorAll('.package-scene')];
  const gsap = window.gsap;
  const indicator = document.createElement('span');
  indicator.className = 'package-tab-indicator'; indicator.setAttribute('aria-hidden', 'true');
  tablist.append(indicator); tablist.classList.add('has-indicator');
  let current = 1, reduced = document.documentElement.classList.contains('reduced-motion');
  let transition = null;
  function markCurrent(animate = true) {
    const target = { x: tabs[current].offsetLeft, width: tabs[current].offsetWidth };
    if (gsap) {
      gsap.killTweensOf(indicator);
      // Equal-width tabs: set geometry once and animate position on the compositor.
      gsap.set(indicator, { width: target.width });
      if (animate && !reduced) gsap.to(indicator, { x: target.x, duration: .38, ease: 'power3.inOut' });
      else gsap.set(indicator, target);
    } else { indicator.style.transform = `translateX(${target.x}px)`; indicator.style.width = `${target.width}px`; }
  }

  function settle() {
    transition?.kill(); transition = null;
    const targets = panels.flatMap(panel => [...panel.querySelectorAll('.package-scene-photo img,.package-story>*')]);
    gsap?.killTweensOf(targets);
    targets.forEach(el => { el.style.opacity = ''; el.style.transform = ''; el.style.clipPath = ''; });
  }
  function show(index, animate = true) {
    const direction = index < current ? -1 : 1;
    settle(); current = index;
    panels.forEach((panel, i) => {
      panel.hidden = i !== current;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tabs[i].id);
      panel.tabIndex = 0;
      tabs[i].setAttribute('aria-selected', String(i === current));
      tabs[i].tabIndex = i === current ? 0 : -1;
    });
    markCurrent(animate);
    if (animate && gsap && !reduced) {
      const panel = panels[current];
      transition = gsap.timeline({ onComplete: () => { transition = null; } })
        .fromTo(panel.querySelector('.package-scene-photo img'), { scale: 1.025, xPercent: direction * 1.5, opacity: .35 }, { scale: 1, xPercent: 0, opacity: 1, duration: .55, ease: 'power3.out', clearProps: 'transform,opacity' }, 0)
        .fromTo(panel.querySelectorAll('.package-story>*'), { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: .35, stagger: .025, ease: 'power3.out', clearProps: 'transform,opacity' }, .04);
    }
    window.ScrollTrigger?.refresh(true);
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => { if (index !== current) show(index); });
    tab.addEventListener('keydown', event => {
      const key = event.key;
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(key)) return;
      event.preventDefault();
      const next = key === 'Home' ? 0 : key === 'End' ? tabs.length - 1 : (index + (key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[next].focus({ preventScroll: true }); show(next);
    });
  });
  document.addEventListener('kerolos:motion', event => { reduced = event.detail.reduced; if (reduced) { settle(); markCurrent(false); } });
  if ('ResizeObserver' in window) new ResizeObserver(() => markCurrent(false)).observe(tablist);
  showcase.classList.add('is-enhanced');
  document.querySelector('.package-comparison')?.addEventListener('toggle', () => window.ScrollTrigger?.refresh(true));
  tablist.hidden = false;
  show(current, false);
})();
