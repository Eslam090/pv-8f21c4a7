/* cta-v315: the primary button on the day card still carries the mint era's
   border and inset highlight. Recolour them to the account's accent. */
(function () {
  var female = document.documentElement.classList.contains('gender-female') ||
               window.TRAINEE_GENDER === 'female';
  var LINE = female ? '#e7b6c6' : '#e0cf9f';
  function fix() {
    document.querySelectorAll('.tg-btn-primary, .btn-primary, .cta-primary').forEach(function (b) {
      var cs = getComputedStyle(b);
      var bc = cs.borderColor || '';
      var sh = cs.boxShadow || '';
      if (/154,\s*220,\s*195|127,\s*216,\s*166|169,\s*232,\s*210|110,\s*231,\s*183/.test(bc + sh)) {
        b.style.setProperty('border-color', LINE, 'important');
        b.style.setProperty('box-shadow', '0 2px 6px rgba(0,0,0,.10)', 'important');
      }
    });
  }
  fix();
  [100, 400, 900, 1800, 3000, 5000].forEach(function (ms) { setTimeout(fix, ms); });
})();
