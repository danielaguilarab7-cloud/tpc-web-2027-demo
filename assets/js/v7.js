/* TPC 2027 · v7 · Pantalla de carga (1 vez por sesión), formularios cortos y barra fija en móvil. */
(function () {
  'use strict';
  var ld = document.getElementById('loader');
  if (ld) {
    var t0 = performance.now(), done = false;
    var hide = function () {
      if (done) return; done = true;
      var wait = Math.max(0, 900 - (performance.now() - t0));
      setTimeout(function () { ld.classList.add('out'); setTimeout(function () { ld.remove(); }, 600); }, wait);
      try { sessionStorage.setItem('tpcLoaded', '1'); } catch (e) {}
    };
    if (document.documentElement.classList.contains('seen')) ld.remove();
    else { if (document.readyState === 'complete') hide(); else window.addEventListener('load', hide); setTimeout(hide, 2500); }
  }

  document.querySelectorAll('form[data-lead]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = Array.prototype.filter.call(f.querySelectorAll('[required]'), function (i) { i.style.borderColor = ''; return !i.value.trim(); });
      if (bad.length) { bad.forEach(function (i) { i.style.borderColor = '#E83849'; }); bad[0].focus(); return; }
      var ok = f.querySelector('.qform__ok'); if (ok) ok.hidden = false;
    });
  });

  var bar = document.querySelector('.mbar'), hero = document.querySelector('.chero'), contact = document.getElementById('contacto');
  if (bar && hero && 'IntersectionObserver' in window) {
    var heroIn = true, contactIn = false;
    var set = function () { bar.classList.toggle('on', !heroIn && !contactIn); };
    new IntersectionObserver(function (es) { heroIn = es[0].isIntersecting; set(); }).observe(hero);
    if (contact) new IntersectionObserver(function (es) { contactIn = es[0].isIntersecting; set(); }).observe(contact);
  }
})();
