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

/* ---------- hero light particles ---------- */
(function () {
  const cv = document.getElementById('heroDust');
  if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = cv.getContext('2d');
  let w, h, dpr, motes = [], raf = 0, last = 0;

  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn() {
    const n = Math.round(Math.min(70, Math.max(30, w * h / 26000)));
    motes = Array.from({ length: n }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.7 + Math.random() * 2,
      vy: -(6 + Math.random() * 14) / 60,
      vx: (-4 + Math.random() * 8) / 60,
      a: 0.05 + Math.random() * 0.3,
      tw: 0.4 + Math.random() * 1.6,
      ph: Math.random() * Math.PI * 2
    }));
  }

  function tick(t) {
    const dt = Math.min((t - last) / 16.7, 3) || 1;
    last = t;
    ctx.clearRect(0, 0, w, h);
    for (const m of motes) {
      m.y += m.vy * dt;
      m.x += (m.vx + Math.sin(t / 2400 + m.ph) * 0.08) * dt;
      if (m.y < -4) { m.y = h + 4; m.x = Math.random() * w; }
      if (m.x < -4) m.x = w + 4; else if (m.x > w + 4) m.x = -4;
      const glow = m.a * (0.55 + 0.45 * Math.sin(t / 900 * m.tw + m.ph));
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, 6.2832);
      ctx.fillStyle = 'rgba(236, 206, 142,' + glow.toFixed(3) + ')';
      ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  }

  function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  size(); spawn(); start();
  addEventListener('resize', () => { size(); spawn(); });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
})();
