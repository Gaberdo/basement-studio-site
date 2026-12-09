// Basement Studio — interazioni
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Avvio sicuro dei video in autoplay (iOS / Safari)
  function play(v) {
    if (!v) return;
    v.muted = true;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  document.querySelectorAll('video[autoplay]').forEach(play);

  // Reveal on scroll
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // AI Lab: tab che cambiano il formato mostrato
  var tabs = document.querySelectorAll('.tab');
  var panels = document.querySelectorAll('.viewer > .panel');
  var caption = document.getElementById('caption');
  var counter = document.getElementById('counter');
  var captions = ['Still — on-model', 'Detail — e-commerce', 'Motion — loop 9:16', 'AI — virtual try-on'];

  function select(i) {
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', String(i === j)); });
    panels.forEach(function (p, j) {
      p.classList.toggle('on', i === j);
      if (p.tagName === 'VIDEO') { if (i === j) play(p); else p.pause(); }
    });
    if (caption) caption.textContent = captions[i];
    if (counter) counter.textContent = '0' + (i + 1) + ' / 04';
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () { select(Number(t.getAttribute('data-i'))); });
  });
})();
