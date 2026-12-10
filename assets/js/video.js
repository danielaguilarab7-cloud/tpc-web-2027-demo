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

/* Toma aérea de la sede: arranca al entrar en pantalla, una sola vez; al final aparece el mensaje. */
(function () {
  'use strict';
  var box = document.querySelector('.dron'); if (!box) return;
  var v = box.querySelector('.dron__vid'), again = box.querySelector('.dron__again');
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { box.classList.add('fin'); return; }
  var started = false;
  var fin = function () { box.classList.add('fin'); };
  v.addEventListener('timeupdate', function () { if (v.duration && v.currentTime > v.duration - 2.2) fin(); });
  v.addEventListener('ended', fin);
  var go = function () { started = true; v.play().catch(fin); };
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting && e.intersectionRatio > .45) { if (!started) go(); else if (!v.ended && v.paused && !box.classList.contains('fin')) v.play(); }
      else if (!v.paused) v.pause();
    });
  }, { threshold: [0, .45, 1] }).observe(box); else go();
  again.addEventListener('click', function () { box.classList.remove('fin'); v.currentTime = 0; v.play(); });
})();
