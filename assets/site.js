(() => {
  'use strict';
  const nav = document.getElementById('site-nav');
  const menuToggle = document.getElementById('menu-toggle');
  if (nav && menuToggle) {
    function closeNav() {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    }
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));
    window.addEventListener('resize', () => { if (innerWidth > 920) closeNav(); });
  }

  const filterButtons = [...document.querySelectorAll('[data-project-filter]')];
  const projectCards = [...document.querySelectorAll('[data-project-category]')];
  const count = document.getElementById('project-count');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.projectFilter;
    let shown = 0;
    projectCards.forEach(card => {
      const match = category === 'all' || category === card.dataset.projectCategory;
      card.hidden = !match;
      if (match) shown++;
    });
    filterButtons.forEach(candidate => candidate.setAttribute('aria-pressed', String(candidate === button)));
    if (count) count.textContent = 'Showing ' + shown + ' ' + (shown === 1 ? 'project' : 'projects') + '.';
  }));

  const lightbox = document.getElementById('lightbox');
  if (lightbox && typeof lightbox.showModal === 'function') {
    const image = document.getElementById('lightbox-image');
    const caption = document.getElementById('lightbox-caption');
    const photoButtons = [...document.querySelectorAll('[data-photo]')];
    let current = 0;
    const show = index => {
      current = (index + photoButtons.length) % photoButtons.length;
      const selected = photoButtons[current];
      image.src = selected.dataset.photo;
      image.alt = selected.querySelector('img')?.alt || 'Project photograph';
      caption.textContent = selected.dataset.caption || '';
    };
    photoButtons.forEach((button, index) => button.addEventListener('click', () => {
      show(index);
      lightbox.showModal();
    }));
    document.getElementById('lightbox-close')?.addEventListener('click', () => lightbox.close());
    document.getElementById('lightbox-prev')?.addEventListener('click', () => show(current - 1));
    document.getElementById('lightbox-next')?.addEventListener('click', () => show(current + 1));
    lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
    lightbox.addEventListener('close', () => image.removeAttribute('src'));
    document.addEventListener('keydown', event => {
      if (!lightbox.open) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
    });
  }

  async function copyMessage(message, target) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(message);
      } else {
        const input = document.createElement('textarea');
        input.value = message;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        const copied = document.execCommand('copy');
        input.remove();
        if (!copied) throw new Error('Copy not supported');
      }
      target.textContent = 'Copied. Paste this request into an email or message.';
    } catch (_) {
      target.textContent = 'Please use Open Email Draft to send your request.';
    }
  }
  function mailto(subject, message) {
    return 'mailto:projectzcons@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
  }
  function scrollToResult(element) {
    element.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'nearest'
    });
  }
  function saveText(message) {
    const url = URL.createObjectURL(new Blob([message], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'project-z-project-brief.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const planner = document.getElementById('project-form');
  if (planner) {
    const steps = [...planner.querySelectorAll('.form-step')];
    const indicators = [...planner.querySelectorAll('.progress li')];
    const back = document.getElementById('form-back');
    const next = document.getElementById('form-next');
    const prepare = document.getElementById('form-prepare');
    const result = document.getElementById('form-result');
    const messageDisplay = document.getElementById('form-message');
    const copyStatus = document.getElementById('form-copy-status');
    const draft = document.getElementById('form-email-draft');
    let currentStep = 0;
    let currentMessage = '';
    function showStep(index) {
      currentStep = index;
      steps.forEach((step, i) => { step.hidden = index !== i; });
      indicators.forEach((item, i) => {
        item.classList.toggle('active', i === index);
        item.classList.toggle('done', i < index);
        if (i === index) item.setAttribute('aria-current', 'step'); else item.removeAttribute('aria-current');
      });
      back.hidden = index === 0;
      next.hidden = index === steps.length - 1;
      prepare.hidden = index !== steps.length - 1;
    }
    function validate(index) {
      const fields = [...steps[index].querySelectorAll('input,select,textarea')];
      for (const field of fields) {
        if (!field.checkValidity()) {
          showStep(index);
          field.reportValidity();
          return false;
        }
      }
      return true;
    }
    next?.addEventListener('click', () => {
      if (validate(currentStep)) showStep(Math.min(currentStep + 1, steps.length - 1));
    });
    back?.addEventListener('click', () => showStep(Math.max(0, currentStep - 1)));
    planner.addEventListener('submit', event => {
      event.preventDefault();
      for (let i = 0; i < steps.length; i++) if (!validate(i)) return;
      const data = new FormData(planner);
      const val = key => String(data.get(key) || '').trim() || 'Not specified';
      currentMessage = [
        'Hello Project-Z Construction Services,', '', 'I would like to inquire about a project.', '',
        'PROJECT', 'Type: ' + val('scope'), 'Location: ' + val('location'),
        'Current stage: ' + val('stage'), 'Approximate lot area: ' + val('lot_area'),
        'Preferred floors: ' + val('floors'), 'Estimated budget: ' + val('budget'),
        'Target timeline: ' + val('timeline'), '', 'SPACE REQUIREMENTS',
        val('message'), '', 'CONTACT', 'Name: ' + val('name'),
        'Email: ' + val('email'), 'Phone: ' + val('phone'),
        'Preferred contact: ' + val('contact_method'), '', 'Thank you!'
      ].join('\n');
      messageDisplay.textContent = currentMessage;
      draft.href = mailto('Project-Z inquiry - ' + val('scope'), currentMessage);
      result.hidden = false;
      copyStatus.textContent = '';
      scrollToResult(result);
    });
    document.getElementById('form-copy')?.addEventListener('click', () => copyMessage(currentMessage, copyStatus));
    document.getElementById('form-download')?.addEventListener('click', () => saveText(currentMessage));
    showStep(0);
  }

  const meeting = document.getElementById('meeting-form');
  if (meeting) {
    const dateField = meeting.querySelector('[name=preferred_date]');
    if (dateField) {
      const today = new Date();
      dateField.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    }
    const result = document.getElementById('meeting-result');
    const draft = document.getElementById('meeting-draft');
    const status = document.getElementById('meeting-copy-status');
    let message = '';
    meeting.addEventListener('submit', event => {
      event.preventDefault();
      if (!meeting.reportValidity()) return;
      const data = new FormData(meeting);
      const val = key => String(data.get(key) || '').trim() || 'Not provided';
      message = [
        'Hello Project-Z Construction Services,', '', 'I would like to request a planning meeting.', '',
        'Name: ' + val('name'), 'Phone: ' + val('phone'), 'Email: ' + val('email'),
        'Project town / city: ' + val('town'), 'Project type: ' + val('project_type'),
        'Preferred date: ' + val('preferred_date'), 'Preferred time: ' + val('preferred_time'), '',
        'Please let me know your availability. Thank you!'
      ].join('\n');
      draft.href = mailto('Planning meeting request - ' + val('town'), message);
      result.hidden = false;
      status.textContent = '';
      scrollToResult(result);
    });
    document.getElementById('meeting-copy')?.addEventListener('click', () => copyMessage(message, status));
  }
})();
