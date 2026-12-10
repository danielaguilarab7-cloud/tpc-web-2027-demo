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
