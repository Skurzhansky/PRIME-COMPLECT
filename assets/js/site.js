/* Prime Complect — landing behaviour */
(function () {
  'use strict';

  /* ---------- burger / mobile nav ---------- */
  const burger = document.getElementById('burger');
  const nav = document.querySelector('.headnav');
  if (burger && nav) {
    burger.addEventListener('click', () => nav.classList.toggle('open'));
    nav.addEventListener('click', e => {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  /* ---------- entrance reveals ---------- */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll(
    '.cat, .adv-item, .svccard, .step, .rev, .sec-head, .brand-ph, .brand-txt, .cta-txt, .cta-form'
  );
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    targets.forEach(el => {
      const siblings = el.parentElement ? el.parentElement.children.length : 1;
      const idx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      if (siblings > 1) el.style.transitionDelay = (idx % 4) * 0.07 + 's';
      io.observe(el);
    });
  } else {
    targets.forEach(el => el.classList.add('in'));
  }

  /* ---------- lead form ---------- */
  const form = document.getElementById('leadForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const contact = form.contact.value.trim();
      const err = document.getElementById('formError');
      const ok = document.getElementById('formOk');
      if (!contact) {
        err.hidden = false;
        ok.hidden = true;
        form.contact.focus();
        return;
      }
      err.hidden = true;
      ok.hidden = false;
      form.reset();
    });
  }
})();

/* ---------- floating contact widget ---------- */
(function () {
  const btn = document.getElementById('fabBtn');
  const panel = document.getElementById('fabPanel');
  const wrap = document.getElementById('fab');
  if (!btn || !panel) return;
  function setOpen(open) {
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  }
  btn.addEventListener('click', () => setOpen(panel.hidden));
  document.addEventListener('click', e => {
    if (!panel.hidden && wrap && !wrap.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) setOpen(false);
  });
})();
