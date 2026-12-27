import { P, J, XN, MED, X, story } from '../data/profiles.js';
import { fullStack, SORD, USE, HOME, certs } from '../data/stack.js';
import { ICON } from '../data/icons.js';
import { CASES } from '../data/cases.js';

// Builds the HTML of every page. Texts are [Spanish, English] and L says which one is being written.
// Rendering is synchronous, so setting L at the start of render() is safe with concurrent requests.
let L = 1;
const keys = Object.keys(P);
const s = (a) => (Array.isArray(a) ? a[L] : a),
  ul = (a) => `<ul>${a.map((x) => `<li>${s(x)}</li>`).join('')}</ul>`;
// Address of a page: profile, section and project. English has no prefix.
const SLUG = { abmtool: 'abm-tool', pso: 'pso-hub', acopio: 'acopio-venezuela', programs: 'abm-programs' };
const url = (k, pg, j) =>
  (L ? '' : '/es') + (k ? '/' + k : L ? '/' : '') + (pg ? '/' + pg : '') + (j ? '/' + (SLUG[j] || j) : '');
const mail = 'mailto:juliomayaudon3000@gmail.com';
const secs = [
  ['about', ['Sobre mí', 'About me']],
  ['projects', ['Proyectos', 'Projects']],
  ['experience', ['Experiencia', 'Experience']],
  ['stack', ['Stack', 'Stack']],
];
// The same page in the other language.
const other = (...a) => {
  L = 1 - L;
  const u = url(...a);
  L = 1 - L;
  return u;
};
const nav = (k, pg, j) =>
  `<nav><div class="wrap"><div class="brandrow"><a href="${url()}" class="brand">Julio${k ? '<b class="sur"> Mayaudon</b>' : ' Mayaudon<span>.</span>'}</a>${k ? `<i aria-hidden="true">/</i><button type="button" id="who" class="whobtn" aria-expanded="false" aria-controls="wholist" aria-label="${s(['Perfil', 'Profile'])}: ${s(P[k].short)}. ${s(['Cambiar', 'Switch'])}">${s(P[k].short)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div id="wholist" class="wholist" hidden>${keys.map((x) => `<a href="${url(x, pg, j)}"${x === k ? ' aria-current="true"' : ''}>${s(P[x].name)}</a>`).join('')}</div>` : ''}</div>${k ? `<button class="navtoggle" id="menu" type="button" aria-label="Menu" aria-expanded="false"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>` : ''}<div class="${k ? 'navmenu' : 'navsolo'}">${k ? `<div class="navlinks">${secs.map((x) => `<a href="${x[0] === 'about' ? url(k) : url(k, x[0])}"${(pg || 'about') === x[0] ? ' aria-current="page"' : ''}>${s(x[1])}</a>`).join('')}</div>` : ''}<div class="nav-right"><a class="toggle" id="lang" href="${other(k, pg, j)}" hreflang="${s(['en', 'es'])}" aria-label="${s(['Switch to English', 'Cambiar a español'])}"><span class="${L ? 'on' : ''}">EN</span><span class="sep">/</span><span class="${L ? '' : 'on'}">ES</span></a><a href="${k ? '#s-contact' : mail}"${k ? ' data-go="contact"' : ''} class="btn sm">${s(['Contacto', 'Contact'])}</a></div></div></div></nav>`;
const social =
  '<div class="socials"><a href="https://linkedin.com/in/juliomayaudon"><svg class="sicon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>LinkedIn</a><a href="https://github.com/juliomayaudon"><svg class="sicon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58l-.01-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22l-.01 3.29c0 .32.22.7.83.58C20.56 22.29 24 17.8 24 12.5 24 5.87 18.63.5 12 .5z"/></svg>GitHub</a><a href="' +
  mail +
  '"><svg class="sicon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 4H2a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1zm-1.6 2L12 11.6 3.6 6h16.8zM3 18V7.3l8.5 5.66a1 1 0 0 0 1.1 0L21 7.3V18H3z"/></svg>Email</a></div>';
const pick = (ks, two) =>
  `<div class="pick${two ? ' two' : ''}">${ks.map((k) => `<a href="${url(k)}"><small>${s(P[k].verb)}</small><h2>${s(P[k].name)}</h2><p>${s(P[k].line)}</p><b>${s(['Ver perfil →', 'View profile →'])}</b></a>`).join('')}</div>`;
const foot =
  '<footer><div class="wrap"><span>© Julio Mayaudon 2026</span><span><a href="https://linkedin.com/in/juliomayaudon">LinkedIn</a> &nbsp;·&nbsp; <a href="https://github.com/juliomayaudon">GitHub</a> &nbsp;·&nbsp; <a href="' +
  mail +
  '">Email</a></span></div></footer>';
const more = (k, pg, a) => `<a class="more" href="${url(k, pg)}">${s(a)}</a>`;
const sec = (id, k, h, p, body) =>
  `<section id="s-${id}"><div class="wrap"><div class="sec-head"><div class="kicker">${s(k)}</div><h2>${s(h)}</h2>${p ? `<p>${s(p)}</p>` : ''}</div>${body}</div></section>`;
// An accordion on phones. On wide screens arrangeTabs (Base.astro) turns it into a list and a panel.
const tabs = (js, btn, pan) =>
  `<div class="xp">${js.map((o, i) => `<div class="xitem">${btn(o, i)}<div class="xfold${i ? '' : ' on'}"><div>${pan(o, i)}</div></div></div>`).join('')}</div>`;
// all=true (Experience page) lists every job; the home shows only the ones that matter for the profile.
const xp = (k, all) => {
  const js = X.filter((x) => all || x.t[k]).map((x) => {
    const own = x.t[k],
      t = !all || (own && own[2]) ? own : x.co === 'Meduco' ? MED : x.t.revops || own;
    const own2 = x.figs && x.figs[k];
    return {
      x: own2 ? { ...x, fig: own2[0], cap: own2[1] } : x,
      t,
      n: (L && x.en) || x.co,
      im: x.img && (x.co === 'Kalungi' && k === 'revops' ? 'kalungi-abm' : x.img),
    };
  });
  const btn = (o, i) =>
    `<button type="button" aria-expanded="${!i}"${i ? '' : ' class="on"'}><b>${o.n}</b><span>${s(o.t[0])}</span><small>${s(o.x.when)}</small></button>`;
  const body = ({ x, t, n, im }) => {
    let i = 1;
    const a = () => `style="--i:${i++}"`,
      num = `<div class="xnum a" ${a()}>${(XN[x.co + ':' + k] || XN[x.co] || XN.old).map((m) => `<div><b>${s(m[0])}</b><span>${s(m[1])}</span></div>`).join('')}</div>`,
      title = `<div class="a" ${a()}><h3>${s(t[0])}</h3><div class="meta">${[n, s(x.where)].join(', ')}${x.web ? `<a class="dom" href="https://${x.web}" target="_blank" rel="noopener">${x.web}</a>` : ''}${t[3] ? `<br>${s(t[3])}` : ''}</div></div>`;
    return (
      (x.fig
        ? `<div class="fig" role="group" aria-label="${s(x.cap)}">${figs[x.fig]()}</div><div class="xcap">${s(x.cap)}</div>` +
          title +
          num
        : im
          ? `<div class="xshot"><img src="/img/${im}.jpg" alt=""${im === 'kalungi-abm' ? ' style="aspect-ratio:2/1"' : ''}></div>${im === 'kalungi-abm' ? `<div class="xcap">${s(['ABM Specialist en la web de Kalungi', 'ABM Specialist on Kalungi’s website'])}</div>` : ''}` +
            title +
            num
          : num + title) +
      (t[2]
        ? `<dl>${t[2].map((d) => `<div class="a" ${a()}><dt>${s(d[0])}</dt><dd>${s(d[1])}</dd></div>`).join('')}</dl>`
        : `<div class="a" ${a()}>${ul(t[1])}</div>`) +
      (x.link && x.link[k] ? `<a class="ext a" ${a()} href="${x.link[k][0]}">${s(x.link[k][1])}</a>` : '')
    );
  };
  const pan = (o, i) => `<div class="xpanel${o.im || o.x.fig ? '' : ' plain'}${i ? '' : ' on'}">${body(o)}</div>`;
  return tabs(js, btn, pan);
};
// One figure per step, drawn in HTML with made-up data: what gets delivered, not a tool's screen.
const mark = (n) =>
  n === 'form'
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2h16v20H4zm2 2v16h12V4zm2 3h8v2H8zm0 4h8v2H8zm0 4h5v2H8z" fill-rule="evenodd"/></svg>'
    : ICON[n]
      ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`
      : `<em>${n[0]}</em>`;
const figs = {
  'x-pm': () =>
    `<div class="tb risk multi"><div class="th"><span>${s(['Proyecto', 'Project'])}</span><span>${s(['Avance', 'Progress'])}</span><span>${s(['Próximo hito', 'Next milestone'])}</span><span>${s(['Estado', 'Status'])}</span></div>${[
      [
        ['Implementación de HubSpot', 'HubSpot implementation'],
        3,
        ['Formación a ventas, 12 mar', 'Sales training, Mar 12'],
        ['En fecha', 'On track'],
      ],
      [
        ['Integración con el ERP', 'ERP integration'],
        2,
        ['Pruebas con datos reales, 18 mar', 'Tests with real data, Mar 18'],
        ['En riesgo', 'At risk'],
        1,
      ],
      [
        ['Migración de CRM', 'CRM migration'],
        1,
        ['Modelo de datos, 20 mar', 'Data model, Mar 20'],
        ['En fecha', 'On track'],
      ],
      [
        ['Programa de ABM', 'ABM program'],
        2,
        ['Primera campaña, 24 mar', 'First campaign, Mar 24'],
        ['En fecha', 'On track'],
      ],
      [
        ['Dashboard de dirección', 'Leadership dashboard'],
        4,
        ['Traspaso al cliente, 10 mar', 'Client handoff, Mar 10'],
        ['Cierre', 'Closing'],
      ],
    ]
      .map(
        (x) =>
          `<div class="tr g"><b>${s(x[0])}</b><span class="lv" role="img" aria-label="${x[1]}/4">${[1, 2, 3, 4].map((n) => `<i${n <= x[1] ? ' class="on"' : ''}></i>`).join('')}</span><span>${s(x[2])}</span><span class="was${x[4] ? ' warn' : ''}">${s(x[3])}</span></div>`,
      )
      .join('')}</div>`,
  'm-brief': () => `<div class="f2 top"><div><h4>${s(['Ficha del proyecto', 'Project brief'])}</h4><dl>${[
    [
      ['Objetivo', 'Goal'],
      ['Un solo CRM para ventas y operaciones', 'One CRM for sales and operations'],
    ],
    [
      ['Cliente', 'Client'],
      ['Empresa de transporte, 120 personas', 'Freight company, 120 people'],
    ],
    [
      ['Plazo', 'Timeline'],
      ['10 semanas', '10 weeks'],
    ],
    [
      ['Aprueba', 'Approver'],
      ['Dirección de operaciones', 'Head of operations'],
    ],
    [
      ['Éxito', 'Success'],
      ['Todos los pedidos visibles en el CRM', 'Every order visible in the CRM'],
    ],
  ]
    .map((x) => `<div class="g"><dt>${s(x[0])}</dt><dd>${s(x[1])}</dd></div>`)
    .join('')}</dl></div>
  <div><h4>${s(['Incluye', 'In scope'])}</h4><ul class="chk">${[
    ['Migración de contactos y empresas', 'Contact and company migration'],
    ['Integración con el sistema de pedidos', 'Integration with the order system'],
    ['Formación de los dos equipos', 'Training for both teams'],
  ]
    .map((x) => `<li class="g">${s(x)}</li>`)
    .join('')}</ul><h4 class="sub2">${s(['No incluye', 'Out of scope'])}</h4><ul class="chk no">${[
    ['Rediseño de la web', 'Website redesign'],
    ['Facturación', 'Invoicing'],
  ]
    .map((x) => `<li class="g">${s(x)}</li>`)
    .join('')}</ul></div></div>`,
  'm-plan': () =>
    `<div class="gantt"><div class="gh"><span></span><div>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<i>${n}</i>`).join('')}</div></div>${[
      [['Requisitos', 'Requirements'], 0, 2],
      [['Modelo de datos', 'Data model'], 1, 3],
      [['Migración', 'Migration'], 3, 6],
      [['Integración', 'Integration'], 4, 8, 1],
      [['Pruebas', 'Testing'], 7, 9],
      [['Formación', 'Training'], 8, 10],
    ]
      .map(
        (x) =>
          `<div class="gr g"><b>${s(x[0])}</b><div><i class="${x[3] ? 'hot' : ''}" style="left:${x[1] * 10}%;width:${(x[2] - x[1]) * 10}%"></i></div></div>`,
      )
      .join(
        '',
      )}<div class="gr ms g"><b>${s(['Hitos', 'Milestones'])}</b><div>${[20, 60, 90, 100].map((n) => `<em style="left:${n}%"></em>`).join('')}</div></div><p class="nt g">${s(['La integración marca el plazo: si se retrasa, se mueven las pruebas y la salida.', 'Integration sets the pace: if it slips, testing and launch move too.'])}</p></div>`,
  'm-raci': () =>
    `<div class="tb raci"><div class="th"><span>${s(['Entregable', 'Deliverable'])}</span>${[
      ['Cliente', 'Client'],
      ['Ventas', 'Sales'],
      ['Técnico', 'Tech'],
      ['Yo', 'Me'],
    ]
      .map((x) => `<span>${s(x)}</span>`)
      .join('')}</div>${[
      [['Requisitos', 'Requirements'], 'ACCR'],
      [['Modelo de datos', 'Data model'], 'ICRA'],
      [['Migración', 'Migration'], 'ICRA'],
      [['Integración', 'Integration'], 'IIRA'],
      [['Formación', 'Training'], 'IRCA'],
    ]
      .map(
        (x) =>
          `<div class="tr g"><b>${s(x[0])}</b>${[...x[1]].map((c) => `<span><i class="${c}">${c}</i></span>`).join('')}</div>`,
      )
      .join(
        '',
      )}<p class="nt g">${s(['R hace, A responde, C aporta, I se entera', 'R does it, A answers for it, C gives input, I is kept informed'])}</p></div>`,
  'm-board': () =>
    `<div><div class="pipe brd">${[
      [
        ['Por hacer', 'To do'],
        [
          ['Permisos por rol', 'Role permissions'],
          ['Guía de uso', 'User guide'],
        ],
      ],
      [
        ['En curso', 'In progress'],
        [
          ['Pedidos al CRM', 'Orders into the CRM'],
          ['Limpieza de duplicados', 'Duplicate cleanup'],
        ],
      ],
      [['Bloqueado', 'Blocked'], [['Acceso a la API de pedidos', 'Access to the orders API']]],
      [
        ['Hecho', 'Done'],
        [
          ['Modelo de datos', 'Data model'],
          ['Migración de empresas', 'Company migration'],
        ],
      ],
    ]
      .map(
        (c, i) =>
          `<div class="g${i === 2 ? ' hot' : ''}"><b>${s(c[0])}</b>${c[1].map((x) => `<span>${s(x)}</span>`).join('')}</div>`,
      )
      .join(
        '',
      )}</div><p class="nt g">${s(['Bloqueo escalado hoy al proveedor. Respuesta prevista: mañana.', 'Blocker escalated to the vendor today. Answer expected tomorrow.'])}</p></div>`,
  'm-risk': () =>
    `<div class="tb risk"><div class="th"><span>${s(['Riesgo', 'Risk'])}</span><span>${s(['Impacto', 'Impact'])}</span><span>${s(['Plan', 'Plan'])}</span><span>${s(['A cargo', 'Owner'])}</span></div>${[
      [
        ['El proveedor tarda en dar acceso', 'Vendor is slow to grant access'],
        3,
        ['Avanzar con datos de prueba', 'Move ahead with test data'],
        ['Ingeniería', 'Engineering'],
      ],
      [
        ['Datos duplicados en la migración', 'Duplicates in the migration'],
        2,
        ['Limpiar antes de importar', 'Clean before importing'],
        ['Ventas', 'Sales'],
      ],
      [
        ['Poca asistencia a la formación', 'Low training attendance'],
        2,
        ['Sesiones cortas, grabadas', 'Short, recorded sessions'],
        ['Cliente', 'Client'],
      ],
      [
        ['Piden incluir facturación', 'Request to add invoicing'],
        1,
        ['Estimar para una fase 2', 'Estimate for a phase 2'],
        ['Yo', 'Me'],
      ],
    ]
      .map(
        (x) =>
          `<div class="tr g"><b>${s(x[0])}</b><span class="lv" role="img" aria-label="${x[1]}/3">${[1, 2, 3].map((n) => `<i${n <= x[1] ? ' class="on"' : ''}></i>`).join('')}</span><span>${s(x[2])}</span><span class="was">${s(x[3])}</span></div>`,
      )
      .join('')}</div>`,
  'm-close': () => `<div class="f2 top"><div><h4>${s(['Aceptación', 'Acceptance'])}</h4><ul class="chk">${[
    ['Los pedidos nuevos llegan al CRM', 'New orders reach the CRM'],
    ['Sin empresas duplicadas', 'No duplicate companies'],
    ['Cada rol ve lo que le toca', 'Each role sees what it should'],
    ['Reporte semanal aprobado', 'Weekly report approved'],
  ]
    .map((x) => `<li class="g">${s(x)}</li>`)
    .join('')}</ul></div>
  <div><h4>${s(['Traspaso', 'Handoff'])}</h4><ol class="ci">${[
    ['Formación a ventas y operaciones', 'Training for sales and operations'],
    ['Guía de uso y de errores comunes', 'User guide and common errors'],
    ['Responsable interno asignado', 'Internal owner assigned'],
    ['Revisión a los 30 días', '30-day review'],
  ]
    .map((x) => `<li class="g">${s(x)}</li>`)
    .join('')}</ol></div></div>`,
  'p-problem': () =>
    `<div class="tb b3"><div class="th"><span>${s(['Tarea', 'Task'])}</span><span>${s(['Antes', 'Before'])}</span><span>${s(['Requisito', 'Requirement'])}</span></div>${[
      [
        ['Medir el mercado', 'Sizing the market'],
        ['Scripts sueltos', 'One-off scripts'],
        ['TAM, SAM y SOM con datos públicos', 'TAM, SAM and SOM from public data'],
      ],
      [
        ['Calificar empresas', 'Qualifying companies'],
        ['Una por una, a mano', 'One by one, by hand'],
        ['Nota, motivo y fuente por empresa', 'Score, reason and source per company'],
      ],
      [
        ['Sacar contactos', 'Finding contacts'],
        ['Copiar desde LinkedIn', 'Copying from LinkedIn'],
        ['Extracción sin duplicados', 'Extraction with no duplicates'],
      ],
      [
        ['Listas de cargos', 'Job title lists'],
        ['Una hoja por cliente', 'One spreadsheet per client'],
        ['Una base que comparte el equipo', 'One database the team shares'],
      ],
      [
        ['Llevarlo al CRM', 'Moving it to the CRM'],
        ['Importar archivos', 'Importing files'],
        ['Sincronización con HubSpot', 'Synced with HubSpot'],
      ],
    ]
      .map(
        (x) =>
          `<div class="tr g"><b>${s(x[0])}</b><span class="was">${s(x[1])}</span><span class="now">${s(x[2])}</span></div>`,
      )
      .join('')}</div>`,
  'p-arch': () =>
    `<div class="arch"><div class="r3">${[
      [
        ['Sitio público', 'Public site'],
        ['React, blog en WordPress', 'React, WordPress blog'],
      ],
      [
        ['Academia', 'Academy'],
        ['React, cursos y simulador', 'React, courses and simulator'],
      ],
      [
        ['Administración', 'Admin'],
        ['React, permisos por rol', 'React, role permissions'],
      ],
    ]
      .map((x) => `<div class="g"><b>${s(x[0])}</b><small>${s(x[1])}</small></div>`)
      .join(
        '',
      )}</div><div class="r1 g hot"><b>${s(['API propia', 'Custom API'])}</b><small>${s(['PHP, acceso con JWT, 20 controladores', 'PHP, JWT access, 20 controllers'])}</small></div><div class="r1 g"><b>MySQL</b><small>${s(['Alumnos, cursos, preguntas y repasos', 'Students, courses, questions and reviews'])}</small></div></div>`,
  'p-ui':
    () => `<div class="f2"><div class="quiz g"><small>${s(['Pregunta 12 de 20', 'Question 12 of 20'])}</small><b>${s(['Un paciente adulto y lúcido rechaza un tratamiento. ¿Qué corresponde primero?', 'A lucid adult patient refuses a treatment. What comes first?'])}</b>${[
      ['Dar el alta de inmediato', 'Discharge right away'],
      ['Explicar los riesgos y respetar su decisión', 'Explain the risks and respect the decision'],
      ['Tratar de todos modos', 'Treat anyway'],
    ]
      .map((x, i) => `<span${i === 1 ? ' class="ok"' : ''}>${s(x)}</span>`)
      .join('')}</div>
  <div><h4>${s(['Próximo repaso', 'Next review'])}</h4><dl>${[
    [
      ['Bioética', 'Bioethics'],
      ['Mañana', 'Tomorrow'],
    ],
    [
      ['Cardiología', 'Cardiology'],
      ['En 3 días', 'In 3 days'],
    ],
    [
      ['Pediatría', 'Pediatrics'],
      ['En 6 días', 'In 6 days'],
    ],
    [
      ['Cirugía', 'Surgery'],
      ['En 15 días', 'In 15 days'],
    ],
  ]
    .map((x) => `<div class="g wide"><dt>${s(x[0])}</dt><dd>${s(x[1])}</dd></div>`)
    .join(
      '',
    )}</dl><p class="nt g">${s(['Lo que se falla vuelve antes.', 'What you miss comes back sooner.'])}</p></div></div>`,
  'p-ai': () =>
    `<div class="chat">${[
      ['me', ['Califica las 320 empresas de transporte', 'Qualify the 320 freight companies']],
      ['tool', 'run_segment'],
      [
        'ai',
        ['Son 320 empresas y unos $16 en IA. ¿La lanzo?', 'That is 320 companies and about $16 in AI. Shall I run it?'],
      ],
      ['me', ['Sí', 'Yes']],
      [
        'ai',
        [
          'Listo: 53 encajan. Cada una tiene su nota, el motivo y la fuente.',
          'Done: 53 are a fit. Each has its score, the reason and the source.',
        ],
      ],
    ]
      .map(
        (x) =>
          `<div class="g ${x[0]}">${x[0] === 'tool' ? `<i>${mark('Claude API')}</i>${x[1]}<small>${s(['estima antes de gastar', 'estimates before spending'])}</small>` : s(x[1])}</div>`,
      )
      .join('')}</div>`,
  'p-test':
    () => `<div class="f2 top"><div><h4>${s(['Lo que comprueban las pruebas', 'What the tests check'])}</h4><ul class="chk">${[
      ['No se escribe en un registro de otra persona', 'Nobody else’s record gets written'],
      ['Si falla una fuente, las demás siguen y avisa', 'If one source fails, the rest go on and it alerts'],
      ['Las horas respetan el cambio de horario', 'Times respect clock changes'],
      ['La cuenta se bloquea tras varios intentos', 'The account locks after several attempts'],
      ['Una sesión cancelada se vuelve a planificar', 'A cancelled session is planned again'],
    ]
      .map((x) => `<li class="g">${s(x)}</li>`)
      .join('')}</ul></div>
  <div><h4>${s(['En cada cambio', 'On every change'])}</h4><ol class="ci">${[
    ['Estilo del código', 'Code style'],
    ['Pruebas automáticas', 'Automated tests'],
    ['Migraciones en PostgreSQL', 'Migrations on PostgreSQL'],
    ['Compilación de la web', 'Web build'],
    ['Imagen de Docker', 'Docker image'],
  ]
    .map((x) => `<li class="g">${s(x)}</li>`)
    .join('')}</ol></div></div>`,
  'p-ship': () =>
    `<div class="pipe">${[
      [
        ['Desarrollo', 'Development'],
        [
          ['Rama develop', 'develop branch'],
          ['Cambio pequeño', 'Small change'],
        ],
      ],
      [
        ['Staging', 'Staging'],
        [
          ['Compilación automática', 'Automatic build'],
          ['Revisión del cambio', 'Change review'],
        ],
      ],
      [
        ['Producción', 'Production'],
        [
          ['Rama main', 'main branch'],
          ['Despliegue automático', 'Automatic deployment'],
        ],
      ],
      [
        ['Mejoras', 'Improvements'],
        [
          ['Fallos y peticiones', 'Bugs and requests'],
          ['Siguiente versión', 'Next version'],
        ],
      ],
    ]
      .map(
        (c, i) =>
          `<div class="g${i === 2 ? ' hot' : ''}"><b>${s(c[0])}</b>${c[1].map((x) => `<span>${s(x)}</span>`).join('')}</div>`,
      )
      .join('')}</div>`,
  'x-quash': () =>
    `<div class="pipe">${[
      [
        ['Captación', 'Capture'],
        [
          ['Email', 'Email'],
          ['LinkedIn Sales Navigator', 'LinkedIn Sales Navigator'],
          ['Mailchimp', 'Mailchimp'],
        ],
      ],
      [
        ['CRM', 'CRM'],
        [
          ['Datos limpios', 'Clean data'],
          ['Sin duplicados', 'No duplicates'],
          ['Dueño asignado', 'Owner assigned'],
        ],
      ],
      [
        ['Seguimiento', 'Follow-up'],
        [
          ['Secuencias', 'Sequences'],
          ['Segmentos', 'Segments'],
          ['Campañas de ABM', 'ABM campaigns'],
        ],
      ],
      [
        ['Ventas', 'Sales'],
        [
          ['Cuentas enterprise', 'Enterprise accounts'],
          ['Mismo pipeline', 'Same pipeline'],
          ['KPIs para dirección', 'KPIs for leadership'],
        ],
      ],
    ]
      .map(
        (c, i) =>
          `<div class="g${i === 3 ? ' hot' : ''}"><b>${s(c[0])}</b>${c[1].map((x) => `<span>${s(x)}</span>`).join('')}</div>`,
      )
      .join('')}</div>`,
  'x-early': () =>
    `<div class="tb b2"><div class="th"><span>${s(['Empresa', 'Company'])}</span><span>${s(['Contacto', 'Contact'])}</span><span>${s(['Siguiente paso', 'Next step'])}</span><span>${s(['Avance', 'Progress'])}</span></div>${[
      ['Hotel Miramar', ['Dirección general', 'General manager'], ['Firmar el acuerdo', 'Sign the agreement'], 4],
      ['Grupo Altavista', ['Dirección comercial', 'Sales director'], ['Negociar condiciones', 'Negotiate terms'], 3],
      [
        'Hotel Pinar',
        ['Dirección de operaciones', 'Head of operations'],
        ['Presentar la propuesta', 'Present the proposal'],
        2,
      ],
      ['Casa Serena', ['Marketing', 'Marketing'], ['Segundo correo', 'Second email'], 1],
      ['Nortia Viajes', ['Por identificar', 'To be found'], ['Buscar a quien decide', 'Find who decides'], 0],
    ]
      .map(
        (x) =>
          `<div class="tr g"><b>${x[0]}</b><span>${s(x[1])}</span><span>${s(x[2])}</span><span class="seg">${[1, 2, 3, 4].map((n) => `<i${n <= x[3] ? ' class="on"' : ''}></i>`).join('')}</span></div>`,
      )
      .join('')}</div>`,
  'how-market': () => `<div class="f2"><div><h4>${s(['Cliente ideal', 'Ideal customer'])}</h4><dl>${[
    [
      ['Industria', 'Industry'],
      ['Transporte de carga', 'Freight carriers'],
    ],
    [
      ['Tamaño', 'Size'],
      ['50 a 500 empleados', '50 to 500 employees'],
    ],
    [
      ['Región', 'Region'],
      ['EE. UU. y Canadá', 'US and Canada'],
    ],
    [
      ['Problema', 'Problem'],
      ['Planifica rutas en hojas de cálculo', 'Plans routes in spreadsheets'],
    ],
    [
      ['Decide', 'Decides'],
      ['Dirección de operaciones', 'Head of operations'],
    ],
    [
      ['Se descarta', 'Ruled out'],
      ['Brokers sin flota propia', 'Brokers with no fleet'],
    ],
  ]
    .map((x) => `<div class="g"><dt>${s(x[0])}</dt><dd>${s(x[1])}</dd></div>`)
    .join('')}</dl></div>
  <div class="nest g"><span>TAM</span><b>${s(['48.200', '48,200'])}</b><small>${s(['empresas de transporte', 'freight companies'])}</small><div class="g"><span>SAM</span><b>${s(['6.400', '6,400'])}</b><small>${s(['con flota propia', 'with their own fleet'])}</small><div class="g"><span>SOM</span><b>320</b><small>${s(['para empezar', 'to start with'])}</small></div></div></div></div>`,
  'how-scoring': () =>
    `<div class="tb"><div class="th"><span>${s(['Cuenta', 'Account'])}</span><span>${s(['Por qué', 'Why'])}</span><span>${s(['Nivel', 'Tier'])}</span><span>${s(['Nota', 'Score'])}</span></div>${[
      ['Norvane Transport', ['Contrata dos despachadores', 'Hiring two dispatchers'], 1, 94],
      ['Harborline Freight', ['Abrió una sede en octubre', 'Opened a site in October'], 1, 88],
      ['Pinecrest Haulage', ['Nueva dirección de operaciones', 'New head of operations'], 2, 76],
      ['Cedrillo Carriers', ['Encaja, sin señal reciente', 'Good fit, no recent signal'], 2, 67],
      ['Brisund Logistics', ['Subcontrata toda la flota', 'Outsources its whole fleet'], 0, 21],
    ]
      .map(
        (x) =>
          `<div class="tr g${x[2] ? '' : ' off'}"><b>${x[0]}</b><span>${s(x[1])}</span><span>${x[2] ? s(['Nivel', 'Tier']) + ' ' + x[2] : s(['Fuera', 'Out'])}</span><span class="sc"><span><i style="width:${x[3]}%"></i></span><b>${x[3]}</b></span></div>`,
      )
      .join('')}</div>`,
  'how-pso': () =>
    `<ol class="stg">${[
      ['Lead', ['Deja sus datos en un formulario', 'Leaves their details in a form'], 'Marketing'],
      [
        'MQL',
        ['Encaja con el cliente ideal y muestra interés', 'Fits the ideal customer and shows interest'],
        'Marketing',
      ],
      [
        'SQL',
        ['Ventas confirma problema y presupuesto', 'Sales confirms the problem and the budget'],
        ['Ventas', 'Sales'],
      ],
      [
        ['Oportunidad', 'Opportunity'],
        ['Hay reunión y negocio creado', 'Meeting held and deal created'],
        ['Ventas', 'Sales'],
      ],
      [
        ['Cliente', 'Customer'],
        ['Contrato firmado', 'Contract signed'],
        ['Éxito del cliente', 'Customer success'],
      ],
    ]
      .map((x) => `<li class="g"><b>${s(x[0])}</b><span>${s(x[1])}</span><small>${s(x[2])}</small></li>`)
      .join('')}</ol>`,
  'how-hubspot': () => {
    const n = (i, h, p, c = '') =>
      `<div class="nd g ${c}">${i ? `<i>${mark(i)}</i>` : ''}<b>${s(h)}</b><small>${s(p)}</small></div>`;
    return `<div class="fl">${n('form', ['Formulario', 'Form'], ['Alguien descarga la guía', 'Someone downloads the guide'])}${n('Clay', ['Clay', 'Clay'], ['Completa empresa y cargo', 'Fills in company and role'])}${n('HubSpot', ['HubSpot', 'HubSpot'], ['Crea o actualiza, sin duplicar', 'Creates or updates, no duplicates'])}<div class="br">${n('Slack', ['Nota de 70 o más', 'Score of 70 or more'], ['Se asigna y avisa a ventas', 'Assigned, and sales gets an alert'], 'hot')}${n('', ['Menos de 70', 'Below 70'], ['Entra a una secuencia de correos', 'Enters an email sequence'])}</div></div>`;
  },
  'how-contacts': () => `<div class="f2 seq"><ol class="stg day">${[
    [1, 'Email', ['Habla de la vacante de despacho', 'Mentions the dispatcher opening']],
    [3, 'LinkedIn', ['Invitación con una nota corta', 'Invitation with a short note']],
    [6, ['Llamada', 'Call'], ['Con el contexto en el CRM', 'With the context in the CRM']],
    [9, 'Email', ['Enlace a su landing page', 'Link to their landing page']],
  ]
    .map(
      (x) => `<li class="g"><small>${s(['Día', 'Day'])} ${x[0]}</small><b>${s(x[1])}</b><span>${s(x[2])}</span></li>`,
    )
    .join(
      '',
    )}<li class="g stop"><span>${s(['Si responde, la secuencia se detiene.', 'If they reply, the sequence stops.'])}</span></li></ol>
  <div class="lp g"><div class="bar"><i></i><i></i><i></i><small>/norvane-transport</small></div><div><small>${s(['Para Norvane Transport', 'For Norvane Transport'])}</small><b>${s(['Planifica 64 camiones sin hojas de cálculo', 'Plan 64 trucks without spreadsheets'])}</b><p>${s(['Un ejemplo con tus tres almacenes.', 'An example with your three warehouses.'])}</p><span>${s(['Agendar 20 minutos', 'Book 20 minutes'])}</span></div></div></div>`,
  'how-coverage': () => {
    const bars = (a, m, f) =>
      a
        .map(
          (x) =>
            `<div class="bl g"><span>${s(x[0])}</span><i><u style="width:${(x[1] / m) * 100}%"></u></i><b>${f(x)}</b></div>`,
        )
        .join('');
    return `<div class="f2 top"><div><h4>${s(['Conversión por etapa', 'Conversion by stage'])}</h4>${bars(
      [
        [['Cuentas', 'Accounts'], 320],
        [['Responden', 'Replied'], 96, '30%'],
        [['Reunión', 'Meeting'], 38, '40%'],
        [['Oportunidad', 'Opportunity'], 19, '50%'],
        [['Cliente', 'Customer'], 5, '26%'],
      ],
      320,
      (x) => `${x[1]}${x[2] ? `<small>${x[2]}</small>` : ''}`,
    )}</div>
  <div><h4>${s(['Pipeline por canal', 'Pipeline by channel'])}</h4>${bars(
    [
      ['Email', 210],
      ['LinkedIn', 160],
      ['Lead magnets', 120],
      [['Llamadas', 'Calls'], 90],
    ],
    210,
    (x) => `$${x[1]}k`,
  )}<p class="nt g">${s(['Siguiente cambio: más lead magnets para el nivel 2.', 'Next change: more lead magnets for tier 2.'])}</p></div></div>`;
  },
};
const how = (v) =>
  sec(
    'how',
    ['Cómo lo hago', 'How I work'],
    v.howt,
    v.howp,
    tabs(
      v.how,
      (x, i) =>
        `<button type="button" aria-expanded="${!i}"${i ? '' : ' class="on"'}><small>${s(['Paso', 'Step'])} ${i + 1}</small><b>${s(x[2])}</b><span>${s(x[3])}</span></button>`,
      (
        x,
        i,
      ) => `<div class="xpanel step${i ? '' : ' on'}">${x[9] ? `<a class="ref" href="${url('product', 'projects', x[9])}"><small>${s(['Ejemplo', 'Example'])}</small><b>${J[x[9]].n}</b><span>${s(x[1])}</span><i>${s(['Ver proyecto', 'View project'])}</i></a>` : ''}<div class="fig" role="group" aria-label="${s(x[1])}">${figs[x[0]]()}</div>${x[9] ? '' : `<div class="xcap">${s(x[1])}${s([', datos ficticios', ', fictional data'])}</div>`}
  <div class="a" style="--i:1"><h3>${s(x[4])}</h3><p class="lead">${s(x[5])}</p></div>
  <dl>${x[6].map((d, n) => `<div class="a" style="--i:${n + 2}"><dt>${s(d[0])}</dt><dd>${s(d[1])}</dd></div>`).join('')}</dl>
  <div class="out a" style="--i:6"><b>${s(['Entrego', 'I deliver'])}</b><p>${s(x[7])[0].toUpperCase() + s(x[7]).slice(1)}.</p></div>
  ${x[8].length ? `<div class="a with" style="--i:7">${s(['Con', 'With'])} ${x[8].join(', ')}</div>` : ''}</div>`,
    ),
  );
