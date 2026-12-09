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

  // Kappa Authentic: la foto orizzontale scorre dal viso alle scarpe mentre la sezione passa sullo schermo
  document.querySelectorAll('.pan').forEach(function (box) {
    var img = box.querySelector('.pan-img');
    if (!img) return;
    if (reduced) { img.style.setProperty('--py', '-18%'); return; }
    var cur = 0, target = 0, running = false, visible = false;
    function measure() {
      var r = box.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var p = (vh - r.top) / (vh + r.height);
      p = Math.max(0, Math.min(1, p));
      var excess = Math.max(0, img.offsetHeight * 1.04 - box.clientHeight);
      target = -excess * p;
    }
    function frame() {
      measure();
      cur += (target - cur) * 0.12;
      img.style.setProperty('--py', cur.toFixed(1) + 'px');
      if (visible || Math.abs(target - cur) > 0.5) { requestAnimationFrame(frame); } else { running = false; }
    }
    function start() { if (!running) { running = true; requestAnimationFrame(frame); } }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) start(); }).observe(box);
    } else { visible = true; start(); }
    window.addEventListener('resize', start);
    box.addEventListener('mouseenter', function () { img.style.setProperty('--ps', '1.09'); });
    box.addEventListener('mouseleave', function () { img.style.setProperty('--ps', '1.04'); });
    img.addEventListener('load', start);
  });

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
