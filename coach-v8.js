/* Dr Fit coach dashboard v8 (premium-v8) — real Supabase data, coach-only */
(function () {
  'use strict';
  var GOAL = 10000;
  var C = { blue: '#4C7DFF', teal: '#33C7C7', purple: '#9B7BFF', pink: '#FF7FB0', green: '#12B76A' };
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var PAGE_TITLES = {
    'coach-clients.html': ['المتدربين', 'كل اللي معاك في مكان واحد'],
    'coach-programs.html': ['البرامج', 'خطط التمرين بتاعة الشباب'],
    'coach-diet.html': ['التغذية', 'الأكل والسعرات على عينك'],
    'coach-live.html': ['المتابعة', 'مين بيتمرن ومين محتاج زقّة'],
    'coach-analytics.html': ['الأرقام', 'الصورة الكبيرة من غير لف'],
    'coach-money.html': ['الفلوس', 'دخل الشهر والهدف قدامك'],
    'coach-team.html': ['الفريق', 'إنت الأساس، والباقي بيكبر معاك'],
    'coach-settings.html': ['الضبط', 'إعداداتك زي ما تحبها']
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n) { return Math.round(+n || 0).toLocaleString('en-US'); }
  function pct(part, whole) { return whole > 0 ? Math.round((part / whole) * 100) : 0; }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function iso(d) {
    var x = new Date(d.getTime() - d.getTimezoneOffset() * 6e4);
    return x.toISOString().slice(0, 10);
  }
  function dayLabel(s) {
    var p = String(s || '').slice(0, 10).split('-');
    return p.length === 3 ? (+p[2]) + ' ' + MONTHS[+p[1] - 1] : String(s || '');
  }

  /* ---- wait for the page's Supabase client, then verify coach before touching the DOM ---- */
  function waitClient() {
    return new Promise(function (resolve) {
      var tries = 0;
      (function poll() {
        if (window.__sb) return resolve(window.__sb);
        if (window.supabase && window.SB && SB.url && SB.key) {
          try { return resolve(window.__sb = supabase.createClient(SB.url,SB.key,window.SB_OPTS)); }
          catch (e) { /* keep polling */ }
        }
        if (++tries > 100) return resolve(null);
        setTimeout(poll, 150);
      })();
    });
  }

  function fetchData(sb) {
    var now = new Date();
    var monthStart = iso(new Date(now.getFullYear(), now.getMonth(), 1));
    var nextMonth = iso(new Date(now.getFullYear(), now.getMonth() + 1, 1));
    var weekAgo = iso(new Date(now.getTime() - 6 * 864e5));
    return Promise.all([
      sb.from('profiles').select('id,full_name,role').eq('role', 'trainee'),
      sb.from('set_logs').select('client_id,log_date,done').eq('done', true).gte('log_date', weekAgo).limit(5000),
      sb.from('payments').select('client_id,client_name,amount,months,paid_on,note')
        .order('paid_on', { ascending: false }).limit(5000),
      sb.from('coach_notes').select('client_id,note').like('note', 'PAY|%').order('id', { ascending: false }).limit(5000)
    ]).then(function (r) {
      if (r[0].error || r[1].error || r[2].error) throw new Error('v8 data');
      var trainees = r[0].data || [], logs = r[1].data || [];
      /* المصدر الأول: جدول payments — amount/paid_on، والـnote fallback لو واحد منهم فاضي */
      var payRows = (r[2].data || []).map(function (p) {
        var m = /PAY\|([0-9.]+)\|(\d{4}-\d{2}-\d{2})\|/.exec(String(p.note || ''));
        var amt = (p.amount == null || p.amount === '') ? (m ? +m[1] : 0) : +p.amount;
        var dt = String(p.paid_on || (m ? m[2] : '') || '').slice(0, 10);
        return {
          cid: p.client_id, name: (p.client_name || '').trim() || 'من غير اسم',
          amount: amt || 0, months: +p.months || 0, date: dt
        };
      });
      /* المصدر التاني: دفعات PAY| القديمة المحفوظة في coach_notes */
      var legacyRows = ((r[3] && !r[3].error && r[3].data) || []).map(function (p) {
        var m = /PAY\|([0-9.]+)\|(\d{4}-\d{2}-\d{2})\|(\d+)\|?([^\n|]*)/.exec(String(p.note || ''));
        if (!m) return null;
        return { cid: p.client_id, name: (m[4] || '').trim() || 'من غير اسم',
          amount: +m[1] || 0, months: +m[3] || 0, date: m[2] };
      }).filter(Boolean);
      /* دمج بدون تكرار: نفس الاسم + نفس المبلغ + نفس الشهر = دفعة واحدة */
      var merged = [], seenPay = {};
      payRows.concat(legacyRows).forEach(function (p) {
        if (!p.date || p.date < monthStart || p.date >= nextMonth) return;
        var k = (p.name || '').trim() + '|' + p.amount + '|' + p.date.slice(0, 7);
        if (seenPay[k]) return;
        seenPay[k] = 1; merged.push(p);
      });
      var pays = merged;
      var ids = {};
      trainees.forEach(function (t) { ids[t.id] = (t.full_name || '').trim() || 'من غير اسم'; });
      var activeIds = {}, activeByDay = {};
      logs.forEach(function (l) {
        if (!ids[l.client_id]) return;
        activeIds[l.client_id] = true;
        var d = String(l.log_date || '').slice(0, 10);
        (activeByDay[d] = activeByDay[d] || {})[l.client_id] = true;
      });
      var activeNames = [], lateNames = [];
      trainees.forEach(function (t) {
        (activeIds[t.id] ? activeNames : lateNames).push(ids[t.id]);
      });
      var revenue = 0, payers = {}, byDay = {};
      pays.forEach(function (p) {
        revenue += p.amount;
        payers[p.cid || p.name] = true;
        var d = byDay[p.date] = byDay[p.date] || { total: 0, items: [] };
        d.total += p.amount; d.items.push(p);
      });
      var payerCount = Object.keys(payers).length;
      /* sparkline series */
      var cum = 0, revSpark = [0];
      Object.keys(byDay).sort().forEach(function (d) { cum += byDay[d].total; revSpark.push(cum); });
      var actSpark = [];
      for (var i = 6; i >= 0; i--) {
        var key = iso(new Date(now.getTime() - i * 864e5));
        actSpark.push(Object.keys(activeByDay[key] || {}).length);
      }
      return {
        now: now, trainees: trainees, total: trainees.length,
        active: activeNames.length, late: lateNames.length,
        activeNames: activeNames, lateNames: lateNames,
        pays: pays, byDay: byDay, revenue: revenue, payers: payerCount,
        avg: payerCount ? revenue / payerCount : 0,
        goalPct: pct(revenue, GOAL), left: Math.max(0, GOAL - revenue),
        revSpark: revSpark, actSpark: actSpark
      };
    });
  }

  function projects(d) {
    return [
      { name: 'تطبيق Dr Fit', pct: pct(d.active, d.total), color: C.blue, status: 'شغال', pill: 'b',
        small: d.active + ' من ' + d.total + ' بيتمرنوا',
        detail: 'التطبيق شغال والمتدربين جواه. آخر 7 أيام ' + d.active + ' من ' + d.total + ' سجّلوا تمرين، و' + d.late + ' عايزين متابعة.' },
      { name: 'الإدارة 100 ساعة', pct: 100, color: C.teal, status: 'جاهز', pill: 'g',
        small: '153 صفحة جاهزة',
        detail: 'كورس «إدارة أعمال اللياقة البدنية» 100 ساعة جاهز، 153 صفحة، مستني يتبعت للأكاديمية.' },
      { name: 'كتب أمازون', pct: 25, color: C.pink, status: 'قيد المراجعة', pill: 'k',
        small: 'نونو في مراجعة KDP',
        detail: 'كتاب «نونو» اتبعت لمراجعة Amazon KDP بسعر 9.99$، والمراجعة ممكن تاخد لحد 72 ساعة. ده أول كتاب من 4 جاهزين.' },
      { name: 'الماجستير', pct: 100, color: C.purple, status: 'جاهزة تطبع', pill: 'p',
        small: 'الرسالة خلصانة',
        detail: 'رسالة الماجستير جاهزة للطباعة، والخطوة الجاية مقابلة المشرف والطباعة.' },
      { name: 'الكوتشنج', pct: clamp(d.goalPct, 0, 100), color: C.green, status: d.goalPct + '% من الهدف', pill: 'g',
        small: fmt(d.revenue) + ' من ' + fmt(GOAL) + ' جنيه',
        detail: 'فلوس الشهر ' + fmt(d.revenue) + ' جنيه من ' + d.payers + ' عميل دفعوا، وفاضل ' + fmt(d.left) + ' جنيه على هدف ' + fmt(GOAL) + '.' }
    ];
  }

  /* ---- building blocks ---- */
  function spark(points, color) {
    var pts = (points && points.length > 1) ? points : [0, (points && points[0]) || 0];
    var max = Math.max.apply(null, pts.concat([1])), min = Math.min.apply(null, pts.concat([0]));
    var span = (max - min) || 1;
    var line = pts.map(function (v, i) {
      return (i / (pts.length - 1) * 100).toFixed(1) + ',' + (24 - (v - min) / span * 20).toFixed(1);
    }).join(' ');
    return '<svg class="v8-spark" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true">' +
      '<polygon points="0,26 ' + line + ' 100,26" fill="' + color + '" opacity=".16"/>' +
      '<polyline points="' + line + '" fill="none" stroke="' + color + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  }

  function kpisHTML(d) {
    var proj = projects(d);
    var cards = [
      { cls: 'v8-b1', icon: 'ج', label: 'فلوس الشهر', num: fmt(d.revenue) + ' <small>جنيه</small>',
        delta: d.goalPct + '% من الهدف', vs: 'هدفك ' + fmt(GOAL), spark: spark(d.revSpark, C.blue),
        tip: 'إيراد ' + MONTHS[d.now.getMonth()] + ': ' + fmt(d.revenue) + ' جنيه من ' + d.pays.length + ' دفعة' },
      { cls: 'v8-b2', icon: '◉', label: 'المتدربين', num: String(d.total),
        delta: d.active + ' بيتمرنوا', vs: 'آخر 7 أيام', spark: spark(d.actSpark, C.teal),
        tip: d.active + ' سجّلوا تمرين آخر 7 أيام، و' + d.late + ' عايزين متابعة' },
      { cls: 'v8-b3', icon: '★', label: 'مشروعات شغالة', num: '5',
        delta: 'كله ماشي', vs: 'تطبيق وكتب وكورس ورسالة وكوتشنج',
        spark: spark(proj.map(function (p) { return p.pct; }), C.purple),
        tip: proj.map(function (p) { return p.name + ': ' + p.pct + '%'; }).join('\n') },
      { cls: 'v8-b4', icon: '♥', label: 'كل عميل جاب', num: fmt(d.avg) + ' <small>جنيه</small>',
        delta: d.payers + ' دفعوا الشهر ده', vs: 'متوسط اللي دفع',
        spark: spark(d.pays.map(function (p) { return p.amount; }), C.pink),
        tip: 'متوسط الدفعة من ' + d.payers + ' عميل دفعوا في ' + MONTHS[d.now.getMonth()] }
    ];
    return '<div class="v8-kpis">' + cards.map(function (k) {
      return '<div class="v8-card v8-kpi" data-tip="' + esc(k.tip) + '" tabindex="0">' +
        '<div class="v8-icb ' + k.cls + '" aria-hidden="true">' + k.icon + '</div>' +
        '<label>' + k.label + '</label><div class="v8-num">' + k.num + '</div>' +
        '<span class="v8-delta">' + esc(k.delta) + '</span> <span class="v8-vs">' + esc(k.vs) + '</span>' +
        k.spark + '</div>';
    }).join('') + '</div><p class="v8-note">محصّل = الدفعات المسجلة</p>';
  }

  function donutHTML(d, mini) {
    var r = 42, circ = 2 * Math.PI * r;
    var aLen = d.total ? circ * d.active / d.total : 0;
    var aPct = pct(d.active, d.total), lPct = d.total ? 100 - aPct : 0;
    return '<div class="v8-donutwrap">' +
      '<div class="v8-donut' + (mini ? ' v8-mini-donut' : '') + '">' +
      '<svg viewBox="0 0 104 104" aria-hidden="true">' +
      '<circle cx="52" cy="52" r="' + r + '" fill="none" stroke="#ffe3ef" stroke-width="15"/>' +
      '<circle class="v8-seg-a" cx="52" cy="52" r="' + r + '" fill="none" stroke="' + C.teal + '" stroke-width="15" ' +
      'stroke-dasharray="' + aLen.toFixed(1) + ' ' + circ.toFixed(1) + '" stroke-linecap="round"/></svg>' +
      '<div class="v8-center"><b data-v8-center>' + d.active + '</b><span data-v8-center-lbl>بيتمرنوا</span></div></div>' +
      '<div class="v8-legend">' +
      '<button type="button" class="on" data-v8-leg="active" data-tip="' + esc(d.activeNames.join('، ') || 'مفيش حد سجّل آخر 7 أيام') + '">' +
      '<i class="v8-dot" style="background:' + C.teal + '"></i>بيتمرنوا<b>' + d.active + '</b><span class="v8-pc">' + aPct + '%</span></button>' +
      '<button type="button" data-v8-leg="late" data-tip="' + esc(d.lateNames.join('، ') || 'كله بيتمرن، تمام كده') + '">' +
      '<i class="v8-dot" style="background:' + C.pink + '"></i>عايزين متابعة<b>' + d.late + '</b><span class="v8-pc">' + lPct + '%</span></button>' +
      '</div></div>';
  }

  function barsHTML(d) {
    var rows = [
      ['هدف الفلوس', clamp(d.goalPct, 0, 100), C.blue, fmt(d.revenue) + ' من ' + fmt(GOAL) + ' جنيه'],
      ['بيتمرنوا', pct(d.active, d.total), C.teal, d.active + ' من ' + d.total + ' آخر 7 أيام'],
      ['عايزين متابعة', pct(d.late, d.total), C.pink, d.late + ' من ' + d.total + ' ما سجلوش'],
      ['كتب أمازون', 25, C.pink, 'نونو قيد مراجعة KDP'],
      ['كورس الإدارة', 100, C.purple, '100 ساعة، 153 صفحة جاهزة'],
      ['الرسالة', 100, C.green, 'الماجستير جاهزة تطبع']
    ];
    return '<div class="v8-bars">' + rows.map(function (r) {
      return '<div class="v8-brow" data-tip="' + esc(r[0] + ': ' + r[3]) + '" tabindex="0">' +
        '<span class="v8-bl">' + r[0] + '</span><span class="v8-pc">' + r[1] + '%</span>' +
        '<span class="v8-track"><i style="width:' + r[1] + '%;background:' + r[2] + '"></i></span></div>';
    }).join('') + '</div>';
  }

  function funnelHTML(d) {
    var layers = [
      { label: 'متدربين', value: String(d.total), w: 168, color: C.blue, dark: '#3563d8',
        tip: d.total + ' متدرب مسجلين عندك' },
      { label: 'بيتمرنوا', value: String(d.active), w: 0, color: C.teal, dark: '#0b7a7a',
        tip: d.active + ' سجّلوا تمرين آخر 7 أيام' },
      { label: 'دفعوا', value: String(d.payers), w: 0, color: C.purple, dark: '#6d4bd8',
        tip: d.payers + ' دفعوا في ' + MONTHS[d.now.getMonth()] },
      { label: 'فلوس', value: fmt(d.revenue) + ' ج', w: 0, color: C.green, dark: '#067647',
        tip: fmt(d.revenue) + ' جنيه من هدف ' + fmt(GOAL) + ' (' + d.goalPct + '%)' }
    ];
    layers[1].w = d.total ? 70 + 98 * d.active / d.total : 70;
    layers[2].w = d.total ? 70 + 98 * d.payers / d.total : 70;
    layers[3].w = 70 + 98 * clamp(d.revenue / GOAL, 0, 1);
    var H = 42, GAP = 5, html = '';
    layers.forEach(function (L, i) {
      var y = 8 + i * (H + GAP);
      var top = L.w, bot = (i < 3 ? layers[i + 1].w : L.w * 0.8);
      var x1 = 100 - top / 2, x2 = 100 + top / 2, x3 = 100 + bot / 2, x4 = 100 - bot / 2;
      html += '<g data-tip="' + esc(L.label + ': ' + L.tip) + '" tabindex="0" role="button" aria-label="' + esc(L.label) + '">' +
        '<polygon points="' + x1 + ',' + y + ' ' + (x1 + 7) + ',' + (y - 6) + ' ' + (x2 + 7) + ',' + (y - 6) + ' ' + x2 + ',' + y + '" fill="' + L.color + '" opacity=".85"/>' +
        '<polygon points="' + x1 + ',' + y + ' ' + x2 + ',' + y + ' ' + x3 + ',' + (y + H) + ' ' + x4 + ',' + (y + H) + '" fill="' + L.dark + '"/>' +
        '<polygon points="100,' + y + ' ' + x2 + ',' + y + ' ' + x3 + ',' + (y + H) + ' 100,' + (y + H) + '" fill="#000" opacity=".14"/>' +
        '<text class="v8-fl" x="100" y="' + (y + 17) + '" text-anchor="middle">' + L.label + '</text>' +
        '<text class="v8-fv" x="100" y="' + (y + 34) + '" text-anchor="middle">' + esc(L.value) + '</text></g>';
    });
    return '<svg class="v8-funnel" viewBox="0 0 200 196" role="img" aria-label="من المتدربين للفلوس">' + html + '</svg>' +
      '<div class="v8-fleg">' + layers.map(function (L) {
        return '<span><i style="background:' + L.color + '"></i>' + L.label + '</span>';
      }).join('') + '</div>';
  }

  function cardHead(title, right) {
    return '<div class="v8-ct"><h3>' + title + '</h3>' + (right || '') + '</div>';
  }

  /* ---- home dashboard ---- */
  function homeHTML(d) {
    var proj = projects(d);
    var daysInMonth = new Date(d.now.getFullYear(), d.now.getMonth() + 1, 0).getDate();
    var today = d.now.getDate();
    var maxDay = Math.max.apply(null, Object.keys(d.byDay).map(function (k) { return d.byDay[k].total; }).concat([1]));
    var heat = '';
    for (var day = 1; day <= Math.min(today, daysInMonth); day++) {
      var key = iso(new Date(d.now.getFullYear(), d.now.getMonth(), day));
      var info = d.byDay[key];
      var style = '', cls = 'v8-heat' + (day === today ? ' v8-today' : '');
      var tip = day + ' ' + MONTHS[d.now.getMonth()] + ': مفيش دفعات';
      if (info) {
        cls += ' v8-pay';
        style = ' style="background:rgba(6,118,71,' + (0.78 + 0.22 * info.total / maxDay).toFixed(2) + ')"';
        tip = day + ' ' + MONTHS[d.now.getMonth()] + ': ' + fmt(info.total) + ' جنيه\n' +
          info.items.map(function (p) { return p.name + ' — ' + fmt(p.amount) + ' جنيه'; }).join('\n');
      }
      heat += '<button type="button" class="' + cls + '"' + style + ' data-tip="' + esc(tip) + '" aria-label="' + esc(tip) + '">' + day + '</button>';
    }
    var maxPay = Math.max.apply(null, d.pays.map(function (p) { return p.amount; }).concat([1]));
    var payBars = d.pays.length ? '<div class="v8-paybars">' + d.pays.slice().reverse().map(function (p) {
      return '<div class="v8-payrow" data-tip="' + esc(p.name + ' دفع ' + fmt(p.amount) + ' جنيه يوم ' + dayLabel(p.date) + (p.months ? ' (' + p.months + ' شهور)' : '')) + '" tabindex="0">' +
        '<span class="v8-pl">' + esc(p.name) + ' · ' + dayLabel(p.date) + '</span><span class="v8-pa">' + fmt(p.amount) + ' ج</span>' +
        '<span class="v8-track"><i style="width:' + Math.round(p.amount / maxPay * 100) + '%;background:linear-gradient(90deg,' + C.blue + ',' + C.teal + ')"></i></span></div>';
    }).join('') + '</div>'
      : '<div class="v8-empty">لسه مفيش دفعات مسجلة الشهر ده.</div>';

    var gauges = proj.map(function (p, i) {
      var r = 34, len = Math.PI * r, filled = len * clamp(p.pct, 0, 100) / 100;
      return '<button type="button" class="v8-proj' + (i === 0 ? ' on' : '') + '" data-v8-proj="' + i + '" aria-pressed="' + (i === 0) + '" data-tip="' + esc(p.name + ': ' + p.pct + '% — دوس للتفاصيل') + '">' +
        '<svg class="v8-gauge" viewBox="0 0 84 50" aria-hidden="true">' +
        '<path d="M8 44 A34 34 0 0 1 76 44" fill="none" stroke="#e6edfb" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M8 44 A34 34 0 0 1 76 44" fill="none" stroke="' + p.color + '" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + filled.toFixed(1) + ' ' + len.toFixed(1) + '"/>' +
        '<text x="42" y="42" text-anchor="middle" font-size="15">' + p.pct + '%</text></svg>' +
        '<b>' + esc(p.name) + '</b><small>' + esc(p.small) + '</small></button>';
    }).join('');

    var projTable = '<table class="v8-table"><thead><tr><th>المشروع</th><th>الحالة</th><th>%</th></tr></thead><tbody>' +
      proj.map(function (p) {
        return '<tr data-tip="' + esc(p.detail) + '" tabindex="0"><td>' + esc(p.name) + '</td>' +
          '<td><span class="v8-pill ' + p.pill + '">' + esc(p.status) + '</span></td><td>' + p.pct + '%</td></tr>';
      }).join('') + '</tbody></table>';

    var events = [
      { color: C.pink, text: '«نونو» اتبعت لمراجعة Amazon KDP', sub: 'كتاب تلوين · 9.99$ · المراجعة لحد 72 ساعة', amt: '' }
    ].concat(d.pays.slice().reverse().slice(0, 4).map(function (p) {
      return { color: C.green, text: esc(p.name) + ' دفع', sub: dayLabel(p.date) + (p.months ? ' · ' + p.months + ' شهور' : ''), amt: fmt(p.amount) + ' ج' };
    })).concat([
      { color: C.teal, text: 'كورس الإدارة 100 ساعة جاهز', sub: '153 صفحة · مستني يتبعت للأكاديمية', amt: '' }
    ]);
    var timeline = '<div class="v8-timeline">' + events.map(function (e) {
      return '<div class="v8-ev"><i class="v8-dot" style="background:' + e.color + '"></i>' +
        '<span class="v8-et">' + e.text + '<small>' + esc(e.sub) + '</small></span>' +
        (e.amt ? '<span class="v8-amt">' + e.amt + '</span>' : '') + '</div>';
    }).join('') + '</div>';

    return '<section class="v8" data-v8="premium-v8" dir="rtl" aria-label="لوحة متابعة الكوتش">' +
      '<div class="v8-head"><div><div class="v8-hi">أهلًا يا د. إسلام 👋</div>' +
      '<h1>لوحة المتابعة</h1><div class="v8-sub">' + MONTHS[d.now.getMonth()] + ' ماشي إزاي؟ كل حاجة قدامك هنا.</div></div>' +
      '<nav class="v8-seg" aria-label="الفترة"><button type="button" class="on" data-v8-seg="month">الشهر ده</button>' +
      '<a href="coach-live.html">آخر 7 أيام</a><button type="button" data-v8-seg="projects">المشاريع</button></nav></div>' +
      kpisHTML(d) +
      '<div class="v8-row">' +
        '<div class="v8-card">' + cardHead('فلوس الشهر',
          '<span class="v8-mode"><button type="button" class="on" data-v8-mode="cum">تراكمي</button>' +
          '<button type="button" data-v8-mode="each">كل دفعة</button></span>') +
          '<div class="v8-big">' + fmt(d.revenue) + ' <small>جنيه</small> <span class="v8-up">' + d.goalPct + '% من الهدف</span></div>' +
          '<div class="v8-cap">من ' + d.pays.length + ' دفعة · دوس أو مرّر على الرسم</div>' +
          '<canvas id="v8Rev" role="img" aria-label="رسم فلوس الشهر"></canvas></div>' +
        '<div class="v8-card">' + cardHead('المتدربين', '<span class="v8-chip">آخر 7 أيام</span>') +
          donutHTML(d, false) +
          '<div class="v8-cap" style="margin-top:7px">' + d.active + ' بيتمرنوا و' + d.late + ' عايزين متابعة من أصل ' + d.total + '.</div></div>' +
      '</div>' +
      '<div class="v8-rowb">' +
        '<div class="v8-card">' + cardHead('التقدم', '<span class="v8-chip">الشهر ده</span>') + barsHTML(d) + '</div>' +
        '<div class="v8-card">' + cardHead('من المتدرب للفلوس') + funnelHTML(d) + '</div>' +
      '</div>' +
      '<div class="v8-rowb">' +
        '<div class="v8-card">' + cardHead('أيام الدفع في ' + MONTHS[d.now.getMonth()]) +
          '<div class="v8-heatrow">' + heat + '</div>' +
          '<div class="v8-day"><span>1 ' + MONTHS[d.now.getMonth()] + '</span><span>النهارده ' + today + '</span></div>' +
          '<div class="v8-cap" style="margin-top:5px">الأخضر يعني فيه دفعة اليوم ده، وكل ما غمق المبلغ أكبر.</div></div>' +
        '<div class="v8-card">' + cardHead('دفعات الشهر', '<span class="v8-chip">' + d.pays.length + ' دفعة</span>') +
          payBars +
          '<div class="v8-goalleft">' + (d.left > 0
            ? 'فاضل ' + fmt(d.left) + ' جنيه على هدف ' + fmt(GOAL) + ' — قربت يا بطل 💪'
            : 'وصلت لهدف ' + fmt(GOAL) + ' جنيه الشهر ده 🎉') + '</div></div>' +
      '</div>' +
      '<div id="v8Projects">' + cardHead('مشروعاتي', '<span class="v8-chip">دوس على أي مشروع</span>') +
        '<div class="v8-gauges">' + gauges + '</div>' +
        '<div class="v8-detail" data-v8-detail style="margin-top:8px"><b>' + esc(proj[0].name) + ' — ' + proj[0].pct + '%</b><br>' + esc(proj[0].detail) + '</div></div>' +
      '<div class="v8-tables">' +
        '<div class="v8-card">' + cardHead('مشروعاتي') + projTable + '</div>' +
        '<div class="v8-card">' + cardHead('آخر حاجة حصلت') + timeline + '</div>' +
      '</div></section>';
  }

  function stripHTML(d, page) {
    var t = PAGE_TITLES[page] || ['لوحة الكوتش', 'أرقامك على طول قدامك'];
    return '<section class="v8 v8-strip" data-v8="premium-v8" dir="rtl" aria-label="ملخص الكوتش">' +
      '<div class="v8-head"><div><div class="v8-hi">أهلًا يا د. إسلام 👋</div>' +
      '<h2>' + t[0] + '</h2><div class="v8-sub">' + t[1] + ' · ' + MONTHS[d.now.getMonth()] + '</div></div>' +
      '<nav class="v8-seg" aria-label="الفترة"><button type="button" class="on" data-v8-seg="month">الشهر ده</button>' +
      '<a href="coach-live.html">آخر 7 أيام</a><a href="coach-home.html">المشاريع</a></nav></div>' +
      kpisHTML(d) +
      '<div class="v8-stripgrid">' +
        '<div class="v8-card">' + cardHead('المتدربين') + donutHTML(d, true) + '</div>' +
        '<div class="v8-card">' + cardHead('من المتدرب للفلوس') + funnelHTML(d) + '</div>' +
        '<div class="v8-card v8-wide">' + cardHead('التقدم') + barsHTML(d) + '</div>' +
      '</div></section>';
  }

  /* ---- tooltip ---- */
  var tipEl = null;
  function tip() {
    if (!tipEl) {
      tipEl = document.createElement('div');
      tipEl.id = 'v8Tip'; tipEl.setAttribute('role', 'tooltip');
      document.body.appendChild(tipEl);
    }
    return tipEl;
  }
  function showTip(text, x, y) {
    var el = tip();
    el.textContent = text;
    el.classList.add('show');
    var w = el.offsetWidth, h = el.offsetHeight;
    el.style.left = clamp(x - w / 2, 8, Math.max(8, window.innerWidth - w - 8)) + 'px';
    el.style.top = (y - h - 12 < 8 ? y + 16 : y - h - 12) + 'px';
  }
  function hideTip() { if (tipEl) tipEl.classList.remove('show'); }
  function bindTips(root) {
    root.addEventListener('pointerover', function (e) {
      var t = e.target.closest && e.target.closest('[data-tip]');
      if (t && root.contains(t)) showTip(t.getAttribute('data-tip'), e.clientX, e.clientY);
    });
    root.addEventListener('pointermove', function (e) {
      var t = e.target.closest && e.target.closest('[data-tip]');
      if (t && root.contains(t) && e.target.id !== 'v8Rev') showTip(t.getAttribute('data-tip'), e.clientX, e.clientY);
    });
    root.addEventListener('pointerout', function (e) {
      if (e.target.closest && e.target.closest('[data-tip]')) hideTip();
    });
    root.addEventListener('focusin', function (e) {
      var t = e.target.closest && e.target.closest('[data-tip]');
      if (t) { var r = t.getBoundingClientRect(); showTip(t.getAttribute('data-tip'), r.left + r.width / 2, r.top); }
    });
    root.addEventListener('focusout', hideTip);
    window.addEventListener('scroll', hideTip, { passive: true });
  }

  /* ---- revenue canvas ---- */
  function bindRevenue(root, d) {
    var canvas = root.querySelector('#v8Rev');
    if (!canvas) return;
    var mode = 'cum', points = [];
    function series() {
      if (mode === 'each') {
        return d.pays.map(function (p) {
          return { v: p.amount, tip: p.name + '\n' + fmt(p.amount) + ' جنيه · ' + dayLabel(p.date) };
        });
      }
      var cum = 0, out = [{ v: 0, tip: 'أول الشهر: 0 جنيه' }];
      Object.keys(d.byDay).sort().forEach(function (k) {
        cum += d.byDay[k].total;
        out.push({ v: cum, tip: dayLabel(k) + '\nالتراكمي: ' + fmt(cum) + ' جنيه\n' +
          d.byDay[k].items.map(function (p) { return p.name + ' — ' + fmt(p.amount) + ' ج'; }).join('\n') });
      });
      return out;
    }
    function draw() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      var dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
      var ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var W = rect.width, H = rect.height, pad = { t: 12, b: 18, l: 6, r: 8 };
      var data = series();
      var max = Math.max.apply(null, data.map(function (p) { return p.v; }).concat([GOAL * 0.2, 1])) * 1.12;
      points = data.map(function (p, i) {
        return {
          x: pad.l + (data.length === 1 ? (W - pad.l - pad.r) / 2 : i / (data.length - 1) * (W - pad.l - pad.r)),
          y: H - pad.b - p.v / max * (H - pad.t - pad.b), tip: p.tip
        };
      });
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(76,125,255,.16)'; ctx.lineWidth = 1;
      for (var g = 0; g <= 3; g++) {
        var gy = pad.t + g * (H - pad.t - pad.b) / 3;
        ctx.beginPath(); ctx.moveTo(pad.l, gy); ctx.lineTo(W - pad.r, gy); ctx.stroke();
      }
      if (mode === 'cum' && GOAL <= max) {
        var goalY = H - pad.b - GOAL / max * (H - pad.t - pad.b);
        ctx.strokeStyle = C.pink; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(pad.l, goalY); ctx.lineTo(W - pad.r, goalY); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#c2437c'; ctx.font = '700 10px "Readex Pro",sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('الهدف ' + fmt(GOAL), pad.l + 2, goalY - 4);
      }
      var grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, 'rgba(76,125,255,.4)'); grad.addColorStop(1, 'rgba(51,199,199,.04)');
      ctx.beginPath();
      points.forEach(function (p, i) { i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
      ctx.lineTo(points[points.length - 1].x, H - pad.b);
      ctx.lineTo(points[0].x, H - pad.b); ctx.closePath();
      ctx.fillStyle = grad; ctx.fill();
      ctx.beginPath();
      points.forEach(function (p, i) { i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); });
      ctx.strokeStyle = C.blue; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
      points.forEach(function (p) {
        ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7);
        ctx.fillStyle = '#fff'; ctx.fill();
        ctx.strokeStyle = C.purple; ctx.lineWidth = 2.4; ctx.stroke();
      });
      if (!d.pays.length) {
        ctx.fillStyle = '#4c5d7d'; ctx.font = '700 12px "Readex Pro",sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('لسه مفيش دفعات الشهر ده', W / 2, H / 2);
      }
    }
    function hover(e) {
      if (!points.length) return;
      var rect = canvas.getBoundingClientRect();
      var x = e.clientX - rect.left, best = null, bd = 1e9;
      points.forEach(function (p) { var dd = Math.abs(p.x - x); if (dd < bd) { bd = dd; best = p; } });
      if (best) showTip(best.tip, rect.left + best.x, rect.top + best.y);
    }
    canvas.addEventListener('pointermove', hover);
    canvas.addEventListener('pointerdown', hover);
    canvas.addEventListener('pointerleave', hideTip);
    root.querySelectorAll('[data-v8-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-v8-mode');
        root.querySelectorAll('[data-v8-mode]').forEach(function (x) { x.classList.toggle('on', x === b); });
        hideTip(); draw();
      });
    });
    if (window.ResizeObserver) new ResizeObserver(draw).observe(canvas);
    window.addEventListener('resize', draw);
    draw();
    /* redraw once the (initially hidden) app becomes visible */
    var iv = setInterval(function () {
      if (canvas.getBoundingClientRect().width) { draw(); clearInterval(iv); }
    }, 300);
    setTimeout(function () { clearInterval(iv); }, 15000);
  }

  function bind(root, d) {
    bindTips(root);
    bindRevenue(root, d);
    root.querySelectorAll('[data-v8-leg]').forEach(function (b) {
      b.addEventListener('click', function () {
        var wrap = b.closest('.v8-card') || root;
        wrap.querySelectorAll('[data-v8-leg]').forEach(function (x) { x.classList.toggle('on', x === b); });
        var active = b.getAttribute('data-v8-leg') === 'active';
        var num = wrap.querySelector('[data-v8-center]'), lbl = wrap.querySelector('[data-v8-center-lbl]');
        if (num) num.textContent = active ? d.active : d.late;
        if (lbl) lbl.textContent = active ? 'بيتمرنوا' : 'عايزين متابعة';
        var r = b.getBoundingClientRect();
        showTip(b.getAttribute('data-tip'), r.left + r.width / 2, r.top);
      });
    });
    var proj = projects(d);
    root.querySelectorAll('[data-v8-proj]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = proj[+b.getAttribute('data-v8-proj')];
        root.querySelectorAll('[data-v8-proj]').forEach(function (x) {
          x.classList.toggle('on', x === b);
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        var det = root.querySelector('[data-v8-detail]');
        if (det && p) det.innerHTML = '<b>' + esc(p.name) + ' — ' + p.pct + '%</b><br>' + esc(p.detail);
      });
    });
    root.querySelectorAll('[data-v8-seg]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('data-v8-seg') === 'projects') {
          var el = root.querySelector('#v8Projects');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          root.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ---- boot: session + coach role first, nothing renders before that ---- */
  waitClient().then(function (sb) {
    if (!sb) return null;
    return sb.auth.getSession().then(function (res) {
      var session = res && res.data && res.data.session;
      if (!session) return null;
      return sb.from('profiles').select('role').eq('id', session.user.id).maybeSingle()
        .then(function (pr) {
          if (!pr.data || pr.data.role !== 'coach') return null;
          return fetchData(sb);
        });
    });
  }).then(function (d) {
    if (!d || document.querySelector('[data-v8="premium-v8"]')) return;
    var page = (location.pathname.split('/').pop() || '').toLowerCase();
    var wrap = document.createElement('div');
    var root;
    if (page === 'coach-home.html') {
      wrap.innerHTML = homeHTML(d);
      root = wrap.firstElementChild;
      var app = document.getElementById('app');
      if (!app) return;
      var top = app.querySelector('.cch-top');
      if (top && top.parentNode === app) app.insertBefore(root, top.nextSibling);
      else app.insertBefore(root, app.firstChild);
    } else {
      wrap.innerHTML = stripHTML(d, page);
      root = wrap.firstElementChild;
      var main = document.querySelector('.cch-main') || document.querySelector('main') || document.body;
      main.insertBefore(root, main.firstChild);
    }
    document.documentElement.setAttribute('data-v8', 'premium-v8');
    bind(root, d);
  }).catch(function () { /* stay silent: no fake numbers, page works as before */ });
})();
