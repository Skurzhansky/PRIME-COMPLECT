/* Prime Complect — cabinet behaviour */
(function () {
  'use strict';

  const AUTH_KEY = 'pc-auth';
  const loginView = document.getElementById('loginView');
  const dashView = document.getElementById('dashView');
  const tabs = document.getElementById('cabTabs');
  const logoutBtn = document.getElementById('logoutBtn');
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');

  function loggedIn() { return sessionStorage.getItem(AUTH_KEY) === '1'; }

  function showState() {
    const on = loggedIn();
    loginView.hidden = on;
    dashView.hidden = !on;
    tabs.hidden = !on;
    logoutBtn.hidden = !on;
    if (on) activateTab(location.hash.replace('#', '') || 'orders');
  }

  /* ---------- tabs (hash-routed) ---------- */
  const tabBtns = Array.from(tabs.querySelectorAll('.cab-tab'));

  function activateTab(name) {
    if (!tabBtns.some(b => b.dataset.tab === name)) name = 'orders';
    tabBtns.forEach(b => {
      const on = b.dataset.tab === name;
      b.setAttribute('aria-selected', String(on));
      const panel = document.getElementById(b.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (('#' + name) !== location.hash) history.replaceState(null, '', '#' + name);
  }

  tabBtns.forEach(b => b.addEventListener('click', () => {
    activateTab(b.dataset.tab);
    location.hash = b.dataset.tab;
  }));
  addEventListener('hashchange', () => {
    if (loggedIn()) activateTab(location.hash.replace('#', ''));
  });

  /* ---------- login ---------- */
  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const c = loginForm.contact.value.trim();
    const p = loginForm.pass.value.trim();
    if (!c || !p) {
      loginError.hidden = false;
      loginError.textContent = PC.lang === 'ru' ? 'Заполните оба поля' : 'Fill in both fields';
      return;
    }
    loginError.hidden = true;
    sessionStorage.setItem(AUTH_KEY, '1');
    sessionStorage.setItem('pc-user', c);
    const pc = document.getElementById('profContact');
    if (pc) pc.textContent = c;
    showState();
  });

  const demoBtn = document.getElementById('demoBtn');
  if (demoBtn) demoBtn.addEventListener('click', () => {
    loginForm.contact.value = 'demo@primecomplect.ru';
    loginForm.pass.value = 'demo';
    loginForm.requestSubmit();
  });

  const passEye = document.getElementById('passEye');
  if (passEye) passEye.addEventListener('click', () => {
    const input = document.getElementById('loginPass');
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    passEye.classList.toggle('on', show);
    passEye.setAttribute('aria-label', PC.t(show ? 'login.hide' : 'login.eye'));
    input.focus();
  });

  logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem(AUTH_KEY);
    location.hash = '';
    showState();
  });

  /* ---------- messages ---------- */
  const msgForm = document.getElementById('msgForm');
  const thread = document.getElementById('thread');
  msgForm.addEventListener('submit', e => {
    e.preventDefault();
    const input = document.getElementById('msgInput');
    const v = input.value.trim();
    if (!v) return;
    const el = document.createElement('div');
    el.className = 'msg from-me';
    const who = document.createElement('p');
    who.className = 'msg-who';
    who.textContent = PC.t('msg.you');
    const txt = document.createElement('p');
    txt.className = 'msg-text';
    txt.textContent = v;
    el.appendChild(who); el.appendChild(txt);
    thread.appendChild(el);
    input.value = '';
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  /* ---------- favourites (live, from catalogue hearts) ---------- */
  const favList = document.getElementById('favList');
  const favEmpty = document.getElementById('favEmpty');
  function renderFavs() {
    if (!favList || !window.PC_PRODUCTS) return;
    let ids = [];
    try { ids = JSON.parse(localStorage.getItem('pc-favs')) || []; } catch (e) {}
    const items = window.PC_PRODUCTS.filter(p => ids.includes(p.id));
    const fmt = new Intl.NumberFormat('ru-RU');
    const en = PC.lang === 'en';
    favList.innerHTML = items.map(p => {
      const name = en ? p.en : p.ru;
      const cat = window.PC_CATS.find(c => c.id === p.cat);
      const catN = cat ? (en ? cat.en : cat.ru) : '';
      return `<a class="fav" href="product.html?id=${p.id}">
        <p class="fav-name">${name}</p>
        <p class="fav-meta">${catN} · от ${fmt.format(p.price)} ₽</p>
      </a>`;
    }).join('');
    if (favEmpty) favEmpty.hidden = items.length > 0;
  }
  renderFavs();

  /* ---------- restore ---------- */
  const saved = sessionStorage.getItem('pc-user');
  if (saved) {
    const pc = document.getElementById('profContact');
    if (pc) pc.textContent = saved;
  }
  showState();
})();
