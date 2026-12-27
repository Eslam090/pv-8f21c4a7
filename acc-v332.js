/* acc-v332: plan page polish.
   1. The per-day arrow (.tg-day-go) sat on top of the day artwork at 360. It is
      moved to the card's own bottom corner so it never covers a medallion or a
      neighbouring card.
   2. While the plan is still loading, the page showed "لسه مفيش أيام مسجلة بعد"
      for several seconds, which reads as broken. A skeleton grid stands in for
      up to 12 seconds; if the plan really is empty after that, the message comes
      back. Presentation only; no data. */
(function () {
  var SK = 'sk-wrap-332';
  var old = 'sk-wrap-327';
  var css = ''
    + '.tg-day{position:relative!important}'
    + '.tg-day .tg-day-go{position:absolute!important;left:10px!important;bottom:10px!important;top:auto!important;right:auto!important;margin:0!important;z-index:4}'
    + '#' + SK + '{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}'
    + '#' + SK + ' .sk-c{background:#fff;border-radius:20px;min-height:300px;padding:14px;box-sizing:border-box;'
    + 'box-shadow:0 6px 18px rgba(0,0,0,.06);border:1px solid #efe8db;display:flex;flex-direction:column;align-items:center;gap:12px}'
    + '#' + SK + ' .sk-b{display:block!important;visibility:visible!important;opacity:1!important;min-height:8px!important;background:#e6dcc9!important;background-image:linear-gradient(90deg,#e3d9c6 25%,#f4eee3 37%,#e3d9c6 63%)!important;'
    + 'background-size:400% 100%;animation:skp332 1.4s ease infinite;border-radius:999px}'
    + '@keyframes skp332{0%{background-position:100% 50%}100%{background-position:0 50%}}';

  function sheet() {
    if (document.getElementById('acc-v332')) return;
    var st = document.createElement('style');
    st.id = 'acc-v332';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }

  function grid() { return document.getElementById('days') || document.querySelector('.tg-days'); }

  function emptyTexts() {
    var out = [];
    var els = document.querySelectorAll('div,p,span,section');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.children.length) continue;
      var t = (e.textContent || '').trim();
      if (t.length > 2 && t.length < 60 && t.indexOf('مفيش') >= 0 && (t.indexOf('مسجل') >= 0 || t.indexOf('أيام') >= 0)) out.push(e);
    }
    return out;
  }

  function build() {
    var w = document.createElement('div');
    w.id = SK;
    for (var k = 0; k < 2; k++) {
      var c = document.createElement('div');
      c.className = 'sk-c';
      c.innerHTML = '<div class="sk-b" style="width:74px;height:74px;border-radius:50%"></div>'
        + '<div class="sk-b" style="width:52px;height:20px"></div>'
        + '<div class="sk-b" style="width:84%;height:14px"></div>'
        + '<div class="sk-b" style="width:64%;height:12px"></div>'
        + '<div class="sk-b" style="width:88%;height:8px;margin-top:6px"></div>'
        + '<div class="sk-b" style="width:56px;height:26px;margin-top:auto"></div>';
      w.appendChild(c);
    }
    return w;
  }

  var started = 0;
  function run() {
    try {
      sheet();
      var g = grid();
      if (!g) return;
      var oldsk = document.getElementById(old);
      if (oldsk) oldsk.remove();
      var real = g.querySelectorAll('.tg-day').length;
      var sk = document.getElementById(SK);
      var texts = emptyTexts();
      if (real > 0) {
        started = 0;
        if (sk) sk.remove();
        for (var i = 0; i < texts.length; i++) texts[i].style.removeProperty('display');
        return;
      }
      if (!started) started = Date.now();
      if (Date.now() - started > 20000) {
        if (sk) sk.remove();
        for (var j = 0; j < texts.length; j++) texts[j].style.removeProperty('display');
        return;
      }
      for (var k = 0; k < texts.length; k++) texts[k].style.setProperty('display', 'none', 'important');
      if (!sk) {
        var w = build();
        g.parentNode.insertBefore(w, g.nextSibling);
      }
    } catch (e) {}
  }

  run();
  [60, 200, 500, 1000, 2000, 3000, 5000, 8000, 12000, 16000, 20000, 24000].forEach(function (ms) { setTimeout(run, ms); });
  var ticks = 0, slow = setInterval(function () { run(); if (++ticks > 90) clearInterval(slow); }, 400);
  try {
    new MutationObserver(function () { run(); }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
})();
