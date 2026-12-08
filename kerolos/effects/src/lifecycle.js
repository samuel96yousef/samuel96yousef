// Decorative renderers never own navigation, focus, form state or the page's scroll.
export function watchMaterial(element, create) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false, instance = null, pending = false, failed = false, destroyed = false;
  const reduced = () => preference.matches || document.documentElement.classList.contains('reduced-motion');
  const blocked = () => document.hidden || !!document.querySelector('dialog[open]') || document.getElementById('mobile-menu')?.hidden === false;
  async function refresh() {
    if (destroyed) return;
    if (reduced() || navigator.connection?.saveData) {
      instance?.dispose(); instance = null;
      element.dataset.materialState = 'fallback';
      return;
    }
    if (!visible || blocked()) {
      instance?.stop();
      if (instance) element.dataset.materialState = 'paused';
      return;
    }
    if (instance) { instance.start(); element.dataset.materialState = 'ready'; return; }
    if (pending || failed) return;
    pending = true; element.dataset.materialState = 'loading';
    try {
      const created = await create();
      pending = false;
      if (destroyed || reduced() || navigator.connection?.saveData) { created.dispose(); return; }
      instance = created;
      refresh();
    } catch (_) {
      pending = false; failed = true;
      if (!destroyed) element.dataset.materialState = 'unavailable';
    }
  }
  const visibility = new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting && entry.intersectionRatio > 0);
    refresh();
  }, { threshold: [0, .01] });
  visibility.observe(element);
  const overlays = new MutationObserver(refresh);
  document.querySelectorAll('dialog, #mobile-menu').forEach(node => overlays.observe(node, { attributes: true, attributeFilter: ['open', 'hidden'] }));
  document.addEventListener('visibilitychange', refresh);
  document.addEventListener('kerolos:motion', refresh);
  preference.addEventListener('change', refresh);
  return {
    refresh,
    destroy() {
      destroyed = true; visibility.disconnect(); overlays.disconnect();
      document.removeEventListener('visibilitychange', refresh);
      document.removeEventListener('kerolos:motion', refresh);
      preference.removeEventListener('change', refresh);
      instance?.dispose(); instance = null;
    }
  };
}
