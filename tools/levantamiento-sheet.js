// Convierte las respuestas del formulario de levantamiento en un TSV para pegar en Google Sheets.
// Filas = preguntas, columnas = 8 países.
// Uso: node tools/levantamiento-sheet.js [carpeta con paises/<codigo>.json] > salida.tsv
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'levantamiento-paises.html'), 'utf8');
const src = html.slice(html.indexOf('var SVC ='), html.indexOf('var $ ='));
const { SVC, C, S } = new Function(src + '; return { SVC, C, S };')();
const codes = Object.keys(C);
const dir = process.argv[2];
const resp = {};
for (const k of codes) {
  const f = dir && path.join(dir, 'paises', k + '.json');
  if (f && fs.existsSync(f)) { const j = JSON.parse(fs.readFileSync(f, 'utf8')); resp[k] = j.data || j; }
}
const clean = s => String(s == null ? '' : s).replace(/[\t\r\n]+/g, ' / ').trim();
const cell = (k, f) => {
  const r = resp[k]; if (!r) return '';
  const v = (r.values || {})[f.id], ok = (r.ok || {})[f.id];
  let out = Array.isArray(v) ? v.join(', ') : v;
  if (f.pre && out) out += ok ? ' ✓' : ' (sin confirmar)';
  return clean(out);
};
const rows = [['Sección', 'Pregunta'].concat(codes.map(k => C[k].name))];
rows.push(['Estado', 'Última vez guardado'].concat(codes.map(k => resp[k] ? clean(resp[k].updatedAt || '') : 'Sin respuesta')));
S.forEach((s, i) => s.f.forEach(f => {
  const sec = (i + 1) + '. ' + s.t;
  if (f.t === 'svc') SVC.forEach((n, j) => rows.push([sec, 'Servicio: ' + n].concat(codes.map(k => {
    const r = resp[k] && ((resp[k].values || {})[f.id] || {})[j]; return r ? clean([r.st, r.det].filter(Boolean).join(' · ')) : '';
  }))));
  else if (f.t === 'svcx') rows.push([sec, f.l].concat(codes.map(k => {
    const x = resp[k] && (resp[k].values || {})[f.id]; return Array.isArray(x) ? clean(x.map(r => [r.name, r.st, r.det].filter(Boolean).join(' · ')).join(' / ')) : '';
  })));
  else rows.push([sec, f.l].concat(codes.map(k => cell(k, f))));
}));
process.stdout.write(rows.map(r => r.join('\t')).join('\n') + '\n');
