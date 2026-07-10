// ---------- mobile nav ----------
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // highlight current page in nav
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === here) a.classList.add('active');
  });

  // ---------- generative tesserae mosaic tiles ----------
  var palette = ['var(--blue)', 'var(--gold)', 'var(--terracotta)', 'var(--olive)', 'var(--gold-light)', 'var(--blue-dark)'];

  function fillMosaic(el, opts) {
    if (!el) return;
    var count = opts.count;
    var weightMain = opts.weightMain || 0.55;
    var mainColor = opts.mainColor || 'var(--blue)';
    var accentColors = opts.accentColors || palette;
    var animate = opts.animate !== false;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var d = document.createElement('span');
      var color = Math.random() < weightMain
        ? mainColor
        : accentColors[Math.floor(Math.random() * accentColors.length)];
      d.style.background = color;
      if (animate) {
        d.classList.add('t');
        d.style.animationDelay = (Math.random() * 0.6) + 's';
      }
      frag.appendChild(d);
    }
    el.innerHTML = '';
    el.appendChild(frag);
  }

  document.querySelectorAll('[data-mosaic="hero"]').forEach(function (el) {
    fillMosaic(el, { count: 64, weightMain: 0.45, mainColor: 'var(--blue)' });
  });
});
