const navToggle = document.querySelector('.nav__toggle');
const navMobile = document.querySelector('.nav__mobile');

if (navToggle && navMobile) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    const next = !isOpen;
    navToggle.setAttribute('aria-expanded', String(next));
    navMobile.classList.toggle('is-open', next);
    document.body.classList.toggle('nav-open', next);
  });

  navMobile.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navMobile.classList.remove('is-open');
      document.body.classList.remove('nav-open');
    });
  });
}

/* Results certificate lightbox */
const resultsDialog = document.querySelector('[data-results-dialog]');
if (resultsDialog) {
  const dialogImg = resultsDialog.querySelector('[data-results-dialog-img]');
  const dialogCaption = resultsDialog.querySelector('[data-results-dialog-caption]');
  const closeBtn = resultsDialog.querySelector('[data-results-dialog-close]');

  document.querySelectorAll('[data-results-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-full-src');
      const caption = btn.getAttribute('data-caption') || '';
      if (!src || !dialogImg) return;
      dialogImg.src = src;
      dialogImg.alt = caption;
      if (dialogCaption) dialogCaption.textContent = caption;
      resultsDialog.showModal();
    });
  });

  closeBtn?.addEventListener('click', () => resultsDialog.close());
  resultsDialog.addEventListener('click', (event) => {
    if (event.target === resultsDialog) resultsDialog.close();
  });
}

/* Peer support concept card — show after scroll, dismissible */
(() => {
  const card = document.querySelector('[data-peer-card]');
  if (!card) return;

  const STORAGE_KEY = 'lingua-peer-card-dismissed';
  const DISMISS_DAYS = 14;
  const SCROLL_TRIGGER = 420;

  const isDismissed = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const until = Number(raw);
      if (!Number.isFinite(until)) return false;
      if (Date.now() > until) {
        localStorage.removeItem(STORAGE_KEY);
        return false;
      }
      return true;
    } catch {
      return false;
    }
  };

  const persistDismiss = () => {
    try {
      const until = Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000;
      localStorage.setItem(STORAGE_KEY, String(until));
    } catch {
      /* ignore quota / private mode */
    }
  };

  const show = () => {
    card.hidden = false;
    card.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => {
      card.classList.add('is-visible');
    });
  };

  const hide = ({ persist } = { persist: true }) => {
    card.classList.add('is-closing');
    card.classList.remove('is-visible');
    card.setAttribute('aria-hidden', 'true');
    if (persist) persistDismiss();

    const finish = () => {
      card.hidden = true;
      card.classList.remove('is-closing');
      card.removeEventListener('transitionend', finish);
    };
    card.addEventListener('transitionend', finish);
    window.setTimeout(finish, 450);
  };

  if (isDismissed()) return;

  let shown = false;
  const onScroll = () => {
    if (shown) return;
    if (window.scrollY < SCROLL_TRIGGER) return;
    shown = true;
    window.removeEventListener('scroll', onScroll);
    show();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  card.querySelectorAll('[data-peer-card-close]').forEach((btn) => {
    btn.addEventListener('click', () => hide({ persist: true }));
  });

  card.querySelector('[data-peer-card-cta]')?.addEventListener('click', () => {
    persistDismiss();
  });
})();
