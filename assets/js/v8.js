/* TPC 2027 · v8 · Capa de animaciones PRO (JS clásico, sin librerías: funciona abriendo el archivo con doble clic).
   Sirve para la página regional y para la de Guatemala. No toca la estructura: solo marca elementos y añade clases.
   Con "reducir movimiento" activado en el sistema no hace nada. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  var doc = document.documentElement;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  doc.classList.add('js8');
  var HERO = '.chero, .hero';
  var heroGo = false, goQueue = [];
  var safety = setTimeout(function () { doc.classList.add('hero-go'); heroGo = true; goQueue.forEach(function (f) { f(); }); }, 5000);
  function whenGo(fn) { if (heroGo) fn(); else goQueue.push(fn); }

  /* ---------- Barra de avance ---------- */
  var prog = document.createElement('div'); prog.className = 'prog8'; document.body.appendChild(prog);

  /* ---------- Titulares por palabras ---------- */
  function splitWords(el, base) {
    var txt = el.textContent.replace(/\s+/g, ' ').trim(), n = 0;
    el.setAttribute('aria-label', txt);
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'), i = document.createElement('span');
            w.className = 'w8'; w.setAttribute('aria-hidden', 'true');
            i.className = 'w8i'; i.textContent = t; i.style.setProperty('--d', (base + n * 0.075).toFixed(3) + 's');
            w.appendChild(i); frag.appendChild(w); n++;
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1) { walk(c); }
      });
    })(el);
  }
  var h1 = $('.sell h1, .hero h1');
  if (h1) splitWords(h1, 0.35);
  var h2s = $$('main h2').filter(function (h) { return !h.closest(HERO); });
  h2s.forEach(function (h) { splitWords(h, 0.05); });

  /* ---------- Marcado de elementos que aparecen al bajar ---------- */
  var groups = [
    ['.kpis__nums > div', 'up'], ['.proof > div', 'up'], ['.sec-head p', 'up'], ['.band .lead, .services-head .lead', 'up'], ['.eyebrow', 'up'],
    ['.next-steps li', 'left'], ['.form .field, .form > .full', 'up'], ['.chips .chip', 'pop'], ['.sim__chips .chip', 'pop'],
    ['.local__facts span', 'pop'], ['.law__chips em', 'pop'], ['.values span', 'pop'], ['.countries-strip li', 'pop'], ['.countries-strip p', 'left'],
    ['.xsell__in > p', 'up'], ['.xsell__flags a', 'pop'], ['.gbp__head, .gbp__row, .gbp > .btn', 'up'],
    ['.sim', 'zoom'], ['.sim__pick > *', 'up'], ['.region__note', 'up'], ['.logos', 'up'], ['.logos-ctrl', 'up'], ['.faq details', 'up'], ['.quote', 'zoom'],
    ['.footer__top > div', 'up'], ['.footer__bottom', 'up']
  ];
  var aIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; aIO.unobserve(el); el.classList.add('in8');
      var i = +(el.style.getPropertyValue('--i') || 0);
      setTimeout(function () { el.classList.remove('a8', 'in8'); }, 1500 + i * 85); // al terminar, queda con su estilo normal
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  groups.forEach(function (g) {
    var seen = new Map();
    $$(g[0]).forEach(function (el) {
      if (el.classList.contains('a8') || el.classList.contains('reveal') || el.closest(HERO)) return;
      var p = el.parentNode, k = seen.get(p) || 0; seen.set(p, k + 1);
      el.classList.add('a8'); el.setAttribute('data-a8', g[1]); el.style.setProperty('--i', Math.min(k, 7));
      aIO.observe(el);
    });
  });
  // Titulares: entran cuando se ven y se quedan
  var hIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in8'); hIO.unobserve(e.target); } });
  }, { threshold: .4, rootMargin: '0px 0px -8% 0px' });
  h2s.forEach(function (h) { hIO.observe(h); });
  // Bloque "sin TPC / con TPC" (Guatemala)
  var vs = $('.vs');
  if (vs) {
    $$('.vs__col p', vs).forEach(function (p, idx) {
      var t = document.createElement('span'); t.className = 't8';
      Array.prototype.slice.call(p.childNodes).forEach(function (c) { if (c.nodeType === 3 || c.tagName !== 'svg') t.appendChild(c); });
      p.appendChild(t);
      p.style.setProperty('--i', idx % 4); t.style.setProperty('--i', idx % 4);
    });
    new IntersectionObserver(function (es, o) { es.forEach(function (e) { if (e.isIntersecting) { vs.classList.add('in8'); o.disconnect(); } }); }, { threshold: .3 }).observe(vs);
  }

  /* ---------- Reveal existente: escalonado y limpieza ---------- */
  ['.intent', '.promise', '.steps3', '.pains', '.svc-feature', '.svc-more', '.region__list', '.steps'].forEach(function (sel) {
    var box = $(sel); if (!box) return;
    $$('.reveal', box).forEach(function (el, i) { el.style.transitionDelay = (i * 80) + 'ms'; el.dataset.dly = i * 80; });
  });
  var rIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; rIO.unobserve(el);
      setTimeout(function () { el.style.transitionDelay = ''; el.classList.add('done8'); }, 1500 + (+el.dataset.dly || 0));
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(function (el) { rIO.observe(el); });
  // Íconos que se dibujan
  $$('.sell__ticks svg path, .vs__col--yes svg path, .intent__icon svg *, .gbp__row svg *, .pain svg *, .svc-more svg *, .hero__tag svg *').forEach(function (n) { n.setAttribute('pathLength', '1'); });
  var gbp = $('.gbp');
  if (gbp) $$('.gbp__row', gbp).forEach(function (r, i) {
    r.style.setProperty('--i', i);
    new IntersectionObserver(function (es, o) { es.forEach(function (e) { if (e.isIntersecting) { setTimeout(function () { r.classList.add('in8'); }, 350 + i * 180); o.disconnect(); } }); }, { threshold: .5 }).observe(r);
  });

  /* ---------- Contadores propios ----------
     Los números con data-count se reemplazan por una copia: el contador original queda contando en un nodo
     desconectado y estos arrancan cuando se ven (los de la portada, cuando termina la carga). */
  $$('[data-count]').forEach(function (b) {
    var c = b.cloneNode(true); c.removeAttribute('data-count'); c.removeAttribute('data-prefix'); c.dataset.raw = b.textContent;
    b.parentNode.replaceChild(c, b);
  });
  var fmt = function (n, commas) { return commas ? n.toLocaleString('en-US') : String(n); };
  function count(el) {
    var m = el.dataset.raw.match(/^(\D*)(\d[\d.,]*)(.*)$/); if (!m) return;
    var to = parseFloat(m[2].replace(/,/g, '')), commas = m[2].indexOf(',') > -1, t0 = null;
    (function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / 1500), v = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      el.textContent = m[1] + fmt(Math.round(to * v), commas) + m[3];
      if (p < 1) requestAnimationFrame(step); else el.classList.add('pop8');
    })(performance.now());
  }
  var cIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; cIO.unobserve(el);
      if (el.closest(HERO)) whenGo(function () { count(el); }); else count(el);
    });
  }, { threshold: .6 });
  $$('.kpis__nums b, .promise b, .local__facts b, .hero__proof b, .proof b').forEach(function (b) {
    var t = b.querySelector('em') || b;
    if (!t.dataset.raw) { if (/^\D*\d/.test(t.textContent)) t.dataset.raw = t.textContent; else return; }
    t.textContent = t.dataset.raw.replace(/\d[\d.,]*/, '0');
    cIO.observe(t);
  });

  /* ---------- Portada ---------- */
  var chero = $(HERO);
  if (chero) {
    var spot = document.createElement('div'); spot.className = 'spot8';
    var dots = document.createElement('div'); dots.className = 'dots8';
    var colors = ['#E83849', '#ffffff', '#ff8a96'];
    for (var i = 0; i < 16; i++) {
      var d = document.createElement('i');
      d.style.cssText = '--x:' + (Math.random() * 100).toFixed(1) + '%;--s:' + (3 + Math.random() * 6).toFixed(1) + 'px;--t:' + (9 + Math.random() * 11).toFixed(1) + 's;--dl:-' + (Math.random() * 16).toFixed(1) + 's;--dx:' + (Math.random() * 90 - 45).toFixed(0) + 'px;--c:' + colors[i % 3];
      dots.appendChild(d);
    }
    var bg = $('.chero__bg', chero);
    if (chero.classList.contains('chero')) {
      var ns = 'http://www.w3.org/2000/svg', arc = document.createElementNS(ns, 'svg');
      arc.setAttribute('class', 'arc8'); arc.setAttribute('viewBox', '0 0 1200 400'); arc.setAttribute('preserveAspectRatio', 'none'); arc.setAttribute('aria-hidden', 'true');
      ['M-40 380 C 260 40, 760 -40, 1240 300', 'M-40 400 C 300 120, 800 40, 1240 200'].forEach(function (dd) {
        var p = document.createElementNS(ns, 'path'); p.setAttribute('d', dd); p.setAttribute('pathLength', '1'); arc.appendChild(p);
      });
      var sc = document.createElement('div'); sc.className = 'scroll8'; sc.setAttribute('aria-hidden', 'true');
      [spot, arc, dots].forEach(function (n) { chero.insertBefore(n, bg ? bg.nextSibling : chero.firstChild); });
      chero.appendChild(sc);
    } else {
      chero.insertBefore(dots, chero.firstChild); chero.insertBefore(spot, chero.firstChild);
    }
    if (fine) chero.addEventListener('pointermove', function (e) {
      var r = chero.getBoundingClientRect();
      chero.style.setProperty('--mx', (e.clientX - r.left) + 'px'); chero.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
    // Foto de la portada regional: inclinación 3D con el mouse
    var media = $('.hero__media', chero);
    if (media && fine) {
      chero.addEventListener('pointermove', function (e) {
        var r = chero.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        media.classList.add('tilt8'); media.style.setProperty('--ry', (px * 9).toFixed(2) + 'deg'); media.style.setProperty('--rx', (-py * 7).toFixed(2) + 'deg');
      }, { passive: true });
      chero.addEventListener('pointerleave', function () { media.style.setProperty('--ry', '0deg'); media.style.setProperty('--rx', '0deg'); });
    }
  }
  // Arranque de la portada cuando se va la pantalla de carga
  function start() {
    clearTimeout(safety);
    doc.classList.add('hero-go'); heroGo = true;
    if (h1) h1.classList.add('in8');
    goQueue.forEach(function (f) { setTimeout(f, 1500); }); goQueue = [];
  }
  var ld = document.getElementById('loader');
  if (!ld || doc.classList.contains('seen')) { requestAnimationFrame(start); }
  else {
    var fired = false, go = function () { if (fired) return; fired = true; setTimeout(start, 120); };
    new MutationObserver(function () { if (ld.classList.contains('out') || !document.body.contains(ld)) go(); }).observe(ld, { attributes: true, attributeFilter: ['class'] });
    setTimeout(go, 3600);
  }

  /* ---------- Scroll: barra, encabezado inteligente, velocidad de logos ---------- */
  var header = $('.site-header'), lastY = window.scrollY, tick = false, vel = 0;
  var track = $('.logos__track'), anim = null;
  var scrollCue = function () { var sc = $('.scroll8'); if (sc) sc.style.opacity = window.scrollY > 80 ? 0 : ''; };
  var frame = function () {
    tick = false;
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    var dy = y - lastY;
    if (header) {
      var openMenu = header.classList.contains('open') || ($('#countryMenu') && !$('#countryMenu').hidden);
      if (y < 240 || dy < -6 || openMenu) header.classList.remove('hide8'); else if (dy > 6) header.classList.add('hide8');
    }
    vel = vel * .8 + Math.abs(dy) * .2; lastY = y;
    if (track) {
      if (!anim && track.getAnimations) anim = track.getAnimations()[0];
      if (anim) anim.playbackRate = 1 + Math.min(7, vel * .35);
    }
    if (vel > .05) requestAnimationFrame(frame); else { vel = 0; if (anim) anim.playbackRate = 1; }
    scrollCue();
  };
  var onScroll = function () { if (!tick) { tick = true; requestAnimationFrame(frame); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();

  /* ---------- Menú: sección activa ---------- */
  var links = $$('#navLinks a[href^="#"]');
  if (links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('on8'); });
        var a = map[e.target.id]; if (a) a.classList.add('on8');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- Simulador: los números rebotan al cambiar ---------- */
  ['simProv', 'simSs', 'simRep', 'simNote'].forEach(function (id) {
    var n = document.getElementById(id); if (!n) return;
    var cls = id === 'simNote' ? 'fade8' : 'bump8';
    new MutationObserver(function () { n.classList.remove(cls); void n.offsetWidth; n.classList.add(cls); }).observe(n, { childList: true, characterData: true, subtree: true });
  });

  /* ---------- Preguntas frecuentes: acordeón suave ---------- */
  $$('.faq details').forEach(function (d) {
    var s = d.querySelector('summary'), p = d.querySelector('p'); if (!s || !p || !p.animate) return;
    var a = null;
    s.addEventListener('click', function (e) {
      e.preventDefault();
      if (a) a.cancel();
      var pb = getComputedStyle(p).paddingBottom;
      if (!d.open) {
        d.open = true;
        var h = p.offsetHeight;
        a = p.animate([{ height: '0px', paddingBottom: '0px', opacity: 0 }, { height: h + 'px', paddingBottom: pb, opacity: 1 }], { duration: 440, easing: 'cubic-bezier(.2,.8,.2,1)' });
        a.onfinish = a.oncancel = function () { a = null; };
      } else {
        var h2 = p.offsetHeight;
        a = p.animate([{ height: h2 + 'px', paddingBottom: pb, opacity: 1 }, { height: '0px', paddingBottom: '0px', opacity: 0 }], { duration: 320, easing: 'cubic-bezier(.4,0,.2,1)' });
        a.onfinish = function () { d.open = false; a = null; };
        a.oncancel = function () { a = null; };
      }
    });
  });

  /* ---------- Solo con mouse: botones magnéticos, tarjetas 3D, globo ---------- */
  if (fine) {
    $$('.btn').forEach(function (b) {
      if (b.closest('.mbar')) return;
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--mx', Math.max(-9, Math.min(9, (e.clientX - r.left - r.width / 2) * .22)).toFixed(1) + 'px');
        b.style.setProperty('--my', Math.max(-7, Math.min(7, (e.clientY - r.top - r.height / 2) * .3)).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
    });
    $$('.intent__card, .ccard, .svc-card').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        if (!c.classList.contains('done8')) return;
        var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        c.classList.add('tilt8');
        c.style.setProperty('--ry', ((px - .5) * 10).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - py) * 8).toFixed(2) + 'deg');
        c.style.setProperty('--gx', (px * 100).toFixed(1) + '%'); c.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      });
      c.addEventListener('pointerleave', function () { c.classList.remove('tilt8'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });
    var gl = $('.globe'), gst = gl && $('.globe__stage', gl);
    if (gst) {
      gl.addEventListener('pointermove', function (e) {
        var r = gl.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        gst.style.setProperty('--gy8', (px * 7).toFixed(2) + 'deg'); gst.style.setProperty('--gx8', (-py * 5).toFixed(2) + 'deg');
      }, { passive: true });
      gl.addEventListener('pointerleave', function () { gst.style.setProperty('--gy8', '0deg'); gst.style.setProperty('--gx8', '0deg'); });
    }
  }

  /* ---------- Clic en botones: ondas ---------- */
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('.btn'); if (!b) return;
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2, rip = document.createElement('span');
    rip.className = 'rip8'; rip.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
    b.appendChild(rip); setTimeout(function () { rip.remove(); }, 750);
  });

  /* ---------- Formularios: sacudida si falta algo y confeti al enviar ---------- */
  function confetti(x, y) {
    var cols = ['#E83849', '#ff8a96', '#ffffff', '#0F0F0F', '#FFD166'];
    for (var i = 0; i < 46; i++) {
      var c = document.createElement('i'); c.className = 'conf8';
      c.style.background = cols[i % cols.length]; c.style.left = x + 'px'; c.style.top = y + 'px';
      document.body.appendChild(c);
      var ang = Math.random() * Math.PI * 2, sp = 6 + Math.random() * 9, vx = Math.cos(ang) * sp, vy = Math.sin(ang) * sp - 7, rot = Math.random() * 360, vr = (Math.random() - .5) * 24;
      (function (el, vx, vy, rot, vr) {
        var px = 0, py = 0, life = 0;
        (function fall() {
          life++; vy += .38; vx *= .985; px += vx; py += vy; rot += vr;
          el.style.transform = 'translate(' + px + 'px,' + py + 'px) rotate(' + rot + 'deg)'; el.style.opacity = String(Math.max(0, 1 - life / 90));
          if (life < 90) requestAnimationFrame(fall); else el.remove();
        })();
      })(c, vx, vy, rot, vr);
    }
  }
  $$('form').forEach(function (f) {
    f.addEventListener('submit', function () {
      setTimeout(function () {
        var bad = $$('[required]', f).filter(function (i) { return i.style.borderColor; });
        bad.forEach(function (i) { i.classList.remove('shake8'); void i.offsetWidth; i.classList.add('shake8'); setTimeout(function () { i.classList.remove('shake8'); }, 600); });
        var ok = f.querySelector('.qform__ok, .form__ok');
        if (ok && !ok.hidden && !bad.length) {
          var btn = f.querySelector('button[type="submit"]'), r = (btn || f).getBoundingClientRect();
          confetti(r.left + r.width / 2, r.top + r.height / 2);
        }
      }, 0);
    });
  });
})();
