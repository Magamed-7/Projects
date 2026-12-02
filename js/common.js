/* Общие функции: язык, тема, подстановка текстов. */
const CONTACT_EMAIL = '';          // если указать адрес, на сайте появится кнопка E-mail
const IG_HANDLE = 'zarbtech';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let LANG = 'en';
const T = k => (I18N[LANG] && I18N[LANG][k] !== undefined ? I18N[LANG][k] : (I18N.en[k] !== undefined ? I18N.en[k] : k));

function detectLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(q)) return q;
  try { const s = localStorage.getItem('zb-lang'); if (LANGS.includes(s)) return s; } catch (e) {}
  const n = (navigator.language || 'en').toLowerCase();
  if (n.startsWith('ru')) return 'ru';
  if (n.startsWith('tg') || n.startsWith('tj')) return 'tg';
  return 'en';
}

function applyStatic() {
  document.documentElement.lang = LANG;
  $$('[data-i18n]').forEach(el => { el.textContent = T(el.dataset.i18n); });
  $$('[data-i18n-html]').forEach(el => { el.innerHTML = T(el.dataset.i18nHtml); });
  $$('.lang button').forEach(b => { const on = b.dataset.lang === LANG; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  const th = $('#themeBtn'); if (th) th.setAttribute('aria-label', T('theme'));
}

function setLang(l, rerender) {
  LANG = l;
  try { localStorage.setItem('zb-lang', l); } catch (e) {}
  const u = new URL(location.href); u.searchParams.set('lang', l);
  history.replaceState(null, '', u.pathname + u.search + u.hash);
  applyStatic();
  if (rerender) rerender();
}

function initTheme() {
  const btn = $('#themeBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme;
    const dark = cur === 'dark' || (cur === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('zb-theme', next); } catch (e) {}
  });
}

function initCommon(rerender) {
  LANG = detectLang();
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang, rerender)));
  initTheme();
  applyStatic();
  const top = $('#top');
  if (top && !top.classList.contains('scrolled')) {
    const on = () => top.classList.toggle('scrolled', scrollY > 8);
    addEventListener('scroll', on, { passive: true }); on();
  }
}

let _io;
function reveal() {
  if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(e => e.classList.add('in')); return; }
  _io = _io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); _io.unobserve(e.target); } }), { threshold: .1 });
  $$('.reveal:not(.in)').forEach(e => _io.observe(e));
}

function demoLink(title) { return 'https://ig.me/m/' + IG_HANDLE; }

/* рамка браузера для скриншота */
function frame(src, label, alt, lazy = true) {
  return `<figure class="frame"><div class="fbar"><i></i><i></i><i></i><span>${esc(label)}</span></div><img src="assets/shots/${src}" alt="${esc(alt)}" ${lazy ? 'loading="lazy"' : ''} decoding="async"></figure>`;
}
