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

  // Servizi: anteprima che segue il cursore
  var services = document.getElementById('servizi');
  var float = services && services.querySelector('.float');
  if (services && float) {
    var items = float.querySelectorAll('[data-key]');
    var active = null;

    function show(key) {
      active = key;
      items.forEach(function (el) {
        var on = el.getAttribute('data-key') === key;
        el.classList.toggle('on', on);
        if (el.tagName === 'VIDEO') { if (on) play(el); else el.pause(); }
      });
      float.style.opacity = key ? '1' : '0';
    }

    services.querySelectorAll('.svc').forEach(function (row) {
      row.addEventListener('mouseenter', function () { show(row.getAttribute('data-media')); });
    });
    services.addEventListener('mouseleave', function () { show(null); });
    services.addEventListener('mousemove', function (e) {
      var r = services.getBoundingClientRect();
      var x = e.clientX - r.left + 24;
      var y = e.clientY - r.top - 140;
      float.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + (active ? -3 : 0) + 'deg)';
    });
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
