/* ZarByte — схемы архитектуры (инлайн SVG, цвета из CSS-переменных, подписи технические, на английском).
   Узел: [id, x, y, w, h, 'Заголовок', 'подзаголовок', вид]   вид: svc | db | ext | gold | client | bus | warn
   Связь: [from, to, 'подпись', dashed] */

const DIAGRAMS = {
  glossa: {
    w: 1000, h: 560,
    nodes: [
      ['client', 40, 30, 190, 58, 'React + Vite', 'web client', 'client'],
      ['nginx', 290, 30, 300, 58, 'Nginx', 'TLS 1.3 · HTTP/2 · WebSocket', 'svc'],
      ['llm', 790, 30, 180, 58, 'LLM providers', 'external APIs', 'ext'],
      ['main', 40, 170, 230, 70, 'fastapi_main', 'courses · cards · stories', 'svc'],
      ['ws', 300, 170, 230, 70, 'fastapi_websocket', 'voice · AI streaming', 'svc'],
      ['auth', 560, 170, 200, 70, 'auth_service', 'Django · JWT · 2FA', 'svc'],
      ['mcp', 790, 170, 180, 70, 'MCP server', '11 tools · AI tutor', 'gold'],
      ['pg', 40, 330, 150, 60, 'PostgreSQL', 'Alembic migrations', 'db'],
      ['redis', 210, 330, 130, 60, 'Redis', 'cache · broker', 'db'],
      ['minio', 360, 330, 140, 60, 'MinIO', 'S3 storage', 'db'],
      ['es', 520, 330, 150, 60, 'Elasticsearch', 'full-text search', 'db'],
      ['celery', 700, 330, 270, 60, 'Celery workers + Beat', 'content · ai · notifications', 'svc'],
      ['tts', 40, 460, 270, 60, 'Speech: Edge-TTS', 'fallback: local Piper (ONNX)', 'gold'],
      ['turn', 340, 460, 220, 60, 'coturn', 'TURN for WebRTC calls', 'svc'],
    ],
    edges: [
      ['client', 'nginx'], ['nginx', 'main'], ['nginx', 'ws'], ['nginx', 'auth'],
      ['main', 'pg'], ['main', 'redis'], ['main', 'minio'], ['main', 'es'],
      ['ws', 'mcp'], ['mcp', 'llm', '', true], ['ws', 'turn', 'WebRTC'],
      ['redis', 'celery'], ['celery', 'tts', '', true],
    ],
  },

  bonappetit: {
    w: 1000, h: 560,
    nodes: [
      ['react', 40, 30, 230, 58, 'React 18', 'shared frontend (Team Lead)', 'gold'],
      ['gw', 320, 30, 330, 58, 'API Gateway', 'single JWT check · retry · header guard', 'gold'],
      ['ai', 700, 30, 270, 58, 'AI dish assistant', 'SQL RAG → backup → SQL builder', 'svc'],
      ['user', 40, 170, 210, 62, 'user-service', 'accounts · family', 'gold'],
      ['rest', 270, 170, 210, 62, 'restaurant-service', 'menu · restaurants', 'svc'],
      ['order', 500, 170, 210, 62, 'order-service', 'carts · orders', 'svc'],
      ['pay', 730, 170, 240, 62, 'payment-service', 'Stripe (test mode)', 'svc'],
      ['udb', 40, 300, 210, 54, 'PostgreSQL', 'users DB', 'db'],
      ['rdb', 270, 300, 210, 54, 'PostgreSQL', 'restaurants DB', 'db'],
      ['odb', 500, 300, 210, 54, 'PostgreSQL', 'orders DB', 'db'],
      ['pdb', 730, 300, 240, 54, 'PostgreSQL', 'payments DB', 'db'],
      ['bus', 40, 420, 930, 62, 'Event bus', 'Redis pub/sub · Kafka · database per service', 'bus'],
    ],
    edges: [
      ['react', 'gw'], ['gw', 'ai', '', true],
      ['gw', 'user'], ['gw', 'rest'], ['gw', 'order'], ['gw', 'pay'],
      ['user', 'udb'], ['rest', 'rdb'], ['order', 'odb'], ['pay', 'pdb'],
    ],
  },

  ometus: {
    w: 1000, h: 540,
    nodes: [
      ['client', 40, 30, 230, 58, 'React · RU / TG / EN', 'patient and admin UI', 'client'],
      ['api', 330, 30, 300, 58, 'FastAPI (async)', 'REST + WebSocket', 'svc'],
      ['guard', 330, 160, 300, 66, 'Emergency Guard', 'runs BEFORE any LLM call', 'gold'],
      ['alert', 700, 160, 270, 66, 'Emergency instruction', 'call emergency services', 'warn'],
      ['tools', 330, 290, 300, 66, 'Tool orchestrator', '8 tools: find · book · cancel', 'svc'],
      ['cascade', 700, 290, 270, 66, 'Model cascade', 'Groq → Gemini → fixed reply', 'ext'],
      ['sched', 40, 290, 250, 66, 'Scheduling', '20-minute slots · shifts · leave', 'svc'],
      ['pg', 330, 430, 300, 58, 'PostgreSQL', 'asyncpg · SQLAlchemy 2.0', 'db'],
      ['log', 40, 430, 250, 58, 'Admin log + AI cost', 'every call metered', 'svc'],
      ['mail', 700, 430, 270, 58, 'Email notifications', 'confirm · cancel', 'svc'],
    ],
    edges: [
      ['client', 'api'], ['api', 'guard'], ['guard', 'alert', 'emergency'],
      ['guard', 'tools', 'normal request'], ['tools', 'cascade', '', true], ['tools', 'sched'],
      ['tools', 'pg'], ['sched', 'log'], ['pg', 'mail', '', true],
    ],
  },

  zarinpay: {
    w: 1000, h: 520,
    nodes: [
      ['web', 40, 30, 920, 58, 'Django project', 'templates · Chart.js dashboards · three roles: client / manager / admin', 'client'],
      ['acc', 40, 150, 210, 66, 'accounts', 'auth · profile · rating', 'gold'],
      ['bank', 270, 150, 210, 66, 'banking', 'accounts · transfers', 'svc'],
      ['loan', 500, 150, 210, 66, 'loans', 'calculator · schedule · PDF', 'svc'],
      ['budget', 730, 150, 230, 66, 'budget + goals', 'limits · progress', 'svc'],
      ['ai', 40, 290, 210, 66, 'ai_assistant', 'answers about your money', 'gold'],
      ['sup', 270, 290, 210, 66, 'support', 'tickets · statuses', 'svc'],
      ['notif', 500, 290, 210, 66, 'notifications', 'in-app feed', 'svc'],
      ['mgr', 730, 290, 230, 66, 'manager · administration', 'loan approvals · rates', 'svc'],
      ['llm', 40, 420, 270, 60, '5 AI providers', 'cascade with failover', 'ext'],
      ['fx', 340, 420, 270, 60, 'Exchange-rate API', '+ two fallback levels', 'ext'],
      ['db', 640, 420, 320, 60, 'SQLite / PostgreSQL', 'ReportLab PDF statements', 'db'],
    ],
    edges: [
      ['web', 'acc'], ['web', 'bank'], ['web', 'loan'], ['web', 'budget'],
      ['acc', 'ai'], ['bank', 'sup'], ['loan', 'notif'], ['budget', 'mgr'],
      ['ai', 'llm', '', true], ['bank', 'fx', '', true], ['loan', 'db'],
    ],
  },

  unicontrol: {
    w: 1000, h: 400,
    nodes: [
      ['client', 40, 30, 240, 58, 'React + TypeScript', 'Vite · TanStack Query · TG/RU/EN', 'client'],
      ['api', 340, 30, 320, 58, 'Django REST Framework', 'JWT · roles · faculty scopes · audit', 'svc'],
      ['docs', 720, 30, 240, 58, 'OpenAPI', 'drf-spectacular', 'gold'],
      ['db', 40, 170, 220, 62, 'PostgreSQL', '95+ tables', 'db'],
      ['redis', 290, 170, 180, 62, 'Redis', 'cache · throttling', 'db'],
      ['worker', 520, 170, 250, 62, 'Background worker', 'job queue · process_jobs', 'svc'],
      ['adapters', 800, 170, 170, 62, 'Adapters', 'payments · notify (stubs)', 'ext'],
      ['rep', 520, 300, 250, 58, 'Exports', 'CSV · XLSX · PDF', 'gold'],
    ],
    edges: [
      ['client', 'api'], ['api', 'docs'], ['api', 'db'], ['api', 'redis'], ['api', 'worker', 'DB queue'],
      ['worker', 'rep'], ['worker', 'adapters', '', true],
    ],
  },

  stayhub: {
    w: 1000, h: 400,
    nodes: [
      ['client', 40, 30, 240, 58, 'HTML / CSS / JS', 'hash router · hotels · flights', 'client'],
      ['api', 340, 30, 320, 58, 'FastAPI', 'JWT · Argon2 · roles', 'svc'],
      ['ai', 720, 30, 240, 58, 'AI assistant', 'Groq LLM API', 'ext'],
      ['pg', 40, 170, 220, 62, 'PostgreSQL', 'SQLAlchemy 2.0 · Alembic', 'db'],
      ['cache', 290, 170, 180, 62, 'Cache', 'in-memory or Redis', 'db'],
      ['svc', 520, 170, 250, 62, 'Services', 'hotels · flights · bookings', 'svc'],
      ['mcp', 800, 170, 170, 62, 'MCP server', '12 tools', 'gold'],
      ['pay', 520, 300, 250, 58, 'Payments', 'study imitation', 'warn'],
    ],
    edges: [
      ['client', 'api'], ['api', 'ai', '', true], ['api', 'pg'], ['api', 'cache'], ['api', 'svc'],
      ['api', 'mcp'], ['mcp', 'svc'], ['svc', 'pay', '', true],
    ],
  },

  tajikistan3d: {
    w: 1000, h: 400,
    nodes: [
      ['client', 40, 30, 260, 58, 'React + Three.js', 'R3F · MapLibre · Vite', 'client'],
      ['api', 360, 30, 300, 58, 'Django REST API v1', 'read-only · OpenAPI · cache', 'svc'],
      ['cms', 720, 30, 240, 58, 'Django admin CMS', 'tg / ru / en · eras · hotspots', 'gold'],
      ['worker', 40, 170, 220, 62, 'Web Worker', 'terrain meshing', 'svc'],
      ['pg', 290, 170, 180, 62, 'PostgreSQL', 'landmarks · stories', 'db'],
      ['media', 520, 170, 220, 62, 'Media', 'GLB models · images', 'db'],
      ['open', 780, 170, 190, 62, 'Open data', 'terrain · OSM', 'ext'],
      ['ci', 520, 300, 250, 58, 'GitHub Actions', 'tests · build', 'gold'],
    ],
    edges: [
      ['client', 'api'], ['client', 'worker'], ['api', 'pg'], ['cms', 'pg'], ['cms', 'media'],
      ['client', 'open', '', true],
    ],
  },
};

