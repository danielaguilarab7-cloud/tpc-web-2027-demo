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
      [`¿Puedo empezar solo con ${c.name}?`, `Sí. Inicia en ${c.name} y suma otros países al mismo contrato cuando los necesite.`]] },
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
    inc: c => ['Perfil del puesto definido con usted', 'Búsqueda activa y publicación', 'Entrevistas y pruebas', 'Verificación de referencias', 'Garantía de reemplazo (condiciones en la propuesta)'],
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
];

module.exports = function (ctx) {
  const { COUNTRIES, DOMAIN, ICON, head, header, formSection, footer } = ctx;
  const img = (p, c, kind) => `${p}assets/img/paises/${c.code}-${kind}.webp`;
  const tel = ph => ph.replace(/[^+\d]/g, '');

  const alternatesFor = sub => COUNTRIES.map(c => `<link rel="alternate" hreflang="es-${c.iso}" href="${DOMAIN}/${c.code}/${sub}">`)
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
    <div class="csvc">${SVC.filter(s => s.id !== except).map(s => `
      <a class="csvc__card reveal" href="${p}${c.code}/${s.id}/index.html">
        ${s.img ? `<span class="csvc__img" data-zoom><img src="${p}assets/img/${s.img}.webp" alt="" width="800" height="600" loading="lazy"></span>` : `<span class="csvc__icon">${ICON[s.icon]}</span>`}
        <b>${s.name}</b><span class="go">Ver en ${c.name} ${ICON.arrow}</span>
      </a>`).join('')}
    </div>`;

  const officeCard = (p, c) => {
    const mapsQ = encodeURIComponent('The People Company ' + c.city.split(' y ')[0] + ' ' + c.name);
    return `
      <div class="gbp">
        <div class="gbp__head"><img src="${p}assets/img/logo-blanco.png" alt="" width="54" height="54"><div><b>The People Company ${c.name}</b><span>Empresa de outsourcing · ${c.city}</span></div></div>
        <div class="gbp__row">${ICON.pin}<span>${c.city}, ${c.name}<br><small style="color:var(--grey)">Dirección exacta: PENDIENTE (tomar de la ficha de Google)</small></span></div>
        ${c.phones.map(([city, ph]) => `<div class="gbp__row">${ICON.phone}<span>${c.phones.length > 1 ? city + ': ' : ''}<a href="tel:${tel(ph)}">${ph}</a></span></div>`).join('')}
        <div class="gbp__row">${ICON.clock}<span>Lunes a viernes · horario PENDIENTE</span></div>
        <a class="btn btn--ghost" style="color:var(--ink)" href="https://www.google.com/maps/search/?api=1&query=${mapsQ}" target="_blank" rel="noopener">Ver en Google Maps</a>
      </div>`;
  };

  function countryPage(c) {
    const p = '../', id = IDENT[c.code];
    const others = COUNTRIES.filter(o => o.code !== c.code);
    const ld = {
      '@context': 'https://schema.org', '@type': 'EmploymentAgency', '@id': `${DOMAIN}/${c.code}/#local`,
      name: 'The People Company ' + c.name, url: `${DOMAIN}/${c.code}/`, telephone: c.phones[0][1],
      image: `${DOMAIN}/assets/img/paises/${c.code}-equipo.webp`, logo: `${DOMAIN}/assets/img/logo-rojo.png`,
      areaServed: { '@type': 'Country', name: c.name },
      address: { '@type': 'PostalAddress', addressLocality: c.city.split(' y ')[0], addressCountry: c.iso },
      knowsAbout: SVC.map(s => s.name),
      parentOrganization: { '@id': DOMAIN + '/#org' },
    };
    return loc(c, head({
      title: `Outsourcing y planilla en ${c.name} · The People Company`,
      desc: `Outsourcing en ${c.name}: planilla, personal, limpieza y merchandising con oficina en ${c.city.split(' y ')[0]} y el ${c.ss} al día. Un contrato, 8 países.`,
      canonical: `${DOMAIN}/${c.code}/`, lang: 'es-' + c.iso, prefix: p, alternates: alternatesFor(''),
    }) + header(p, c.code, 'country') + `
<main>
${heroBlock(p, c,
  `<a href="../index.html">Región</a><span>/</span><span>${c.name}</span>`,
  `The People Company ${c.name} · ${c.tag}`,
  `Outsourcing en ${c.name}. <span class="red">Con equipo local.</span>`,
  `Planilla, personal operativo, limpieza y merchandising con oficina en ${c.city}. Nos encargamos del ${c.ss} y de la ley laboral ${c.de}.`,
  `<a class="btn" href="#contacto">Solicitar propuesta en ${c.name} ${ICON.arrow}</a><a class="btn btn--ghost" href="tel:${tel(c.phones[0][1])}">Llamar ${c.phones[0][1]}</a>`)}

<section class="band culture">
  <div class="wrap culture__grid">
    <div class="culture__collage reveal">
      <figure class="culture__img" data-zoom>
        <img src="${img(p, c, 'lugar')}" alt="${id.place}" width="1600" height="1067" loading="lazy">
        <figcaption>${ICON.pin}${id.place}</figcaption>
      </figure>
      <figure class="culture__img culture__img--small" data-zoom>
        <img src="${img(p, c, 'cultura')}" alt="${id.culture}" width="1600" height="1067" loading="lazy">
        <figcaption>${id.culture}</figcaption>
      </figure>
    </div>
    <div>
      <p class="eyebrow">${id.hello}</p>
      <h2>Conocemos ${c.name} <span class="red">porque somos de aquí.</span></h2>
      <p class="lead">Nuestro equipo en ${c.city} vive la misma cultura, las mismas fechas y la misma ley que su gente. Eso se nota en cómo cuidamos a cada colaborador.</p>
      <div class="culture__facts">${id.facts.map(([big, small, txt]) => `
        <div class="reveal"><b>${big}</b><small>${small}</small><p>${txt}</p></div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="band band--mist">
  <div class="wrap">
    <p class="eyebrow">Lo que resolvemos en ${c.name}</p>
    <h2>Su gente al día <span class="red">con la ley ${c.de}.</span></h2>
    <div class="local-facts">
      <div class="reveal"><small>Seguridad social</small><b>${c.ss}</b><p>${c.ssLong}. Cálculo, pago y reporte de cuotas, más ${c.extra}.</p></div>
      <div class="reveal"><small>Prestaciones</small><b>Al día</b><p>${c.perks}</p></div>
      <div class="reveal"><small>Oficina</small><b>${c.tag}</b><p>${c.city}. Un asesor de ${c.name} atiende su cuenta.</p></div>
    </div>
    <p class="demo-note">Demo: validar este bloque con el área legal de ${c.name} y los datos culturales con el equipo local antes de publicar.</p>
  </div>
</section>

<section class="band" id="servicios">
  <div class="wrap">
    <p class="eyebrow">Servicios en ${c.name}</p>
    <h2>Siete servicios. <span class="red">Un solo contrato.</span></h2>
    ${svcGrid(p, c)}
  </div>
</section>

<section class="band band--ink">
  <div class="wrap office">
    <div>
      <p class="eyebrow">Visítenos</p>
      <h2>Oficina propia <span class="red">en ${c.city}.</span></h2>
      <p class="lead">Esta ficha es la misma que verá en Google. Cada país tiene la suya, con su dirección, teléfono y reseñas.</p>
    </div>
    ${officeCard(p, c)}
  </div>
</section>

<section class="band">
  <div class="wrap region region--light">
    <div>
      <p class="eyebrow">¿Opera en más países?</p>
      <h2>${c.name} <span class="red">+ 7 países</span> en un solo contrato.</h2>
      <p class="lead">Si su empresa también tiene colaboradores fuera de ${c.name}, centralice todo en un solo proveedor, un solo canal y un reporte consolidado.</p>
      <div class="hero__actions"><a class="btn" href="../index.html#simulador">Ver el modelo regional ${ICON.arrow}</a></div>
    </div>
    <div class="region__list">${others.map(o => `
        <a class="ccard ccard--light" href="../${o.code}/index.html"><div class="ccard__top"><b>${flag(o.code)} ${o.name}</b><small>${o.ss}</small></div><span>${o.city}</span></a>`).join('')}
    </div>
  </div>
</section>
${formSection(c.code)}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</main>` + footer(p));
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
      canonical: `${DOMAIN}/${c.code}/${s.id}/`, lang: 'es-' + c.iso, prefix: p, alternates: alternatesFor(s.id + '/'),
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
    <p class="sother">${s.short} en otros países: ${COUNTRIES.filter(o => o.code !== c.code).map(o => `<a href="../../${o.code}/${s.id}/index.html">${flag(o.code)} ${o.name}</a>`).join('')}</p>
  </div>
</section>
${formSection(c.code, s.name)}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script type="application/ld+json">${JSON.stringify(faqLd)}</script>
</main>` + footer(p));
  }

  return { countryPage, servicePage, flag, SVC };
};
