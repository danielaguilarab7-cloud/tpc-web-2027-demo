// Apps Script del Sheet "Formulario Pagina Web y Marketing Regional 2027".
// Recibe lo que guarda el formulario de levantamiento (GitHub Pages) y lo escribe en el Sheet.
// Pestaña "Hoja 1" (la primera): filas = preguntas, columnas = países (se actualiza la columna del país).
// Pestaña "_datos": una fila por país con el JSON completo, para volver a cargar el formulario.
// Implementar > Aplicación web · Ejecutar como: yo · Acceso: cualquier persona.

var PAISES = { gt: 'Guatemala', sv: 'El Salvador', hn: 'Honduras', ni: 'Nicaragua', cr: 'Costa Rica', pa: 'Panamá', co: 'Colombia', do: 'República Dominicana' };
var SHEET_ID = '1L8D3aQIhbuMM7YgeNu4uQkpq7VYRDANLTwhVw1uMIWo';
var ORDEN = ['gt', 'sv', 'hn', 'ni', 'cr', 'pa', 'co', 'do'];

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function hoja_(nombre) {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  return ss.getSheetByName(nombre) || ss.insertSheet(nombre);
}

function doGet(e) {
  var code = String((e && e.parameter && e.parameter.code) || '').toLowerCase();
  if (!PAISES[code]) return json_({ ok: true, ping: 'tpc-levantamiento' });
  var sh = hoja_('_datos'), last = sh.getLastRow();
  if (last < 1) return json_({ ok: true, data: null });
  var vals = sh.getRange(1, 1, last, 4).getValues();
  for (var i = 0; i < vals.length; i++) {
    if (vals[i][0] === code) return json_({ ok: true, data: JSON.parse(vals[i][3]) });
  }
  return json_({ ok: true, data: null });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
    var code = String(d.code || '').toLowerCase();
    if (!PAISES[code]) return json_({ ok: false, error: 'pais' });
    var cuando = new Date().toISOString();
    var guardado = { pais: PAISES[code], values: d.values || {}, ok: d.ok || {}, updatedAt: cuando };

    // _datos: JSON completo por país
    var raw = hoja_('_datos'), last = raw.getLastRow(), fila = 0;
    if (last > 0) {
      var codes = raw.getRange(1, 1, last, 1).getValues();
      for (var i = 0; i < codes.length; i++) if (codes[i][0] === code) { fila = i + 1; break; }
    }
    if (!fila) fila = last + 1;
    raw.getRange(fila, 1, 1, 4).setValues([[code, PAISES[code], cuando, JSON.stringify(guardado)]]);

    // Respuestas: tabla preguntas × países
    var rows = d.rows || [];
    var ss = SpreadsheetApp.openById(SHEET_ID);
    var sh = ss.getSheetByName('Hoja 1') || ss.getSheets()[0];
    var head = [['Sección', 'Pregunta'].concat(ORDEN.map(function (k) { return PAISES[k]; }))];
    sh.getRange(1, 1, 1, head[0].length).setValues(head).setFontWeight('bold');
    sh.getRange(2, 1, 1, 2).setValues([['Estado', 'Última vez guardado']]);
    if (rows.length) sh.getRange(3, 1, rows.length, 2).setValues(rows.map(function (r) { return [r[0], r[1]]; }));
    var col = ORDEN.indexOf(code) + 3;
    var hora = Utilities.formatDate(new Date(), 'America/Guatemala', 'dd/MM/yyyy HH:mm');
    sh.getRange(2, col).setValue(hora);
    if (rows.length) sh.getRange(3, col, rows.length, 1).setNumberFormat('@').setWrap(true).setValues(rows.map(function (r) { return [String(r[2] == null ? '' : r[2])]; }));
    sh.setFrozenRows(2); sh.setFrozenColumns(2);
    return json_({ ok: true, updatedAt: cuando });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
