/* acc-v340: the heading ink, applied late enough to win.
   The client pages ship a "mint-head-fixed" helper that writes an INLINE
   #17352a (dark green) colour on every card heading after the first paint, so
   a one-shot sweep loses the race. This re-applies the brand ink inline on a
   short schedule and watches for the attribute being rewritten. */
(function () {
  var INK = 'rgb(42, 33, 36)';
  function paint() {
    var els = document.querySelectorAll('.mint-head-fixed, .tg-card-head, .tg-card-head h2, .tg-card-head h3, .tg-card-head h4, h2.mint-head-fixed, h3.mint-head-fixed');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.style.getPropertyValue('color').replace(/\s/g, '') !== INK.replace(/\s/g, '')) {
        el.style.setProperty('color', INK, 'important');
      }
      if (el.style.getPropertyValue('-webkit-text-fill-color').replace(/\s/g, '') !== INK.replace(/\s/g, '')) {
        el.style.setProperty('-webkit-text-fill-color', INK, 'important');
      }
    }
  }
  [0, 300, 800, 1500, 2500, 4000, 6000, 9000, 13000, 18000].forEach(function (t) { setTimeout(paint, t); });
  try {
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t && t.nodeType === 1 && muts[i].attributeName === 'style') paint();
      }
    });
    mo.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['style'] });
  } catch (e) {}
  document.addEventListener('DOMContentLoaded', paint);
})();
