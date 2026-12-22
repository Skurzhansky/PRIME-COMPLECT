/* Prime Complect — landing behaviour */
(function () {
  'use strict';

  /* ---------- theme variant switcher (1/2/3 in header) ---------- */
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  };
  const THEME_KEYS = { '1': '', '2': 'v2', '3': 'v3' };
  const tq = new URLSearchParams(location.search).get('theme');
  let curTheme = window.PC_PIN_THEME !== undefined ? window.PC_PIN_THEME
    : (tq && THEME_KEYS[tq] !== undefined ? THEME_KEYS[tq]
    : (store.get('pc-theme') || ''));
  /* theme-specific slide sets */
  const THEME_HERO = {
    v2: ['svc-biznes.webp', 'prod-10.webp', 'cat-terrace.webp', 'prod-3.webp', 'svc-tury-2.webp'],
    v3: ['snow-house.webp', 'snow-window.webp', 'snow-hotel.webp', 'cat-kitchen.webp', 'prod-7.webp'],
  };
  const heroImgs = document.querySelectorAll('.hs');
  heroImgs.forEach(im => { im.dataset.v1 = im.getAttribute('src'); });
  /* v3 mirrors flat-interiors structure: catalogue straight after hero */
  const advSec = document.querySelector('.adv');
  const catalogSec = document.getElementById('catalog');
  const applyTheme = v => {
    if (v) document.documentElement.dataset.theme = v;
    else document.documentElement.removeAttribute('data-theme');
    const set = THEME_HERO[v];
    heroImgs.forEach((im, i) => {
      const base = im.dataset.v1;
      const prefix = base.slice(0, base.lastIndexOf('/') + 1);
      im.src = (set && set[i]) ? prefix + set[i] : base;
    });
    if (advSec && catalogSec) {
      if (v === 'v3') advSec.before(catalogSec);
      else catalogSec.before(advSec);
    }
  };
  try { applyTheme(curTheme); } catch (e) { }
  const headside = document.querySelector('.headside');
  if (headside) {
    const label = (window.PC && PC.t) ? PC.t('vsw.hint') : 'Вариант оформления';
    const vsw = document.createElement('div');
    vsw.className = 'vsw';
    const defs = [['1', ''], ['2', 'v2'], ['3', 'v3']];
    defs.forEach(([n, v]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'vsw-b';
      b.textContent = n;
      b.setAttribute('aria-label', `${label} ${n}`);
      if (v === null) { b.disabled = true; b.title = '…'; }
      if (v === curTheme) b.classList.add('on');
      b.addEventListener('click', () => {
        if (v === null || v === curTheme) return;
        curTheme = v;
        applyTheme(v);
        store.set('pc-theme', v);
        vsw.querySelectorAll('.vsw-b').forEach((x, i) => x.classList.toggle('on', defs[i][1] === v));
        const u = new URL(location.href);
        v ? u.searchParams.set('theme', n) : u.searchParams.delete('theme');
        try { history.replaceState(null, '', u); } catch (e) { }
      });
      vsw.appendChild(b);
    });
    const burgerBtn = headside.querySelector('.burger');
    burgerBtn ? headside.insertBefore(vsw, burgerBtn) : headside.appendChild(vsw);
  }

  /* ---------- burger / mobile nav ---------- */
  const burger = document.getElementById('burger');
  const nav = document.querySelector('.headnav');
  if (burger && nav) {
    burger.addEventListener('click', () => nav.classList.toggle('open'));
    nav.addEventListener('click', e => {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  /* ---------- header solid on scroll ---------- */
  const head = document.querySelector('.head');
  if (head) {
    const syncHead = () => head.classList.toggle('solid', scrollY > 40);
    syncHead();
    addEventListener('scroll', syncHead, { passive: true });
  }

  /* ---------- entrance reveals ---------- */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = [...document.querySelectorAll(
    '.cat, .adv-item, .svccard, .step, .rev, .sec-head, .brand-ph, .brand-txt, .cta-txt, .cta-form'
  )];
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
    /* IO callbacks are suspended in hidden/background tabs — guarantee visible
       content can never stay stuck at opacity:0 */
    const revealNow = () => {
      targets.forEach(el => {
        if (el.classList.contains('in')) return;
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight * 0.96 && r.bottom > 0) el.classList.add('in');
      });
    };
    addEventListener('scroll', revealNow, { passive: true });
    addEventListener('resize', revealNow);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) revealNow(); });
    setTimeout(revealNow, 200);
    setTimeout(revealNow, 1600);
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
      const errPdn = document.getElementById('formPdnError');
      const ok = document.getElementById('formOk');
      const pdn = document.getElementById('fPdn');
      if (!contact) {
        err.hidden = false;
        ok.hidden = true;
        form.contact.focus();
        return;
      }
      err.hidden = true;
      if (pdn && !pdn.checked) {
        if (errPdn) errPdn.hidden = false;
        ok.hidden = true;
        pdn.focus();
        return;
      }
      if (errPdn) errPdn.hidden = true;
      ok.hidden = false;
      form.reset();
    });
  }
  window.__pcReady = true;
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
  let w, h, dpr, orbs = [], raf = 0, last = 0;

  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn() {
    const n = 14;
    orbs = Array.from({ length: n }, (_, i) => ({
      x: w * (0.1 + 0.8 * ((i * 37 % 100) / 100)),
      y: i < 9
        ? h * (0.12 + 0.5 * ((i * 53 % 100) / 100))
        : h * (0.58 + 0.32 * ((i * 53 % 100) / 100)),
      r: 34 + Math.random() * 110,
      vy: (2.5 + Math.random() * 4) / 60,
      sw: 8 + Math.random() * 26,
      swT: 6000 + Math.random() * 9000,
      a: 0.11 + Math.random() * 0.15,
      tw: 0.09 + Math.random() * 0.16,
      ph: Math.random() * Math.PI * 2,
      hue: 36 + Math.random() * 10
    }));
  }

  function tick(t) {
    const dt = Math.min((t - last) / 16.7, 3) || 1;
    last = t;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    for (const m of orbs) {
      m.y -= m.vy * dt;
      m.x += Math.sin(t / m.swT + m.ph) * m.sw * dt / 60;
      if (m.y + m.r < 0) { m.y = h + m.r; m.x = w * (0.1 + Math.random() * 0.8); }
      const glow = m.a * (0.6 + 0.4 * Math.sin(t / 1000 * m.tw * 6 + m.ph));
      const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r);
      g.addColorStop(0, 'hsla(' + m.hue + ',72%,72%,' + (glow * 0.9).toFixed(3) + ')');
      g.addColorStop(0.45, 'hsla(' + m.hue + ',68%,64%,' + (glow * 0.35).toFixed(3) + ')');
      g.addColorStop(1, 'hsla(' + m.hue + ',60%,58%,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, 6.2832);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    raf = requestAnimationFrame(tick);
  }

  function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  size(); spawn(); start();
  addEventListener('resize', () => { size(); spawn(); });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
})();

