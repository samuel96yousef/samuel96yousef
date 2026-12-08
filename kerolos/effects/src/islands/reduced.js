import { useSyncExternalStore } from 'react';

// The site has its own motion switch (footer) on top of the OS setting; app.js mirrors both
// into html.reduced-motion. Islands read that, so one choice governs the whole page.
const query = () => matchMedia('(prefers-reduced-motion: reduce)');
export const reducedMotion = () => document.documentElement.classList.contains('reduced-motion') || query().matches;

function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  const media = query();
  media.addEventListener('change', onChange);
  return () => { observer.disconnect(); media.removeEventListener('change', onChange); };
}

export const useReducedMotion = () => useSyncExternalStore(subscribe, reducedMotion, () => false);
