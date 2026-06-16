// Focus Fuel — light progressive enhancement

// 1. Reveal-on-scroll
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !els.length) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

// 2. Graceful screenshot fallback:
// each .phone .screen has a real <img data-src> + a placeholder.
// If the image loads, reveal it; if it errors/missing, keep placeholder.
(function () {
  var imgs = document.querySelectorAll('.phone .screen img[data-src]');
  imgs.forEach(function (img) {
    var src = img.getAttribute('data-src');
    var probe = new Image();
    probe.onload = function () {
      img.src = src;
      img.style.display = 'block';
      var ph = img.parentElement.querySelector('.placeholder');
      if (ph) ph.style.display = 'none';
    };
    probe.onerror = function () { /* keep placeholder */ };
    probe.src = src;
  });
})();

// 3. Footer year
(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
