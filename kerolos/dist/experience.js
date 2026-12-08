/* Progressive enquiry steps: real progress, reversible choices, no data transmission. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const form = $('#inquiry-form');
  if (!form) return;
  const steps = [...form.querySelectorAll('[data-inquiry-step]')];
  const viewport = $('.inquiry-step-viewport');
  const progress = $('.inquiry-progress');
  const markers = [...progress.children];
  const next = $('#inquiry-next'), back = $('#inquiry-back'), submit = $('.form-submit');
  let current = 0;
  let reduced = document.documentElement.classList.contains('reduced-motion');
  const gsap = window.gsap;

  function showStep(index, moveFocus = true) {
    const direction = index > current ? 1 : index < current ? -1 : 0;
    const previousHeight = viewport.getBoundingClientRect().height;
    gsap?.killTweensOf(viewport); viewport.style.height = ''; viewport.style.overflow = '';
    current = Math.max(0, Math.min(steps.length - 1, index));
    form.dataset.step = String(current);
    gsap?.killTweensOf(steps);
    steps.forEach((step, i) => {
      step.hidden = i !== current;
      step.style.opacity = ''; step.style.transform = '';
      markers[i].classList.toggle('is-complete', i < current);
      if (i === current) markers[i].setAttribute('aria-current', 'step');
      else markers[i].removeAttribute('aria-current');
    });
    next.hidden = current === steps.length - 1;
    back.hidden = current === 0;
    submit.hidden = current !== steps.length - 1;
    if (moveFocus) {
      const title = steps[current].querySelector('h3');
      title.focus({ preventScroll: true });
      const top = title.getBoundingClientRect().top;
      const headerBottom = $('.header').getBoundingClientRect().bottom;
      if (top < headerBottom + 12 || top > innerHeight - 180) title.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' });
      $('#inquiry-step-status').textContent = `Steg ${current + 1} av ${steps.length}: ${markers[current].textContent}`;
      if (gsap && !reduced && direction) gsap.fromTo(steps[current], { opacity: 0, x: direction * 24 }, { opacity: 1, x: 0, duration: .38, ease: 'power3.out', clearProps: 'opacity,transform' });
      const nextHeight = viewport.getBoundingClientRect().height;
      if (gsap && !reduced && previousHeight > 0 && nextHeight > 0 && previousHeight !== nextHeight) {
        gsap.fromTo(viewport, { height: previousHeight, overflow: 'hidden' }, { height: nextHeight, duration: .46, ease: 'power3.inOut', clearProps: 'height,overflow', onComplete: () => window.ScrollTrigger?.refresh(true) });
      }
    }
    window.ScrollTrigger?.refresh(true);
    form.dispatchEvent(new Event('kerolos:inquiry-step'));
  }
  function validStep(index) {
    for (const input of steps[index].querySelectorAll('input,select,textarea')) {
      if (input.disabled) continue;
      if (input.id === 'names' || input.id === 'email') input.value = input.value.trim();
      if (!input.checkValidity()) {
        if (current !== index) showStep(index);
        input.reportValidity(); input.focus();
        return false;
      }
    }
    return true;
  }
  function showSelection() {
    const selected = [];
    const chosenPackage = form.querySelector('[name=package]:checked').value;
    const style = $('#style').value;
    if (chosenPackage !== 'Hjälp oss välja') selected.push(`Paket: ${chosenPackage}`);
    if (style !== 'En blandning' && style !== 'Inte bestämt') selected.push(`Bildstil: ${style}`);
    $('#inquiry-selection').textContent = selected.join(' · ');
    $('#inquiry-selection').hidden = selected.length === 0;
  }

  // Five styles are easier to recognize together. Keep the native select as the
  // no-JS fallback and single value source for gallery and enquiry integrations.
  const styleSelect = $('#style');
  const styleField = document.createElement('fieldset');
  styleField.className = 'package-choice style-choice';
  const styleLegend = document.createElement('legend');
  styleLegend.textContent = $('label[for="style"]').textContent;
  const styleOptions = document.createElement('div');
  styleOptions.className = 'package-options style-options';
  const styleChoices = [...styleSelect.options].map(option => {
    const label = document.createElement('label');
    const radio = document.createElement('input');
    radio.type = 'radio'; radio.name = 'visible-photo-style'; radio.value = option.value;
    const caption = document.createElement('span');
    caption.textContent = option.value === 'Inte bestämt' ? 'Hjälp oss välja' : option.value;
    label.append(radio, caption); styleOptions.append(label);
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      styleSelect.value = radio.value;
      styleSelect.dispatchEvent(new Event('change', { bubbles: true }));
    });
    return radio;
  });
  function syncStyleChoices() {
    styleChoices.forEach(radio => { radio.checked = radio.value === styleSelect.value; });
  }
  styleField.append(styleLegend, styleOptions);
  styleSelect.parentElement.before(styleField);
  styleSelect.parentElement.hidden = true;
  styleSelect.addEventListener('change', syncStyleChoices);
  document.addEventListener('kerolos:inquiry-choice', syncStyleChoices);
  form.addEventListener('reset', () => queueMicrotask(syncStyleChoices));
  syncStyleChoices();
  $('.inquiry-details')?.addEventListener('toggle', () => window.ScrollTrigger?.refresh(true));

  // Capture Enter and final submission before the existing local draft handler.
  form.noValidate = true;
  form.addEventListener('submit', event => {
    if (current < steps.length - 1) {
      event.preventDefault(); event.stopImmediatePropagation();
      if (validStep(current)) showStep(current + 1);
      return;
    }
    for (let i = 0; i < steps.length; i++) {
      if (!validStep(i)) { event.preventDefault(); event.stopImmediatePropagation(); return; }
    }
  }, true);
  next.addEventListener('click', () => { if (validStep(current)) showStep(current + 1); });
  back.addEventListener('click', () => showStep(current - 1));
  form.addEventListener('change', showSelection);
  document.addEventListener('kerolos:inquiry-choice', showSelection);
  document.addEventListener('kerolos:motion', event => {
    reduced = event.detail.reduced;
    if (reduced) { gsap?.killTweensOf([...steps, viewport]); viewport.style.height = ''; viewport.style.overflow = ''; steps.forEach(step => { step.style.opacity = ''; step.style.transform = ''; }); }
  });
  progress.hidden = false;
  document.addEventListener('kerolos:reset-inquiry', () => { showStep(0); syncStyleChoices(); showSelection(); });
  showStep(Number(form.dataset.resumeStep) || 0, false); showSelection();

})();
