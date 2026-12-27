/* acc-v324: hold the cream / rose theme against the mint era.
   Mint-era scripts keep re-writing dark green ink, mint tinted chips and
   mint gradients with inline !important declarations, sometimes after this
   file has run. This sweeps every element, watches the DOM for later writes
   and re-applies, so the theme colour holds. Presentation only; no data. */
(function () {
  var c = document.documentElement.classList;
  var female = c.contains('gender-female') || window.TRAINEE_GENDER === 'female';
  var ACC = female ? '#8E3A55' : '#7a4d00';
  var INK = female ? '#2A2124' : '#14263f';
  var TINT = female ? '#fbe4ec' : '#fbf0d8';
  var GRAD = female ? 'linear-gradient(#fbdde8,#f3c9d8)' : 'linear-gradient(#fdf3da,#f3e2b8)';
  var RX = /#7fd8a6|rgb\(\s*127\s*,\s*216\s*,\s*166\s*\)/i;
  var RXG = /#7fd8a6|rgb\(\s*127\s*,\s*216\s*,\s*166\s*\)/gi;
  var INKHEX = /#1e2622|#17352a|#234034|#1d6b4d|#1c5a40|#052e16|#5c665f/gi;

  function has(s) { return typeof s === 'string' && RX.test(s); }
  function sub(s) { return s.replace(RXG, ACC).replace(INKHEX, INK); }
  function rgb(s) {
    var m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(s || '');
    return m ? [+m[1], +m[2], +m[3]] : null;
  }
  function greenInk(p) { return p[1] < 190 && p[1] > p[0] + 5 && p[1] > p[2] + 2 && (p[1] - p[0]) + (p[1] - p[2]) >= 8; }
  function mintBg(p) { return p[1] > p[0] + 4 && p[1] > p[2] - 2 && p[0] > 185 && p[1] > 215; }
  function vividGreen(p) { return p[1] > 180 && p[1] > p[0] + 40 && p[1] > p[2] + 30; }

  function setp(el, prop, val) {
    var cur = el.style.getPropertyValue(prop);
    if (cur && cur.replace(/\s/g, '') === val.replace(/\s/g, '') &&
        el.style.getPropertyPriority(prop) === 'important') return;
    el.style.setProperty(prop, val, 'important');
    if (prop === 'color') el.style.setProperty('-webkit-text-fill-color', val, 'important');
  }

  function fixSvgNode(n) {
    ['fill', 'stroke'].forEach(function (a) {
      var v = n.getAttribute(a);
      if (!v) return;
      if (has(v)) { n.setAttribute(a, ACC); return; }
      var p = rgb(v);
      if (!p) return;
      if (greenInk(p)) n.setAttribute(a, INK);
      else if (mintBg(p)) n.setAttribute(a, TINT);
    });
    ['stop-color'].forEach(function (a) {
      var v = n.getAttribute(a);
      if (has(v)) n.setAttribute(a, ACC);
    });
  }

  function checkEl(el) {
    if (!el || el.nodeType !== 1) return;
    var ns = el.namespaceURI || '';
    if (ns.indexOf('svg') >= 0 || el.tagName === 'svg') {
      fixSvgNode(el);
      var sc = '';
      try { sc = getComputedStyle(el).color; } catch (e) { return; }
      var sp = rgb(sc);
      if (sp && greenInk(sp)) setp(el, 'color', INK);
      return;
    }
    var cs;
    try { cs = getComputedStyle(el); } catch (e) { return; }
    var fg = rgb(cs.color);
    if (fg && greenInk(fg)) setp(el, 'color', INK);
    var gi = cs.backgroundImage || '';
    if (gi.indexOf('gradient') >= 0) {
      var cols = gi.match(/rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+/g) || [];
      if (cols.length) {
        var allMint = true;
        for (var k = 0; k < cols.length; k++) {
          var p2 = rgb(cols[k]);
          if (!(p2 && p2[1] >= 175 && p2[1] > p2[0] + 6)) { allMint = false; break; }
        }
        if (allMint) setp(el, 'background-image', GRAD);
      }
    }
    var bg = rgb(cs.backgroundColor);
    if (bg) {
      if (mintBg(bg)) setp(el, 'background-color', TINT);
      else if (vividGreen(bg)) setp(el, 'background-color', ACC);
    }
  }

  function sweep(root) {
    var els = (root || document.body).querySelectorAll('*');
    for (var i = 0; i < els.length; i++) checkEl(els[i]);
    if (root && root.nodeType === 1) checkEl(root);
  }

  function inlineMint() {
    document.querySelectorAll('[style*="7fd8a6"],[style*="7FD8A6"],[style*="conic-gradient"]').forEach(function (el) {
      var s = el.getAttribute('style') || '';
      if (has(s)) el.setAttribute('style', sub(s));
    });
  }

  function bars() {
    document.querySelectorAll('.dsum-bar i').forEach(function (el) { setp(el, 'background', ACC); });
  }

  function chart() {
    document.querySelectorAll('svg.prog-chart, #chartAll').forEach(function (svg) {
      var nodes = svg.querySelectorAll('*');
      for (var i = 0; i < nodes.length; i++) fixSvgNode(nodes[i]);
      var st = svg.getAttribute('style') || '';
      if (has(st)) svg.setAttribute('style', sub(st));
    });
  }

  function svgPaint() {
    document.querySelectorAll('svg, svg *').forEach(function (n) {
      var cs;
      try { cs = getComputedStyle(n); } catch (e) { return; }
      ['fill', 'stroke'].forEach(function (a) {
        var p = rgb(cs[a]);
        if (p && greenInk(p)) n.style.setProperty(a, INK, 'important');
      });
    });
  }


  /* A stylesheet rule beats a race: the pages ship
     .mint-head-fixed{color:#1e2622!important} in their own <style>, so we
     outrank it by specificity and let the browser paint the right colour
     from the first frame instead of correcting it afterwards. */
  function sheet() {
    if (document.getElementById('acc-v324')) return;
    var st = document.createElement('style');
    st.id = 'acc-v324';
    st.textContent =
      'html body .mint-head-fixed,html body .mint-src-title,html body .mint-src-title h1,' +
      'html body .dsum-ring,html body .dsum-ring i,html body .dsum-ring b,' +
      'html body .dsum-ring span,html body .dsum-ring em,html body #kNow,html body #kSub,' +
      'html body #kTarget{color:' + INK + '!important;-webkit-text-fill-color:' + INK + '!important}' +
      'html body .dsum-bar i{background:' + ACC + '!important}' +
      'html body .tg-btn-primary{border-color:' + (female ? '#e7b6c6' : '#e0cf9f') + '!important}';
    (document.head || document.documentElement).appendChild(st);
  }

  function run() { try { sheet(); inlineMint(); bars(); chart(); sweep(document.body); svgPaint(); } catch (e) {} }

  run();
  [60, 200, 500, 1000, 1800, 3000, 5000, 8000, 12000, 20000, 30000].forEach(function (ms) {
    setTimeout(run, ms);
  });
  var ticks = 0, slow = setInterval(function () { run(); if (++ticks > 120) clearInterval(slow); }, 500);

  var pending = false;
  function soon() {
    if (pending) return;
    pending = true;
    setTimeout(function () { pending = false; run(); }, 120);
  }
  try {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (muts[i].type === 'attributes') checkEl(t);
        else if (muts[i].addedNodes) {
          for (var j = 0; j < muts[i].addedNodes.length; j++) {
            var n = muts[i].addedNodes[j];
            if (n.nodeType === 1) { checkEl(n); }
          }
        }
      }
      soon();
    }).observe(document.documentElement, {
      attributes: true, attributeFilter: ['style', 'class'],
      childList: true, subtree: true, characterData: true
    });
  } catch (e) {}
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
})();
