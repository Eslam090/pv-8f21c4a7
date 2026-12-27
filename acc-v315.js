/* acc-v315: mint-era green leftovers on the cream / rose theme.
   The diet macro bars, the diet conic ring and the progress chart are painted
   #7FD8A6 (mint) inline by the page scripts, and mint-era headings still use
   #17352a ink. This rewrites those to the account's accent colour.
   Presentation only; no data is touched. */
(function () {
  var c = document.documentElement.classList;
  var female = c.contains('gender-female') || window.TRAINEE_GENDER === 'female';
  var ACC = female ? '#8E3A55' : '#7a4d00';
  var INK = female ? '#2A2124' : '#14263f';
  var RX = /#7fd8a6|rgb\(\s*127\s*,\s*216\s*,\s*166\s*\)/i;
  var RXG = /#7fd8a6|rgb\(\s*127\s*,\s*216\s*,\s*166\s*\)/gi;
  var GREENINK = 'rgb(23, 53, 42)';
  function has(s) { return typeof s === 'string' && RX.test(s); }
  function sub(s) { return s.replace(RXG, ACC); }

  function bars() {
    document.querySelectorAll('.dsum-bar i').forEach(function (el) {
      el.style.setProperty('background', ACC, 'important');
    });
    document.querySelectorAll('[style*="conic-gradient"]').forEach(function (el) {
      var s = el.getAttribute('style') || '';
      if (has(s)) el.setAttribute('style', sub(s));
    });
  }

  function chart() {
    document.querySelectorAll('svg.prog-chart, #chartAll').forEach(function (svg) {
      var nodes = svg.querySelectorAll('*');
      for (var i = 0; i < nodes.length; i++) {
        ['fill', 'stroke', 'stop-color'].forEach(function (a) {
          var v = nodes[i].getAttribute(a);
          if (has(v)) nodes[i].setAttribute(a, ACC);
        });
      }
      var st = svg.getAttribute('style') || '';
      if (has(st)) svg.setAttribute('style', sub(st));
    });
  }

  function ink() {
    document.querySelectorAll('h1,h2,h3,.tg-sec-title,.dsum-title,.prog-title').forEach(function (el) {
      if (getComputedStyle(el).color === GREENINK) {
        el.style.setProperty('color', INK, 'important');
        el.style.setProperty('-webkit-text-fill-color', INK, 'important');
      }
    });
  }

  function run() { try { bars(); chart(); ink(); } catch (e) {} }
  run();
  var n = 0, t = setInterval(function () { run(); if (++n > 30) clearInterval(t); }, 500);
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
})();
