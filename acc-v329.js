/* acc-v329: move the day arrow out of the artwork and give the status pill room.
   .tg-day-go sits inside .tg-badges, which is itself positioned, so a plain
   absolute rule anchors to that row and the arrow stays over the medallion.
   This reparents the arrow onto the day card itself and pins it to the card's
   bottom corner, clear of the art and of the neighbouring card. */
(function () {
  var css = ''
    + '.tg-day{position:relative!important}'
    + '.tg-day > .tg-day-go{position:absolute!important;left:8px!important;bottom:8px!important;top:auto!important;right:auto!important;margin:0!important;z-index:4}'+ '.tg-day .tg-badges{padding-left:40px!important}';
  function sheet() {
    if (document.getElementById('acc-v329')) return;
    var st = document.createElement('style');
    st.id = 'acc-v329';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }
  function run() {
    try {
      sheet();
      var cards = document.querySelectorAll('.tg-day');
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var go = card.querySelector('.tg-day-go');
        if (go && go.parentElement !== card) card.appendChild(go);
      }
    } catch (e) {}
  }
  run();
  [60, 200, 500, 1000, 2000, 4000, 8000, 14000, 22000].forEach(function (ms) { setTimeout(run, ms); });
  var ticks = 0, slow = setInterval(function () { run(); if (++ticks > 40) clearInterval(slow); }, 500);
  try { new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
})();
