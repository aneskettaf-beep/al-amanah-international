// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
const setNav = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  nav.classList.toggle('is-open', open);
};
toggle.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setNav(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });

// Accessible tabs (arrow-key navigation)
document.querySelectorAll('[data-tabs]').forEach((root) => {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const map = { ArrowRight: 1, ArrowLeft: -1 };
      if (e.key in map) select(tabs[(i + map[e.key] + tabs.length) % tabs.length]);
      if (e.key === 'Home') select(tabs[0]);
      if (e.key === 'End') select(tabs[tabs.length - 1]);
    });
  });
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.service, .steps li, .values > div, .regions li, .bridge__side');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
}

// Contact form (mockup: no backend)
const form = document.getElementById('contact-form');
const status = form.querySelector('.form__status');
const rules = {
  name: (v) => v.trim() ? '' : 'Indiquez votre nom.',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Indiquez un e-mail valide.',
  message: (v) => v.trim().length >= 10 ? '' : 'Décrivez votre projet en quelques mots.',
};
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let firstInvalid = null;
  Object.entries(rules).forEach(([id, check]) => {
    const input = document.getElementById(id);
    const msg = check(input.value);
    input.setAttribute('aria-invalid', String(Boolean(msg)));
    document.getElementById(`${id}-error`).textContent = msg;
    if (msg && !firstInvalid) firstInvalid = input;
  });
  if (firstInvalid) { firstInvalid.focus(); status.textContent = ''; return; }
  form.reset();
  status.textContent = 'Merci, votre demande a bien été envoyée. Nous revenons vers vous sous 48 h.';
});

document.getElementById('year').textContent = new Date().getFullYear();
