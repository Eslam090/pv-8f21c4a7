/* acc-v326: white text on dark badges.
   acc-v324 writes color together with -webkit-text-fill-color when it repaints
   a green glyph, and a later writer can put `color` back to white while the
   fill colour stays ink - the DR avatar disc then reads navy on navy. This
   forces both properties to white on any element with a dark background, and
   re-applies. Presentation only; no data. */
(function () {
  function rgbOf(s) {
    var m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?/.exec(s || '');
    if (!m) return null;
    var a = m[4] === undefined ? 1 : +m[4];
    return a < 0.5 ? null : [+m[1], +m[2], +m[3]];
  }
  function luma(p) { return 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]; }

  function fix(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.children && el.children.length > 0 && !el.classList.contains('v243-dr')) return;
    var cs;
    try { cs = getComputedStyle(el); } catch (e) { return; }
    var bg = rgbOf(cs.backgroundColor);
    if (!bg || luma(bg) > 90) return;
    if (el.style.getPropertyValue('-webkit-text-fill-color') !== '#ffffff' ||
        el.style.getPropertyValue('color') !== '#ffffff') {
      el.style.setProperty('color', '#ffffff', 'important');
      el.style.setProperty('-webkit-text-fill-color', '#ffffff', 'important');
    }
  }

  function run() {
    try {
      var els = document.querySelectorAll('*');
      for (var i = 0; i < els.length; i++) fix(els[i]);
    } catch (e) {}
  }

  run();
  [60, 200, 500, 1000, 2000, 3500, 6000, 10000, 16000, 24000].forEach(function (ms) { setTimeout(run, ms); });
  var ticks = 0, slow = setInterval(function () { run(); if (++ticks > 80) clearInterval(slow); }, 500);
  try {
    new MutationObserver(function (m) {
      for (var i = 0; i < m.length; i++) {
        if (m[i].type === 'attributes') fix(m[i].target);
        else if (m[i].addedNodes) for (var j = 0; j < m[i].addedNodes.length; j++) fix(m[i].addedNodes[j]);
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'], childList: true, subtree: true });
  } catch (e) {}
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
})();
