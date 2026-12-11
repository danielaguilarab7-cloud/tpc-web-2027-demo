// TPC 2027 · v6 · Páginas por país con identidad propia + una página por servicio y país.
// Lo usa build.js: module.exports = (ctx) => ({ countryPage, servicePage, flag, SVC })

// Banderas civiles (sin escudo) dibujadas en SVG para que los colores sean exactos.
const star = (cx, cy, r, fill) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .4 : r;
    pts.push((cx + rr * Math.cos(a)).toFixed(2) + ',' + (cy + rr * Math.sin(a)).toFixed(2));
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}"/>`;
};
const FLAGS = {
  gt: `<rect width="30" height="20" fill="#4997D0"/><rect x="10" width="10" height="20" fill="#fff"/>`,
  sv: `<rect width="30" height="20" fill="#0F47AF"/><rect y="6.67" width="30" height="6.67" fill="#fff"/>`,
  hn: `<rect width="30" height="20" fill="#00A3E0"/><rect y="6.67" width="30" height="6.67" fill="#fff"/>` +
      [[15, 10], [11.5, 8.3], [18.5, 8.3], [11.5, 11.7], [18.5, 11.7]].map(([x, y]) => star(x, y, 1.15, '#00A3E0')).join(''),
  ni: `<rect width="30" height="20" fill="#0067C6"/><rect y="6.67" width="30" height="6.67" fill="#fff"/>`,
  cr: `<rect width="30" height="20" fill="#002B7F"/><rect y="3.33" width="30" height="13.33" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#CE1126"/>`,
  pa: `<rect width="30" height="20" fill="#fff"/><rect x="15" width="15" height="10" fill="#DA121A"/><rect y="10" width="15" height="10" fill="#072357"/>` +
      star(7.5, 5, 2.6, '#072357') + star(22.5, 15, 2.6, '#DA121A'),
  co: `<rect width="30" height="20" fill="#CE1126"/><rect width="30" height="15" fill="#003893"/><rect width="30" height="10" fill="#FCD116"/>`,
  do: `<rect width="30" height="20" fill="#fff"/><rect width="13" height="8" fill="#002D62"/><rect x="17" width="13" height="8" fill="#CE1126"/><rect y="12" width="13" height="8" fill="#CE1126"/><rect x="17" y="12" width="13" height="8" fill="#002D62"/>`,
};
const RIBBON = {
  gt: ['#4997D0', '#fff', '#4997D0'], sv: ['#0F47AF', '#fff', '#0F47AF'], hn: ['#00A3E0', '#fff', '#00A3E0'],
  ni: ['#0067C6', '#fff', '#0067C6'], cr: ['#002B7F', '#fff', '#CE1126', '#CE1126', '#fff', '#002B7F'],
  pa: ['#fff', '#DA121A', '#072357', '#fff'], co: ['#FCD116', '#FCD116', '#003893', '#CE1126'], do: ['#002D62', '#fff', '#CE1126'],
};
const flag = (code, cls = 'flag') => `<svg class="${cls}" viewBox="0 0 30 20" aria-hidden="true">${FLAGS[code]}</svg>`;
const ribbon = code => {
  const c = RIBBON[code], n = c.length;
  return 'linear-gradient(90deg,' + c.map((col, i) => `${col} ${(i / n * 100).toFixed(2)}% ${((i + 1) / n * 100).toFixed(2)}%`).join(',') + ')';
};