/* ---------- hero slider ---------- */
(function () {
  const wrap = document.getElementById('heroSlides');
  if (!wrap) return;
  const imgs = [...wrap.querySelectorAll('.hs')];
  const dots = document.getElementById('heroDots');
  if (imgs.length < 2) return;
  let cur = 0, timer = 0;

  imgs.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = i === 0 ? 'on' : '';
    b.setAttribute('aria-label', 'Slide ' + (i + 1));
    b.addEventListener('click', () => { show(i); restart(); });
    dots.appendChild(b);
  });
  const dEls = [...dots.children];

  function show(i) {
    imgs[cur].classList.remove('on');
    dEls[cur].classList.remove('on');
    cur = i;
    imgs[cur].classList.add('on');
    dEls[cur].classList.add('on');
  }
  function restart() {
    clearInterval(timer);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = setInterval(() => show((cur + 1) % imgs.length), 5500);
    }
  }
  restart();
})();

/* ---------- catalogue zone sub-links (flat-style) ---------- */
(function () {
  const els = document.querySelectorAll('[data-subs]');
  if (!els.length || !window.PC_CATS) return;
  function render() {
    const l = (window.PC && PC.lang) || 'ru';
    els.forEach(el => {
      const c = PC_CATS.find(x => x.id === el.dataset.subs);
      if (!c) return;
      const subs = c.groups.flatMap(g => g.subs);
      el.innerHTML = subs
        .map(s => `<a href="catalog.html?cat=${c.id}&sub=${s[0]}">${l === 'en' ? s[2] : s[1]}</a>`)
        .join('<span class="cs-sep">·</span>');
    });
  }
  render();
  document.addEventListener('pc:lang', render);
})();
