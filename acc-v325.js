/* acc-v325: retint the mint-era shadows.
   After acc-v324 the text, chips, rings and fills are on the gold/rose theme,
   but the old mint palette survives inside box-shadow / text-shadow tokens:
   rgba(90,160,130,.x) glows around the active nav pill, the rest-timer chip,
   the character art and every card. This rewrites those colour triplets to the
   gender accent, keeps each shadow's geometry and alpha, and re-applies on
   later writes. Presentation only; no data, no layout. */
(function () {
  var c = document.documentElement.classList;
  var female = c.contains('gender-female') || window.TRAINEE_GENDER === 'female';
  var A = female ? [142, 58, 85] : [122, 77, 0];
  var GREENS = [
    [90, 160, 130], [60, 150, 110], [92, 196, 140], [90, 180, 150],
    [127, 216, 166], [60, 90, 75], [23, 53, 42], [30, 38, 34], [35, 64, 52]
  ];

  function tint(s) {
    var hit = false;
    var out = String(s).replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(\s*,\s*([\d.]+))?\s*\)/g, function (m, r, g, b, _x, a) {
      r = +r; g = +g; b = +b;
      for (var i = 0; i < GREENS.length; i++) {
        var G = GREENS[i];
        if (Math.abs(r - G[0]) < 14 && Math.abs(g - G[1]) < 14 && Math.abs(b - G[2]) < 14) {
          hit = true;
          return 'rgba(' + A[0] + ', ' + A[1] + ', ' + A[2] + ', ' + (a || '1') + ')';
        }
      }
      return m;
    });
    return hit ? out : null;
  }

  function setp(el, prop, val) {
    if (el.style.getPropertyValue(prop).replace(/\s/g, '') === val.replace(/\s/g, '') &&
        el.style.getPropertyPriority(prop) === 'important') return;
    el.style.setProperty(prop, val, 'important');
  }

  function one(el) {
    if (!el || el.nodeType !== 1) return;
    var cs;
    try { cs = getComputedStyle(el); } catch (e) { return; }
    var v = tint(cs.boxShadow);
    if (v) setp(el, 'box-shadow', v);
    var t = tint(cs.textShadow);
    if (t) setp(el, 'text-shadow', t);
    var f = cs.filter || '';
    if (f.indexOf('drop-shadow') >= 0) {
      var d = tint(f);
      if (d) setp(el, 'filter', d);
    }
  }

  function sweep() {
    var els = document.querySelectorAll('*');
    for (var i = 0; i < els.length; i++) one(els[i]);
  }


  /* Contrast guard: the mint sweep can leave dark ink on a dark badge (the DR
     avatar disc was the visible one). If a leaf element has a dark background
     and dark text, put white back. Only fires on that impossible pair. */
  function luma(p) { return 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]; }
  function rgbOf(s) {
    var m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?/.exec(s || '');
    if (!m) return null;
    var a = m[4] === undefined ? 1 : +m[4];
    return a < 0.5 ? null : [+m[1], +m[2], +m[3]];
  }
  function contrast(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.children && el.children.length > 0 && !el.classList.contains('v243-dr')) return;
    var cs;
    try { cs = getComputedStyle(el); } catch (e) { return; }
    var bg = rgbOf(cs.backgroundColor);
    var fg = rgbOf(cs.color);
    if (!bg || !fg) return;
    if (luma(bg) < 90 && luma(fg) < 80) {
      el.style.setProperty('color', '#ffffff', 'important');
      el.style.setProperty('-webkit-text-fill-color', '#ffffff', 'important');
    }
  }

  function run() { try { sweep(); document.querySelectorAll('*').forEach(contrast); } catch (e) {} }

  run();
  [60, 200, 500, 1000, 1800, 3000, 5000, 8000, 12000, 20000, 30000].forEach(function (ms) {
    setTimeout(run, ms);
  });
  var ticks = 0, slow = setInterval(function () { run(); if (++ticks > 120) clearInterval(slow); }, 500);

  var pending = false;
  function soon() {
    if (pending) return;
    pending = true;
    setTimeout(function () { pending = false; run(); }, 150);
  }
  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].type === 'attributes') { one(muts[i].target); contrast(muts[i].target); }
        else if (muts[i].addedNodes) {
          for (var j = 0; j < muts[i].addedNodes.length; j++) {
            var n = muts[i].addedNodes[j];
            if (n.nodeType === 1) { one(n); contrast(n); }
          }
        }
      }
      soon();
    }).observe(document.documentElement, {
      attributes: true, attributeFilter: ['style', 'class'],
      childList: true, subtree: true
    });
  } catch (e) {}
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
})();
