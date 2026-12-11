/* imgzoom.js — الضغط على صورة التمرين بيفتحها بالحجم الكامل (lightbox) */
(function () {
  if (window.__imgzoom) return; window.__imgzoom = 1;

  var css = ''
    + '#imgzoom{position:fixed;inset:0;z-index:99999;background:rgba(15,20,30,.94);display:none;align-items:center;justify-content:center;padding:14px}'
    + '#imgzoom.on{display:flex}'
    + '#imgzoom .iz-b{display:grid;place-items:center;max-width:100%;max-height:100%}'
    + '#imgzoom img{max-width:min(94vw,880px);max-height:84vh;width:auto;height:auto;border-radius:16px;background:#fff;box-shadow:0 22px 70px rgba(0,0,0,.5);display:block}'
    + '#imgzoom .iz-x{position:absolute;top:14px;inset-inline-end:14px;width:44px;height:44px;min-width:44px;border-radius:999px;border:0;background:rgba(255,255,255,.95);color:#171923;font-size:24px;line-height:1;font-weight:700;cursor:pointer;display:grid;place-items:center}'
    + '#imgzoom .iz-t{position:absolute;bottom:16px;inset-inline:0;text-align:center;color:#fff;font-size:11px;font-weight:800;opacity:.85;font-family:Alexandria,system-ui,sans-serif}'
    + '.d4-im img,.pl4-an,.himg img{cursor:zoom-in}';
  var st = document.createElement('style'); st.id = 'imgzoom-css'; st.textContent = css; document.head.appendChild(st);

  var ov = null;
  function close() {
    if (!ov) return;
    ov.classList.remove('on');
    document.documentElement.style.overflow = '';
  }
  function open(src, alt) {
    if (!src) return;
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'imgzoom';
      ov.innerHTML = '<div class="iz-b"><img alt=""></div><button class="iz-x" type="button" aria-label="إغلاق">\u00d7</button>';
      document.body.appendChild(ov);
      ov.addEventListener('click', function (e) {
        if (e.target === ov || e.target.className === 'iz-x' || e.target.className === 'iz-b') close();
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    }
    var im = ov.querySelector('img');
    im.src = src; im.alt = alt || '';
    ov.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || t.tagName !== 'IMG') return;
    var hit = null;
    try {
      hit = t.closest('.d4-im') || t.closest('.himg') || t.classList.contains('pl4-an') || t.closest('[data-zoom]') || t.hasAttribute('data-zoom');
    } catch (err) { hit = t.classList.contains('pl4-an') || t.hasAttribute('data-zoom'); }
    if (!hit) return;
    if (t.hasAttribute('data-ph')) return;
    e.preventDefault(); e.stopPropagation();
    var sl = t.getAttribute('data-full-slug');
    var full = (sl && window.EX900 && window.EX900[sl]) || t.currentSrc || t.src;
    open(full, t.alt);
  }, true);
})();
