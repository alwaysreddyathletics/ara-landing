// Always Reddy Athletics — shared site script
(function () {
  var btn = document.querySelector('.menu-btn');
  var links = document.querySelector('.nav-links');
  if (btn && links) {
    btn.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // One moment of motion: the example retest numbers count up once on load.
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cells = document.querySelectorAll('[data-from][data-to]');
  if (!cells.length) return;
  function fmt(v, kind) {
    if (kind === 'time') {
      var s = Math.round(v), m = Math.floor(s / 60), r = s % 60;
      return m + ':' + (r < 10 ? '0' : '') + r;
    }
    if (kind === 'ftin') {
      var i = Math.round(v);
      return Math.floor(i / 12) + '′' + (i % 12) + '″';
    }
    if (kind === 'sec') return Math.round(v) + 's';
    return String(Math.round(v));
  }
  cells.forEach(function (c) {
    var to = parseFloat(c.dataset.to);
    if (reduce) { c.textContent = fmt(to, c.dataset.kind); return; }
    c.textContent = fmt(parseFloat(c.dataset.from), c.dataset.kind);
  });
  if (reduce) return;
  setTimeout(function () {
    var start = null, dur = 1400;
    function tick(t) {
      if (!start) start = t;
      var p = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - p, 3);
      cells.forEach(function (c) {
        var a = parseFloat(c.dataset.from), b = parseFloat(c.dataset.to);
        c.textContent = fmt(a + (b - a) * e, c.dataset.kind);
      });
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, 700);
})();
