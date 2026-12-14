/* goldui-ui.js — character slot + one icon family for every trainee page */
(function () {
  'use strict';
  var S = window.GOLD_CHAR_SM || '';
  var PAGES = {
    diet:      { k: 'diet',      t: 'التغذية',         s: 'سجّل وجباتك ومياهك كل يوم' },
    body:      { k: 'body',      t: 'الجسم',           s: 'قياساتك وصورك في مكان واحد' },
    progress4: { k: 'progress',  t: 'السجل',           s: 'شوف تقدمك على مدار الأسابيع' },
    plan4:     { k: 'plan',      t: 'البرنامج',        s: 'برنامجك مقسّم على أيام' },
    checkin:   { k: 'checkin',   t: 'متابعة الأسبوع',  s: 'تابع أسبوعك في دقيقة' },
    account:   { k: 'account',   t: 'حسابي',           s: 'بياناتك وروابطك السريعة' }
  };

  /* ---- one icon family: 24 grid, single line, 1.75 stroke, round caps ---- */
  var IC = {
    flame:  '<path d="M12 3c2.6 3.1 4.2 5.4 4.2 7.9A4.2 4.2 0 0 1 12 15a4.2 4.2 0 0 1-4.2-4.1C7.8 8.4 9.4 6.1 12 3z"/><path d="M9.6 19.4h4.8"/>',
    bowl:   '<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M9 7.5c0-1.4 1.3-1.6 1.3-3M14 7.5c0-1.4 1.3-1.6 1.3-3"/>',
    drop:   '<path d="M12 3.6 7.4 9.1a6.1 6.1 0 1 0 9.2 0z"/>',
    dumbbell:'<path d="M4 9v6M7 7.5v9M17 7.5v9M20 9v6M7 12h10"/>',
    scale:  '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 10.5 12 14l3.5-3.5"/>',
    ruler:  '<path d="M3.5 8.5h17v7h-17z"/><path d="M7.5 8.5v3M11.5 8.5v4.5M15.5 8.5v3"/>',
    camera: '<path d="M3.5 8.5h3l1.5-2h8l1.5 2h3v10h-17z"/><circle cx="12" cy="13" r="3.2"/>',
    trend:  '<path d="M4 16.5 9 11l3.5 3.5L20 7"/><path d="M15.5 7H20v4.5"/>',
    clip:   '<rect x="5.5" y="4" width="13" height="17" rx="2.5"/><path d="M9 4.5V3h6v1.5M9 10h6M9 14h4"/>',
    note:   '<path d="M5 5.5h14v10l-4 4H5z"/><path d="M15 19.5v-4h4M8.5 10h7M8.5 13h4"/>',
    target: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="3"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2"/>',
    medal:  '<circle cx="12" cy="14.5" r="5"/><path d="M8.5 4 12 9.8 15.5 4M12 12.5v4"/>',
    check:  '<circle cx="12" cy="12" r="8"/><path d="M8.5 12.2 11 14.7l4.5-5"/>',
    user:   '<circle cx="12" cy="8.5" r="3.7"/><path d="M4.8 20c1.3-3.4 4-5 7.2-5s5.9 1.6 7.2 5"/>',
    link:   '<path d="M10 14a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1.2 1.2"/><path d="M14 10a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1.2-1.2"/>',
    chart:  '<path d="M4 19.5h16"/><path d="M7 19.5v-6M12 19.5v-10M17 19.5v-4"/>',
    heart:  '<path d="M12 20s-7-4.3-7-9.2A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7 2.8C19 15.7 12 20 12 20z"/>',
    clock:  '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
    list:   '<path d="M4.5 7h2M4.5 12h2M4.5 17h2M9.5 7h10M9.5 12h10M9.5 17h10"/>',
    cal:    '<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'
  };
  function svg(name, size) {
    var d = IC[name] || IC.check;
    var s = size || 16;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" ' +
      'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  }

  var RULES = [
    [/ملخص الأسبوع|تقرير|إحصا|شارت|رسم/, 'chart'],
    [/سعرات|سعرة|حرق/, 'flame'], [/مياه|ماء|سائل/, 'drop'],
    [/وجب|أكل|اكل|طعام|تغذية/, 'bowl'],
    [/متابعة الأسبوع|تقويم|جدول/, 'cal'],
    [/تمرين|تمارين|مجموع/, 'dumbbell'], [/وزن/, 'scale'], [/قياس/, 'ruler'], [/صور/, 'camera'],
    [/تقدم|تحسن/, 'trend'], [/برنامج|خطة/, 'clip'], [/ملاحظ|رسال|مدرب/, 'note'],
    [/هدف|أهداف/, 'target'], [/إنجاز|انجاز|ميدالية/, 'medal'], [/متابع|سجل|تاريخ/, 'list'],
    [/حساب|بيانات/, 'user'], [/روابط|رابط/, 'link'], [/نبض|قلب|صحة/, 'heart'],
    [/وقت|مدة|مؤقت/, 'clock'], [/أيام|يوم/, 'cal'], [/مهم|مهام|تم/, 'check']
  ];
  function pick(title, fallback) {
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(title)) return RULES[i][1];
    return fallback;
  }

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    var file = (location.pathname.split('/').pop() || '').replace(/\.html$/i, '');
    var cfg = PAGES[file];
    var wrap = document.querySelector('.wrap');
    if (!cfg || !wrap) return;

    /* ---------- character: own column inside the first real card ---------- */
    var card = wrap.querySelector('section.card');
    if (card) {
      var head = card.querySelector('.h3, .g-card__hd');
      card.classList.add('pc-card','pc-'+cfg.k);
      var row = document.createElement('div');
      row.className = 'pc-row';
      var body = document.createElement('div');
      body.className = 'pc-body';
      var kids = [];
      for (var c = card.firstChild; c; c = c.nextSibling) if (c !== head) kids.push(c);
      for (var k = 0; k < kids.length; k++) body.appendChild(kids[k]);
      var art = document.createElement('div');
      art.className = 'pc-art';
      art.setAttribute('tabindex', '0');
      art.setAttribute('role', 'img');
      art.setAttribute('aria-label', 'شخصية المدرب');
      art.setAttribute('data-gender-pending','1');
      art.innerHTML = '<span class="pc-glow" aria-hidden="true"></span><img alt="" src="' +
        ((window.POSES && window.POSES[cfg.k]) || S) + '">';
      row.appendChild(body);
      row.appendChild(art);
      if (head && head.nextSibling) card.insertBefore(row, head.nextSibling);
      else card.appendChild(row);

      var el = art.querySelector('img');
      if (!(window.POSES && window.POSES[cfg.k])) {
        var sc = document.createElement('script');
        sc.src = 'pose-' + cfg.k + '.js?v=1';
        sc.onload = function () {
          var v = window.POSES && window.POSES[cfg.k];
          if (v && el) el.src = v; if(window.FEMALE_UI)window.FEMALE_UI.apply();
        };
        document.head.appendChild(sc);
      }
      function bump() {
        art.classList.remove('tap');
        void art.offsetWidth;
        art.classList.add('tap');
        setTimeout(function () { art.classList.remove('tap'); }, 620);
      }
      art.addEventListener('click', bump);
      art.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bump(); }
      });
    }

    /* ---------- section icons ---------- */
    var cards = wrap.querySelectorAll('section.card');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var hd = card.querySelector('.h3, .g-card__hd');
      if (!hd) continue;
      var t = (hd.textContent || '').trim();
      var name = pick(t, 'list');
      var box = document.createElement('i');
      box.className = 'g-ic';
      box.innerHTML = svg(name, 16);
      hd.insertBefore(box, hd.firstChild);
    }

    /* ---------- nav icons: same family ---------- */
    var navs = document.querySelectorAll('.g-nav a svg, .hdr .ico svg');
    for (var j = 0; j < navs.length; j++) {
      navs[j].setAttribute('stroke-width', '1.75');
      navs[j].setAttribute('stroke-linecap', 'round');
      navs[j].setAttribute('stroke-linejoin', 'round');
    }
  });
})();
