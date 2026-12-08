/* Contact-page draft: local only, no booking or data transmission. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const form = $('#inquiry-form');
  if (!form) return;
  const dateInput = $('#date');
  const today = new Date();
  const localDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
  dateInput.min = localDate;
  $('#date-unknown').addEventListener('change', event => {
    dateInput.disabled = event.target.checked;
    if (event.target.checked) dateInput.value = '';
    dateInput.setCustomValidity('');
  });
  dateInput.addEventListener('input', () => dateInput.setCustomValidity(''));

  const remember = $('#remember-draft'), storageStatus = $('#draft-storage-status');
  const storageKey = 'kerolos-inquiry-draft-v1';
  const limits = { names:120, email:180, venue:180, message:3000, date:10, style:40 };
  function restore(saved) {
    if (saved?.version !== 1 || !saved.fields || typeof saved.fields !== 'object') return false;
    for (const [name, max] of Object.entries(limits)) {
      if (typeof saved.fields[name] === 'string') form.elements[name].value = saved.fields[name].slice(0, max);
    }
    const option = [...form.querySelectorAll('[name="package"]')].find(input => input.value === saved.fields.package);
    if (option) option.checked = true;
    if (!$('#style').value) $('#style').value = 'En blandning';
    $('#date-unknown').checked = saved.fields.dateUnknown === true;
    dateInput.disabled = $('#date-unknown').checked;
    if (dateInput.disabled) dateInput.value = '';
    form.dataset.resumeStep = String(Number.isInteger(saved.step) && saved.step >= 0 && saved.step <= 2 ? saved.step : 0);
    return true;
  }
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || 'null');
    if (restore(saved)) { remember.checked = true; storageStatus.textContent = 'Ert sparade utkast är återställt i den här fliken.'; }
  } catch (_) { /* Invalid or unavailable storage never blocks the enquiry. */ }
  // Carry a package or style from another page without putting personal data in URLs.
  const params = new URLSearchParams(location.search), routes = window.KerolosRoutes;
  const fromPackage = Object.hasOwn(routes.packages, params.get('paket')) ? routes.packages[params.get('paket')] : null;
  const fromStyle = Object.hasOwn(routes.styles, params.get('stil')) ? routes.styles[params.get('stil')] : null;
  if (fromPackage) [...form.querySelectorAll('[name="package"]')].find(input => input.value === fromPackage).checked = true;
  if (fromStyle) $('#style').value = fromStyle;
  function save() {
    if (!remember.checked) return;
    const fields = {};
    for (const [name, max] of Object.entries(limits)) fields[name] = form.elements[name].value.slice(0, max);
    fields.package = form.querySelector('[name="package"]:checked').value;
    fields.dateUnknown = $('#date-unknown').checked;
    try { sessionStorage.setItem(storageKey, JSON.stringify({ version:1, fields, step:Number(form.dataset.step || 0) })); }
    catch (_) { storageStatus.textContent = 'Webbläsaren kunde inte spara utkastet. Behåll sidan öppen eller ladda ned utkastet.'; }
  }
  function removeSavedDraft() {
    try { sessionStorage.removeItem(storageKey); return true; }
    catch (_) { return false; }
  }
  remember.addEventListener('change', () => {
    if (remember.checked) { storageStatus.textContent = 'Utkastet sparas bara i den här fliken.'; save(); }
    else { storageStatus.textContent = removeSavedDraft() ? 'Sparandet är avstängt. Den sparade kopian är raderad.' : 'Sparandet är avstängt. Webbläsaren blockerar åtkomst till lagringen. Rensa webbplatsdata i webbläsaren för att radera en eventuell sparad kopia.'; }
  });
  form.addEventListener('input', save); form.addEventListener('change', save);
  form.addEventListener('kerolos:inquiry-step', save);
  document.addEventListener('kerolos:inquiry-choice', save);
  window.addEventListener('pagehide', save);
  $('#clear-draft').addEventListener('click', () => {
    const removed = removeSavedDraft();
    form.reset(); remember.checked = false; dateInput.disabled = false; dateInput.setCustomValidity('');
    draft = null; $('#inquiry-summary').replaceChildren(); $('#download-status').textContent = '';
    form.dataset.resumeStep = '0'; form.dataset.step = '0';
    const clean = new URL(location.href); clean.searchParams.delete('paket'); clean.searchParams.delete('stil');
    history.replaceState(history.state, '', clean.pathname + clean.search + clean.hash);
    dateInput.dispatchEvent(new Event('input', { bubbles:true }));
    document.dispatchEvent(new Event('kerolos:reset-inquiry'));
    document.dispatchEvent(new Event('kerolos:inquiry-choice'));
    storageStatus.textContent = removed ? 'Utkastet och den sparade kopian är raderade.' : 'Formuläret är rensat. Webbläsaren blockerar åtkomst till lagringen. Rensa webbplatsdata i webbläsaren för att radera en eventuell sparad kopia.';
  });

  // Drafts never leave this browser; optional session storage is controlled above.
  let draft = null;
  function formatDate(value) { return value ? new Intl.DateTimeFormat('sv-SE', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(`${value}T12:00:00`)) : 'Inte bestämt ännu'; }
  $('#inquiry-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (dateInput.value && dateInput.value < localDate) { dateInput.setCustomValidity('Välj dagens datum eller ett framtida datum.'); dateInput.reportValidity(); return; }
    const fields = ['names', 'email'];
    for (const name of fields) {
      const input = form.elements[name];
      input.value = input.value.trim();
      if (!input.reportValidity()) return;
    }
    const data = new FormData(form);
    draft = { 'Era namn': data.get('names') || 'Inte angivet', 'E-post': data.get('email') || 'Inte angiven', 'Bröllopsdatum': formatDate(data.get('date')), 'Plats': String(data.get('venue')).trim() || 'Inte bestämt ännu', 'Paket': data.get('package'), 'Bildstil': data.get('style'), 'Era planer': String(data.get('message')).trim() || 'Vi berättar mer när vi hörs.' };
    $('#inquiry-summary').replaceChildren();
    Object.entries(draft).forEach(([label, value]) => {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = label; dd.textContent = value;
      $('#inquiry-summary').append(dt, dd);
    });
    $('#download-status').textContent = '';
    document.dispatchEvent(new Event('kerolos:open-inquiry'));
  });
  $('.form-submit').disabled = false;
  $('#download-inquiry').addEventListener('click', () => {
    if (!draft) return;
    const text = `FÖRFRÅGAN OM BRÖLLOPSFOTOGRAFERING – KEROLOS\nUTKAST – INTE SKICKAT\n\nHej Kerolos!\nVi vill gärna prata om vår bröllopsfotografering.\n\n${Object.entries(draft).map(([key, value]) => `${key}: ${value}`).join('\n\n')}\n\nDet här dokumentet är ett utkast från webbplatsens förhandsversion. Ingen förfrågan eller bokning har skickats.\n`;
    const url = URL.createObjectURL(new Blob(['\uFEFF', text], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'var-forfragan-till-kerolos.txt'; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    $('#download-status').textContent = 'Nedladdningen har startat. Utkastet har inte skickats till Kerolos.';
  });

})();