function entry() {
  return `${nav()}<main class="sel"><div class="wrap selgrid"><div><h1>${s(['¿Qué perfil buscas?', 'Which profile are you looking for?'])}</h1><p class="selp">${s(['Soy Julio Mayaudon y trabajo en estas tres áreas. Elige la que necesitas para ver mis proyectos y mi experiencia.', 'I’m Julio Mayaudon and I work in these three areas. Choose the one you need to see my projects and experience.'])}</p>
 <ul class="opts">${keys.map((k) => `<li><a class="opt" href="${url(k)}"><div><strong>${s(P[k].name)}</strong><span>${s(P[k].line)}</span></div><em><b>${s(['Ver perfil', 'View profile'])}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></em></a></li>`).join('')}</ul></div>
 <div class="stage" role="img" aria-label="${s(['Retrato de Julio Mayaudon hecho de puntos', 'Portrait of Julio Mayaudon made of dots'])}"><canvas></canvas></div></div></main>${foot}`;
}
function profile(k) {
  const v = P[k];
  return `${nav(k)}<main><header class="hero prof" id="s-about"><div class="wrap hero-grid"><div>
 <div class="eyebrow">${s(v.name)}</div>
 <h1>${s(v.h)}</h1><div class="story">${story[k].map((x) => `<p>${s(x)}</p>`).join('')}</div><div class="hero-cta"><a href="${url(k, 'projects')}" class="btn">${s(['Ver mi trabajo', 'See my work'])}</a><a href="#s-contact" data-go="contact" class="btn ghost">${s(['Contacto', 'Get in touch'])}</a></div>${social}</div><div class="photo"><img src="/img/julio.jpg" alt="Julio Mayaudon"></div></div></header>
 <div class="wrap"><div class="stats${v.stats.length === 3 ? ' s3' : ''}">${v.stats.map((x) => `<div class="stat"><div class="num">${s(x[0])}</div><div class="lbl">${s(x[1])}</div></div>`).join('')}</div></div>
 ${sec('what', ['Qué hago', 'What I do'], v.what, v.whatp, `<div class="verticals${v.cards.length === 4 ? ' four' : ''}">${cards(v)}</div>`)}
 ${v.how ? how(v) : ''}${v.clients ? sec('clients', ['Clientes', 'Clients'], ['Clientes con los que he trabajado', 'Clients I have worked with'], 0, `<ul class="clients">${v.clients.map((c) => `<li><img src="/img/logos/${c[1]}" alt="${c[0]}"></li>`).join('')}</ul>`) : ''}
 ${
   !v.projp
     ? ''
     : sec(
         'projects',
         ['Trabajo destacado', 'Selected work'],
         ['Proyectos destacados', 'Featured projects'],
         v.projp,
         `<div class="projects slide" tabindex="0" role="region" aria-label="${s(['Proyectos destacados', 'Featured projects'])}">${v.proj
           .map((j) => {
             const p = J[j];
             return `<a class="pcard" href="${url(k, 'projects', j)}">${p.img ? `<div class="pbanner" role="img" aria-label="${s(p.alt)}" style="background-image:url(/img/${p.img}.jpg)"></div>` : ''}<div><h3>${p.n}</h3><div class="role">${s(p.r)}</div></div><p class="desc">${p.t[k].map(s).join(' ')}</p><div class="pmetrics">${p.m.map((m) => `<div><div class="num">${s(m[0])}</div><div class="lbl">${s(m[1])}</div></div>`).join('')}</div><div class="arrow">${s(['Ver proyecto', 'View project'])}</div></a>`;
           })
           .join(
             '',
           )}</div><div class="slidebar">${more(k, 'projects', ['Ver todos los proyectos', 'See all projects'])}<i class="track"><i></i></i><div><button type="button" data-dir="-1" aria-label="${s(['Proyectos anteriores', 'Previous projects'])}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-dir="1" aria-label="${s(['Proyectos siguientes', 'Next projects'])}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>`,
       )
 }
 ${sec('experience', ['Trayectoria', 'Career'], ['Experiencia', 'Experience'], v.expp, xp(k) + more(k, 'experience', ['Ver toda la experiencia', 'See all experience']))}
 ${sec('stack', ['Herramientas', 'Tools'], ['Stack y tecnologías', 'Stack & technologies'], 0, (v.tools ? kit(v.tools, 1) : stackTabs(k, 1)) + more(k, 'stack', ['Ver el stack completo y las 17 certificaciones', 'See the full stack and 17 certifications']))}
 ${sec(
   'others',
   ['Otros perfiles', 'Other profiles'],
   ['También hago esto', 'I also do this'],
   0,
   pick(
     keys.filter((x) => x !== k),
     1,
   ),
 )}
 ${contact(v)}</main>${foot}`;
}
const cards = (v) =>
  v.cards
    .map(
      (c) =>
        `<div class="vcard"><div class="vicon">${(L && c[0] === 'IA' ? 'AI' : c[0]).replace('<', '&lt;')}</div><h3>${s(c[1])}</h3><div class="sub">${s(c[2])}</div><p class="desc">${s(c[3])}</p>${c[4] ? `<p class="vnote">${s(c[4])}</p>` : ''}</div>`,
    )
    .join('');
