(function () {
  'use strict';
  var doc = document.documentElement;

  // Menú móvil
  var header = document.querySelector('.site-header');
  var burger = document.getElementById('burger');
  if (burger) burger.addEventListener('click', function () {
    var open = header.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('#navLinks a').forEach(function (a) {
    a.addEventListener('click', function () { header.classList.remove('open'); if (burger) burger.setAttribute('aria-expanded', 'false'); });
  });

  // Selector de país
  var cBtn = document.getElementById('countryBtn');
  var cMenu = document.getElementById('countryMenu');
  if (cBtn && cMenu) {
    cBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      cMenu.hidden = !cMenu.hidden;
      cBtn.setAttribute('aria-expanded', cMenu.hidden ? 'false' : 'true');
    });
    document.addEventListener('click', function (e) { if (!cMenu.contains(e.target)) { cMenu.hidden = true; cBtn.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { cMenu.hidden = true; cBtn.setAttribute('aria-expanded', 'false'); } });
  }

  // Simulador regional
  var dataEl = document.getElementById('simData');
  var chips = document.getElementById('simChips');
  if (dataEl && chips) {
    var data = JSON.parse(dataEl.textContent);
    var preset = ['GT', 'SV', 'CR'];
    data.forEach(function (c) {
      var l = document.createElement('label'); l.className = 'chip';
      l.innerHTML = '<input type="checkbox" value="' + c.iso + '"' + (preset.indexOf(c.iso) > -1 ? ' checked' : '') + '><span>' + c.name + '</span>';
      chips.appendChild(l);
    });
    var upd = function () {
      var sel = data.filter(function (c) { return chips.querySelector('input[value="' + c.iso + '"]').checked; });
      var n = sel.length;
      document.getElementById('simProv').textContent = n;
      document.getElementById('simSs').textContent = n;
      document.getElementById('simRep').textContent = n;
      document.getElementById('simBodies').innerHTML = sel.map(function (c) { return '<em>' + c.ss + '</em>'; }).join('');
      document.getElementById('simNote').textContent = n === 0 ? 'Marque al menos un país.' :
        'Cumplimiento local resuelto en ' + n + (n === 1 ? ' país.' : ' países.');
    };
    chips.addEventListener('change', upd); upd();
  }

  // Carrusel de clientes: pausa
  var logos = document.getElementById('logos');
  var lBtn = document.getElementById('logosBtn');
  if (logos && lBtn) lBtn.addEventListener('click', function () {
    var p = logos.classList.toggle('paused');
    lBtn.textContent = p ? 'Reanudar' : 'Pausar';
    lBtn.setAttribute('aria-pressed', p ? 'true' : 'false');
  });

  // Formulario (demo: no envía si no hay endpoint)
  var form = document.getElementById('leadForm');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Array.prototype.filter.call(form.querySelectorAll('[required]'), function (i) { return !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); });
    form.querySelectorAll('[required]').forEach(function (i) { i.style.borderColor = ''; });
    if (bad.length) { bad.forEach(function (i) { i.style.borderColor = '#E83849'; }); bad[0].focus(); return; }
    var ok = document.getElementById('formOk');
    if (ok) ok.hidden = false;
  });

  // Apariciones al bajar (contenido visible si no hay soporte)
  if ('IntersectionObserver' in window) {
    doc.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  }
})();

/* ---------- v5 · Movimiento estilo Apple ---------- */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Frase: separar en palabras
  var st = document.querySelector('[data-words]');
  var words = [];
  if (st) {
    var walk = function (node, into) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
            var s = document.createElement('span'); s.className = 'w'; s.textContent = t; frag.appendChild(s); words.push(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) { walk(n); }
      });
    };
    walk(st);
    if (reduce) words.forEach(function (w) { w.classList.add('on'); });
  }

  // Contadores
  var counters = document.querySelectorAll('[data-count]');
  var fmt = function (n) { return n.toLocaleString('en-US'); };
  if ('IntersectionObserver' in window && !reduce) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        var el = e.target, to = +el.dataset.count, pre = el.dataset.prefix || '', t0 = null;
        var step = function (ts) {
          if (!t0) t0 = ts;
          var p = Math.min(1, (ts - t0) / 1600), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = pre + fmt(Math.round(to * eased));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: .6 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  var header = document.querySelector('.site-header');
  var heroCopy = document.querySelector('.hero__copy');
  var heroImg = document.querySelector('.hero__photo img');
  var hero = document.querySelector('.hero');
  var zooms = document.querySelectorAll('[data-zoom]');
  var statement = document.querySelector('.statement');
  var ticking = false;

  var frame = function () {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    if (header) header.classList.toggle('scrolled', y > 40);
    if (reduce) return;

    // Portada: el texto sube y se desvanece, la foto hace zoom suave
    if (hero && heroCopy && !document.documentElement.classList.contains('scrub-on')) {
      var h = hero.offsetHeight, p = Math.min(1, Math.max(0, y / h));
      heroCopy.style.transform = 'translateY(' + (p * -60) + 'px)';
      heroCopy.style.opacity = String(1 - p * 1.1);
      if (heroImg) heroImg.style.setProperty('--hz', String(1 + p * .12));
    }

    // Imágenes: llegan con zoom y se asientan
    zooms.forEach(function (z) {
      var r = z.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var q = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      z.style.setProperty('--z', String(1.18 - q * .18));
    });

    // Frase: se ilumina palabra por palabra
    if (statement && words.length) {
      var sr = statement.getBoundingClientRect();
      var prog = Math.min(1, Math.max(0, -sr.top / (statement.offsetHeight - vh)));
      var lit = Math.round(prog * 1.15 * words.length);
      words.forEach(function (w, i) { w.classList.toggle('on', i < lit); });
    }
  };
  var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();
})();

/* ---------- v6 · Parallax de la foto del país ---------- */
(function () {
  'use strict';
  var bg = document.querySelector('[data-parallax]');
  if (!bg || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var ticking = false;
  var frame = function () {
    ticking = false;
    var y = window.scrollY, h = bg.parentNode.offsetHeight;
    if (y > h) return;
    bg.style.transform = 'translateY(' + (y * 0.28) + 'px)';
  };
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
})();
