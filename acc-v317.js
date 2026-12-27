/* acc-v317: the mint era's greens on the cream / rose theme.
   Diet, progress and the day cards still paint mint-era green ink, mint
   tinted chips and #7FD8A6 bars, rings and chart lines inline. This rewrites
   them to the account's own accent and ink. Presentation only; no data. */
(function () {
  var c = document.documentElement.classList;
  var female = c.contains('gender-female') || window.TRAINEE_GENDER === 'female';
  var ACC = female ? '#8E3A55' : '#7a4d00';
  var INK = female ? '#2A2124' : '#14263f';
  var TINT = female ? '#fbe4ec' : '#fbf0d8';
  var GRAD = female ? 'linear-gradient(#fbdde8,#f3c9d8)' : 'linear-gradient(#fdf3da,#f3e2b8)';
  var RX = /#7fd8a6|rgb\(\s*127\s*,\s*216\s*,\s*166\s*\)/i;
  var RXG = /#7fd8a6|rgb\(\s*127\s*,\s*216\s*,\s*166\s*\)/gi;

  function has(s) { return typeof s === 'string' && RX.test(s); }
  function sub(s) { return s.replace(RXG, ACC); }
  function rgb(s) {
    var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(s || '');
    return m ? [+m[1], +m[2], +m[3]] : null;
  }
  function greenInk(p) { return p[1] > p[0] + 12 && p[1] > p[2] + 8 && p[1] < 170; }
  function mintBg(p) { return p[1] > p[0] + 4 && p[1] > p[2] + 2 && p[0] > 195 && p[1] > 225; }
  function vividGreen(p) { return p[1] > 180 && p[1] > p[0] + 40 && p[1] > p[2] + 30; }

  function fix(el, prop, val) {
    el.style.setProperty(prop, val, 'important');
    if (prop === 'color') el.style.setProperty('-webkit-text-fill-color', val, 'important');
  }

  function inlineMint() {
    document.querySelectorAll('[style*="7fd8a6"],[style*="7FD8A6"],[style*="conic-gradient"]').forEach(function (el) {
      var s = el.getAttribute('style') || '';
      if (has(s)) el.setAttribute('style', sub(s));
    });
  }

  function bars() {
    document.querySelectorAll('.dsum-bar i').forEach(function (el) {
      el.style.setProperty('background', ACC, 'important');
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

  function palette() {
    var all = document.querySelectorAll('body *');
    for (var i = 0; i < all.length; i++) {
      var el = all[i], tag = el.tagName;
      if (tag === 'path' || tag === 'circle' || tag === 'stop' || tag === 'text') continue;
      var cs = getComputedStyle(el);
      var fg = rgb(cs.color);
      if (fg && greenInk(fg)) fix(el, 'color', INK);
      var gi = cs.backgroundImage || '';
      if (gi.indexOf('gradient') >= 0) {
        var cols = gi.match(/rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+/g) || [];
        var allMint = cols.length > 0;
        for (var k = 0; k < cols.length; k++) {
          var p2 = rgb(cols[k]);
          if (!(p2 && p2[1] >= 180 && p2[1] > p2[0] + 8 && p2[1] > p2[2] - 5)) { allMint = false; break; }
        }
        if (allMint) el.style.setProperty('background-image', GRAD, 'important');
      }
      var bg = rgb(cs.backgroundColor);
      if (bg) {
        if (mintBg(bg)) fix(el, 'background-color', TINT);
        else if (vividGreen(bg)) fix(el, 'background-color', ACC);
      }
    }
    /* svg icons drawn in mint-era green */
    document.querySelectorAll('svg').forEach(function (svg) {
      var nodes = svg.querySelectorAll('*');
      for (var i = 0; i < nodes.length; i++) {
        ['fill', 'stroke'].forEach(function (a) {
          var v = nodes[i].getAttribute(a);
          var p = v && rgb(v);
          if (p && (greenInk(p) || vividGreen(p))) nodes[i].setAttribute(a, INK);
          if (has(v)) nodes[i].setAttribute(a, ACC);
        });
      }
    });
  }

  function run() { try { inlineMint(); bars(); chart(); palette(); } catch (e) {} }
  run();
  var n = 0, t = setInterval(function () { run(); if (++n > 24) clearInterval(t); }, 500);
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
})();