// Inner pages: What I do, Projects (and one page per project), Experience and Stack.
const head = (k, h, p) =>
  `<div class="wrap page-head"><div class="kicker">${s(k)}</div><h1>${s(h)}</h1><p>${s(p)}</p></div>`;
const nm = (n) => (Array.isArray(n) ? n[0] : n);
const tool = (n, use, own) =>
  `<li><i>${ICON[n] ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>` : n[0]}</i><div><b>${n === 'CRM migration' ? s(['Migración de CRM', n]) : n}</b>${use && (own || USE[n]) ? `<span>${s(own || USE[n])}</span>` : ''}</div></li>`;
const kit = (a, use) =>
  `<div class="kit${use ? ' uses' : ''}">${a.map((g) => `<div class="kitrow"><h3>${s(g[0])}</h3><ul>${g[1].map((n) => tool(n, use)).join('')}</ul></div>`).join('')}</div>`;

// home=true: the profile home shows only the categories in HOME.
const stackTabs = (k, home) =>
  tabs(
    (home ? HOME[k] : SORD[k])
      .map((c) => fullStack[c])
      .map((g) => (home ? [g[0], g[1], g[2], g[3].filter((n) => n !== 'SQL Server' && n !== 'Node.js'), g[4]] : g)),
    (g, i) =>
      `<button type="button" aria-expanded="${!i}"${i ? '' : ' class="on"'}><b>${s(g[0])}</b><span>${g[3].slice(0, 3).map(nm).join(', ')}</span></button>`,
    (g, i) =>
      `<div class="xpanel${i ? '' : ' on'}"><div class="a" style="--i:1"><h3>${s(g[1])}</h3><p class="lead">${s(g[2])}</p></div><ul class="tools">${g[3].map((n, m) => tool(nm(n), 1, Array.isArray(n) && n[1]).replace('<li', '<li class="a" style="--i:' + (m + 2) + '"')).join('')}</ul><div class="used a" style="--i:${g[3].length + 2}"><b>${s(['Dónde lo he usado', 'Where I have used it'])}</b> ${s([g[4].replace(/, ([^,]*)$/, ' y $1'), g[4].replace(/, ([^,]*)$/, ' and $1')])}</div></div>`,
  );
const certlist = (k) =>
  `<div class="kit uses clist">${(k === 'project-management' ? [4, 0, 1, 2, 3] : [0, 1, 2, 3, 4])
    .map((i) => certs[i])
    .map(
      (g) =>
        `<div class="kitrow"><h3>${s(g[0])}</h3><ul>${g[1].map((c) => `<li><b>${c[0]}</b><span>${s(c[1])}</span></li>`).join('')}</ul></div>`,
    )
    .join('')}</div>`;
const rows = (a) =>
  `<dl class="rows">${a.map((x) => `<div><dt>${s(x[0])}</dt><dd>${s(x[1])}</dd></div>`).join('')}</dl>`;
const imgOf = (j) => J[j] && J[j].img;
const pages = {
  projects: (k) => {
    const o = [...new Set([...P[k].proj, ...Object.keys(CASES)])];
    return (
      head(
        ['Proyectos', 'Projects'],
        ['Trabajo destacado', 'Selected work'],
        [
          'Entra a cualquiera para ver el problema, la solución, la arquitectura y las capturas.',
          'Open any of them for the problem, the solution, the architecture and screenshots.',
        ],
      ) +
      `<section><div class="wrap"><div class="projects">${o
        .map((j) => {
          const c = CASES[j],
            im = imgOf(j),
            m = J[j] ? J[j].m : c.m;
          return `<a class="pcard" href="${url(k, 'projects', j)}">${im ? `<div class="pbanner" role="img" aria-label="${s(J[j].alt)}" style="background-image:url(/img/${im}.jpg)"></div>` : ''}<div><h3>${c.name}</h3><div class="role">${s(c.role)}</div></div><p class="desc">${s(c.summary)}</p><div class="pmetrics">${m.map((x) => `<div><div class="num">${s(x[0])}</div><div class="lbl">${s(x[1])}</div></div>`).join('')}</div><div class="arrow">${s(['Ver proyecto', 'View project'])}</div></a>`;
        })
        .join('')}</div></div></section>`
    );
  },
  experience: (k) =>
    head(['Trayectoria', 'Career'], ['Experiencia', 'Experience'], P[k].expp) +
    `<section><div class="wrap">${xp(k, 1)}</div></section>`,
  stack: (k) =>
    head(
      ['Herramientas', 'Tools'],
      ['Stack y tecnologías', 'Stack & technologies'],
      [
        'Todo lo que uso en los tres perfiles, más certificaciones y formación.',
        'Everything I use across the three profiles, plus certifications and education.',
      ],
    ) +
    `<section><div class="wrap">${stackTabs(k)}</div></section>` +
    sec(
      'certs',
      ['Formación', 'Training'],
      ['Certificaciones', 'Certifications'],
      ['17 en total, 11 de ellas de HubSpot.', '17 in total, 11 of them from HubSpot.'],
      certlist(k),
    ) +
    sec(
      'edu',
      ['Formación', 'Training'],
      ['Estudios e idiomas', 'Education and languages'],
      0,
      rows([
        [
          ['Ingeniería en Computación', 'B.S. in Computer Engineering'],
          [
            'Universidad de Burgos, España. En curso, prevista para 2029.',
            'University of Burgos, Spain. In progress, expected 2029.',
          ],
        ],
        [
          ['Español', 'Spanish'],
          ['Nativo', 'Native'],
        ],
        [
          ['Inglés', 'English'],
          ['C2 (EF SET)', 'C2 (EF SET)'],
        ],
        [
          ['Alemán', 'German'],
          ['A2', 'A2'],
        ],
      ]),
    ),
};
function project(k, j) {
  const c = CASES[j],
    im = imgOf(j),
    h = (a) => `<h2>${s(a)}</h2>`,
    kv = (a) =>
      `<div class="kv-list">${a.map((d) => `<div class="kv"><h4>${s(d[0])}</h4><p>${s(d[1])}</p></div>`).join('')}</div>`;
  return `<div class="wrap back-row"><a href="${url(k, 'projects')}" class="back">${s(['← Volver a proyectos', '← Back to projects'])}</a></div>${im ? `<div class="wrap proj-cover"><img src="/img/${im}.jpg" alt="${s(J[j].alt)}"></div>` : ''}<div class="wrap proj-hero"><h1>${c.name}</h1><div class="role">${s(c.role)}, ${c.when
    .replace('Present', s(['hoy', 'today']))
    .replace('Dic', s(['Dic', 'Dec']))
    .replace(' - ', s([' a ', ' to ']))}</div>${c.team ? `<div class="proj-team">${s(c.team)}</div>` : ''}</div>
 <div class="wrap proj-layout"><div class="proj-body">${c.hl.length ? `<div class="highlights">${c.hl.map((x) => `<span class="hl">${s(x)}</span>`).join('')}</div>` : ''}<p>${s(c.over)}</p>${h(['El problema', 'The problem'])}<p>${s(c.problem)}</p>${h(['Qué hice', 'What I did'])}<p>${s(c.did)}</p>${c.d.length ? h(['Arquitectura', 'Architecture']) + c.d.map((d) => `<figure class="figure"><div class="diagram-title">${s(d[0])}</div><div class="sketch">${d[1]}</div></figure>`).join('') : ''}${c.dec.length ? h(['Decisiones clave', 'Key decisions']) + kv(c.dec) : ''}${c.chal.length ? h(['Retos y cómo los resolví', 'Challenges and how I solved them']) + kv(c.chal) : ''}${h(['Resultados', 'Results'])}${ul(c.results)}${c.g.length ? h(['Galería', 'Gallery']) + `<div class="gallery">${c.g.map((g) => `<a class="gitem" href="${g[0]}" target="_blank" rel="noopener"><img src="${g[0]}" alt="${s(g[1]).replace(/"/g, '&quot;')}" loading="lazy"></a>`).join('')}</div>` : ''}</div>
 <aside class="proj-side"><div class="side-block"><h4>Stack</h4><div class="side-stack">${c.stack.map((x) => `<span class="chip">${x}</span>`).join('')}</div></div>${c.links.length ? `<div class="side-block"><h4>${s(['Enlaces', 'Links'])}</h4><div class="side-links">${c.links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener" class="btn ghost sm">${l.label}</a>`).join('')}</div></div>` : ''}</aside></div>`;
}
const contact = (v) =>
  `<section id="s-contact"><div class="wrap"><div class="cta"><h2>${s(v.cta)}</h2><p>${s(['Hablemos. Respondo rápido.', 'Let’s talk. I reply fast.'])}</p><div class="hero-cta" style="justify-content:center"><a href="${mail}" class="btn">${s(['Escríbeme', 'Email me'])}</a><a href="https://linkedin.com/in/juliomayaudon" class="btn ghost">LinkedIn</a></div></div></div></section>`;
