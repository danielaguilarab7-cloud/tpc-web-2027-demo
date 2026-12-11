// Genera el sitio demo TPC 2027: inicio regional + una página por país (/gt/, /sv/, ...).
// Uso: node tools/build.js   (desde la carpeta tpc-web-2027)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const DOMAIN = 'https://thepeoplecompany.net';
const WA = 'https://wa.me/50230773929';

const COUNTRIES = [
  { code: 'gt', iso: 'GT', name: 'Guatemala', de: 'de Guatemala', city: 'Ciudad de Guatemala', tag: 'Sede central',
    phones: [['Ciudad de Guatemala', '+502 2307-4700']],
    ss: 'IGSS', ssLong: 'Instituto Guatemalteco de Seguridad Social', extra: 'IRTRA e INTECAP',
    perks: 'Bono 14, aguinaldo, vacaciones e indemnización según el Código de Trabajo.' },
  { code: 'sv', iso: 'SV', name: 'El Salvador', de: 'de El Salvador', city: 'San Salvador', tag: 'Oficina propia',
    phones: [['San Salvador', '+503 2247-6800']],
    ss: 'ISSS', ssLong: 'Instituto Salvadoreño del Seguro Social', extra: 'AFP e INSAFORP',
    perks: 'Aguinaldo, vacaciones y prestaciones según el Código de Trabajo salvadoreño.' },
  // Honduras: datos reales del levantamiento (Oscar Linares, Gerente de País, 10-dic-2026).
  { code: 'hn', iso: 'HN', name: 'Honduras', de: 'de Honduras', city: 'Tegucigalpa y San Pedro Sula', tag: '2 oficinas',
    phones: [['Tegucigalpa y San Pedro Sula', '+504 9459-3763']],
    ss: 'IHSS', ssLong: 'Instituto Hondureño de Seguridad Social', extra: 'RAP e INFOP',
    perks: 'Décimo cuarto mes en junio, décimo tercer mes en diciembre, vacaciones y prestaciones de ley.',
    local: {
      wa: '50433695494', hours: 'Lunes a viernes · 8:00 a 17:00',
      address: 'San Pedro Sula: Barrio Río de Piedras, 10 calle, 23 avenida S.O., 21104<br>Tegucigalpa: dirección por confirmar',
      street: 'Barrio Río de Piedras, 10 calle, 23 avenida S.O.', locality: 'San Pedro Sula', postal: '21104',
      coverage: 'Todo Honduras',
      noSvc: ['sanitizacion'],
      title: 'Empresa de outsourcing y planilla en Honduras · The People Company',
      desc: 'Empresa de outsourcing en Honduras: planilla con IHSS, RAP e INFOP al día, merchandising y promotoría. Oficinas en Tegucigalpa y San Pedro Sula. Propuesta en 1 día hábil.',
      lead: 'Planilla y merchandising con IHSS, RAP e INFOP al día, y un equipo catracho en Tegucigalpa y San Pedro Sula.',
      ticks: ['Planilla con IHSS, RAP e INFOP al día', 'Merchandising y promotoría con equipo propio', 'Oficinas en Tegucigalpa y San Pedro Sula'],
      vsYes: 'IHSS, RAP e INFOP calculados y pagados a tiempo',
      pitch: { planilla: 'Cálculo, pago y boletas, con IHSS, RAP, INFOP, décimo tercero y décimo cuarto al día.' },
      recruitGuarantee: '15 días hábiles',
      planillaFaq: [['¿Cuándo se pagan el décimo tercer y el décimo cuarto mes en Honduras?', 'El décimo cuarto en junio y el décimo tercero en diciembre. Los calculamos y los incluimos en la planilla de cada mes.'],
        ['¿Qué reportes recibo?', 'Boletas de pago, reporte de horas extra, expedientes de cada colaborador y la reportería de planilla de cada periodo.']],
    } },
  { code: 'ni', iso: 'NI', name: 'Nicaragua', de: 'de Nicaragua', city: 'Managua', tag: 'Oficina propia',
    phones: [['Managua', '+505 2226-4767']],
    ss: 'INSS', ssLong: 'Instituto Nicaragüense de Seguridad Social', extra: 'INATEC',
    perks: 'Décimo tercer mes, vacaciones e indemnización según el Código del Trabajo.' },
  { code: 'cr', iso: 'CR', name: 'Costa Rica', de: 'de Costa Rica', city: 'San José', tag: 'Oficina propia',
    phones: [['San José', '+506 2505-5442']],
    ss: 'CCSS', ssLong: 'Caja Costarricense de Seguro Social', extra: 'póliza de riesgos del trabajo (INS)',
    perks: 'Aguinaldo, vacaciones, cesantía y preaviso según el Código de Trabajo.' },
  // Panamá: datos reales del levantamiento (Jessica Ramírez, Gerente País, 9-dic-2026).
  { code: 'pa', iso: 'PA', name: 'Panamá', de: 'de Panamá', city: 'Ciudad de Panamá', tag: 'Equipo local',
    phones: [['Ciudad de Panamá', '+507 6231-6901']],
    ss: 'CSS', ssLong: 'Caja de Seguro Social', extra: 'DGI y Municipio',
    perks: 'Décimo tercer mes en tres partidas (abril, agosto y diciembre) y vacaciones según el Código de Trabajo.',
    local: {
      wa: '50762316901',
      resp: '2 días hábiles', respShort: '2 días', absence: '72 h',
      noOffice: true, coverage: 'Todo Panamá (zonas de difícil acceso, a evaluar)', hours: 'Lunes a viernes · 8:00 a 17:00',
      noSvc: ['sanitizacion'],
      title: 'Planilla y contratación de colaboradores en Panamá · The People Company',
      desc: 'Servicio de planilla y contratación de colaboradores en Panamá: CSS, DGI y Municipio al día, con paz y salvo. Equipo en Ciudad de Panamá. Propuesta en 2 días hábiles.',
      lead: 'Planilla y contratación de colaboradores, con paz y salvo de CSS, DGI y Municipio.',
      ticks: ['Paz y salvo de CSS, DGI y Municipio', 'Ideal si aún no tiene área de RR. HH.', 'Un asesor en Ciudad de Panamá'],
      vsYes: 'CSS, DGI y Municipio calculados y reportados',
      pitch: { planilla: 'Cálculo, pago y paz y salvo ante CSS, DGI y Municipio.' },
      promise: [['2 días', 'hábiles para su propuesta'], ['72 h', 'para cubrir una ausencia'], ['60 días', 'de garantía en reclutamiento'], ['1', 'asesor fijo en Ciudad de Panamá']],
      recruitGuarantee: '60 días',
      planillaFaq: [['¿Cómo se paga el décimo tercer mes en Panamá?', 'En tres partidas al año: abril, agosto y diciembre. Lo calculamos y lo incluimos en la planilla de cada periodo.'],
        ['¿Qué reportes recibo?', 'Planilla, facturación y, cuando aplica, cálculo de liquidación, vacaciones y décimo, más los paz y salvo de CSS, DGI y Municipio.']],
    } },
  // Colombia: datos reales del levantamiento (Gabriel Sánchez, Gerente, 11-dic-2026).
  { code: 'co', iso: 'CO', name: 'Colombia', de: 'de Colombia', city: 'Bogotá y Cali', tag: '2 oficinas',
    phones: [['Bogotá y Cali', '+57 318 712 2579']],
    ss: 'PILA', ssLong: 'Planilla Integrada de Liquidación de Aportes (EPS, pensión, ARL y caja de compensación)', extra: 'cajas de compensación',
    perks: 'Prima de servicios, cesantías e intereses de cesantías, vacaciones y dotación, al día con cada cambio del salario mínimo.',
    local: {
      wa: '573187122579', hours: 'Lunes a viernes · 8:00 a 17:00',
      resp: '3 días hábiles',
      address: 'Bogotá: Carrera 13 # 93-62, oficina 501<br>Cali: Calle 23 N # 6AN-17, oficina 1102',
      street: 'Carrera 13 # 93-62, oficina 501', locality: 'Bogotá',
      coverage: 'Todo Colombia',
      noSvc: ['sanitizacion'],
      title: 'Outsourcing, aseo y nómina en Colombia · The People Company',
      desc: 'Outsourcing en Colombia: servicios de aseo, facilities management y nómina con PILA y prestaciones al día. Oficinas en Bogotá y Cali, cobertura nacional. Propuesta en 3 días hábiles.',
      lead: 'Aseo, facilities y nómina con PILA y prestaciones al día, con oficinas en Bogotá y Cali y cobertura en todo el país.',
      ticks: ['Nómina con PILA y prestaciones al día', 'Servicios de aseo y facilities en todo Colombia', 'Oficinas en Bogotá y Cali'],
      vsYes: 'PILA, prima y cesantías liquidadas a tiempo',
      pitch: { planilla: 'Liquidación y pago, con PILA, prima de servicios, cesantías e intereses al día.' },
      promise: [['3 días', 'hábiles para su propuesta'], ['48 h', 'para cubrir una ausencia'], ['100 %', 'de aportes PILA a tiempo'], ['2', 'oficinas: Bogotá y Cali']],
      planillaFaq: [['¿Qué fechas de la nómina cuidan en Colombia?', 'El ajuste por cambio del salario mínimo, el pago de cesantías e intereses de cesantías y el pago de las primas. Los calculamos y los incluimos en la nómina de cada periodo.'],
        ['¿Qué reportes recibo?', 'Soportes de cumplimiento laboral cada mes.']],
    } },
  { code: 'do', iso: 'DO', name: 'República Dominicana', de: 'de República Dominicana', city: 'Santo Domingo', tag: 'Oficina propia',
    phones: [['Santo Domingo', '+1 809 865-6062']],
    ss: 'TSS', ssLong: 'Tesorería de la Seguridad Social (SFS, AFP y SRL)', extra: 'INFOTEP',
    perks: 'Salario de Navidad, vacaciones y participación en beneficios según el Código de Trabajo.',
    local: { wa: '18098656062', hours: 'Lunes a viernes · 9:00 a 18:00',
      address: 'Av. Winston Churchill, Torre Corporativa Blue Mall, piso 23, Santo Domingo',
      street: 'Av. Winston Churchill, Torre Corporativa Blue Mall, piso 23',
      coverage: 'Santo Domingo, Santiago de los Caballeros y Punta Cana',
      noSvc: ['sanitizacion'],
      ticks: ['Nómina con TSS e INFOTEP al día', 'Reemplazo de personal en 24 h', 'Oficina en Torre Blue Mall, Santo Domingo'] } },
];

