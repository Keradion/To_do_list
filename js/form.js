const LEADS_STORAGE_KEY = 'lingua-det-leads';
const TOTAL_STEPS = 6;

function getTotalSteps() {
  const form = document.getElementById('det-giveaway-form');
  if (!form) return TOTAL_STEPS;
  const panels = form.querySelectorAll('.entry__panel');
  return panels.length || TOTAL_STEPS;
}

const FORM_I18N = {
  en: {
    stepProgress: (step, total) => `Step ${step} of ${total}`,
    firstNameRequired: 'First name is required.',
    lastNameRequired: 'Last name is required.',
    emailRequired: 'Email is required.',
    emailInvalid: 'Please enter a valid email address.',
    phoneRequired: 'Phone number is required.',
    phoneInvalid: 'Please enter a valid phone number.',
    submitting: 'Submitting…',
    submit: 'Submit entry',
    submitError: 'Something went wrong. Please try again or contact us directly.',
  },
  am: {
    stepProgress: (step, total) => `ደረጃ ${step} ከ ${total}`,
    firstNameRequired: 'የመጀመሪያ ስም ያስፈልጋል።',
    lastNameRequired: 'የአባት ስም ያስፈልጋል።',
    emailRequired: 'ኢሜይል ያስፈልጋል።',
    emailInvalid: 'ትክክለኛ ኢሜይል አድራሻ ያስገቡ።',
    phoneRequired: 'ስልክ ቁጥር ያስፈልጋል።',
    phoneInvalid: 'ትክክለኛ ስልክ ቁጥር ያስገቡ።',
    submitting: 'በመላክ ላይ…',
    submit: 'መግቢያዎን ላክ',
    submitError: 'ችግር ተፈጥሯል። እባክዎ እንደገና ይሞክሩ ወይም በቀጥታ ያግኙን።',
  },
};

function getFormLocale() {
  const lang =
    document.body.dataset.lang ||
    document.documentElement.lang ||
    'en';
  return FORM_I18N[lang] ? lang : 'en';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 9;
}

function saveLeadLocally(lead) {
  const existing = JSON.parse(localStorage.getItem(LEADS_STORAGE_KEY) || '[]');
  existing.push(lead);
  localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(existing));
}

