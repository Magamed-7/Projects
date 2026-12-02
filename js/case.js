/* Страница кейса: рисует разбор проекта по ?p=<id> */
(function () {
  const params = new URLSearchParams(location.search);
  let pid = params.get('p');
  if (!PROJECTS.find(p => p.id === pid)) pid = 'glossa';

  function render() {
    const p = PROJECTS.find(x => x.id === pid);
    const c = T('cases')[pid];
    document.title = `${c.title} — ZarByte`;
    const md = document.querySelector('meta[name="description"]'); if (md) md.content = c.sub + '. ' + c.summary.slice(0, 120);
    const others = PROJECTS.filter(x => x.id !== pid && x.featured);
    const hasDiagram = !!DIAGRAMS[pid];

    $('#case').innerHTML = `
      <div class="wrap">
        <a class="back" href="./?lang=${LANG}#projects">${esc(T('nav.back'))}</a>
        <header class="chead">
          <div class="tags"><span class="tag">${esc(c.industry)}</span><span class="status">${esc(c.status)}</span></div>
          <h1>${esc(c.title)}</h1>
          <p class="psub">${esc(c.sub)}</p>
          <dl class="meta">
            <div><dt>${esc(T('case.industry'))}</dt><dd>${esc(c.industry)}</dd></div>
            <div><dt>${esc(T('case.role'))}</dt><dd>${esc(c.role)}</dd></div>
            <div><dt>${esc(T('case.year'))}</dt><dd>${esc(p.year)}</dd></div>
          </dl>
        </header>

        <section class="csec">
          <h2>${esc(T('case.problem'))}</h2>
          <p class="lead">${esc(c.summary)}</p>
          ${c.note ? `<p class="callout">${esc(c.note)}</p>` : ''}
        </section>

        <section class="csec">
          <h2>${esc(T('case.features'))}</h2>
          <ul class="feat">${c.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
        </section>

        ${hasDiagram ? `<section class="csec">
          <h2>${esc(T('case.arch'))}</h2>
          <div class="diagram-wrap">${renderDiagram(pid)}</div>
          ${c.decisions ? `<h3 class="sub-h">${esc(T('case.decisions'))}</h3>
          <div class="decisions">${c.decisions.map(([a, b]) => `<div class="dec"><p class="d-l">${esc(T('case.problem.l'))}</p><p class="d-p">${esc(a)}</p><p class="d-l">${esc(T('case.solution.l'))}</p><p class="d-s">${esc(b)}</p></div>`).join('')}</div>` : ''}
        </section>` : ''}

        <section class="csec">
          <h2>${esc(T('case.screens'))}</h2>
          <div class="shots">${p.shots.map((s, i) => frame(s, c.title.toLowerCase() + ' · local build', c.title + ' ' + (i + 1), i > 0)).join('')}</div>
          <p class="note">${esc(T('case.screens.note'))}</p>
        </section>

        <section class="csec">
          <h2>${esc(T('case.metrics'))}</h2>
          <ul class="metrics big">${p.metrics.map(([n, k]) => `<li><b>${esc(n)}</b><span>${esc(T('metric.' + k))}</span></li>`).join('')}</ul>
          <p class="note">${esc(T('case.metrics.note'))}</p>
          <h3 class="sub-h">${esc(T('projects.stack'))}</h3>
          <div class="chips">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
        </section>

        ${c.skills ? `<section class="csec"><h2>${esc(T('case.skills'))}</h2><p class="lead">${esc(c.skills)}</p></section>` : ''}

        <section class="cta-box">
          <div><h2>${esc(T('case.demo'))}</h2><p class="sub">${esc(T('case.demo.note'))}</p></div>
          <div class="cta-actions"><a class="btn" href="${demoLink(c.title)}" target="_blank" rel="noopener">${esc(T('case.demo'))}</a></div>
        </section>

        <section class="csec other">
          <h2>${esc(T('case.next'))}</h2>
          <div class="grid3">${others.map(o => { const oc = T('cases')[o.id]; return `<a class="card link" href="case.html?p=${o.id}&lang=${LANG}"><div class="tags"><span class="tag">${esc(oc.industry)}</span></div><h3>${esc(oc.title)}</h3><p>${esc(oc.sub)}</p></a>`; }).join('')}</div>
        </section>
      </div>`;
    reveal();
  }

  initCommon(render);
  render();
})();
