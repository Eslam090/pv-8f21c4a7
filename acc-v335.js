/* acc-v335: 1) the day-swipe arrows come off at phone widths (they fight the
   card content; the next card already peeks at the edge). 2) the last mint
   survivors on the plan cards: a green day-progress fill and any green
   background/border tint left inside .tg-day. Retinted to the page accent,
   lighter for fills. Presentation only. */
(function () {
  var c = document.documentElement.classList;
  var female = c.contains('gender-female') || window.TRAINEE_GENDER === 'female';
  var ACC = female ? [142, 58, 85] : [122, 77, 0];
  function mix(t) {
    return [
      Math.round(255 - (255 - ACC[0]) * t),
      Math.round(255 - (255 - ACC[1]) * t),
      Math.round(255 - (255 - ACC[2]) * t)
    ];
  }
  var FILL = mix(0.62), SOFT = mix(0.30), LINE = mix(0.45);

  var st = document.createElement('style');
  st.id = 'acc-v335';
  st.textContent = '@media (max-width:600px){.tg-day .tg-day-go,.tg-day-go{display:none!important;visibility:hidden!important}}';
  (document.head || document.documentElement).appendChild(st);

  function rgbOf(s) {
    var m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?/.exec(s || '');
    if (!m) return null;
    var a = m[4] === undefined ? 1 : +m[4];
    if (a < 0.08) return null;
    return [+m[1], +m[2], +m[3]];
  }
  function green(p) {
    if (!p) return false;
    if (p[1] < p[0] + 6 || p[1] < p[2] + 4) return false;
    if (p[0] > 240 && p[1] > 240 && p[2] > 240) return false;
    return true;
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
    var bg = rgbOf(cs.backgroundColor);
    if (green(bg)) {
      var isBig = el.getBoundingClientRect().height > 26;
      var p = isBig ? SOFT : FILL;
      setp(el, 'background-color', 'rgb(' + p[0] + ', ' + p[1] + ', ' + p[2] + ')');
    }
    ['borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor'].forEach(function (k) {
      if (green(rgbOf(cs[k]))) {
        var prop = 'border-' + k.replace('border', '').replace('Color', '').toLowerCase() + '-color';
        setp(el, prop, 'rgb(' + LINE[0] + ', ' + LINE[1] + ', ' + LINE[2] + ')');
      }
    });
  }
  function sweep() {
    var roots = [document.getElementById('days'), document.querySelector('.tg-days')];
    roots.forEach(function (r) {
      if (!r) return;
      one(r);
      var els = r.querySelectorAll('*');
      for (var i = 0; i < els.length; i++) one(els[i]);
    });
  }
  sweep();
  setTimeout(sweep, 700);
  setTimeout(sweep, 2500);
  document.addEventListener('DOMContentLoaded', sweep);
})();