function initGiveawayForm() {
  const form = document.getElementById('det-giveaway-form');
  if (!form) return;

  const t = FORM_I18N[getFormLocale()];
  const totalSteps = getTotalSteps();
  const successEl = document.getElementById('giveaway-success');
  const errorEl = document.getElementById('giveaway-error');
  const progressText = document.getElementById('entry-progress-text');
  const submitBtn = form.querySelector('[type="submit"]');

  const fields = {
    firstName: form.querySelector('#firstName'),
    lastName: form.querySelector('#lastName'),
    email: form.querySelector('#email'),
    phone: form.querySelector('#phone'),
  };

  let currentStep = 1;

  function setFieldError(name, message) {
    const input = fields[name];
    if (!input) return;
    input.classList.add('is-error');
    input.setAttribute('aria-invalid', 'true');
    const fieldError = form.querySelector(`[data-error-for="${name}"]`);
    if (fieldError) fieldError.textContent = message;
  }

  function clearFieldError(name) {
    const input = fields[name];
    if (!input) return;
    input.classList.remove('is-error');
    input.removeAttribute('aria-invalid');
    const fieldError = form.querySelector(`[data-error-for="${name}"]`);
    if (fieldError) fieldError.textContent = '';
  }

  function isNameStep(step) {
    return step === 3;
  }

  function isContactStep(step) {
    return step === 4;
  }

  function clearStepErrors(step) {
    if (isNameStep(step)) {
      ['firstName', 'lastName'].forEach(clearFieldError);
    }
    if (isContactStep(step)) {
      ['email', 'phone'].forEach(clearFieldError);
    }
    if (errorEl) {
      errorEl.hidden = true;
      errorEl.textContent = '';
    }
  }

  function validateStep(step) {
    clearStepErrors(step);
    let valid = true;

    if (isNameStep(step)) {
      const firstName = fields.firstName.value.trim();
      const lastName = fields.lastName.value.trim();

      if (!firstName) {
        setFieldError('firstName', t.firstNameRequired);
        valid = false;
      }
      if (!lastName) {
        setFieldError('lastName', t.lastNameRequired);
        valid = false;
      }
    }

    if (isContactStep(step)) {
      const email = fields.email.value.trim();
      const phone = fields.phone.value.trim();

      if (!email) {
        setFieldError('email', t.emailRequired);
        valid = false;
      } else if (!isValidEmail(email)) {
        setFieldError('email', t.emailInvalid);
        valid = false;
      }

      if (!phone) {
        setFieldError('phone', t.phoneRequired);
        valid = false;
      } else if (!isValidPhone(phone)) {
        setFieldError('phone', t.phoneInvalid);
        valid = false;
      }
    }

    return valid;
  }

  function getFormData() {
    return {
      firstName: fields.firstName.value.trim(),
      lastName: fields.lastName.value.trim(),
      email: fields.email.value.trim(),
      phone: fields.phone.value.trim(),
      locale: getFormLocale(),
    };
  }

  function updateReview() {
    const data = getFormData();
    const nameEl = document.getElementById('review-name');
    const emailEl = document.getElementById('review-email');
    const phoneEl = document.getElementById('review-phone');

    if (nameEl) nameEl.textContent = `${data.firstName} ${data.lastName}`;
    if (emailEl) emailEl.textContent = data.email;
    if (phoneEl) phoneEl.textContent = data.phone;
  }

  function focusFirstField(panel) {
    const focusable = panel.querySelector('input, button');
    focusable?.focus();
  }

  function goToStep(step) {
    currentStep = step;

    form.querySelectorAll('.entry__panel').forEach((panel) => {
      const panelStep = Number(panel.dataset.step);
      const isActive = panelStep === step;
      panel.classList.toggle('is-active', isActive);
      panel.hidden = !isActive;
    });

    document.querySelectorAll('[data-step-indicator]').forEach((el) => {
      const n = Number(el.dataset.stepIndicator);
      const isActive = n === step;
      const isComplete = n < step;
      el.classList.toggle('is-active', isActive);
      el.classList.toggle('is-complete', isComplete);
      if (isActive) {
        el.setAttribute('aria-current', 'step');
      } else {
        el.removeAttribute('aria-current');
      }
    });

    if (progressText) {
      progressText.textContent = t.stepProgress(step, totalSteps);
    }

    if (step === totalSteps) updateReview();

    const activePanel = form.querySelector(`.entry__panel[data-step="${step}"]`);
    if (activePanel) focusFirstField(activePanel);
  }

  async function submitLead(data) {
    const endpoint = window.LINGUA_CONFIG?.formEndpoint;
    const payload = {
      ...data,
      source: 'monthly-det-giveaway',
      submittedAt: new Date().toISOString(),
    };

    if (endpoint) {
      const body = new FormData();
      Object.entries(payload).forEach(([key, value]) => body.append(key, value));

      const response = await fetch(endpoint, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error('Submission failed');
      return;
    }

    saveLeadLocally(payload);
  }

  function showSuccess() {
    form.hidden = true;
    document.querySelector('.entry__progress')?.setAttribute('hidden', '');
    document.querySelector('.entry__header')?.setAttribute('hidden', '');
    if (successEl) successEl.hidden = false;
    if (errorEl) {
      errorEl.hidden = true;
      errorEl.textContent = '';
    }
    successEl?.focus?.();
  }

  function showError(message) {
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    }
  }

  form.querySelectorAll('[data-next]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!validateStep(currentStep)) {
        const firstError = form.querySelector('.entry__panel.is-active input.is-error');
        firstError?.focus();
        return;
      }
      goToStep(Math.min(currentStep + 1, totalSteps));
    });
  });

  form.querySelectorAll('[data-prev]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goToStep(Math.max(currentStep - 1, 1));
    });
  });

  form.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.goto);
      if (target >= 1 && target <= totalSteps) goToStep(target);
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (currentStep !== totalSteps) return;

    const nameStep = 2;
    const contactStep = 3;

    if (!validateStep(nameStep)) {
      goToStep(nameStep);
      return;
    }
    if (!validateStep(contactStep)) {
      goToStep(contactStep);
      return;
    }

    const data = getFormData();
    submitBtn.disabled = true;
    submitBtn.textContent = t.submitting;

    try {
      await submitLead(data);
      showSuccess();
    } catch {
      showError(t.submitError);
      submitBtn.disabled = false;
      submitBtn.textContent = t.submit;
    }
  });

  Object.entries(fields).forEach(([name, input]) => {
    input?.addEventListener('input', () => clearFieldError(name));
    input?.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return;
      event.preventDefault();
      const panel = input.closest('.entry__panel');
      const nextBtn = panel?.querySelector('[data-next]');
      if (nextBtn) nextBtn.click();
    });
  });

  goToStep(1);
}

initGiveawayForm();