function renderDiagram(id) {
  const d = DIAGRAMS[id];
  if (!d) return '';
  const byId = Object.fromEntries(d.nodes.map(n => [n[0], n]));
  const kindCls = { svc: 'n-svc', db: 'n-db', ext: 'n-ext', gold: 'n-gold', client: 'n-client', bus: 'n-bus', warn: 'n-warn' };
  const edges = d.edges.map(([a, b, label, dashed]) => {
    const A = byId[a], B = byId[b];
    let x1, y1, x2, y2;
    const below = B[2] > A[2] + A[4] - 4;
    if (below) { x1 = A[1] + A[3] / 2; y1 = A[2] + A[4]; x2 = B[1] + B[3] / 2; y2 = B[2]; }
    else { const right = B[1] > A[1]; x1 = right ? A[1] + A[3] : A[1]; y1 = A[2] + A[4] / 2; x2 = right ? B[1] : B[1] + B[3]; y2 = B[2] + B[4] / 2; }
    const path = below
      ? `M${x1},${y1} C${x1},${(y1 + y2) / 2} ${x2},${(y1 + y2) / 2} ${x2},${y2}`
      : `M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`;
    const lab = label ? `<text class="e-lbl" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 6}" text-anchor="middle">${label}</text>` : '';
    return `<path class="edge${dashed ? ' dashed' : ''}" d="${path}" marker-end="url(#arr)"/>${lab}`;
  }).join('');
  const nodes = d.nodes.map(([nid, x, y, w, h, t, s, k]) =>
    `<g class="node ${kindCls[k] || 'n-svc'}" transform="translate(${x},${y})">
      <rect width="${w}" height="${h}" rx="12"/>
      <text class="n-t" x="${w / 2}" y="${s ? h / 2 - 3 : h / 2 + 5}" text-anchor="middle">${t}</text>
      ${s ? `<text class="n-s" x="${w / 2}" y="${h / 2 + 17}" text-anchor="middle">${s}</text>` : ''}
    </g>`).join('');
  const list = d.nodes.map(n => `${n[5]}${n[6] ? ' (' + n[6] + ')' : ''}`).join('; ');
  return `<svg class="diagram" viewBox="0 0 ${d.w} ${d.h}" role="img" aria-label="Architecture diagram">
    <title>Architecture diagram</title><desc>${list}</desc>
    <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="arrow-head"/></marker></defs>
    ${edges}${nodes}</svg>`;
}