const SERVICES = [
  { id: 'planilla', name: 'Administración de planilla y payroll', img: 'svc-planilla',
    short: 'Calculamos, pagamos y reportamos su planilla en cada país, con las cuotas de seguridad social y prestaciones al día.',
    pts: ['Cálculo y pago en moneda local', 'Cuotas IGSS, ISSS, IHSS, INSS, CCSS, CSS, PILA y TSS', 'Un reporte regional consolidado'] },
  { id: 'limpieza', name: 'Conserjería y limpieza profesional', img: 'svc-limpieza',
    short: 'Personal calificado, equipo especializado y químicos certificados para oficinas, plantas, bodegas y comercios.',
    pts: ['Supervisión en sitio', 'Insumos y químicos incluidos', 'Reemplazos sin que usted los busque'] },
  { id: 'merchandising', name: 'Merchandising y promotoría', img: 'svc-merch',
    short: 'Presencia constante en el punto de venta, no solo en temporada: góndola ordenada, precio correcto, producto visible.',
    pts: ['Mercaderistas y promotores', 'Cobertura por ruta o tienda fija', 'Reporte de ejecución en tienda'] },
];
const SERVICES_MORE = [
  { name: 'Outsourcing / BPO', text: 'Personal capacitado en sus procesos para que su equipo se concentre en el negocio.', icon: 'layers' },
  { name: 'Facility management', text: 'Gestión operativa de sus instalaciones con foco en ahorro y buen funcionamiento.', icon: 'building' },
  { name: 'Reclutamiento y selección', text: 'Búsqueda, filtro y contratación de personal operativo y administrativo.', icon: 'search' },
  { name: 'Sanitización y desinfección', text: 'Desinfección de ambientes de trabajo con protocolo y productos certificados.', icon: 'shield' },
];
const CLIENTS = ['Cemex', 'Colgate-Palmolive', 'Nestlé', 'DHL', 'FedEx', 'Huawei', 'BASF', 'Citi', 'UNICEF', 'PNUD', 'Nielsen', 'Belcorp',
  'Rotoplas', 'Dos Pinos', 'Avery Dennison', 'Mabe', 'Diana', 'CBC', 'BCIE', 'Quala', 'Leterago', 'Alpla', 'Diversey', 'Trouw Nutrition'];

