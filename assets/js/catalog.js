/* Prime Complect — catalogue page renderer */
(function () {
  'use strict';

  const FAV_KEY = 'pc-favs';
  const fmt = new Intl.NumberFormat('ru-RU');
  const lang = () => (window.PC && PC.lang) || 'ru';

  function favs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; }
  }
  function toggleFav(id) {
    const f = favs();
    const i = f.indexOf(id);
    if (i >= 0) f.splice(i, 1); else f.push(id);
    localStorage.setItem(FAV_KEY, JSON.stringify(f));
  }

  /* ================= product page ================= */
  const prodPage = document.getElementById('prodPage');
  if (prodPage && window.PC_PRODUCTS) {
    const p = window.PC_PRODUCTS.find(x => x.id === new URLSearchParams(location.search).get('id'))
           || window.PC_PRODUCTS[0];
    const c = window.PC_CATS.find(x => x.id === p.cat);
    const name = lang() === 'en' ? p.en : p.ru;
    document.title = `${name} — Prime Complect`;
    const disc = p.old ? `<span class="pcard-old">${fmt.format(p.old)} ₽</span><span class="pcard-disc">−${Math.round((1 - p.price / p.old) * 100)}%</span>` : '';
    const badge = p.badge === 'new' ? `<span class="pcard-badge">${PC.t('ct.new')}</span>` : '';
    const similar = window.PC_PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    prodPage.innerHTML = `
      <nav class="ct-crumbs">
        <a href="index.html">${PC.t('ct.home')}</a><span>/</span>
        <a href="catalog.html">${PC.t('nav.catalog')}</a><span>/</span>
        <a href="catalog.html?cat=${p.cat}">${lang() === 'en' ? c.en : c.ru}</a><span>/</span>
        <span>${name}</span>
      </nav>
      <div class="prod">
        <div class="prod-photo"><img src="assets/${p.img}" alt="${name}" style="object-position:${p.pos || '50% 50%'}">${badge}</div>
        <div class="prod-info">
          <h1 class="prod-name">${name}</h1>
          <p class="prod-art">${PC.t('prod.art')} PC-${p.id.toUpperCase()}</p>
          <p class="prod-price">${PC.t('ct.from')} ${fmt.format(p.price)} ₽ ${disc}</p>
          <div class="prod-opts">
            <p class="prod-opts-h">${PC.t('prod.opts')}</p>
            <p class="prod-opt"><span>${PC.t('prod.fabric')}</span>120+ ${PC.t('prod.fabric-v')}</p>
            <p class="prod-opt"><span>${PC.t('prod.size')}</span>${PC.t('prod.size-v')}</p>
            <p class="prod-opt"><span>${PC.t('prod.term')}</span>${PC.t('prod.term-v')}</p>
          </div>
          <div class="prod-actions">
            <a class="btn" href="index.html#contact">${PC.t('prod.cta')}</a>
            <button class="prod-fav" type="button" data-fav="${p.id}">${PC.t('ct.fav')}</button>
          </div>
          <p class="prod-note">${PC.t('prod.note')}</p>
        </div>
      </div>
      <h2 class="prod-sim-h">${PC.t('prod.similar')}</h2>
      <div class="pgrid">${similar.map(s => {
        const sn = lang() === 'en' ? s.en : s.ru;
        const sd = s.old ? `<span class="pcard-old">${fmt.format(s.old)} ₽</span><span class="pcard-disc">−${Math.round((1 - s.price / s.old) * 100)}%</span>` : '';
        return `<article class="pcard">
          <a class="pcard-img" href="product.html?id=${s.id}"><img src="assets/${s.img}" alt="${sn}" loading="lazy" style="object-position:${s.pos || '50% 50%'}"></a>
          <a class="pcard-name" href="product.html?id=${s.id}">${sn}</a>
          <p class="pcard-price">${PC.t('ct.from')} ${fmt.format(s.price)} ₽ ${sd}</p>
        </article>`;
      }).join('')}</div>`;

    const fb = prodPage.querySelector('[data-fav]');
    function syncFav() { fb.classList.toggle('on', favs().includes(p.id)); fb.textContent = favs().includes(p.id) ? PC.t('ct.fav-on') : PC.t('ct.fav'); }
    syncFav();
    fb.addEventListener('click', () => { toggleFav(p.id); syncFav(); });
    document.addEventListener('pc:lang', () => location.reload());
    return;
  }

  const grid = document.getElementById('ctGrid');
  if (!grid || !window.PC_PRODUCTS) return;

  const params = new URLSearchParams(location.search);
  let cat = params.get('cat') || 'all';
  let sub = params.get('sub') || 'all';
  let sort = params.get('sort') || 'pop';

  const cats = window.PC_CATS;
  function catName(c) { return lang() === 'en' ? c.en : c.ru; }
  function subName(s) { return lang() === 'en' ? s[2] : s[1]; }

  /* ---------- sidebar categories ---------- */
  const aside = document.getElementById('ctAside');
  aside.innerHTML =
    `<p class="ct-aside-h">${PC.t('nav.catalog')}</p>` +
    `<a class="ct-cat${cat === 'all' ? ' on' : ''}" href="catalog.html">${PC.t('ct.all')}</a>` +
    cats.map(c =>
      `<a class="ct-cat${cat === c.id ? ' on' : ''}" href="catalog.html?cat=${c.id}">${catName(c)}</a>`
    ).join('');

  /* ---------- title + count ---------- */
  const active = cats.find(c => c.id === cat);
  document.getElementById('ctTitle').textContent =
    active ? catName(active) : PC.t('ct.all-title');
  const shown = window.PC_PRODUCTS.filter(p =>
    (cat === 'all' || p.cat === cat) && (sub === 'all' || p.sub === sub));
  document.getElementById('ctCount').textContent =
    `${shown.length} ${PC.t('ct.items')}`;

  /* ---------- subcategory chips ---------- */
  const chips = document.getElementById('ctChips');
  if (active) {
    chips.innerHTML =
      `<a class="chip${sub === 'all' ? ' on' : ''}" href="catalog.html?cat=${cat}">${PC.t('ct.all')}</a>` +
      active.subs.map(s =>
        `<a class="chip${sub === s[0] ? ' on' : ''}" href="catalog.html?cat=${cat}&sub=${s[0]}">${subName(s)}</a>`
      ).join('');
  } else {
    chips.innerHTML = '';
  }

  /* ---------- sort ---------- */
  const sel = document.getElementById('ctSort');
  sel.value = sort;
  sel.addEventListener('change', () => {
    const q = new URLSearchParams(location.search);
    q.set('sort', sel.value);
    location.search = q.toString();
  });

  const list = shown.slice();
  if (sort === 'cheap') list.sort((a, b) => a.price - b.price);
  if (sort === 'exp') list.sort((a, b) => b.price - a.price);
  if (sort === 'pop') list.sort((a, b) => (b.badge === 'new') - (a.badge === 'new'));

  /* ---------- product cards ---------- */
  const myfavs = favs();
  grid.innerHTML = list.map(p => {
    const name = lang() === 'en' ? p.en : p.ru;
    const disc = p.old ? `<span class="pcard-old">${fmt.format(p.old)} ₽</span><span class="pcard-disc">−${Math.round((1 - p.price / p.old) * 100)}%</span>` : '';
    const badge = p.badge === 'new' ? `<span class="pcard-badge">${PC.t('ct.new')}</span>` : '';
    const fav = myfavs.includes(p.id) ? ' on' : '';
    return `<article class="pcard">
      <a class="pcard-img" href="product.html?id=${p.id}">
        <img src="assets/${p.img}" alt="${name}" loading="lazy" decoding="async" style="object-position:${p.pos || '50% 50%'}">
        ${badge}
      </a>
      <button class="pcard-fav${fav}" type="button" data-fav="${p.id}" aria-label="${PC.t('ct.fav')}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 20.3C7.2 16.7 3.5 13.4 3.5 9.6 3.5 7 5.5 5 8.1 5c1.6 0 3 .8 3.9 2C12.9 5.8 14.4 5 16 5c2.6 0 4.5 2 4.5 4.6 0 3.8-3.7 7.1-8.5 10.7z"/></svg>
      </button>
      <a class="pcard-name" href="product.html?id=${p.id}">${name}</a>
      <p class="pcard-price">${PC.t('ct.from')} ${fmt.format(p.price)} ₽ ${disc}</p>
    </article>`;
  }).join('');

  grid.addEventListener('click', e => {
    const b = e.target.closest('[data-fav]');
    if (!b) return;
    toggleFav(b.dataset.fav);
    b.classList.toggle('on', favs().includes(b.dataset.fav));
  });

  /* messenger links on this page have no #contact anchor — route to the lead form */
  document.querySelectorAll('[data-fab-contact]').forEach(a => {
    a.setAttribute('href', 'index.html#contact');
  });

  /* re-render texts on language switch */
  document.addEventListener('pc:lang', () => location.reload());
})();