// Identidad de cada país: lugar emblemático (foto 1) y detalle de cultura (foto 2) + 3 datos.
const IDENT = {
  gt: { place: 'Antigua Guatemala · Arco de Santa Catalina y Volcán de Agua', culture: 'Tejido maya en telar de cintura',
    hello: 'Somos chapines', facts: [['25', 'idiomas', '22 de origen maya, además del garífuna, el xinca y el español.'], ['3', 'sitios Patrimonio Mundial', 'Tikal, Antigua Guatemala y Quiriguá.'], ['Café', 'de altura', 'Cultivado en las laderas de sus volcanes y reconocido en el mundo.']] },
  sv: { place: 'Lago de Coatepeque, Santa Ana', culture: 'Pupusas en comal, el plato nacional',
    hello: 'Somos guanacos', facts: [['Pupusas', 'plato nacional', 'Tienen su propio día nacional, el segundo domingo de noviembre.'], ['Joya de Cerén', 'Patrimonio Mundial', 'Una aldea maya conservada bajo la ceniza volcánica.'], ['20+', 'volcanes', 'En el país más pequeño de Centroamérica.']] },
  hn: { place: 'Sitio maya de Copán', culture: 'Roatán, Islas de la Bahía',
    hello: 'Somos catrachos', facts: [['Copán', 'Patrimonio Mundial', 'Estelas y la Escalinata Jeroglífica, joyas del mundo maya.'], ['Arrecife', 'mesoamericano', 'El segundo sistema de arrecife más grande del mundo pasa por sus islas.'], ['Garífuna', 'herencia viva', 'Su lengua, danza y música son Patrimonio Inmaterial de la Humanidad.']] },
  ni: { place: 'Catedral de Granada y Volcán Mombacho', culture: 'Hamacas artesanales de Masaya',
    hello: 'Somos nicas', facts: [['Cocibolca', 'el gran lago', 'El lago más grande de Centroamérica.'], ['Rubén Darío', 'poeta universal', 'Padre del modernismo literario en español.'], ['2', 'sitios Patrimonio Mundial', 'Ruinas de León Viejo y la Catedral de León.']] },
  cr: { place: 'Volcán Arenal', culture: 'Carreta típica pintada de Sarchí',
    hello: 'Somos ticos', facts: [['5 %', 'de la biodiversidad', 'del planeta, en un territorio pequeño.'], ['Pura vida', 'más que un saludo', 'Una forma de trabajar y de recibir a la gente.'], ['Carreta', 'Patrimonio Inmaterial', 'El boyeo y la carreta tradicional, reconocidos por la UNESCO.']] },
  pa: { place: 'Ciudad de Panamá desde el Casco Antiguo', culture: 'Mola guna, arte textil panameño',
    hello: 'Somos panameños', facts: [['Canal', 'que une dos océanos', 'Más de un siglo moviendo el comercio del mundo.'], ['Hub', 'logístico y financiero', 'Sede regional de cientos de empresas multinacionales.'], ['Mola', 'arte guna', 'Textil de capas cosidas a mano, símbolo de identidad.']] },
  co: { place: 'Bogotá desde Monserrate', culture: 'Café recién cosechado del Eje Cafetero',
    hello: 'Somos colombianos', facts: [['Café', 'de origen', 'El Paisaje Cultural Cafetero es Patrimonio Mundial.'], ['N.º 2', 'en biodiversidad', 'Uno de los países con más especies del planeta.'], ['Cali', 'capital de la salsa', 'Donde también tenemos oficina.']] },
  do: { place: 'Ciudad Colonial de Santo Domingo', culture: 'Tambora, güira y acordeón del merengue',
    hello: 'Somos dominicanos', facts: [['1.ª', 'ciudad colonial de América', 'La Ciudad Colonial de Santo Domingo es Patrimonio Mundial.'], ['Merengue', 'Patrimonio Inmaterial', 'Reconocido por la UNESCO en 2016.'], ['Béisbol', 'pasión nacional', 'Cantera de peloteros de las grandes ligas.']] },
};