const inner = (k, pg, j) => `${nav(k, pg, j)}<main>${j ? project(k, j) : pages[pg](k)}${contact(P[k])}</main>${foot}`;
const strip = (x) =>
  x
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
// Finds the page for a path such as /es/product/projects/meduco. Returns null when it does not exist.
export function render(path) {
  const a = path.split('/').filter(Boolean);
  L = a[0] === 'es' ? 0 : 1;
  if (!L) a.shift();
  const [k, pg, slug] = a,
    j = slug && Object.keys(CASES).find((x) => (SLUG[x] || x) === slug);
  if (
    a.length > 3 ||
    (k && !Object.hasOwn(P, k)) ||
    (pg && !Object.hasOwn(pages, pg)) ||
    (slug && (pg !== 'projects' || !j))
  )
    return null;
  const label = pg && s(secs.find((x) => x[0] === pg)[1]);
  return {
    lang: s(['es', 'en']),
    path: url(k, pg, j),
    other: other(k, pg, j),
    // The same case study appears in the three profiles; search engines get one address.
    canonical: j ? url('product', 'projects', j) : url(k, pg, j),
    title: !k
      ? 'Julio Mayaudon'
      : [j ? CASES[j].name : label, s(P[k].name), 'Julio Mayaudon'].filter(Boolean).join(' | '),
    description: strip(
      !k
        ? s([
            'Technical Project Management, Producto y Software, RevOps y Go-to-market. Proyectos y experiencia de Julio Mayaudon.',
            'Technical Project Management, Product & Software, RevOps & Go-to-market. Projects and experience of Julio Mayaudon.',
          ])
        : j
          ? s(CASES[j].summary)
          : s(P[k].h) + ' ' + s(P[k].line),
    ),
    html: !k ? entry() : pg ? inner(k, pg, j) : profile(k),
  };
}
export function notFound(path) {
  L = /^\/es(\/|$)/.test(path) ? 0 : 1;
  return {
    lang: s(['es', 'en']),
    title: s(['Página no encontrada', 'Page not found']) + ' | Julio Mayaudon',
    description: '',
    html: `${nav()}<main>${head(['Error 404', 'Error 404'], ['Esta página no existe', 'This page does not exist'], ['Elige un perfil para ver mis proyectos y mi experiencia.', 'Choose a profile to see my projects and experience.'])}<section><div class="wrap">${pick(keys)}</div></section></main>${foot}`,
  };
}
