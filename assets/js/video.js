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
  var hero = document.querySelector('.hero--scrub');
  var desk = window.matchMedia && matchMedia('(min-width: 901px)').matches;
  if (bg && hero && desk && !reduce) {
    // Recorrido con el scroll: el dron avanza según cuánto se baja; los textos y el video aparecen por etapas.
    document.documentElement.classList.add('scrub-on');
    bg.preload = 'auto'; bg.pause();
    var cur = 0, want = 0, p = 0, raf = 0;
    var stages = [[.06, 'st1'], [.16, 'st2'], [.28, 'st3'], [.40, 'st4']];
    var measure = function () {
      var r = hero.getBoundingClientRect(), span = hero.offsetHeight - innerHeight;
      p = Math.min(1, Math.max(0, -r.top / (span || 1)));
      hero.style.setProperty('--p', p.toFixed(3));
      stages.forEach(function (st) { hero.classList.toggle(st[1], p >= st[0]); });
      if (bg.duration) want = Math.min(1, p / .8) * (bg.duration - .05);
    };
    var tick = function () {
      raf = 0;
      cur += (want - cur) * .18;
      if (Math.abs(want - cur) < .01) cur = want;
      if (!bg.seeking && bg.readyState >= 1 && Math.abs(bg.currentTime - cur) > .015) bg.currentTime = cur;
      if (cur !== want) raf = requestAnimationFrame(tick);
    };
    var onScroll = function () { measure(); if (!raf) raf = requestAnimationFrame(tick); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    bg.addEventListener('loadedmetadata', onScroll);
    onScroll();
  } else if (bg) {
    // Celular o "reducir movimiento": la toma corre sola una vez al irse la pantalla de carga.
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
