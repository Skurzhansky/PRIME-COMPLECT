/* Prime Complect — catalogue renderer (structure mirrors globus.world/store) */
(function () {
  'use strict';
  if (!window.PC_PRODUCTS) return;

  const FAV_KEY = 'pc-favs';
  const fmt = new Intl.NumberFormat('ru-RU');
  const lang = () => (window.PC && PC.lang) || 'ru';
  const t = k => (window.PC && PC.t) ? PC.t(k) : k;

  function favs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; }
  }
  function toggleFav(id) {
    const f = favs();
    const i = f.indexOf(id);
    if (i >= 0) f.splice(i, 1); else f.push(id);
    localStorage.setItem(FAV_KEY, JSON.stringify(f));
  }
  const A = window.PC_ASSETS || 'assets/';
  const RATES = { rub: { k: 1, s: '₽' }, aed: { k: 0.042, s: 'AED' }, eur: { k: 0.0095, s: '€' } };
  const cur = () => localStorage.getItem('pc-cur') || 'rub';
  function priceFmt(v) {
    const r = RATES[cur()] || RATES.rub;
    return fmt.format(Math.round(v * r.k)) + ' ' + r.s;
  }

  const pName = p => lang() === 'en' ? p.en : p.ru;
  const cName = c => lang() === 'en' ? c.en : c.ru;
  const sName = s => lang() === 'en' ? s[2] : s[1];
  const gName = g => lang() === 'en' ? g.en : g.ru;
  const mName = m => { const a = window.PC_ATTRS[m]; return a ? (lang() === 'en' ? a.en : a.ru) : m; };

  const CATS = window.PC_CATS;
  const ALL = window.PC_PRODUCTS;

  function subImg(catId, subSlug) {
    const p = ALL.find(x => x.cat === catId && x.sub === subSlug);
    return p ? { img: p.img, pos: p.pos } : { img: 'cat-living.webp', pos: '50% 50%' };
  }

  function cardHTML(p) {
    const name = pName(p);
    const disc = p.old
      ? `<span class="pcard-old">${priceFmt(p.old)}</span><span class="pcard-disc">−${Math.round((1 - p.price / p.old) * 100)}%</span>` : '';
    const badge = p.badge === 'new' ? `<span class="pcard-badge">${t('ct.new')}</span>` : '';
    const st = p.st ? `<span class="pcard-st st-${p.st}">${t('st.' + p.st)}</span>` : '';
    const fav = favs().includes(p.id) ? ' on' : '';
    return `<article class="pcard">
      <a class="pcard-img" href="product.html?id=${p.id}">
        <img src="${A}${p.img}" alt="${name}" loading="lazy" decoding="async" style="object-position:${p.pos || '50% 50%'}">
        ${badge}${st}
      </a>
      <button class="pcard-fav${fav}" type="button" data-fav="${p.id}" aria-label="${t('ct.fav')}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 20.3C7.2 16.7 3.5 13.4 3.5 9.6 3.5 7 5.5 5 8.1 5c1.6 0 3 .8 3.9 2C12.9 5.8 14.4 5 16 5c2.6 0 4.5 2 4.5 4.6 0 3.8-3.7 7.1-8.5 10.7z"/></svg>
      </button>
      <a class="pcard-name" href="product.html?id=${p.id}">${name}</a>
      <p class="pcard-price">${t('ct.from')} ${priceFmt(p.price)} ${disc}</p>
    </article>`;
  }

  function bindFavs(root) {
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-fav]');
      if (!b) return;
      toggleFav(b.dataset.fav);
      b.classList.toggle('on', favs().includes(b.dataset.fav));
    });
  }

  /* ================= product page ================= */
  const prodPage = document.getElementById('prodPage');
  if (prodPage) {
    const p = ALL.find(x => x.id === new URLSearchParams(location.search).get('id')) || ALL[0];
    const c = CATS.find(x => x.id === p.cat);
    const sub = c && c.subs.find(s => s[0] === p.sub);
    const name = pName(p);
    document.title = `${name} — Prime Complect`;
    const disc = p.old ? `<span class="pcard-old">${priceFmt(p.old)}</span><span class="pcard-disc">−${Math.round((1 - p.price / p.old) * 100)}%</span>` : '';
    const badge = p.badge === 'new' ? `<span class="pcard-badge">${t('ct.new')}</span>` : '';
    const stPill = p.st ? `<span class="prod-st st-${p.st}">${t('st.' + p.st)}</span>` : '';
    const similar = ALL.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    prodPage.innerHTML = `
      <nav class="ct-crumbs">
        <a href="index.html">${t('ct.home')}</a><span>/</span>
        <a href="catalog.html">${t('nav.catalog')}</a><span>/</span>
        <a href="catalog.html?cat=${p.cat}">${cName(c)}</a><span>/</span>
        ${sub ? `<a href="catalog.html?cat=${p.cat}&sub=${p.sub}">${sName(sub)}</a><span>/</span>` : ''}
        <span>${name}</span>
      </nav>
      <div class="prod">
        <div class="prod-photo"><img src="${A}${p.img}" alt="${name}" style="object-position:${p.pos || '50% 50%'}">${badge}</div>
        <div class="prod-info">
          <h1 class="prod-name">${name}</h1>
          <p class="prod-art">${t('prod.art')} PC-${p.id.toUpperCase()} ${stPill}</p>
          <p class="prod-price">${t('ct.from')} ${priceFmt(p.price)} ${disc}</p>
          <p class="prod-econ">${t('prod.econ')}</p>
          <div class="prod-opts">
            <p class="prod-opts-h">${t('prod.opts')}</p>
            <p class="prod-opt"><span>${t('prod.fabric')}</span>${p.mat ? mName(p.mat) : '—'}</p>
            <p class="prod-opt"><span>${t('prod.size')}</span>${t('prod.size-v')}</p>
            <p class="prod-opt"><span>${t('prod.term')}</span>${t('prod.term-v')}</p>
            <p class="prod-opt"><span>ОТК</span>${t('prod.otk')}</p>
          </div>
          <div class="prod-actions">
            <a class="btn" href="index.html#contact">${t('prod.req')}</a>
            <button class="prod-fav" type="button" data-fav="${p.id}"></button>
          </div>
          <p class="prod-note">${t('prod.note')}</p>
        </div>
      </div>
      <h2 class="prod-sim-h">${t('prod.similar')}</h2>
      <div class="pgrid">${similar.map(cardHTML).join('')}</div>`;

    const fb = prodPage.querySelector('.prod-fav');
    function syncFav() {
      const on = favs().includes(p.id);
      fb.classList.toggle('on', on);
      fb.textContent = on ? t('ct.fav-on') : t('ct.fav');
    }
    syncFav();
    fb.addEventListener('click', () => { toggleFav(p.id); syncFav(); });
    bindFavs(prodPage);
    document.addEventListener('pc:lang', e => { if (e.detail && e.detail.lang !== lang()) location.reload(); });
    return;
  }

  /* ================= catalogue page ================= */
  const page = document.getElementById('ctPage');
  if (!page) return;

  const q = new URLSearchParams(location.search);
  const cat = q.get('cat') || 'all';
  const sub = q.get('sub') || 'all';
  const sort = q.get('sort') || 'pop';
  const active = CATS.find(c => c.id === cat);

  /* top category bar */
  document.getElementById('ctBar').innerHTML =
    `<a class="ctb${cat === 'all' ? ' on' : ''}" href="catalog.html">${t('ct.all')}</a>` +
    CATS.map(c => `<a class="ctb${cat === c.id ? ' on' : ''}" href="catalog.html?cat=${c.id}">${cName(c)}</a>`).join('');

  /* crumbs */
  const activeSub = active && active.subs.find(s => s[0] === sub);
  document.getElementById('ctCrumbs').innerHTML =
    `<a href="index.html">${t('ct.home')}</a><span>/</span>` +
    `<a href="catalog.html">${t('nav.catalog')}</a><span>/</span>` +
    (active ? `<a href="catalog.html?cat=${cat}">${cName(active)}</a>` : `<span>${t('ct.all-title')}</span>`) +
    (activeSub ? `<span>/</span><span>${sName(activeSub)}</span>` : '');

  /* ---------- case S: catalogue root — showcase of section tiles ---------- */
  if (!active && !q.get('all') && !document.body.hasAttribute('data-sale')) {
    document.getElementById('ctCrumbs').innerHTML =
      `<a href="index.html">${t('ct.home')}</a><span>/</span><span>${t('nav.catalog')}</span>`;
    page.innerHTML = `
      <h1 class="show-title">${t('ct.show-title')}</h1>
      <p class="show-sub">${t('ct.show-sub')}</p>
      <div class="show-grid">${CATS.map((c, i) => {
        const n = ALL.filter(p => p.cat === c.id).length;
        return `<a class="show-tile${i < 2 ? ' big' : ''}" href="catalog.html?cat=${c.id}">
          <span class="show-img"><img src="${A}${c.img}" alt="${cName(c)}" loading="lazy" decoding="async"></span>
          <span class="show-name">${cName(c)}<span class="show-n">${n} ${t('ct.items')}</span></span>
        </a>`;
      }).join('')}</div>
      <p class="show-all"><a href="catalog.html?all=1">${t('ct.show-all')} →</a></p>`;
  }

  /* ---------- case A: category landing — group tiles + popular ---------- */
  else if (active && !activeSub) {
    const catProducts = ALL.filter(p => p.cat === cat);
    page.innerHTML = `
      <h1 class="ct-title">${cName(active)} <span class="ct-count">${catProducts.length} ${t('ct.items')}</span></h1>
      ${active.groups.map(g => `
        <p class="ct-group-h">${gName(g)}</p>
        <div class="ct-tiles">${g.subs.map(s => {
          const im = subImg(cat, s[0]);
          const n = ALL.filter(p => p.cat === cat && p.sub === s[0]).length;
          return `<a class="ct-tile" href="catalog.html?cat=${cat}&sub=${s[0]}">
            <span class="ct-tile-img"><img src="${A}${im.img}" alt="" loading="lazy" style="object-position:${im.pos}"></span>
            <span class="ct-tile-name">${sName(s)}</span>
            <span class="ct-tile-n">${n}</span>
          </a>`;
        }).join('')}</div>`).join('')}
      <p class="ct-group-h">${t('ct.popular')}</p>
      <div class="ct-sort-row">
        <label class="ct-sort"><span class="ct-sort-label">${t('ct.sort')}</span>
          <select id="ctSort">
            <option value="pop">${t('ct.sort-pop')}</option>
            <option value="cheap">${t('ct.sort-cheap')}</option>
            <option value="exp">${t('ct.sort-exp')}</option>
          </select>
        </label>
      </div>
      <div class="pgrid" id="ctGrid"></div>`;

    const grid = page.querySelector('#ctGrid');
    const list = catProducts.slice();
    applySort(list, sort);
    grid.innerHTML = list.map(cardHTML).join('');
    bindFavs(grid);
    const sel = page.querySelector('#ctSort');
    sel.value = sort;
    sel.addEventListener('change', () => {
      q.set('sort', sel.value); location.search = q.toString();
    });
  } else {
    /* ---------- case B: listing — filters sidebar + grid ---------- */
    const saleMode = document.body.hasAttribute('data-sale');
    const base = ALL.filter(p => (cat === 'all' || p.cat === cat) && (sub === 'all' || p.sub === sub)
      && (!saleMode || p.st === 'stock'));
    const title = saleMode ? t('sale.title')
      : (activeSub ? sName(activeSub) : (active ? cName(active) : t('ct.all-title')));
    const prices = base.map(p => p.price);
    const pMin = Math.min(...prices) || 0, pMax = Math.max(...prices) || 0;
    const seatSet = [...new Set(base.map(p => p.seats).filter(Boolean))].sort((a, b) => a - b);
    const matSet = [...new Set(base.map(p => p.mat).filter(Boolean))];
    const stSet = [...new Set(base.map(p => p.st).filter(Boolean))];

    page.innerHTML = `
      <div class="ct-head">
        <h1 class="ct-title">${title} <span class="ct-count" id="ctCount"></span></h1>
        <select class="cur-sel" id="curSel" aria-label="Currency">
          <option value="rub">₽ RUB</option>
          <option value="aed">AED</option>
          <option value="eur">€ EUR</option>
        </select>
        <label class="ct-sort"><span class="ct-sort-label">${t('ct.sort')}</span>
          <select id="ctSort">
            <option value="pop">${t('ct.sort-pop')}</option>
            <option value="cheap">${t('ct.sort-cheap')}</option>
            <option value="exp">${t('ct.sort-exp')}</option>
          </select>
        </label>
      </div>
      <div class="ct-layout">
        <aside class="ct-filters">
          <div class="flt">
            <p class="flt-h">${t('flt.price')}</p>
            <div class="flt-price">
              <input id="fMin" type="number" inputmode="numeric" placeholder="${t('flt.from')} ${fmt.format(pMin)}" min="0" aria-label="${t('flt.from')}">
              <input id="fMax" type="number" inputmode="numeric" placeholder="${t('flt.to')} ${fmt.format(pMax)}" min="0" aria-label="${t('flt.to')}">
            </div>
          </div>
          <div class="flt">
            <label class="flt-toggle"><span>${t('flt.sale')}</span>
              <input id="fSale" type="checkbox"><i></i>
            </label>
          </div>
          ${stSet.length && !saleMode ? `<div class="flt"><p class="flt-h">${t('flt.status')}</p>
            ${stSet.map(st => `<label class="flt-cb"><input type="checkbox" data-st="${st}"><span>${t('st.' + st)}</span></label>`).join('')}
          </div>` : ''}
          ${seatSet.length ? `<div class="flt"><p class="flt-h">${t('flt.seats')}</p>
            ${seatSet.map(n => `<label class="flt-cb"><input type="checkbox" data-seats="${n}"><span>${n}</span></label>`).join('')}
          </div>` : ''}
          ${matSet.length ? `<div class="flt"><p class="flt-h">${t('flt.material')}</p>
            ${matSet.map(m => `<label class="flt-cb"><input type="checkbox" data-mat="${m}"><span>${mName(m)}</span></label>`).join('')}
          </div>` : ''}
        </aside>
        <div><div class="pgrid" id="ctGrid"></div></div>
      </div>`;

    const grid = page.querySelector('#ctGrid');
    const count = page.querySelector('#ctCount');
    const fMin = page.querySelector('#fMin'), fMax = page.querySelector('#fMax'), fSale = page.querySelector('#fSale');
    const sel = page.querySelector('#ctSort');
    sel.value = sort;

    function applySort(l, s) {
      if (s === 'cheap') l.sort((a, b) => a.price - b.price);
      else if (s === 'exp') l.sort((a, b) => b.price - a.price);
      else l.sort((a, b) => (b.badge === 'new') - (a.badge === 'new'));
    }

    function render() {
      const min = parseFloat(fMin.value) || 0, max = parseFloat(fMax.value) || Infinity;
      const seats = [...page.querySelectorAll('[data-seats]:checked')].map(i => +i.dataset.seats);
      const mats = [...page.querySelectorAll('[data-mat]:checked')].map(i => i.dataset.mat);
      const sts = [...page.querySelectorAll('[data-st]:checked')].map(i => i.dataset.st);
      const list = base.filter(p =>
        p.price >= min && p.price <= max &&
        (!fSale.checked || p.old) &&
        (!sts.length || sts.includes(p.st)) &&
        (!seats.length || seats.includes(p.seats)) &&
        (!mats.length || mats.includes(p.mat)));
      applySort(list, sel.value);
      count.textContent = `${list.length} ${t('ct.items')}`;
      grid.innerHTML = list.map(cardHTML).join('') ||
        `<p class="ct-empty">${saleMode ? t('sale.empty') : t('ct.empty')}</p>`;
    }

    const curSel = page.querySelector('#curSel');
    curSel.value = cur();
    curSel.addEventListener('change', () => { localStorage.setItem('pc-cur', curSel.value); render(); });

    [fMin, fMax].forEach(i => i.addEventListener('input', render));
    fSale.addEventListener('change', render);
    page.querySelectorAll('.flt-cb input').forEach(i => i.addEventListener('change', render));
    sel.addEventListener('change', render);
    bindFavs(grid);
    render();
  }

  function applySort(l, s) {
    if (s === 'cheap') l.sort((a, b) => a.price - b.price);
    else if (s === 'exp') l.sort((a, b) => b.price - a.price);
    else l.sort((a, b) => (b.badge === 'new') - (a.badge === 'new'));
  }

  document.querySelectorAll('[data-fab-contact]').forEach(a => {
    a.setAttribute('href', 'index.html#contact');
  });
  document.addEventListener('pc:lang', e => { if (e.detail && e.detail.lang !== lang()) location.reload(); });
})();