// Los 7 servicios con contenido que se adapta a cada país.
const SVC = [
  { id: 'planilla', name: 'Administración de planilla y payroll', short: 'Planilla', img: 'svc-planilla', icon: 'chart',
    h1: c => `Planilla en ${c.name}. <span class="red">Sin errores ni multas.</span>`,
    intro: c => `Calculamos, pagamos y reportamos su planilla en ${c.name}: salarios, horas extra, ${c.ss} y prestaciones de ley, con un reporte claro cada mes.`,
    inc: c => ['Cálculo de salarios, horas extra y descuentos', `Cuotas y reportes al ${c.ss}`, 'Boletas de pago digitales para cada colaborador', 'Reporte mensual para Finanzas', 'Consolidado regional si opera en más países'],
    faq: c => [[`¿Qué pasa si ya tengo mi planilla en otro sistema?`, 'Migramos la información que necesitamos y corremos un mes en paralelo para comparar antes del cambio.'],
      [`¿Se encargan del ${c.ss}?`, `Sí. Calculamos las cuotas del ${c.ss} (${c.ssLong}) y las presentamos en las fechas que marca la ley ${c.de}.`],
      [`¿Puedo empezar solo con ${c.name}?`, `Sí. Inicia en ${c.name} y suma otros países al mismo contrato cuando los necesite.`]].concat((c.local || {}).planillaFaq || []) },
  { id: 'limpieza', name: 'Conserjería y limpieza profesional', short: 'Limpieza', img: 'svc-limpieza', icon: 'shield',
    h1: c => `Limpieza profesional en ${c.name}. <span class="red">Siempre cubierta.</span>`,
    intro: c => `Personal de limpieza capacitado, supervisado y con insumos incluidos para oficinas, plantas, bodegas y comercios en ${c.name}.`,
    inc: c => ['Personal fijo o por turnos, con uniforme e identificación', 'Supervisor que visita y evalúa el servicio', 'Químicos certificados y equipo especializado', 'Reemplazo por ausencias y vacaciones', `Personal con todas las prestaciones de ley en ${c.name}`],
    faq: c => [['¿Qué pasa si alguien falta?', 'Enviamos el reemplazo. Usted no tiene que buscarlo ni pagar horas extra a su equipo.'],
      ['¿Los insumos van incluidos?', 'Sí. Químicos, equipo y materiales van dentro del servicio, con fichas técnicas disponibles.'],
      [`¿Atienden fuera de ${c.city.split(' y ')[0]}?`, `Cotizamos según la ubicación de sus sedes en ${c.name}.`]] },
  { id: 'merchandising', name: 'Merchandising y promotoría', short: 'Merchandising', img: 'svc-merch', icon: 'people',
    h1: c => `Merchandising en ${c.name}. <span class="red">Su producto, visible.</span>`,
    intro: c => `Mercaderistas y promotores que mantienen su producto ordenado, con precio correcto y a la vista en supermercados, farmacias y tiendas de ${c.name}.`,
    inc: c => ['Mercaderistas fijos o por ruta', 'Promotores e impulsadoras para lanzamientos y temporadas', 'Reporte de ejecución con fotos de góndola', 'Supervisión de campo', `Personal con prestaciones de ley en ${c.name}`],
    faq: c => [['¿Cómo sé que se hizo el trabajo?', 'Recibe reportes por tienda con fotos de la ejecución.'],
      ['¿Puedo contratar solo una temporada?', 'Sí. Hay esquemas por campaña además del servicio permanente.'],
      ['¿En qué cadenas trabajan?', `Armamos las rutas según los puntos de venta donde está su producto en ${c.name}.`]] },
  { id: 'outsourcing', name: 'Outsourcing / BPO', short: 'Outsourcing', icon: 'layers',
    h1: c => `Outsourcing en ${c.name}. <span class="red">Su equipo, sin la carga.</span>`,
    intro: c => `Personal capacitado en sus procesos administrativos y operativos, contratado y gestionado por TPC en ${c.name}, para que su equipo se concentre en el negocio.`,
    inc: c => ['Selección y capacitación en sus procesos', `Contratación, planilla y ${c.ss} a cargo de TPC`, 'Supervisión y medición de desempeño', 'Crecer o reducir sin trámites de contratación', 'Un solo contrato y una sola factura'],
    faq: c => [['¿Quién es el empleador?', `TPC es el empleador legal del personal en ${c.name} y cumple con el ${c.ss} y la ley laboral.`],
      ['¿Puedo elegir a las personas?', 'Sí. Usted participa en la selección final.'],
      ['¿Cuánto tarda en arrancar?', 'Depende del número de posiciones. Lo definimos en la propuesta con fechas concretas.']] },
  { id: 'facility', name: 'Facility management', short: 'Facility', icon: 'building',
    h1: c => `Facility management en ${c.name}. <span class="red">Un solo responsable.</span>`,
    intro: c => `Gestión operativa de sus instalaciones en ${c.name}: limpieza, mantenimiento y servicios generales bajo un solo responsable y un solo reporte.`,
    inc: c => ['Plan de mantenimiento preventivo', 'Limpieza, jardinería y servicios generales', 'Control de proveedores en sitio', 'Indicadores y reporte mensual', `Personal con prestaciones de ley en ${c.name}`],
    faq: c => [['¿Reemplaza a mis proveedores actuales?', 'Podemos integrarlos o asumir el servicio completo. Lo definimos después de visitar sus instalaciones.'],
      ['¿Cómo mido el servicio?', 'Con indicadores acordados y un reporte mensual.'],
      ['¿Atienden varias sedes?', `Sí, en ${c.name} y en los otros 7 países donde operamos.`]] },
  { id: 'reclutamiento', name: 'Reclutamiento y selección', short: 'Reclutamiento', icon: 'search',
    h1: c => `Reclutamiento en ${c.name}. <span class="red">La persona correcta.</span>`,
    intro: c => `Búsqueda, filtro y contratación de personal operativo y administrativo en ${c.name}, con pruebas y verificación de referencias.`,
    inc: c => ['Perfil del puesto definido con usted', 'Búsqueda activa y publicación', 'Entrevistas y pruebas', 'Verificación de referencias', (c.local || {}).recruitGuarantee ? `Garantía de reemplazo de ${c.local.recruitGuarantee}` : 'Garantía de reemplazo (condiciones en la propuesta)'],
    faq: c => [['¿Qué tipo de puestos cubren?', 'Personal operativo y administrativo.'],
      ['¿Cuánto tarda una búsqueda?', 'Depende del perfil. Le damos una fecha estimada al definir el puesto.'],
      ['¿Y si la persona no funciona?', 'Aplicamos la garantía de reemplazo acordada en la propuesta.']] },
  { id: 'sanitizacion', name: 'Sanitización y desinfección', short: 'Sanitización', icon: 'shield',
    h1: c => `Sanitización en ${c.name}. <span class="red">Con protocolo.</span>`,
    intro: c => `Desinfección de oficinas, plantas, bodegas y vehículos en ${c.name}, con protocolo, productos certificados y constancia de cada servicio.`,
    inc: c => ['Diagnóstico del espacio y plan de frecuencia', 'Productos certificados con fichas técnicas', 'Personal capacitado y con equipo de protección', 'Constancia de cada servicio', 'Programación fuera de su horario'],
    faq: c => [['¿Interrumpe mi operación?', 'Programamos el servicio fuera de su horario o por áreas.'],
      ['¿Qué productos usan?', 'Productos certificados, con fichas técnicas disponibles para su equipo.'],
      ['¿Entregan constancia?', 'Sí, después de cada servicio.']] },
  { id: 'control-plagas', name: 'Control de plagas', short: 'Control de plagas', icon: 'bug', only: ['gt', 'hn'],
    h1: c => `Control de plagas en ${c.name}. <span class="red">Con plan y constancia.</span>`,
    intro: c => `Programas de control de plagas para oficinas, plantas, bodegas y comercios en ${c.name}, con productos registrados, técnicos capacitados y reporte de cada visita.`,
    inc: c => ['Inspección inicial y plan de control por áreas', 'Técnicos capacitados y con equipo de protección', 'Productos registrados con fichas técnicas', 'Reporte y constancia de cada visita', 'Frecuencia ajustada a su operación y auditorías'],
    faq: c => [['¿Sirve para auditorías de calidad?', 'Sí. Entregamos constancias, reportes y fichas técnicas para sus auditorías.'],
      ['¿Interrumpe mi operación?', 'Programamos las visitas fuera de su horario o por áreas.'],
      ['¿Es un servicio único o continuo?', 'Las dos opciones. Lo recomendable es un programa con visitas periódicas.']] },
  { id: 'control-olores', name: 'Odorcontrol y control de olores', short: 'Odorcontrol', icon: 'wind', only: ['gt'],
    h1: c => `Control de olores en ${c.name}. <span class="red">Ambientes que se sienten limpios.</span>`,
    intro: c => `Equipos aromatizantes y tratamiento de olores para baños, recepciones y áreas comunes en ${c.name}, con instalación, recarga y mantenimiento incluidos.`,
    inc: c => ['Diagnóstico de las áreas a tratar', 'Instalación de equipos aromatizantes', 'Recarga y mantenimiento programado', 'Fragancias a elegir según el espacio', 'Reporte de cada visita'],
    faq: c => [['¿Los equipos se compran o se rentan?', 'Lo definimos en la propuesta según el número de áreas.'],
      ['¿Cada cuánto se recargan?', 'Según el uso de cada área. Programamos las visitas para que nunca se queden vacíos.'],
      ['¿Se combina con limpieza?', 'Sí. Puede sumarlo al mismo contrato de limpieza.']] },
];

