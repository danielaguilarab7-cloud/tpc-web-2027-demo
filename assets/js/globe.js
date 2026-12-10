/* TPC 2027 · v5 · Globo 3D que se mueve con el scroll y va marcando los países.
   Mapa real: Natural Earth (tierra 1:110m, países TPC 1:50m) proyectado con d3-geo en un canvas. */
(function () {
  'use strict';
  var sec = document.querySelector('.globe');
  if (!sec) return;
  var canvas = sec.querySelector('.globe__canvas');
  var now = sec.querySelector('.globe__now');
  var idxEl = sec.querySelector('.globe__idx'), nameEl = sec.querySelector('.globe__name'), cityEl = sec.querySelector('.globe__city');
  var items = sec.querySelectorAll('.globe__list li');
  var C = JSON.parse(document.getElementById('globeData').textContent);
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var N = C.length, HQ = C[0];
  var REGION = [-80, 12];

  var fail = function () {
    sec.classList.add('noglobe');
    items.forEach(function (li) { li.classList.add('on'); });
  };
  if (!window.d3 || !canvas.getContext) { fail(); return; }

  var ctx = canvas.getContext('2d');
  var base = document.createElement('canvas'), bctx = base.getContext('2d');
  var W = 0, H = 0, DPR = 1;
  var land, borders, feats = {}, grat = d3.geoGraticule10();
  var proj = d3.geoOrthographic().clipAngle(90).precision(1);

  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var mix = function (a, b, t) { return a + (b - a) * t; };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  var cur = { lon: -10, lat: 8, k: 1 };
  var tgt = { lon: -10, lat: 8, k: 1 };
  var lit = C.map(function () { return 0; }), arc = C.map(function () { return 0; });
  var litT = lit.slice(), arcT = arc.slice();
  var active = -1, stage = 'intro', lastKey = '';

  function resize() {
    var r = canvas.getBoundingClientRect();
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(1, Math.round(r.width * DPR)); H = Math.max(1, Math.round(r.height * DPR));
    canvas.width = base.width = W; canvas.height = base.height = H;
    lastKey = '';
  }

  // ---- Estado según el scroll ----
  function progress() {
    var r = sec.getBoundingClientRect();
    return clamp(-r.top / (sec.offsetHeight - window.innerHeight), 0, 1);
  }
  function setText(i, st) {
    if (i === active && st === stage) return;
    active = i; stage = st;
    if (st === 'intro') { idxEl.textContent = '00 / 0' + N; nameEl.textContent = N + ' países'; cityEl.textContent = 'Un contrato regional · equipo local en cada país'; }
    else if (st === 'outro') { idxEl.textContent = '0' + N + ' / 0' + N; nameEl.textContent = 'Una sola región'; cityEl.textContent = 'Un contrato · un canal · un reporte consolidado'; }
    else { var c = C[i]; idxEl.textContent = String(i + 1).padStart(2, '0') + ' / 0' + N; nameEl.textContent = c.name; cityEl.textContent = c.city + ' · ' + c.tag; }
    now.classList.remove('swap'); void now.offsetWidth; now.classList.add('swap');
    items.forEach(function (li, j) {
      li.classList.toggle('on', st === 'outro' || (st === 'country' && j <= i));
      li.classList.toggle('active', st === 'country' && j === i);
    });
  }
  function update(p, time) {
    var A = .1, B = .86;
    if (p < A) {
      var t = ease(p / A);
      tgt.lon = mix(-10, REGION[0], t);
      tgt.lat = mix(8, REGION[1], t); tgt.k = mix(1, 1.15, t);
      for (var j = 0; j < N; j++) { litT[j] = 0; arcT[j] = 0; }
      setText(-1, 'intro');
    } else if (p < B) {
      var seg = (p - A) / (B - A) * N, i = Math.min(N - 1, Math.floor(seg)), f = seg - i;
      var c = C[i];
      tgt.lon = mix(REGION[0], c.lon, .45); tgt.lat = mix(REGION[1], c.lat, .45);
      tgt.k = i === 0 ? mix(1.15, 3, ease(clamp(f * 1.6, 0, 1))) : 3;
      for (var k = 0; k < N; k++) {
        litT[k] = k < i ? 1 : k === i ? clamp(f * 3, 0, 1) : 0;
        arcT[k] = k < i ? 1 : k === i ? clamp(f * 2.2, 0, 1) : 0;
      }
      setText(i, 'country');
    } else {
      var u = ease((p - B) / (1 - B));
      tgt.lon = REGION[0]; tgt.lat = REGION[1]; tgt.k = mix(3, 2, u);
      for (var m = 0; m < N; m++) { litT[m] = 1; arcT[m] = 1; }
      setText(-1, 'outro');
    }
  }

  // ---- Dibujo ----
  function setProj() {
    var R = Math.min(W, H) / 2 * .86 * cur.k;
    proj.scale(R).translate([W / 2, H / 2]).rotate([-cur.lon, -cur.lat]);
    return R;
  }
  function drawBase() {
    var R = setProj(), path = d3.geoPath(proj, bctx);
    bctx.clearRect(0, 0, W, H);
    // océano
    var g = bctx.createRadialGradient(W / 2 - R * .35, H / 2 - R * .4, R * .1, W / 2, H / 2, R);
    g.addColorStop(0, '#221d1d'); g.addColorStop(1, '#0c0b0b');
    bctx.beginPath(); path({ type: 'Sphere' }); bctx.fillStyle = g; bctx.fill();
    // retícula
    bctx.beginPath(); path(grat); bctx.strokeStyle = 'rgba(255,255,255,.05)'; bctx.lineWidth = DPR * .8; bctx.stroke();
    // tierra
    bctx.beginPath(); path(land); bctx.fillStyle = '#2e2929'; bctx.fill();
    bctx.beginPath(); path(borders); bctx.strokeStyle = 'rgba(255,255,255,.09)'; bctx.lineWidth = DPR * .6; bctx.stroke();
    // países TPC
    C.forEach(function (c, i) {
      var f = feats[c.id]; if (!f || lit[i] < .01) return;
      bctx.beginPath(); path(f);
      bctx.fillStyle = 'rgba(232,56,73,' + (.25 + .6 * lit[i]) * (i === active ? 1 : .85) + ')'; bctx.fill();
      bctx.strokeStyle = 'rgba(255,140,150,' + .7 * lit[i] + ')'; bctx.lineWidth = DPR; bctx.stroke();
    });
    // borde y luz de contorno
    var rim = bctx.createRadialGradient(W / 2, H / 2, R * .82, W / 2, H / 2, R);
    rim.addColorStop(0, 'rgba(232,56,73,0)'); rim.addColorStop(1, 'rgba(232,56,73,.18)');
    bctx.beginPath(); path({ type: 'Sphere' }); bctx.fillStyle = rim; bctx.fill();
    bctx.strokeStyle = 'rgba(255,255,255,.14)'; bctx.lineWidth = DPR; bctx.stroke();
  }
  function visible(c) { return d3.geoDistance([c.lon, c.lat], [cur.lon, cur.lat]) < Math.PI / 2 - .05; }
  function drawTop(time) {
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(base, 0, 0);
    setProj();
    var path = d3.geoPath(proj, ctx);
    // arcos desde la sede (Guatemala)
    C.forEach(function (c, i) {
      if (i === 0 || arc[i] < .01) return;
      var ip = d3.geoInterpolate([HQ.lon, HQ.lat], [c.lon, c.lat]), pts = [], n = 48, e = arc[i];
      for (var s = 0; s <= n; s++) pts.push(ip(e * s / n));
      ctx.beginPath(); path({ type: 'LineString', coordinates: pts });
      ctx.strokeStyle = 'rgba(255,255,255,' + (.35 + .3 * e) + ')'; ctx.lineWidth = 1.2 * DPR;
      ctx.setLineDash([4 * DPR, 4 * DPR]); ctx.lineDashOffset = -time / 40; ctx.stroke(); ctx.setLineDash([]);
    });
    // puntos de oficina
    ctx.font = '600 ' + 12 * DPR + 'px Inter, system-ui, sans-serif';
    C.forEach(function (c, i) {
      if (lit[i] < .3 || !visible(c)) return;
      var xy = proj([c.lon, c.lat]), x = xy[0], y = xy[1];
      if (i === active) {
        var ph = (time % 1600) / 1600;
        ctx.beginPath(); ctx.arc(x, y, (6 + 22 * ph) * DPR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(232,56,73,' + (1 - ph) + ')'; ctx.lineWidth = 1.5 * DPR; ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(x, y, (i === active ? 5 : 3.5) * DPR, 0, Math.PI * 2);
      ctx.fillStyle = '#fff'; ctx.fill();
      ctx.lineWidth = 2 * DPR; ctx.strokeStyle = '#E83849'; ctx.stroke();
      if (i === active) {
        var label = c.city;
        ctx.globalAlpha = lit[i];
        ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle';
        ctx.fillText(label.toUpperCase(), x + 12 * DPR, y - 1 * DPR);
        ctx.globalAlpha = 1;
      }
    });
  }

  // ---- Bucle ----
  var running = false, last = 0;
  function loop(time) {
    if (!running) return;
    var dt = Math.min(64, time - (last || time)); last = time;
    update(progress(), time);
    var a = 1 - Math.exp(-dt / 140);
    cur.lon += (tgt.lon - cur.lon) * a; cur.lat += (tgt.lat - cur.lat) * a; cur.k += (tgt.k - cur.k) * a;
    for (var i = 0; i < N; i++) { lit[i] += (litT[i] - lit[i]) * a; arc[i] += (arcT[i] - arc[i]) * Math.min(1, a * 1.4); }
    var key = [cur.lon.toFixed(2), cur.lat.toFixed(2), cur.k.toFixed(3), active].concat(lit.map(function (v) { return v.toFixed(2); })).join('|');
    if (key !== lastKey) { drawBase(); lastKey = key; }
    drawTop(time);
    requestAnimationFrame(loop);
  }
  function start() { if (!running) { running = true; last = 0; requestAnimationFrame(loop); } }
  function stop() { running = false; }

  function staticFinal() {
    cur = { lon: REGION[0], lat: REGION[1], k: 2 };
    lit = lit.map(function () { return 1; }); arc = arc.map(function () { return 1; });
    setText(-1, 'outro'); drawBase(); drawTop(0);
  }

  (window.TPC_GLOBE ? Promise.resolve(window.TPC_GLOBE) : fetch('assets/data/globe.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }))
    .then(function (geo) {
      land = geo.land; borders = geo.borders;
      geo.tpc.features.forEach(function (f) { feats[String(f.id)] = f; });
      resize();
      sec.classList.add('ready');
      window.addEventListener('resize', function () { resize(); if (reduce) staticFinal(); });
      if (reduce) { staticFinal(); return; }
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }, { rootMargin: '200px 0px' }).observe(sec);
      } else start();
    })
    .catch(fail);
})();
