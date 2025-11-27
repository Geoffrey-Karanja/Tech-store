// contact.js
(function () {
  const form = document.getElementById('contactUsForm');
  const status = document.getElementById('formStatus');
  const submitBtn = document.getElementById('contactSubmit');
  const resetBtn = document.getElementById('contactReset');
  const successModal = document.getElementById('successModal');
  const closeSuccess = document.getElementById('closeSuccess');
  const modalOk = document.getElementById('modalOk');
  const faqButtons = document.querySelectorAll('.faq-q');
  const scrollToForm = document.getElementById('scrollToForm');

  function $(sel, root = document) { return root.querySelector(sel); }
  function showStatus(msg, isError = false) {
    status.textContent = msg;
    status.style.color = isError ? '#ff4d4d' : '';
  }

  // Basic field validators
  function validateField(el) {
    const err = el.parentElement.querySelector('.field-error');
    if (!err) return true;
    err.textContent = '';
    if (el.hasAttribute('required') && !el.value.trim()) {
      err.textContent = 'This field is required';
      return false;
    }
    if (el.type === 'email') {
      const v = el.value.trim();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      if (!ok) { err.textContent = 'Enter a valid email'; return false; }
    }
    return true;
  }

  // Validate whole form, returns payload if ok
  function validateForm() {
    const name = $('#name'); const email = $('#email'); const subj = $('#subject'); const msg = $('#message');
    let ok = true;
    [name, email, subj, msg].forEach(el => { if (!validateField(el)) ok = false; });
    if (!ok) return null;
    // prepare payload
    const payload = {
      name: name.value.trim(),
      email: email.value.trim(),
      subject: subj.value || 'general',
      message: msg.value.trim(),
      preferred: form.querySelector('input[name="pref"]:checked')?.value || 'email',
      timestamp: new Date().toISOString()
    };
    return payload;
  }

  // Simulated send: saves to localStorage and shows success modal
  function sendMessage(payload) {
    showStatus('Sending message...');
    submitBtn.disabled = true;
    // small UX delay to feel real
    setTimeout(() => {
      // save to local storage as demo "inbox"
      const key = 'techstore_contact_submissions';
      const arr = JSON.parse(localStorage.getItem(key) || '[]');
      arr.unshift(payload);
      localStorage.setItem(key, JSON.stringify(arr));

      showStatus('Message sent — thank you!');
      form.reset();
      submitBtn.disabled = false;
      // open success modal
      successModal.setAttribute('aria-hidden', 'false');
      // update mini-state that could be consumed elsewhere
      window.dispatchEvent(new CustomEvent('techstore:contactSent', { detail: payload }));
    }, 800);
  }

  // handle submit
  form && form.addEventListener('submit', (e) => {
    e.preventDefault();
    showStatus('');
    const payload = validateForm();
    if (!payload) {
      showStatus('Please fix the highlighted fields and try again.', true);
      return;
    }
    sendMessage(payload);
  });

  // reset form
  resetBtn && resetBtn.addEventListener('click', () => {
    form.reset();
    document.querySelectorAll('.field-error').forEach(n => n.textContent = '');
    showStatus('');
  });

  // FAQ toggle
  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      const panel = btn.nextElementSibling;
      if (panel) {
        if (expanded) {
          panel.hidden = true;
        } else {
          panel.hidden = false;
        }
      }
    });
  });

  // modal close handlers
  if (closeSuccess) closeSuccess.addEventListener('click', () => successModal.setAttribute('aria-hidden', 'true'));
  if (modalOk) modalOk.addEventListener('click', () => successModal.setAttribute('aria-hidden', 'true'));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') successModal.setAttribute('aria-hidden', 'true'); });

  // Accessibility micro-improvements
  const inputs = form.querySelectorAll('input,textarea,select');
  inputs.forEach(i => {
    i.addEventListener('blur', () => validateField(i));
  });

  // Smooth scroll from hero CTA to form
  if (scrollToForm) scrollToForm.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('contactForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
    $('#name')?.focus();
  });

  // expose small API
  window.__techstore_contact = {
    openForm: () => { document.getElementById('contactForm').scrollIntoView({ behavior: 'smooth' }); $('#name')?.focus(); },
    getSubmissions: () => JSON.parse(localStorage.getItem('techstore_contact_submissions') || '[]')
  };
})();
