/* excard-v9: the day card's muscle pill names the muscle in Arabic, like the
   plan card already does, instead of leaving the Latin name to be clipped in
   a narrow pill. Presentation only. */
(function () {
  var AR = {
    'pectoralis-major': 'صدر', 'pectoralis-minor': 'صدر سفلي',
    'latissimus-dorsi': 'ظهر', 'trapezius': 'ترابس', 'rhomboids': 'رومبويد',
    'erector-spinae': 'أسفل الظهر', 'serratus-anterior': 'سيراتس',
    'deltoideus-anterior': 'كتف أمامي', 'deltoideus-lateralis': 'كتف جانبي',
    'deltoideus-posterior': 'كتف خلفي', 'biceps-brachii': 'باي',
    'triceps-brachii': 'تراي', 'brachioradialis': 'ساعد',
    'rectus-abdominis': 'بطن', 'obliquus-externus': 'جانبية',
    'transversus-abdominis': 'بطن عميق', 'quadriceps-femoris': 'فخذ أمامي',
    'biceps-femoris': 'فخذ خلفي', 'gluteus-maximus': 'جلوتس',
    'gluteus-medius': 'جلوتس جانبي', 'musculi-adductores': 'ضم الرجل',
    'gastrocnemius': 'سمانة', 'soleus': 'سمانة', 'tibialis-anterior': 'أمامية السمانة',
    cardio: 'كارديو'
  };
  function fix() {
    document.querySelectorAll('.ex-pill, .tg-muscle-chip, .tg-muscle-tag').forEach(function (p) {
      var b = p.querySelector('b');
      if (!b) return;
      var t = (b.textContent || '').trim();
      if (!t || /[\u0600-\u06FF]/.test(t)) return;
      var key = '';
      var img = p.querySelector('img');
      if (img) {
        var m = (img.getAttribute('src') || '').match(/muscle-targets\/[a-z]+\/([\w-]+)\.svg/);
        if (m) key = m[1];
      }
      if (!key) {
        var rev = {};
        Object.keys(window.MUSCLE_NAME || {}).forEach(function (k) { rev[window.MUSCLE_NAME[k]] = k; });
        key = rev[t] || '';
      }
      if (AR[key]) {
        b.textContent = AR[key];
        b.style.setProperty('white-space', 'nowrap', 'important');
      }
    });
  }
  fix();
  [100, 400, 900, 1600, 2600, 4000, 7000].forEach(function (ms) { setTimeout(fix, ms); });
  try {
    new MutationObserver(function () { setTimeout(fix, 60); })
      .observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();
