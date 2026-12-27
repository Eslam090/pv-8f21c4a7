/* acc-v339: the heading ink.
   theme-v302.css pins every card heading to #17352a (dark green) with a
   specificity bomb (html:root repeated ten times). That is why the section
   titles on the twelve client pages still read green while everything else is
   on the accent. This outranks it with more repetitions and paints the brand
   ink instead, on both accounts. Presentation only. */
(function () {
  var ink = 'rgb(42, 33, 36)';
  if (document.getElementById('acc-v339')) return;
  var R = 'html' + ':root'.repeat(24);
  var sel = ['.mint-head-fixed', '.tg-card-head', '.tg-card-head *', 'h1', 'h2', 'h3', 'h4']
    .map(function (s) { return R + ' ' + s; }).join(',');
  var st = document.createElement('style');
  st.id = 'acc-v339';
  st.textContent = sel + '{color:' + ink + '!important;-webkit-text-fill-color:' + ink +
    '!important;background-image:none!important;text-shadow:none!important}';
  (document.head || document.documentElement).appendChild(st);
})();
