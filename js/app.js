/* Главная страница ZarByte: отрисовка секций из i18n.js */
(function () {
  function metrics(p) {
    return `<ul class="metrics">${p.metrics.map(([n, k]) => `<li><b>${esc(n)}</b><span>${esc(T('metric.' + k))}</span></li>`).join('')}</ul>`;
  }
  const chips = list => `<div class="chips">${list.map(s => `<span>${esc(s)}</span>`).join('')}</div>`;
  const href = id => `case.html?p=${id}&lang=${LANG}`;

  function render() {
    // факты
    $('#facts').innerHTML = T('facts').map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join('');

    // избранные проекты
    $('#featured').innerHTML = PROJECTS.filter(p => p.featured).map((p, i) => {
      const c = T('cases')[p.id];
      return `<article class="project reveal${i % 2 ? ' flip' : ''}">
        <a class="shot" href="${href(p.id)}" tabindex="-1" aria-hidden="true">${frame(p.cover, c.title.toLowerCase() + ' · local build', c.title, i > 0)}</a>
        <div class="info">
          <div class="tags"><span class="tag">${esc(c.industry)}</span><span class="status">${esc(c.status)}</span></div>
          <h3><a href="${href(p.id)}">${esc(c.title)}</a></h3>
          <p class="psub">${esc(c.sub)}</p>
          <p class="psum">${esc(c.summary)}</p>
          ${metrics(p)}
          ${chips(p.stack.slice(0, 8))}
          <a class="more-link" href="${href(p.id)}">${esc(T('projects.open'))}</a>
        </div>
      </article>`;
    }).join('');

    // компактные проекты
    $('#more').innerHTML = PROJECTS.filter(p => !p.featured).map(p => {
      const c = T('cases')[p.id];
      return `<article class="compact reveal">
        <div class="cshot">${frame(p.cover, c.title.toLowerCase() + ' · local build', c.title)}</div>
        <div class="cinfo">
          <div class="tags"><span class="tag">${esc(c.industry)}</span><span class="status">${esc(c.status)}</span></div>
          <h3>${esc(c.title)}</h3>
          <p class="psum">${esc(c.summary)}</p>
          ${chips(p.stack)}
        </div>
      </article>`;
    }).join('');

    // ИИ в проектах
    $('#aiList').innerHTML = AI_ITEMS.map((it, i) => {
      const t = T('ai.cards')[i], c = T('cases')[it.id];
      return `<article class="aicard reveal">
        <a class="aishot" href="${href(it.id)}" tabindex="-1" aria-hidden="true">${frame(it.shot, c.title.toLowerCase() + ' · local build', t[0], i > 1)}</a>
        <div class="tags"><span class="tag">${esc(c.title)}</span><span class="tag alt">${esc(c.industry)}</span></div>
        <h3>${esc(t[0])}</h3><p>${esc(t[1])}</p>
        <a class="more-link" href="${href(it.id)}">${esc(T('ai.open'))}</a></article>`;
    }).join('');

    // услуги
    $('#serviceList').innerHTML = T('services').map(([h, t], i) => `<div class="card reveal"><div class="num">0${i + 1}</div><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('');

    // стек
    $('#stackList').innerHTML = STACK.map(g => `<div class="sgroup reveal"><h3>${esc(T('stack.' + g.key))}</h3>${chips(g.items)}</div>`).join('');

    // процесс
    $('#stepList').innerHTML = T('process.steps').map(([h, t], i) => `<li class="reveal"><i>${i + 1}</i><h3>${esc(h)}</h3><p>${esc(t)}</p></li>`).join('');

    // почему мы
    $('#whyList').innerHTML = T('why').map(([h, t]) => `<div class="card reveal"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('');

    // команда
    $('#roleList').innerHTML = T('team.roles').map(([h, t]) => `<div class="role reveal"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('');

    // контакты
    const mail = $('#mailBtn');
    if (CONTACT_EMAIL) { mail.hidden = false; mail.href = 'mailto:' + CONTACT_EMAIL; }
    reveal();
  }


  initCommon(render);
  render();
  const copy = $('#copyBtn');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('@' + IG_HANDLE); copy.textContent = '@' + IG_HANDLE + ' ✓'; } catch (e) { copy.textContent = '@' + IG_HANDLE; }
    setTimeout(() => { copy.textContent = T('contact.copy'); }, 1800);
  });
})();