const ICON = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0L5 7zM19 7l-3 7a3.5 3.5 0 0 0 6 0l-3-7z"/></svg>',
  puzzle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4h-4a2 2 0 1 0-4 0H4v-4a2 2 0 1 0 0-4z"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 8l10 5 10-5-10-5zM2 13l10 5 10-5M2 17.5l10 5 10-5"/></svg>',
  building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V5l8-2v18M12 8h8v13M8 8h.01M8 12h.01M8 16h.01M16 12h.01M16 16h.01M2 21h20"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m20 20-5.2-5.2"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.2.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.2z"/></svg>',
  bug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 7a3 3 0 0 1 6 0"/><rect x="7" y="7" width="10" height="13" rx="5"/><path d="M12 11v9M3 13h4M17 13h4M4 8l3 2M20 8l-3 2M4 19l3-2M20 19l-3-2"/></svg>',
  wind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
};

// prefix = ruta relativa a la raíz ('' en inicio, '../' en países)
let V6 = null; // se crea abajo, cuando existen head/header/formSection/footer
function head({ title, desc, canonical, lang, prefix, alternates }) {
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="${desc}">
<meta name="robots" content="noindex, nofollow"><!-- DEMO: quitar al publicar -->
<link rel="canonical" href="${canonical}">
${alternates}
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0F0F0F">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@300;700;800&display=swap">
<link rel="stylesheet" href="${prefix}assets/css/site.css">
<link rel="stylesheet" href="${prefix}assets/css/v5.css">
<link rel="stylesheet" href="${prefix}assets/css/v6.css">
<link rel="stylesheet" href="${prefix}assets/css/v7.css">
<link rel="stylesheet" href="${prefix}assets/css/v8.css">
<link rel="stylesheet" href="${prefix}assets/css/video.css">
<script>try{if(sessionStorage.getItem("tpcLoaded"))document.documentElement.classList.add("seen")}catch(e){}</script>
</head>
<body>`;
}

function alternatesTags() {
  const a = COUNTRIES.map(c => `<link rel="alternate" hreflang="es-${c.iso}" href="${DOMAIN}/${c.code}/">`);
  a.push(`<link rel="alternate" hreflang="x-default" href="${DOMAIN}/">`);
  return a.join('\n');
}

function header(prefix, current, kind) {
  const cur = COUNTRIES.find(c => c.code === current);
  const home = prefix + 'index.html';
  const menu = [`<li><a href="${home}"${!cur ? ' aria-current="page"' : ''}>Región (8 países) <small>LATAM</small></a></li>`]
    .concat(COUNTRIES.map(c => `<li><a href="${prefix}${c.code}/index.html"${c.code === current ? ' aria-current="page"' : ''}>${V6 ? V6.flag(c.code) : ''} ${c.name} <small>${c.iso}</small></a></li>`)).join('');
  const base = cur ? prefix + 'index.html' : '';
  return `
<div class="loader" id="loader" aria-hidden="true"><div class="loader__in"><img src="${prefix}assets/img/logo-rojo.png" alt="" width="396" height="137"><span class="loader__bar"><i></i></span></div></div>
<div class="demo-bar"><b>DEMO</b> · Sitio regional TPC 2027 · Versión 7 · Elaborado por Daniel Aguilar · Equipo de Marketing TPC · diciembre 2026</div>
<header class="site-header" id="top">
  <div class="wrap nav">
    <a class="nav__logo" href="${home}" aria-label="The People Company, inicio"><img src="${prefix}assets/img/logo-rojo.png" alt="The People Company" width="396" height="137"></a>
    <ul class="nav__links" id="navLinks">
      ${kind === 'country' ? `<li><a href="#servicios">Servicios</a></li>
      <li><a href="#compromisos">Compromisos</a></li>
      <li><a href="#como">Cómo empezamos</a></li>
      <li><a href="#oficina">Oficina</a></li>` : `<li><a href="${kind === 'service' ? '../index.html' : ''}#servicios">Servicios</a></li>
      <li><a href="${base}#region">Países</a></li>
      <li><a href="${base}#como">Cómo trabajamos</a></li>
      <li><a href="${base}#nosotros">Nosotros</a></li>`}
      <li><a href="#contacto">Contacto</a></li>
    </ul>
    <div class="nav__right">
      <div class="country-pick">
        <button type="button" id="countryBtn" aria-expanded="false" aria-controls="countryMenu">${ICON.globe.replace('<svg', '<svg width="16" height="16"')} ${cur ? cur.iso : 'Región'}</button>
        <ul class="country-menu" id="countryMenu" hidden>${menu}</ul>
      </div>
      <a class="btn btn--cta-desktop" href="#contacto">Solicitar propuesta</a>
      <button class="burger" type="button" id="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="navLinks">${ICON.menu}</button>
    </div>
  </div>
</header>`;
}

function countriesStrip(prefix) {
  return `
<section class="countries-strip" aria-label="Elija su país">
  <div class="wrap">
    <p>Elija su país</p>
    <ul>${COUNTRIES.map(c => `<li><a href="${prefix}${c.code}/index.html">${V6.flag(c.code)} ${c.name}</a></li>`).join('')}</ul>
  </div>
</section>`;
}

function servicesSection(prefix, countryName) {
  return `
<!-- 4 · Beneficios / servicios: ¿qué resuelven por mí? -->
<section class="band" id="servicios">
  <div class="wrap">
    <div class="services-head">
      <div>
        <p class="eyebrow">Servicios${countryName ? ' en ' + countryName : ''}</p>
        <h2>Contrate uno. <span class="thin">Sume los demás</span> <span class="red">al mismo contrato.</span></h2>
      </div>
      <p class="lead" style="max-width:42ch;margin:0">Siete servicios que se combinan según lo que su operación necesita${countryName ? '' : ', en uno o en los 8 países'}.</p>
    </div>
    <div class="svc-feature">
      ${SERVICES.map(s => `
      <article class="svc-card reveal">
        <div class="svc-card__img" data-zoom><img src="${prefix}assets/img/${s.img}.webp" alt="${s.name}" width="800" height="600" loading="lazy"></div>
        <div class="svc-card__body">
          <h3>${s.name}</h3>
          <p>${s.short}</p>
          <ul>${s.pts.map(p => `<li>${p}</li>`).join('')}</ul>
        </div>
      </article>`).join('')}
    </div>
    <div class="svc-more">
      ${SERVICES_MORE.map(s => `<div class="reveal">${ICON[s.icon]}<h3>${s.name}</h3><p>${s.text}</p></div>`).join('')}
    </div>
  </div>
</section>`;
}

function formSection(preselect, svcName) {
  const L = (COUNTRIES.find(c => c.code === preselect) || {}).local || {};
  const opts = ['Administración de planilla y payroll', 'Conserjería y limpieza', 'Merchandising y promotoría', 'Outsourcing / BPO', 'Facility management', 'Reclutamiento y selección'].concat((L.noSvc || []).includes('sanitizacion') ? [] : ['Sanitización y desinfección'], preselect === 'gt' ? ['Control de plagas', 'Odorcontrol y control de olores'] : [], ['Varios servicios']);
  return `
<!-- 10 · Cierre: una sola acción + qué pasa después -->
<section class="band band--ink" id="contacto">
  <div class="wrap close">
    <div>
      <p class="eyebrow">Solicitar propuesta</p>
      <h2>Cuéntenos dónde opera. <span class="red">Le respondemos en ${L.resp || 'un día hábil'}.</span></h2>
      <ol class="next-steps">
        <li><i>1</i><div><b>Llene el formulario</b><span>Dos minutos. Marque los países donde tiene operación.</span></div></li>
        <li><i>2</i><div><b>Le llama un asesor</b><span>De su país, para entender posiciones, volumen y fechas.</span></div></li>
        <li><i>3</i><div><b>Recibe su propuesta</b><span>Por país y consolidada, en un solo documento.</span></div></li>
      </ol>
    </div>
    <form class="form" id="leadForm" data-endpoint="" novalidate>
      <div class="field"><label for="f-name">Nombre completo</label><input id="f-name" name="nombre" autocomplete="name" required></div>
      <div class="field"><label for="f-company">Empresa</label><input id="f-company" name="empresa" autocomplete="organization" required></div>
      <div class="field"><label for="f-role">Cargo</label><input id="f-role" name="cargo" autocomplete="organization-title"></div>
      <div class="field"><label for="f-mail">Correo de trabajo</label><input id="f-mail" name="correo" type="email" autocomplete="email" required></div>
      <div class="field"><label for="f-phone">Teléfono (con código de país)</label><input id="f-phone" name="telefono" type="tel" autocomplete="tel" placeholder="+502 0000 0000" required></div>
      <div class="field"><label for="f-size">Colaboradores en total</label>
        <select id="f-size" name="colaboradores"><option>1 a 25</option><option>26 a 100</option><option>101 a 500</option><option>Más de 500</option></select></div>
      <fieldset class="field full"><legend>¿En qué países opera?</legend>
        <div class="chips">${COUNTRIES.map(c => `<label class="chip"><input type="checkbox" name="paises" value="${c.iso}"${preselect === c.code ? ' checked' : ''}><span>${c.name}</span></label>`).join('')}</div>
      </fieldset>
      <div class="field full"><label for="f-svc">Servicio de interés</label>
        <select id="f-svc" name="servicio">${opts.map(o => `<option${svcName && (svcName === o || svcName.startsWith(o)) ? ' selected' : ''}>${o}</option>`).join('')}</select></div>
      <div class="field full"><label for="f-msg">Mensaje (opcional)</label><textarea id="f-msg" name="mensaje"></textarea></div>
      <div class="full"><button class="btn" type="submit">Solicitar propuesta ${ICON.arrow}</button></div>
      <p class="form__legal full">Usamos sus datos solo para responder esta solicitud. Aviso de privacidad: PENDIENTE (revisar con Legal).</p>
      <div class="form__ok" id="formOk" role="status" hidden><b>Recibido.</b> En la demo el formulario no envía datos. En el sitio real llegará al CRM y un asesor del país le llamará.</div>
    </form>
  </div>
</section>`;
}

function footer(prefix, code) {
  const lw = ((COUNTRIES.find(c => c.code === code) || {}).local || {}).wa;
  const offices = COUNTRIES.flatMap(c => c.phones.map(([city, ph]) => `<li><b>${c.name}${c.phones.length > 1 ? ' · ' + city : ''}</b><span>${ph}</span></li>`)).join('');
  return `
<footer class="footer">
  <div class="wrap">
    <div class="footer__top">
      <div>
        <img class="footer__logo" src="${prefix}assets/img/logo-rojo.png" alt="The People Company" width="396" height="137" loading="lazy">
        <p>Gente trabajando para la gente, generando crecimiento sostenible.</p>
        <p style="margin-top:14px">contactanos@thepeoplecompany.net</p>
      </div>
      <div>
        <h4>Servicios</h4>
        <ul>${SERVICES.map(s => `<li>${s.name}</li>`).join('')}${SERVICES_MORE.map(s => `<li>${s.name}</li>`).join('')}</ul>
      </div>
      <div style="grid-column: span 2">
        <h4>Oficinas</h4>
        <ul class="footer__offices">${offices}<li><b>Estados Unidos</b><span>+1 205 410-3522</span></li></ul>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© 2026 The People Company · Todos los derechos reservados</span>
      <span><a href="https://www.linkedin.com/company/thepeoplecompanylatam/" rel="noopener" target="_blank">LinkedIn</a> · <a href="https://www.facebook.com/THEPEOPLECO/" rel="noopener" target="_blank">Facebook</a> · <a href="https://www.instagram.com/thepeoplecompanylatam/" rel="noopener" target="_blank">Instagram</a></span>
    </div>
  </div>
</footer>
<a class="wa" href="${lw ? 'https://wa.me/' + lw : WA}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${ICON.wa}</a>
<script src="${prefix}assets/js/site.js"></script>
<script src="${prefix}assets/js/v7.js"></script>
<script src="${prefix}assets/js/v8.js"></script>
<script src="${prefix}assets/js/video.js"></script>
</body>
</html>`;
}

// ---------------- GLOBO ----------------
// Coordenadas de la ciudad principal de cada país e id numérico ISO (world-atlas)
const GEO = {
  gt: { id: '320', lon: -90.51, lat: 14.63 }, sv: { id: '222', lon: -89.19, lat: 13.69 },
  hn: { id: '340', lon: -87.19, lat: 14.07 }, ni: { id: '558', lon: -86.25, lat: 12.13 },
  cr: { id: '188', lon: -84.09, lat: 9.93 },  pa: { id: '591', lon: -79.52, lat: 8.98 },
  co: { id: '170', lon: -74.07, lat: 4.71 },  do: { id: '214', lon: -69.93, lat: 18.49 },
};
function globeSection() {
  const data = JSON.stringify(COUNTRIES.map(c => ({ code: c.code, name: c.name, city: c.city.split(' y ')[0], tag: c.tag, ...GEO[c.code] })));
  const list = COUNTRIES.map((c, i) => `<li data-i="${i}"><span>${String(i + 1).padStart(2, '0')}</span>${V6.flag(c.code)} ${c.name}</li>`).join('');
  return `<section class="globe" id="mapa" aria-label="Países donde opera TPC">
  <div class="globe__sticky">
    <div class="wrap globe__grid">
      <div class="globe__copy">
        <p class="eyebrow">Presencia regional</p>
        <h2 class="globe__title">Presentes <span class="red">donde usted opera.</span></h2>
        <div class="globe__now" aria-live="polite">
          <span class="globe__idx">00 / 08</span>
          <b class="globe__name">8 países</b>
          <span class="globe__city">Un contrato regional</span>
        </div>
        <ol class="globe__list">${list}</ol>
      </div>
      <div class="globe__stage"><canvas class="globe__canvas" aria-hidden="true"></canvas><div class="globe__glow" aria-hidden="true"></div></div>
    </div>
  </div>
  <script type="application/json" id="globeData">${data}</script>
</section>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js" defer></script>
<script src="assets/js/globe.js" defer></script>`;
}

// ---------------- INICIO ----------------
function home() {
  const p = '';
  const regionCards = COUNTRIES.map(c => `
        <a class="ccard reveal" href="${c.code}/index.html">
          <div class="ccard__top"><b>${V6.flag(c.code)} ${c.name}</b><small>${c.ss}</small></div>
          <span>${c.city} · ${c.tag}</span>
          <span class="go">Ver ${c.name} →</span>
        </a>`).join('');
  const simData = JSON.stringify(COUNTRIES.map(c => ({ iso: c.iso, name: c.name, ss: c.ss })));
  return head({
    title: 'The People Company · Outsourcing en 8 países',
    desc: 'Planilla, personal, limpieza y merchandising para empresas con operación en Centroamérica, Panamá, Colombia y República Dominicana. Un contrato, un canal.',
    canonical: DOMAIN + '/', lang: 'es', prefix: p, alternates: alternatesTags(),
  }) + header(p, null) + `
<main>
<!-- 1 · Hero: ¿es para mí? -->
<section class="hero hero--vid hero--scrub">
  <div class="hero__stick">
  <div class="hero__bg" aria-hidden="true"><video class="hero__bgvid" src="assets/video/gt-dron-scroll.mp4" poster="assets/video/gt-dron-inicio.jpg" muted playsinline preload="auto"></video></div>
  <svg class="hero__arc" viewBox="0 0 1600 800" aria-hidden="true"><path d="M60 780 C 380 120, 1220 120, 1540 780"/></svg>
  <div class="wrap hero__grid">
    <div class="hero__copy">
      <p class="eyebrow">Outsourcing regional · Centroamérica, Panamá, Colombia y R. Dominicana</p>
      <h1>8 países. <span class="red">Un solo aliado.</span></h1>
      <p class="lead">Planilla, personal operativo, limpieza y merchandising para empresas con operación en varios países. Un contrato, un canal de comunicación y el cumplimiento laboral de cada país en manos de un equipo local.</p>
      <div class="hero__actions">
        <a class="btn" href="#contacto">Solicitar propuesta regional ${ICON.arrow}</a>
        <a class="btn btn--ghost" href="#simulador">Ver cuánto se simplifica</a>
      </div>
      <div class="hero__proof">
        <div><b data-count="25" data-prefix="+">+25</b><span>años de experiencia</span></div>
        <div><b data-count="500" data-prefix="+">+500</b><span>clientes en la región</span></div>
        <div><b>8</b><span>países con oficina propia</span></div>
      </div>
    </div>
    <div class="hero__media">
      <div class="hvid" id="video">
        <div class="vid__frame">
          <video class="hvid__inst" src="assets/video/institucional.mp4" poster="assets/video/institucional-poster.jpg" muted playsinline preload="metadata" title="Video institucional de The People Company"></video>
          <span class="hvid__chip">Video institucional · 4:25</span>
          <button class="hvid__snd" type="button" aria-label="Activar el sonido del video institucional"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg><span>Activar sonido</span></button>
          <button class="vid__x" type="button" aria-label="Cerrar video">&times;</button>
          <button class="vid__up" type="button" aria-label="Volver al video">&#8593;</button>
        </div>
      </div>
      <div class="hero__tag"><i>${ICON.check}</i><span><b>Un reporte regional</b><br>con la planilla de todos sus países</span></div>
    </div>
  </div>
    <span class="hero__hint" aria-hidden="true">Desliza para recorrer<i></i></span>
  </div>
</section>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', '@id': DOMAIN + '/#org', name: 'The People Company', url: DOMAIN + '/', logo: DOMAIN + '/assets/img/logo-rojo.png', email: 'contactanos@thepeoplecompany.net', sameAs: ['https://www.linkedin.com/company/thepeoplecompanylatam/', 'https://www.facebook.com/THEPEOPLECO/', 'https://www.instagram.com/thepeoplecompanylatam/'], areaServed: COUNTRIES.map(c => ({ '@type': 'Country', name: c.name })), subOrganization: COUNTRIES.map(c => ({ '@id': DOMAIN + '/' + c.code + '/#local' })) })}</script>
${countriesStrip(p)}


<!-- 2 · Problema: ¿me entienden? -->
<section class="band">
  <div class="wrap problem">
    <div>
      <p class="eyebrow">El problema</p>
      <h2>Operar en varios países <span class="red">no debería significar</span> ocho proveedores.</h2>
      <p class="lead">Cuando cada país tiene su proveedor, su ley y su formato de reporte, RRHH y Finanzas terminan haciendo de traductores.</p>
    </div>
    <div class="pains">
      <div class="pain reveal">${ICON.scale}<div><h3>Cada país, su ley</h3><p>IGSS en Guatemala, CCSS en Costa Rica, PILA en Colombia. Cálculos, fechas de pago y prestaciones distintas en cada frontera.</p></div></div>
      <div class="pain reveal">${ICON.puzzle}<div><h3>Proveedores distintos, calidad distinta</h3><p>Un estándar en Guatemala, otro en Honduras. Nadie responde por la operación completa.</p></div></div>
      <div class="pain reveal">${ICON.chart}<div><h3>Sin una vista regional</h3><p>Finanzas consolida a mano reportes en formatos diferentes para saber cuánto cuesta su gente en la región.</p></div></div>
      <div class="pain reveal">${ICON.people}<div><h3>Vacantes que frenan la operación</h3><p>Cuando alguien falta, su equipo pierde días buscando el reemplazo en lugar de vender o producir.</p></div></div>
    </div>
  </div>
</section>

<!-- Frase grande que se lee al bajar (estilo Apple) -->
<section class="statement" aria-label="Nuestra propuesta">
  <div class="statement__sticky">
    <div class="wrap"><p class="statement__text" data-words>Un contrato. Un canal de comunicación. Un reporte consolidado. <span class="red">Ocho países</span> resueltos por un equipo local.</p></div>
  </div>
</section>

<!-- 3 · Mecanismo: ¿por qué esto sí? (simulador) -->
<section class="band band--ink" id="simulador">
  <div class="wrap">
    <p class="eyebrow">Modelo regional llave en mano</p>
    <h2>Marque sus países. <span class="red">Vea la diferencia.</span></h2>
    <p class="lead">Personal, tecnología, infraestructura y asesoría legal en cada país, coordinados desde un solo contrato.</p>
    <div class="sim">
      <div class="sim__pick">
        <h3>¿Dónde opera hoy?</h3>
        <p>Seleccione los países donde tiene colaboradores.</p>
        <div class="sim__chips" id="simChips"></div>
      </div>
      <div class="sim__out" aria-live="polite">
        <div class="sim__col sim__col--without">
          <h4>Por su cuenta</h4>
          <div class="sim__stat"><b id="simProv">3</b><span>proveedores y contratos</span></div>
          <div class="sim__stat"><b id="simSs">3</b><span>sistemas de seguridad social</span><div class="sim__bodies" id="simBodies"></div></div>
          <div class="sim__stat"><b id="simRep">3</b><span>reportes en formatos distintos</span></div>
        </div>
        <div class="sim__col sim__col--with">
          <h4>Con TPC</h4>
          <div class="sim__stat"><b>1</b><span>contrato regional</span></div>
          <div class="sim__stat"><b>1</b><span>canal de comunicación</span></div>
          <div class="sim__stat"><b>1</b><span>reporte consolidado</span></div>
          <p class="sim__note" id="simNote">Cumplimiento local resuelto en 3 países.</p>
        </div>
      </div>
    </div>
  </div>
  <script type="application/json" id="simData">${simData}</script>
</section>

${servicesSection(p)}

<!-- 5 · Prueba: ¿es cierto? -->
<section class="band band--mist">
  <div class="wrap">
    <p class="eyebrow">Respaldo</p>
    <h2>Más de dos décadas <span class="red">cuidando la operación</span> de otros.</h2>
    <div class="proof" style="margin-top:44px">
      <div><b data-count="25" data-prefix="+">+25</b><span>años de experiencia en outsourcing</span></div>
      <div><b data-count="500" data-prefix="+">+500</b><span>clientes atendidos en la región</span></div>
      <div><b><em>8</em></b><span>países con oficina propia, más Estados Unidos</span></div>
      <div><b data-count="8700" data-prefix="+">+8,700</b><span>colaboradores en operación</span></div>
    </div>
    <div class="logos" id="logos" aria-label="Algunas empresas que han confiado en TPC">
      <div class="logos__track">${CLIENTS.concat(CLIENTS).map((c, i) => `<span${i >= CLIENTS.length ? ' aria-hidden="true"' : ''}>${c}</span>`).join('')}</div>
    </div>
    <div class="logos-ctrl"><span>Empresas multinacionales, multilatinas y regionales que han confiado en TPC.</span><button type="button" id="logosBtn" aria-pressed="false">Pausar</button></div>
  </div>
</section>

<!-- Globo 3D: marca los países al bajar -->
${globeSection()}

<!-- Países: entrada a cada subcarpeta -->
<section class="band band--ink" id="region">
  <div class="wrap region">
    <div>
      <p class="eyebrow">Presencia regional</p>
      <h2>Equipo local <span class="red">en cada país.</span></h2>
      <p class="lead">Cada país tiene su página, su oficina, su teléfono y su ficha en Google. Usted habla con alguien que conoce la ley de su país, y su contrato sigue siendo uno solo.</p>
      <p class="region__note">También atendemos desde Estados Unidos: +1 205 410-3522.</p>
    </div>
    <div class="region__list">${regionCards}
    </div>
  </div>
</section>

<!-- Cómo trabajamos (proceso real en orden) -->
<section class="band" id="como">
  <div class="wrap">
    <p class="eyebrow">Cómo empezamos</p>
    <h2>De la primera llamada <span class="red">a su operación andando.</span></h2>
    <div class="steps">
      <div class="step reveal"><div class="step__n">01</div><h3>Diagnóstico</h3><p>Entendemos países, posiciones, volumen y lo que hoy le cuesta su operación.</p></div>
      <div class="step reveal"><div class="step__n">02</div><h3>Propuesta</h3><p>Una propuesta por país y una vista consolidada, en un solo documento.</p></div>
      <div class="step reveal"><div class="step__n">03</div><h3>Transición</h3><p>Recibimos al personal y la planilla sin frenar su operación, país por país o todos a la vez.</p></div>
      <div class="step reveal"><div class="step__n">04</div><h3>Operación</h3><p>Supervisión local, reemplazos y un reporte regional cada mes.</p></div>
    </div>
  </div>
</section>


<!-- 6 · Quiénes somos: ¿confío? -->
<section class="band band--mist" id="nosotros">
  <div class="wrap about">
    <div class="about__img reveal" data-zoom><img src="assets/img/about.webp" alt="Equipo de The People Company" width="1000" height="800" loading="lazy"></div>
    <div>
      <p class="eyebrow">Quiénes somos</p>
      <h2>Una empresa <span class="red">latinoamericana</span> hecha de gente.</h2>
      <p class="lead">Nacimos en Guatemala y hoy operamos con oficina propia en ocho países. Combinamos personal, tecnología, infraestructura y asesoría legal para darle servicios administrativos llave en mano.</p>
      <blockquote class="quote">Gente trabajando para la gente, generando crecimiento sostenible.<cite>Nuestra misión</cite></blockquote>
      <div class="values"><span>Empatía</span><span>Responsabilidad</span><span>Enfoque al servicio</span><span>Proactividad</span><span>Integridad</span><span>Conciencia social y ecológica</span></div>
    </div>
  </div>
</section>

<!-- 7 + 9 · Objeciones y FAQ -->
<section class="band">
  <div class="wrap faq">
    <div>
      <p class="eyebrow">Preguntas frecuentes</p>
      <h2>Lo que nos <span class="red">preguntan primero.</span></h2>
    </div>
    <div>
      <details><summary>¿Puedo empezar en un solo país?</summary><p>Sí. Cada oficina atiende de forma local. Cuando su operación crece a otro país, se suma al mismo contrato sin empezar de cero.</p></details>
      <details><summary>¿Cómo cumplen con la ley laboral de cada país?</summary><p>Cada oficina tiene equipo local y asesoría legal que conoce su código de trabajo, su seguridad social y sus fechas de pago. Usted recibe el cumplimiento resuelto y un solo reporte.</p></details>
      <details><summary>¿Trabajan con empresas medianas o solo con multinacionales?</summary><p>Con ambas. Armamos propuestas a la medida de pequeñas, medianas y grandes empresas.</p></details>
      <details><summary>¿Puedo combinar varios servicios?</summary><p>Sí. Planilla, limpieza, merchandising, BPO, facility management, reclutamiento y sanitización se pueden combinar en el mismo contrato.</p></details>
      <details><summary>¿Cuánto tarda en arrancar?</summary><p>Depende de los países y del número de colaboradores. En la reunión de diagnóstico le damos fechas concretas.</p></details>
    </div>
  </div>
</section>
${formSection(null)}
</main>` + footer(p);
}

// ---------------- PAÍS ----------------
V6 = require('./v6-countries.js')({ COUNTRIES, DOMAIN, ICON, CLIENTS, WA, head, header, formSection, footer });
fs.writeFileSync(path.join(ROOT, 'index.html'), home());
let n = 0;
for (const c of COUNTRIES) {
  fs.mkdirSync(path.join(ROOT, c.code), { recursive: true });
  fs.writeFileSync(path.join(ROOT, c.code, 'index.html'), V6.countryPage(c));
  for (const s of V6.SVC.filter(s => V6.offers(c, s))) {
    fs.mkdirSync(path.join(ROOT, c.code, s.id), { recursive: true });
    fs.writeFileSync(path.join(ROOT, c.code, s.id, 'index.html'), V6.servicePage(c, s)); n++;
  }
}
const urls = [DOMAIN + '/'].concat(COUNTRIES.flatMap(c => [`${DOMAIN}/${c.code}/`].concat(V6.SVC.filter(sv => V6.offers(c, sv)).map(sv => `${DOMAIN}/${c.code}/${sv.id}/`))));
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(ROOT, 'robots.txt'), '# DEMO: al publicar de verdad, quitar el noindex de las paginas.\nUser-agent: *\nAllow: /\nSitemap: ' + DOMAIN + '/sitemap.xml\n');
console.log('OK: index + ' + COUNTRIES.length + ' países + ' + n + ' páginas de servicio');
