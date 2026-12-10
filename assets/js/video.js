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


/* Portada regional: toma aérea (8 s) → video institucional en silencio. Con "Activar sonido" vuelve al inicio con audio;
   si está sonando y el usuario baja, se minimiza en la esquina como el reproductor de abajo. */
(function () {
  'use strict';
  var box = document.querySelector('.hvid'); if (!box) return;
  var dron = box.querySelector('.hvid__dron'), inst = box.querySelector('.hvid__inst'), snd = box.querySelector('.hvid__snd');
  var x = box.querySelector('.vid__x'), up = box.querySelector('.vid__up');
  var visible = true, closed = false;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var toInst = function () {
    if (box.classList.contains('inst')) return;
    box.classList.add('inst'); inst.preload = 'auto';
    if (!reduce) inst.play().catch(function () {});
  };
  dron.addEventListener('ended', toInst);
  dron.addEventListener('error', toInst);
  if (reduce) { dron.pause(); setTimeout(toInst, 0); }
  // por si el navegador bloquea el autoplay: pasar al institucional igual
  setTimeout(function () { if (dron.paused && dron.currentTime === 0) toInst(); }, 2500);
  var on = function (e) { if (e) e.stopPropagation(); if (box.classList.contains('snd')) return;
    toInst(); dron.pause(); box.classList.add('snd'); closed = false;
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
      // en silencio: se pausa fuera de pantalla y sigue al volver
      if (!box.classList.contains('snd') && box.classList.contains('inst')) { if (visible) inst.play().catch(function () {}); else inst.pause(); }
      sync();
    });
  }, { threshold: [0, .35, 1] }).observe(box);
  x.addEventListener('click', function () { closed = true; inst.pause(); sync(); });
  up.addEventListener('click', function () { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
})();
