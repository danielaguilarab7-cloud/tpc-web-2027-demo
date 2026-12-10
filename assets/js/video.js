/* TPC 2027 · Video institucional: arranca con clic; si está sonando y el usuario baja, se minimiza en la esquina. */
(function () {
  'use strict';
  document.querySelectorAll('.vid').forEach(function (box) {
    var v = box.querySelector('video'), play = box.querySelector('.vid__play');
    var x = box.querySelector('.vid__x'), up = box.querySelector('.vid__up');
    var visible = true, closed = false;
    var sync = function () { box.classList.toggle('mini', !visible && !closed && !v.paused && !v.ended); };
    play.addEventListener('click', function () { box.classList.add('on'); closed = false; v.play(); });
    v.addEventListener('play', function () { box.classList.add('on'); closed = false; sync(); });
    v.addEventListener('pause', sync); v.addEventListener('ended', sync);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      es.forEach(function (e) { visible = e.intersectionRatio > .35; sync(); });
    }, { threshold: [0, .35, 1] }).observe(box);
    x.addEventListener('click', function () { closed = true; v.pause(); sync(); });
    up.addEventListener('click', function () { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  });
})();


/* Portada regional: de fondo la toma aérea (arranca al irse la pantalla de carga, una vez, queda en el último cuadro).
   A la derecha el institucional en silencio; con "Activar sonido" vuelve al inicio con audio y, si está sonando y el usuario baja, se minimiza. */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bg = document.querySelector('.hero__bgvid');
  if (bg) {
    var started = false, doc = document.documentElement;
    var go = function () { if (started) return; started = true; bg.classList.add('on');
      if (reduce) { bg.addEventListener('loadedmetadata', function () { bg.currentTime = bg.duration - .05; }); bg.preload = 'auto'; return; }
      bg.play().catch(function () {}); };
    if (doc.classList.contains('hero-go')) go();
    else { new MutationObserver(function (m, o) { if (doc.classList.contains('hero-go')) { o.disconnect(); go(); } }).observe(doc, { attributes: true, attributeFilter: ['class'] });
      setTimeout(go, 6000); }
  }
  var box = document.querySelector('.hvid'); if (!box) return;
  var inst = box.querySelector('.hvid__inst'), snd = box.querySelector('.hvid__snd');
  var x = box.querySelector('.vid__x'), up = box.querySelector('.vid__up');
  var visible = true, closed = false;
  var on = function (e) { if (e) e.stopPropagation(); if (box.classList.contains('snd')) return;
    box.classList.add('snd'); closed = false;
    inst.muted = false; inst.currentTime = 0; inst.controls = true; inst.play();
  };
  snd.addEventListener('click', on);
  box.querySelector('.vid__frame').addEventListener('click', function (e) { if (e.target.closest('.vid__x, .vid__up')) return; on(e); });
  var sync = function () { box.classList.toggle('mini', !visible && !closed && box.classList.contains('snd') && !inst.paused && !inst.ended); };
  inst.addEventListener('play', function () { if (box.classList.contains('snd')) closed = false; sync(); });
  inst.addEventListener('pause', sync); inst.addEventListener('ended', sync);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      visible = e.intersectionRatio > .35;
      // en silencio: corre mientras se ve y se pausa fuera de pantalla
      if (!box.classList.contains('snd') && !reduce) { if (visible) inst.play().catch(function () {}); else inst.pause(); }
      sync();
    });
  }, { threshold: [0, .35, 1] }).observe(box);
  x.addEventListener('click', function () { closed = true; inst.pause(); sync(); });
  up.addEventListener('click', function () { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
})();