const offers = (c, s) => (!s.only || s.only.includes(c.code)) && !((c.local || {}).noSvc || []).includes(s.id);
const svcFor = c => SVC.filter(s => offers(c, s));

module.exports = function (ctx) {
  const { COUNTRIES, DOMAIN, ICON, CLIENTS, WA, head, header, formSection, footer } = ctx;
  const img = (p, c, kind) => `${p}assets/img/paises/${c.code}-${kind}.webp`;
  const tel = ph => ph.replace(/[^+\d]/g, '');

  const alternatesFor = (sub, s) => COUNTRIES.filter(c => !s || offers(c, s)).map(c => `<link rel="alternate" hreflang="es-${c.iso}" href="${DOMAIN}/${c.code}/${sub}">`)
    .concat(sub ? [] : [`<link rel="alternate" hreflang="x-default" href="${DOMAIN}/">`]).join('\n');
  // Colombia y R. Dominicana buscan "nómina", no "planilla": se cambia solo en texto visible, metas y alt.
  const NOMINA = { co: 1, do: 1 };
  const loc = (c, html) => {
    if (!NOMINA[c.code]) return html;
    const sw = s => s.replace(/planillas/g, 'nóminas').replace(/Planillas/g, 'Nóminas').replace(/planilla/g, 'nómina').replace(/Planilla/g, 'Nómina').replace(/PLANILLA/g, 'NÓMINA');
    return html.replace(/>([^<]+)</g, (m, s) => '>' + sw(s) + '<')
      .replace(/(<meta[^>]+content=")([^"]*)(")/g, (m, a, s, b) => a + sw(s) + b)
      .replace(/(alt=")([^"]*)(")/g, (m, a, s, b) => a + sw(s) + b);
  };

  const heroBlock = (p, c, crumbs, eyebrow, h1, lead, actions, cls = '') => `
<section class="chero${cls}" style="--ribbon:${ribbon(c.code)}">
  <div class="chero__bg" data-parallax><img src="${img(p, c, 'equipo')}" alt="Equipo de The People Company en ${c.name}" width="1600" height="1067" fetchpriority="high"></div>
  <div class="wrap chero__inner">
    <nav class="crumbs" aria-label="Ruta">${crumbs}</nav>
    <p class="chero__flag">${flag(c.code)}<span>${eyebrow}</span></p>
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
    <div class="hero__actions">${actions}</div>
  </div>
  <div class="chero__ribbon" aria-hidden="true"></div>
</section>`;

  const svcGrid = (p, c, except) => `
    <div class="csvc">${svcFor(c).filter(s => s.id !== except).map(s => `
      <a class="csvc__card reveal" href="${p}${c.code}/${s.id}/index.html">
        ${s.img ? `<span class="csvc__img" data-zoom><img src="${p}assets/img/${s.img}.webp" alt="" width="800" height="600" loading="lazy"></span>` : `<span class="csvc__icon">${ICON[s.icon]}</span>`}
        <b>${s.name}</b><span class="go">Ver en ${c.name} ${ICON.arrow}</span>
      </a>`).join('')}
    </div>`;

  const officeCard = (p, c) => {
    const L = c.local || {};
    const mapsQ = encodeURIComponent(L.address ? L.address.replace(/<[^>]+>/g, ' ') : 'The People Company ' + c.city.split(' y ')[0] + ' ' + c.name);
    return `
      <div class="gbp">
        <div class="gbp__head"><img src="${p}assets/img/logo-rojo.png" alt="" width="54" height="54"><div><b>The People Company ${c.name}</b><span>Empresa de outsourcing · ${c.city}</span></div></div>
        <div class="gbp__row">${ICON.pin}<span>${L.noOffice ? `Atendemos en sus instalaciones<br><small style="color:var(--grey)">${L.coverage}</small>` : (L.address ? `${L.address}${L.coverage ? `<br><small style="color:var(--grey)">Cobertura: ${L.coverage}</small>` : ''}` : `${c.city}, ${c.name}<br><small style="color:var(--grey)">Dirección exacta: PENDIENTE (tomar de la ficha de Google)</small>`)}</span></div>
        ${c.phones.map(([city, ph]) => `<div class="gbp__row">${ICON.phone}<span>${c.phones.length > 1 ? city + ': ' : ''}<a href="tel:${tel(ph)}">${ph}</a></span></div>`).join('')}
        <div class="gbp__row">${ICON.clock}<span>${L.hours || 'Lunes a viernes · horario PENDIENTE'}</span></div>
        ${L.noOffice ? `<a class="btn btn--ghost" style="color:var(--ink)" href="${waFor(c)}" target="_blank" rel="noopener">${ICON.wa} Escribir al equipo</a>` : `<a class="btn btn--ghost" style="color:var(--ink)" href="https://www.google.com/maps/search/?api=1&query=${mapsQ}" target="_blank" rel="noopener">Ver en Google Maps</a>`}
      </div>`;
  };

  // v7 · La página de país es una landing de venta: poco texto, una acción clara, prueba y compromiso.
  const PITCH = {
    planilla: 'Pagos puntuales y cuotas al día, sin multas.',
    limpieza: 'Personal supervisado, con insumos y reemplazos.',
    merchandising: 'Su producto ordenado y visible en tienda.',
    outsourcing: 'Personal operativo sin cargar su planilla.',
    facility: 'Sus instalaciones con un solo responsable.',
    reclutamiento: 'La persona correcta, con garantía de reemplazo.',
    sanitizacion: 'Desinfección con protocolo y constancia.',
    'control-plagas': 'Monitoreo y control con reporte de cada visita.',
    'control-olores': 'Ambientes frescos con equipos y recargas incluidos.',
  };
  const waFor = c => `${(c.local || {}).wa ? 'https://wa.me/' + c.local.wa : WA}?text=${encodeURIComponent('Hola, quiero una propuesta de TPC en ' + c.name + '.')}`;
  const svcOpts = c => svcFor(c).map(s => `<option>${s.name}</option>`).join('') + '<option>Varios servicios</option>';

  function countryPage(c) {
    const p = '../', id = IDENT[c.code], city = c.city.split(' y ')[0], L = c.local || {};
    const resp = L.resp || '1 día hábil';
    const pitch = sid => (L.pitch || {})[sid] || PITCH[sid];
    const others = COUNTRIES.filter(o => o.code !== c.code);
    const ld = {
      '@context': 'https://schema.org', '@type': 'EmploymentAgency', '@id': `${DOMAIN}/${c.code}/#local`,
      name: 'The People Company ' + c.name, url: `${DOMAIN}/${c.code}/`, telephone: c.phones[0][1],
      image: `${DOMAIN}/assets/img/paises/${c.code}-equipo.webp`, logo: `${DOMAIN}/assets/img/logo-rojo.png`,
      areaServed: { '@type': 'Country', name: c.name },
      ...(L.noOffice ? {} : { address: { '@type': 'PostalAddress', ...(L.street ? { streetAddress: L.street } : {}), addressLocality: L.locality || city, ...(L.postal ? { postalCode: L.postal } : {}), addressCountry: c.iso } }),
      knowsAbout: svcFor(c).map(s => s.name),
      parentOrganization: { '@id': DOMAIN + '/#org' },
    };
    const laws = [c.ss].concat(c.extra.split(/,| e | y /).map(x => x.trim()).filter(Boolean));
    return loc(c, head({
      title: L.title || `Outsourcing y planilla en ${c.name} · The People Company`,
      desc: L.desc || `Outsourcing en ${c.name}: planilla, personal, limpieza y merchandising con oficina en ${city} y el ${c.ss} al día. Propuesta en 1 día hábil.`,
      canonical: `${DOMAIN}/${c.code}/`, lang: 'es-' + c.iso, prefix: p, alternates: alternatesFor(''),
    }) + header(p, c.code, 'country') + `
<main>
<section class="chero chero--sell" style="--ribbon:${ribbon(c.code)}">
  <div class="chero__bg" data-parallax><img src="${img(p, c, 'equipo')}" alt="Equipo de The People Company en ${c.name}" width="1600" height="1067" fetchpriority="high">${L.heroVideo ? `<video class="chero__vid" src="${p}${L.heroVideo}" poster="${L.heroPoster ? p + L.heroPoster : img(p, c, 'equipo')}" muted playsinline autoplay preload="metadata" aria-hidden="true"></video>` : ''}</div>
  <div class="wrap sell">
    <div class="sell__copy">
      <p class="chero__flag">${flag(c.code)}<span>TPC ${c.name} · ${c.tag}</span></p>
      <h1>Su personal en ${c.name}, <span class="red">resuelto.</span></h1>
      <p class="lead">${L.lead || `Planilla, personal, limpieza y merchandising con equipo propio en ${city}.`}</p>
      <ul class="sell__ticks">${(L.ticks || [`${c.ss} y prestaciones al día`, 'Reemplazos sin que usted los busque', `Un asesor en ${city}`]).map(t => `
        <li>${ICON.check}${t}</li>`).join('')}
      </ul>
      <div class="hero__actions">
        <a class="btn btn--ghost" href="${waFor(c)}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a>
        <a class="btn btn--ghost" href="tel:${tel(c.phones[0][1])}">${ICON.phone} ${c.phones[0][1]}</a>
      </div>
    </div>
    <form class="qform" data-lead novalidate>
      <b class="qform__title">Reciba su propuesta</b>
      <span class="qform__sub">${ICON.clock} Respuesta en ${resp}</span>
      <label>Nombre<input name="nombre" autocomplete="name" required></label>
      <label>Empresa<input name="empresa" autocomplete="organization" required></label>
      <label>Teléfono o correo<input name="contacto" autocomplete="email" required></label>
      <label>¿Qué necesita?<select name="servicio">${svcOpts(c)}</select></label>
      <button class="btn" type="submit">Quiero mi propuesta ${ICON.arrow}</button>
      <p class="qform__ok" role="status" hidden><b>¡Listo!</b> Demo: no se envían datos. En el sitio real le llama un asesor de ${c.name}.</p>
    </form>
  </div>
  <div class="chero__ribbon" aria-hidden="true"></div>
</section>

<section class="kpis">
  <div class="wrap kpis__nums">
    <div><b data-count="25" data-prefix="+">+25</b><span>años</span></div>
    <div><b data-count="500" data-prefix="+">+500</b><span>clientes</span></div>
    <div><b>8</b><span>países</span></div>
    <div><b>1</b><span>contrato</span></div>
  </div>
  <div class="logos" aria-label="Empresas que han confiado en TPC">
    <div class="logos__track">${CLIENTS.concat(CLIENTS).map((n, i) => `<span${i >= CLIENTS.length ? ' aria-hidden="true"' : ''}>${n}</span>`).join('')}</div>
  </div>
</section>

${c.code === 'gt' ? `<section class="band vidsec" id="video">
  <div class="wrap">
    <div class="sec-head">
      <h2>Conozca <span class="red">TPC.</span></h2>
      <p>Así trabajamos todos los días con nuestros clientes.</p>
    </div>
    <div class="vid reveal">
      <div class="vid__frame">
        <video src="${p}assets/video/institucional.mp4" poster="${p}assets/video/institucional-poster.jpg" controls playsinline preload="none"></video>
        <button class="vid__x" type="button" aria-label="Cerrar video">&times;</button>
        <button class="vid__up" type="button" aria-label="Volver al video">&#8593;</button>
      </div>
      <button class="vid__play" type="button" aria-label="Reproducir video institucional">
        <img src="${p}assets/video/institucional-poster.jpg" alt="" width="1280" height="720" loading="lazy">
        <span class="vid__btn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
        <span class="vid__label">Video institucional · 4:25</span>
      </button>
    </div>
  </div>
</section>
` : ''}
<section class="band" id="servicios">
  <div class="wrap">
    <div class="sec-head">
      <h2>¿Qué necesita <span class="red">resolver?</span></h2>
      <p>Elija uno. Sume los demás al mismo contrato.</p>
    </div>
    <div class="intent">${svcFor(c).map((s, i) => `
      <a class="intent__card${s.img ? ' intent__card--img' : ''} reveal" href="${s.id}/index.html">
        ${s.img ? `<img src="${p}assets/img/${s.img}.webp" alt="" width="800" height="600" loading="lazy">` : `<span class="intent__icon">${ICON[s.icon]}</span>`}
        <span class="intent__txt"><b>${s.short}</b><small>${pitch(s.id)}</small></span>
        <span class="intent__go">${ICON.arrow}</span>
      </a>`).join('')}
      <a class="intent__card intent__card--cta reveal" href="#contacto" style="--span:${(n => n % 4 ? 4 - n % 4 + 1 : 1)(svcFor(c).length + 1)};--span2:${svcFor(c).length % 2 ? 1 : 2}">
        <span class="intent__icon">${ICON.layers}</span>
        <span class="intent__txt"><b>Varios a la vez</b><small>Una propuesta, un contrato, una factura.</small></span>
        <span class="intent__go">${ICON.arrow}</span>
      </a>
    </div>
  </div>
</section>

<section class="band band--ink vs">
  <div class="wrap">
    <h2 class="vs__title">Menos trámites. <span class="red">Más operación.</span></h2>
    <div class="vs__grid">
      <div class="vs__col vs__col--no"><small>Sin TPC</small>
        <p>Multas por cuotas del ${c.ss} fuera de fecha</p><p>Buscar reemplazos cuando alguien falta</p><p>Un proveedor por cada servicio</p><p>Reportes que no cuadran</p></div>
      <div class="vs__col vs__col--yes"><small>Con TPC ${c.name}</small>
        <p>${ICON.check}${L.vsYes || `${c.ss} y prestaciones pagados a tiempo`}</p><p>${ICON.check}Reemplazo por nuestra cuenta</p><p>${ICON.check}Un contrato, una factura</p><p>${ICON.check}Un reporte mensual claro</p></div>
    </div>
  </div>
</section>

<section class="band" id="compromisos">
  <div class="wrap">
    <div class="sec-head">
      <h2>Lo que <span class="red">firmamos.</span></h2>
      <p>Compromisos medibles, no promesas.</p>
    </div>
    <div class="promise">${(L.promise || [['1 día', 'hábil para su propuesta'], ['24 h', 'para cubrir una ausencia'], ['100 %', `de cuotas ${c.ss} a tiempo`], ['1', `asesor fijo en ${city}`]]).map(([b, t]) => `
      <div class="reveal"><b>${b}</b><span>${t}</span></div>`).join('')}
    </div>
    <div class="law reveal">
      <span class="law__lbl">La ley ${c.de}, resuelta</span>
      <span class="law__chips">${laws.map(l => `<em>${l}</em>`).join('')}</span>
      <p>${c.perks}</p>
    </div>
    <p class="demo-note">Demo: confirmar los compromisos con Operaciones y el bloque legal con Legal ${c.de}.</p>
  </div>
</section>

<section class="band band--mist" id="como">
  <div class="wrap">
    <div class="sec-head"><h2>Empezar es <span class="red">simple.</span></h2></div>
    <ol class="steps3">
      <li class="reveal"><i>1</i><b>Nos cuenta qué necesita</b><span>Formulario, llamada o WhatsApp.</span></li>
      <li class="reveal"><i>2</i><b>Recibe su propuesta</b><span>En ${resp}, con precio claro.</span></li>
      <li class="reveal"><i>3</i><b>Arrancamos</b><span>Con equipo de ${c.name} desde el día uno.</span></li>
    </ol>
  </div>
</section>

<section class="band" id="oficina">
  <div class="wrap local">
    <figure class="local__img reveal" data-zoom>
      <img src="${img(p, c, 'lugar')}" alt="${id.place}" width="1600" height="1067" loading="lazy">
      <figcaption>${ICON.pin}${id.place}</figcaption>
    </figure>
    <div>
      <p class="eyebrow">${id.hello}</p>
      <h2>Equipo de aquí, <span class="red">${L.noOffice ? `en ${city}.` : `oficina en ${city}.`}</span></h2>
      <p class="local__facts">${id.facts.map(([b, sm]) => `<span><b>${b}</b> ${sm}</span>`).join('')}</p>
      ${officeCard(p, c)}
    </div>
  </div>
</section>

<section class="xsell">
  <div class="wrap xsell__in">
    <p><b>¿También opera fuera de ${c.name}?</b> Súmelo al mismo contrato.</p>
    <div class="xsell__flags">${others.map(o => `<a href="../${o.code}/index.html" title="${o.name}">${flag(o.code)}<span>${o.name}</span></a>`).join('')}</div>
  </div>
</section>
${formSection(c.code)}
<div class="mbar"><a class="btn" href="#contacto">Cotizar</a><a class="btn btn--wa" href="${waFor(c)}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a></div>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</main>` + footer(p, c.code));
  }

  function servicePage(c, s) {
    const p = '../../';
    const ld = {
      '@context': 'https://schema.org', '@type': 'Service', name: `${s.name} en ${c.name}`, serviceType: s.name,
      areaServed: { '@type': 'Country', name: c.name }, url: `${DOMAIN}/${c.code}/${s.id}/`,
      provider: { '@id': `${DOMAIN}/${c.code}/#local` },
    };
    const faq = s.faq(c);
    const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
    return loc(c, head({
      title: `${s.name} en ${c.name} · The People Company`,
      desc: s.intro(c),
      canonical: `${DOMAIN}/${c.code}/${s.id}/`, lang: 'es-' + c.iso, prefix: p, alternates: alternatesFor(s.id + '/', s),
    }) + header(p, c.code, 'service') + `
<main>
${heroBlock(p, c,
  `<a href="../../index.html">Región</a><span>/</span><a href="../index.html">${c.name}</a><span>/</span><span>${s.short}</span>`,
  `${s.name} · TPC ${c.name}`,
  s.h1(c), s.intro(c),
  `<a class="btn" href="#contacto">Cotizar ${s.short.toLowerCase()} en ${c.name} ${ICON.arrow}</a><a class="btn btn--ghost" href="tel:${tel(c.phones[0][1])}">Llamar ${c.phones[0][1]}</a>`, ' chero--svc')}

<section class="band">
  <div class="wrap sdetail">
    <div class="sdetail__media reveal" data-zoom>
      ${s.img ? `<img src="${p}assets/img/${s.img}.webp" alt="${s.name} en ${c.name}" width="800" height="600" loading="lazy">`
              : `<img src="${img(p, c, 'cultura')}" alt="${IDENT[c.code].culture}" width="1600" height="1067" loading="lazy"><span class="sdetail__badge">${ICON[s.icon]}<b>${s.name}</b><small>${IDENT[c.code].culture}</small></span>`}
    </div>
    <div>
      <p class="eyebrow">Qué incluye</p>
      <h2>Todo resuelto <span class="red">por un equipo de ${c.name}.</span></h2>
      <ul class="sdetail__list">${s.inc(c).map(t => `<li>${ICON.check}<span>${t}</span></li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="band band--mist">
  <div class="wrap">
    <p class="eyebrow">La ley ${c.de}, de nuestro lado</p>
    <div class="local-facts">
      <div class="reveal"><small>Seguridad social</small><b>${c.ss}</b><p>${c.ssLong}. Cuotas calculadas y presentadas a tiempo.</p></div>
      <div class="reveal"><small>Prestaciones</small><b>Al día</b><p>${c.perks}</p></div>
      <div class="reveal"><small>Atención</small><b>Local</b><p>Un asesor en ${c.city} atiende su cuenta, en su horario.</p></div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap faq">
    <div>
      <p class="eyebrow">Preguntas frecuentes</p>
      <h2>${s.short} en ${c.name}, <span class="red">claro desde el inicio.</span></h2>
    </div>
    <div>${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
  </div>
</section>

<section class="band band--ink">
  <div class="wrap">
    <p class="eyebrow">Más servicios en ${c.name}</p>
    <h2>Súmelos <span class="red">al mismo contrato.</span></h2>
    ${svcGrid(p, c, s.id)}
    ${COUNTRIES.some(o => o.code !== c.code && offers(o, s)) ? `<p class="sother">${s.short} en otros países: ${COUNTRIES.filter(o => o.code !== c.code && offers(o, s)).map(o => `<a href="../../${o.code}/${s.id}/index.html">${flag(o.code)} ${o.name}</a>`).join('')}</p>` : ''}
  </div>
</section>
${formSection(c.code, s.name)}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script type="application/ld+json">${JSON.stringify(faqLd)}</script>
</main>` + footer(p, c.code));
  }

  return { countryPage, servicePage, flag, SVC, offers };
};
