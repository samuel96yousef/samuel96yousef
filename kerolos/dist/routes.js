/* Only known, nonpersonal preferences travel in URLs. */
(() => {
  const packages = { 'det-lilla': 'Det lilla', berattelsen: 'Berättelsen', allt: 'Allt' };
  const styles = { blandning: 'En blandning', dokumentart: 'Dokumentärt', editorial: 'Editorial', cinematiskt: 'Cinematiskt', obestamt: 'Inte bestämt' };
  function inquiryURL(choice = {}) {
    const params = new URLSearchParams();
    const key = (entries, value) => Object.keys(entries).find(key => entries[key] === value);
    const pkg = key(packages, choice.package), style = key(styles, choice.style);
    if (pkg) params.set('paket', pkg);
    if (style) params.set('stil', style);
    return '/kontakt/' + (params.size ? '?' + params.toString() : '');
  }
  function navigate(url, replace = false) {
    const target = new URL(url, location.origin);
    if (target.origin !== location.origin) return;
    const event = new CustomEvent('kerolos:navigate', { cancelable: true, detail: { url: target.pathname + target.search + target.hash } });
    if (document.dispatchEvent(event)) location[replace ? 'replace' : 'assign'](event.detail.url);
  }
  window.KerolosRoutes = { packages, styles, inquiryURL, navigate };
  const oldSections = { '#bildbibliotek': '/bilder/', '#om': '/om/', '#paket': '/paket/', '#kontakt': '/kontakt/' };
  if (location.pathname === '/' && oldSections[location.hash] && !document.getElementById(location.hash.slice(1))) navigate(oldSections[location.hash], true);
})();
