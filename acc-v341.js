/* acc-v341: one whole-page sweep for the mint family.
   Instead of chasing individual green corners, this walks every element on the
   page (plus SVG fill/stroke) and any computed colour whose hue sits in the
   green band is remapped to the page accent, keeping the original lightness and
   alpha. Fills stay as light as they were, borders and rings keep their weight.
   Presentation only. */
(function () {
  var c = document.documentElement.classList;
  var female = c.contains('gender-female') || window.TRAINEE_GENDER === 'female';
  var ACC = female ? [142, 58, 85] : [122, 77, 0];

  function rgb2hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2, d = mx - mn;
    if (d) {
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = ((g - b) / d + (g < b ? 6 : 0));
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return [h, s, l];
  }
  function hsl2rgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360;
    function f(p, q, t) {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    var r, g, b;
    if (!s) { r = g = b = l; }
    else {
      var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
      r = f(p, q, h + 1 / 3); g = f(p, q, h); b = f(p, q, h - 1 / 3);
    }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
  }
  var AH = rgb2hsl(ACC[0], ACC[1], ACC[2]);
  var ACC_H = AH[0], ACC_S = Math.max(AH[1], 0.35);

  function parse(s) {
    var m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/.exec(s || '');
    if (!m) return null;
    var a = m[4] === undefined ? 1 : +m[4];
    if (a < 0.05) return null;
    return [+m[1], +m[2], +m[3], a];
  }
  function isMint(p) {
    if (!p) return false;
    var hsl = rgb2hsl(p[0], p[1], p[2]);
    if (hsl[0] < 88 || hsl[0] > 178) return false;
    if (hsl[1] < 0.07) return false;
    if (hsl[2] > 0.965) return false;
    return true;
  }
  function remap(p) {
    var hsl = rgb2hsl(p[0], p[1], p[2]);
    var l = hsl[2];
    var out = hsl2rgb(ACC_H, Math.min(0.9, ACC_S), l);
    return 'rgba(' + out[0] + ', ' + out[1] + ', ' + out[2] + ', ' + p[3] + ')';
  }
  function fixColor(s) { var p = parse(s); return isMint(p) ? remap(p) : null; }
  function setp(el, prop, val) {
    if (el.style.getPropertyValue(prop).replace(/\s/g, '') === val.replace(/\s/g, '') &&
        el.style.getPropertyPriority(prop) === 'important') return;
    el.style.setProperty(prop, val, 'important');
  }
  var COLOR_PROPS = ['background-color', 'border-top-color', 'border-right-color',
    'border-bottom-color', 'border-left-color', 'outline-color', 'color', 'fill', 'stroke', 'text-decoration-color'];

  function one(el) {
    if (!el || el.nodeType !== 1) return;
    var cs;
    try { cs = getComputedStyle(el); } catch (e) { return; }
    for (var i = 0; i < COLOR_PROPS.length; i++) {
      var prop = COLOR_PROPS[i];
      var v = cs.getPropertyValue(prop);
      if (!v) continue;
      var f = fixColor(v);
      if (f) {
        if (prop === 'color' || prop === 'fill' || prop === 'stroke') {
          /* never repaint text or icon ink that only looks faintly green */
          var p = parse(v);
          if (p && rgb2hsl(p[0], p[1], p[2])[2] < 0.45) continue;
        }
        setp(el, prop, f);
      }
    }
    /* shadows: remap any mint triplet inside the token */
    ['box-shadow', 'text-shadow'].forEach(function (prop) {
      var v = cs.getPropertyValue(prop);
      if (!v || v === 'none' || v.indexOf('rgb') < 0) return;
      var hit = false;
      var out = v.replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/g, function (m) {
        var p = parse(m);
        if (isMint(p)) { hit = true; return remap(p); }
        return m;
      });
      if (hit) setp(el, prop, out);
    });
  }
  function sweep() {
    var all = document.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) one(all[i]);
  }
  function heads() {
    var INK = 'rgb(42, 33, 36)';
    var els = document.querySelectorAll('h1, h2, h3, h4, .mint-head-fixed, .tg-card-head');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var cs2;
      try { cs2 = getComputedStyle(el); } catch (e) { continue; }
      var p2 = parse(cs2.color);
      if (isMint(p2) || /^rgb\(23, 53, 42\)$/.test(cs2.color)) {
        el.style.setProperty('color', INK, 'important');
        el.style.setProperty('-webkit-text-fill-color', INK, 'important');
      }
    }
  }
  function pass() { sweep(); heads(); }
  pass();
  [600, 2000, 5000, 8000, 12000, 17000].forEach(function (t) { setTimeout(pass, t); });
  document.addEventListener('DOMContentLoaded', pass);
  try {
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].attributeName === 'style' && muts[i].target && muts[i].target.nodeType === 1) { heads(); break; }
      }
    });
    mo.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['style'] });
  } catch (e) {}
})();
