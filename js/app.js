/* ZarByte portfolio — переключение языка, отрисовка проектов, стека, команды. Без зависимостей. */
(function () {
  const LANGS = ['ru', 'en', 'tg'];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function detect() {
    const q = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(q)) return q;
    const saved = localStorage.getItem('zb-lang');
    if (LANGS.includes(saved)) return saved;
    const n = (navigator.language || 'en').toLowerCase();
    if (n.startsWith('ru')) return 'ru';
    if (n.startsWith('tg') || n.startsWith('tj')) return 'tg';
    return 'en';
  }

  function render(lang) {
    const T = I18N[lang];
    document.documentElement.lang = lang;
    document.title = lang === 'ru' ? 'ZarByte — Проекты' : lang === 'tg' ? 'ZarByte — Лоиҳаҳо' : 'ZarByte — Projects';

    $$('[data-i18n]').forEach(el => { el.textContent = T[el.dataset.i18n] || ''; });
    $$('[data-i18n-html]').forEach(el => { el.innerHTML = T[el.dataset.i18nHtml] || ''; });
    $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));

    // проекты
    $('#projectList').innerHTML = PROJECTS.map((p, i) => {
      const k = 'items.' + p.id + '.';
      const features = T[k + 'f'].map(f => `<li>${esc(f)}</li>`).join('');
      const note = T[k + 'note'] ? `<p class="pnote">${esc(T[k + 'note'])}</p>` : '';
      const links = (p.links || []).map(l => `<a class="btn ghost sm" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('');
      return `<article class="project reveal${i % 2 ? ' flip' : ''}">
        <div class="cover"><img src="${p.cover}" alt="${esc(T[k + 'name'])}" loading="lazy"></div>
        <div class="body">
          <div class="meta"><span class="tag">${esc(T[k + 'tag'])}</span><span class="status">${esc(T[k + 'status'])}</span></div>
          <h3>${esc(T[k + 'name'])}</h3>
          <p>${esc(T[k + 'desc'])}</p>
          <h4>${esc(T['projects.features'])}</h4>
          <ul class="feat">${features}</ul>
          <h4>${esc(T['projects.stack'])}</h4>
          <div class="chips">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
          ${links ? `<div class="plinks">${links}</div>` : ''}
          ${note}
        </div>
      </article>`;
    }).join('');

    // стек
    $('#stackList').innerHTML = STACK.map(g => `<div class="sgroup reveal"><h3>${esc(T['stack.' + g.key])}</h3>
      <div class="chips">${g.items.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>`).join('');

    // процесс
    $('#stepList').innerHTML = T['process.steps'].map((s, i) => `<li class="reveal"><i>${i + 1}</i><div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></li>`).join('');

    // команда
    $('#teamList').innerHTML = T['team.roles'].map((r, i) => `<div class="role reveal"><div class="ico">${['{ }', '▭', '&lt;/&gt;', '✦'][i]}</div><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></div>`).join('');

    observe();
  }

  let io;
  function observe() {
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(e => e.classList.add('in')); return; }
    io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    $$('.reveal:not(.in)').forEach(e => io.observe(e));
  }

  function setLang(l) { localStorage.setItem('zb-lang', l); render(l); history.replaceState(null, '', '?lang=' + l + location.hash); }

  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  $('#year').textContent = new Date().getFullYear();
  render(detect());

  // шапка с тенью при прокрутке
  const top = $('#top');
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
