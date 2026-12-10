/* instinct.js — لوحة تحكم الأتمتة.
   كل الأرقام والصفوف من status.json الحقيقي + مراقبة قاعدة البيانات لايف عبر Supabase Realtime.
   الصفحة محمية: مفيش حاجة بتظهر غير لما نتأكد إن الحساب حساب الكوتش. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var sb = supabase.createClient(SB.url, SB.key);

  var OWNER = { 'انستنكت': ['المساعد الذكي', '(AI Agent)'], 'أنا': ['أنا', '(Me)'], 'الشات التاني': ['الشات التاني', '(AI Agent)'] };
  var ORD = { rd: 0, go: 1, ok: 2, wt: 3 };
  var CIRC = 389.6;
  var LS_S = 'inst.solved.v1', LS_F = 'inst.fix.v1';
  var J = null, COACH = null, LAST = '', PREV = {}, KNOWN = {}, FIXES = [], SOLVED = {}, FILTER = '';
  var FILTER_NAME = { open: 'لسه مفتوح', reply: 'مستني ردك', ok: 'تم بنجاح', go: 'جاري العمل', wt: 'في الانتظار' };
  var WAIT_RE = /(بانتظار الرد|مستني|بانتظار ردك|محتاج قرار|متوقف)/;
  var OPENASK = {}, SEL = {};
  var GMODE = ls('inst.gauge.v1', 'doable');
  var SHOWALL = false, MOBILE_LIMIT = 12, LASTMOB = null;
  function isMob() { try { return !!(window.matchMedia && window.matchMedia('(max-width:768px)').matches); } catch (e) { return false; } }
  function daysInfo() { var n = new Date(); return { day: n.getDate(), dim: new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate() }; }
  function paintGauge() { [['gDo', 'doable'], ['gTasks', 'tasks'], ['gDays', 'days']].forEach(function (p) { var el = $(p[0]); if (el) el.classList.toggle('on', GMODE === p[1]); }); }

  /* ── أدوات ───────────────────────────────────────────── */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ls(k, d) { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } }
  function lsw(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function mins(v) { var m = /^(\d{1,2}):(\d{2})$/.exec(String(v || '')); return m ? (+m[1]) * 60 + (+m[2]) : null; }
  function fromMin(n) { n = ((Math.round(n) % 1440) + 1440) % 1440; return String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0'); }
  function addMin(v, d) { var n = mins(v); return n == null ? v : fromMin(n + d); }
  function isTime(v) { return /^\d{1,2}:\d{2}$/.test(String(v || '')); }
  function ago(ms) { var s = Math.max(0, Math.round(ms / 1000)); if (s < 60) return 'الآن'; var m = Math.round(s / 60); if (m < 60) return 'قبل ' + m + ' دقيقة'; var h = Math.round(m / 60); return 'قبل ' + h + ' ساعة'; }
  var toastT = null;
  function toast(t) { var el = $('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 4200); }

  /* ── بوابة الحماية ───────────────────────────────────── */
  function deny(kind) {
    var b = $('gB');
    if (kind === 'signin') {
      $('gT').textContent = 'لازم تسجّل دخول الأول';
      $('gP').textContent = 'الصفحة بتفتح من حساب د. إسلام.';
      b.hidden = false; b.textContent = 'تسجيل الدخول';
    } else {
      $('gT').textContent = 'الحساب اللي داخل مش حساب د. إسلام';
      $('gP').textContent = 'الصفحة بتفتح من حساب الكوتش بس.';
      b.hidden = true;
    }
  }
  (async function gate() {
    var s = null;
    try { var r = await sb.auth.getSession(); s = r && r.data && r.data.session; } catch (e) { }
    if (!s) return deny('signin');
    var role = '';
    try { var p = await sb.from('profiles').select('role').eq('id', s.user.id).maybeSingle(); role = (p && p.data && p.data.role) || ''; } catch (e) { }
    if (role !== 'coach') return deny('denied');
    $('gate').hidden = true; $('app').hidden = false;
    start();
  })();

  /* ── بيانات status.json ──────────────────────────────── */
  /* المهام الديمو اتلغت نهائيًا. البنود اللي مش شغل (تذكيرات بعيدة / أتمتة يومية / مهام نوشن)
     بتطلع في شريط «متابعة يومية» تحت الجدول، مش في جدول الشغل ولا في حسابه. */
  var DAILY_RE = /(دومين|الصلاة والأذكار|آخر كل يوم|نوشن)/;
  function allTasks() {
    var a = (J && Array.isArray(J.tasks)) ? J.tasks.slice() : [];
    var have = {};
    a.forEach(function (t) { if (t && t.id) have[t.id] = 1; });
    ((COACH && Array.isArray(COACH.tasks)) ? COACH.tasks : []).forEach(function (t) {
      if (t && t.id && !have[t.id]) { a.push(t); have[t.id] = 1; }
    });
    return a.filter(function (t) { return !/ديمو/.test(String(t.title || '')); });
  }
  function isDaily(t) { return DAILY_RE.test(String(t.title || '')); }
  function waitsOnMe(t) { return WAIT_RE.test(String(t.status || '')); }
  function waLink(txt) { return 'https://wa.me/16508702892?text=' + encodeURIComponent(txt); }
  function selKeys() { return Object.keys(SEL).filter(function (k) { return SEL[k] && titleOf(k) !== k; }); }
  function paintSel() {
    var ks = selKeys(), bar = $('selbar');
    if (!bar) return;
    if (!ks.length) { bar.hidden = true; return; }
    bar.hidden = false;
    var ts = ks.map(function (k) { return titleOf(k); });
    $('selCount').textContent = ks.length;
    $('selDo').href = waLink('اعمل المهام دي:\n' + ts.map(function (t, i) { return (i + 1) + ') ' + t; }).join('\n'));
    $('selDn').href = waLink('خلصت المهام دي:\n' + ts.map(function (t, i) { return (i + 1) + ') ' + t; }).join('\n'));
  }
  function tasks() { return allTasks().filter(function (t) { return !isDaily(t); }); }
  function dailyTasks() { return allTasks().filter(isDaily); }
  function isOpen(t) { var s = String(t.status || ''); return !(s === 'تم بنجاح' || s === 'تم ينفذ' || s === 'خلص' || /^(خلصت|اتقفل)/.test(s)); }
  function etaOf(t) { return isTime(t.eta) ? t.eta : ''; }
  function titleOf(id) { var t = tasks().filter(function (x) { return x.id === id; })[0]; return t ? t.title : id; }
  function fixFor(t) {
    var e = etaOf(t); if (!e) return null;
    for (var i = FIXES.length - 1; i >= 0; i--) {
      var f = FIXES[i];
      if (f.id === t.id && f.from === e && (Date.now() - f.at) < 12 * 3600e3) return f;
    }
    return null;
  }

  /* التضارب = اللي مسجّل فعلاً في conflicts جوه status.json بس. مفيش استنتاج. */
  function conflicts() {
    var out = [];
    ((J && J.conflicts) || []).forEach(function (c) {
      var text = typeof c === 'string' ? c : (c.title || c.text || JSON.stringify(c));
      out.push({ key: 'c:' + text, kind: 'json', text: text, raw: c });
    });
    return out.filter(function (c) { var at = SOLVED[c.key]; return !(at && (Date.now() - at) < 12 * 3600e3); });
  }

  function etaText(t) {
    var e = String(t.eta == null ? '' : t.eta).trim();
    if (e && e !== 'غير متوفر' && e !== '-') return e;
    return isOpen(t) ? 'بتتحدث' : 'خلصت';
  }
  /* المهمة اللي شغالة دلوقتي: لو status.json فيها current/running بنمشي عليها.
     غير كده، من المهام اللي حالتها «شغال عليها» بناخد اللي توقيتها أقرب للساعة دلوقتي. */
  function runningId() {
    var open = tasks().filter(function (t) { return t.status === 'شغال عليها'; });
    if (!open.length) return '';
    for (var i = 0; i < open.length; i++) if (open[i].current === true || open[i].running === true) return open[i].id;
    var d = new Date(), nm = d.getHours() * 60 + d.getMinutes(), best = '', bd = 1e9;
    open.forEach(function (t) {
      var m = /(\d{1,2}):(\d{2})/.exec(String(t.eta || ''));
      if (!m) return;
      var v = (+m[1]) * 60 + (+m[2]), k = Math.abs(v - nm);
      k = Math.min(k, 1440 - k);
      if (k < bd) { bd = k; best = t.id; }
    });
    return best || open[0].id;
  }
  function statusOf(t, runId) {
    if (!isOpen(t)) return ['تم بنجاح', 'ok'];
    if (t.status === 'شغال عليها') return (t.id === runId) ? ['جاري العمل', 'go'] : ['في الانتظار', 'wt'];
    return ['في الانتظار', 'wt'];
  }

  /* ── الجدول ──────────────────────────────────────────── */
  function rowsOf(cf) {
    var rows = [], runId = runningId();
    if (cf.length) rows.push({ key: '__cf', title: 'معالجة التضارب في التوقيت والمواعيد', own: ['أنا', '(Me)'], eta: 'فوري', adj: '', st: ['تضارب', 'rd'], ord: 0, i: -1, open: true, reply: false });
    tasks().forEach(function (t, i) {
      var st = statusOf(t, runId);
      var f = fixFor(t);
      rows.push({
        key: t.id, title: t.title, own: OWNER[t.owner] || [t.owner || 'أنا', ''], i: i,
        eta: f ? f.to : etaText(t),
        adj: f ? '<i class="adj">معدّل</i>' : '', st: st, ord: ORD[st[1]],
        open: isOpen(t), reply: waitsOnMe(t), ask: String(t.ask || ''), note: String(t.note || '')
      });
    });
    rows.sort(function (a, b) { return (a.ord - b.ord) || (a.i - b.i); });
    return rows;
  }

  function rowPass(r) {
    if (!FILTER) return true;
    if (FILTER === 'open') return !!r.open;
    if (FILTER === 'reply') return !!r.reply;
    return r.st[1] === FILTER;
  }
  function paintFilter() {
    var map = { bsOk: 'ok', bsGo: 'go', bsWt: 'wt', rLeft: 'open', rWait: 'reply' };
    Object.keys(map).forEach(function (id) {
      var el = $(id);
      if (el) el.classList.toggle('on', FILTER === map[id]);
    });
    var fb = $('fbar');
    if (fb) fb.hidden = !FILTER;
  }
  function setFilter(f) {
    FILTER = (FILTER === f) ? '' : f;
    LAST = '';
    render();
    paintFilter();
  }

  function renderTable(rows) {
    var total = rows.length;
    rows = rows.filter(rowPass);
    var MOB = isMob(), shown = rows;
    if (MOB && !SHOWALL && rows.length > MOBILE_LIMIT) shown = rows.slice(0, MOBILE_LIMIT);
    var sig = FILTER + '|' + (SHOWALL ? 'S' : 's') + (MOB ? 'm' : 'd') + '|' + JSON.stringify(rows.map(function (r) { return [r.key, r.st[0], r.eta, r.reply ? 'a' : '', SEL[r.key] ? '1' : '']; }));
    if (sig === LAST) return false;
    if (FILTER && $('fbarTxt')) $('fbarTxt').textContent = 'مفلتر: ' + (FILTER_NAME[FILTER] || '') + ' · ' + rows.length + ' من ' + total;
    var html = shown.map(function (r) {
      var cls = [];
      if (KNOWN[r.key] && PREV[r.key] && PREV[r.key] !== r.st[0]) cls.push('flash');
      if (!KNOWN[r.key]) cls.push('in');
      if (r.reply) cls.push('ask');
      var q = r.reply ? '<span class="qi" title="مستني ردك">؟</span>' : '';
      var ck = (r.key === '__cf') ? '' : '<label class="ck"><input type="checkbox" data-k="' + esc(r.key) + '"' + (SEL[r.key] ? ' checked' : '') + '></label>';
      var hasDet = r.reply || !!r.note;
      var btn = hasDet ? '<button class="askb" type="button" data-k="' + esc(r.key) + '">' + (r.reply ? 'رد' : 'تفاصيل') + '</button>' : '';
      var row = '<tr data-k="' + esc(r.key) + '"' + (cls.length ? ' class="' + cls.join(' ') + '"' : '') + '>' +
        '<td data-l=""><div class="tt">' + ck + q + esc(r.title) + '</div></td>' +
        '<td data-l="المسؤول"><div class="tw2">' + esc(r.own[0]) + '<small>' + esc(r.own[1]) + '</small></div></td>' +
        '<td data-l="التوقيت المتوقع"><div class="tm">' + esc(r.eta) + (r.adj || '') + '</div></td>' +
        '<td data-l="الحالة"><span class="st ' + r.st[1] + '">' + esc(r.st[0]) + '</span>' + btn + '</td></tr>';
      if (r.reply) {
        row += '<tr class="det" data-d="' + esc(r.key) + '"' + (OPENASK[r.key] ? '' : ' hidden') + '><td colspan="4">' +
          '<div class="detb">' +
          '<p class="detq">' + (r.ask ? esc(r.ask) : 'محتاج قرار منك') + '</p>' +
          '<div class="deta">' +
          '<a class="wab do" href="' + esc(waLink('اعمل مهمة: ' + r.title)) + '" target="_blank" rel="noopener">اعملها</a>' +
          '<a class="wab2 dn" href="' + esc(waLink('خلصت مهمة: ' + r.title)) + '" target="_blank" rel="noopener">خلصتها</a>' +
          '</div>' +
          '<p class="detn">الزرارين بيفتحوا واتساب برسالة جاهزة — مفيش حاجة بتتغير هنا، الاعتماد عندك لما تبعت الرسالة.</p>' +
          '</div></td></tr>';
      } else if (r.note) {
        row += '<tr class="det" data-d="' + esc(r.key) + '"' + (OPENASK[r.key] ? '' : ' hidden') + '><td colspan="4">' +
          '<div class="detb">' +
          '<p class="detq">' + esc(r.note) + '</p>' +
          '<p class="detn">القرار اتاخد — البند شغال عليه دلوقتي.</p>' +
          '</div></td></tr>';
      }
      return row;
    }).join('');
    $('tb').innerHTML = html || '<tr><td colspan="4" class="tt" style="color:#7c8899">' + (FILTER ? 'مفيش بنود في الفلتر ده.' : 'مفيش بنود مسجلة في status.json دلوقتي.') + '</td></tr>';
    var more = $('mMore');
    if (more) {
      var cut = MOB && !SHOWALL && rows.length > MOBILE_LIMIT;
      more.hidden = !cut;
      if (cut && $('bShowAll')) $('bShowAll').textContent = 'إظهار الكل (' + rows.length + ' بند)';
    }
    PREV = {}; rows.forEach(function (r) { PREV[r.key] = r.st[0]; KNOWN[r.key] = 1; });
    LAST = sig;
    return true;
  }

  /* ── عداد الكفاءة ────────────────────────────────────── */
  function renderScore() {
    var all = tasks(), n = all.length, runId = runningId();
    var done = 0, run = 0, wait = 0, reply = 0;
    all.forEach(function (t) {
      var s = statusOf(t, runId)[0];
      if (s === 'تم بنجاح') done++;
      else if (s === 'جاري العمل') run++;
      else { wait++; if (waitsOnMe(t)) reply++; }
    });
    var di = daysInfo();
    var doable = Math.max(0, n - reply);
    var free = n ? Math.round(done / n * 100) : 0;
    var lab = 'نسبة الإنجاز', note = 'خلصت ' + done + ' من ' + n + ' مهمة';
    if (GMODE === 'days') {
      free = Math.round(di.day / di.dim * 100);
      lab = 'تقدم الشهر'; note = 'يوم ' + di.day + ' من ' + di.dim + ' في الشهر';
    } else if (GMODE === 'doable') {
      free = doable ? Math.round(done / doable * 100) : 0;
      lab = 'نسبة الشغل القابل للتنفيذ';
      note = 'خلصت ' + done + ' من ' + doable + ' مهمة قابلة للتنفيذ';
    }
    var arc = $('arc');
    if (arc) arc.setAttribute('stroke-dashoffset', String(CIRC * (1 - free / 100)));
    $('pct').innerHTML = free + '<small>%</small>';
    if ($('rlab')) $('rlab').textContent = lab;
    if ($('rnote')) $('rnote').textContent = note;
    paintGauge();
    var pOk = n ? done / n * 100 : 0, pGo = n ? run / n * 100 : 0, pWt = n ? wait / n * 100 : 0;
    if ($('bsOk')) {
      $('bsOk').style.width = pOk + '%';
      $('bsGo').style.width = pGo + '%';
      $('bsWt').style.width = pWt + '%';
    }
    if ($('lgOk')) {
      $('lgOk').textContent = done; $('lpOk').textContent = Math.round(pOk) + '%';
      $('lgGo').textContent = run; $('lpGo').textContent = Math.round(pGo) + '%';
      $('lgWt').textContent = wait; $('lpWt').textContent = Math.round(pWt) + '%';
    }
    if ($('rLeft')) {
      $('rLeft').textContent = 'فاضل ' + (n - done) + ' مهمة';
      $('rWait').textContent = 'مستني ردك على ' + reply;
      $('rWait').hidden = !reply;
    }
  }

  /* ── كارت التضارب ────────────────────────────────────── */
  function renderConf(cf) {
    var n = cf.length, ok = $('cfOk'), al = $('cfAlert');
    if (!n) {
      ok.hidden = false; al.hidden = true;
      $('bd').hidden = true;
      $('bSolve').hidden = false; $('prev').hidden = true;
      return;
    }
    ok.hidden = true; al.hidden = false;
    $('cfN').textContent = n;
    $('cfT').textContent = n === 1 ? 'تضارب نشط بحاجة لحل' : 'تضاربات نشطة محتاجة حل';
    var btn = $('bSolve');
    btn.disabled = false; btn.textContent = 'حل بضغطة واحدة';
    $('bd').hidden = false; $('bd').textContent = n;
  }

  /* ── سجل الشغل اللايف (منظور الشخص الأول) ─────────────
     كل وكيل بيكتب ملفه في روت الريبو، والصفحة بتدمجهم وترتبهم بالوقت.
     الملف اللي مش موجود بيتخطى من غير أي خطأ. مفيش أي سطر تجريبي. */
  var WL_SIG = '';
  var WL_FILES = [
    ['worklog-instinct.json', 'instinct.html'],
    ['worklog-home.json', 'الصفحة الرئيسية'],
    ['worklog-coach.json', 'لوحة الكوتش'],
    ['worklog-trainee.json', 'بيانات المتدربين'],
    ['worklog.json', 'الصفحة الرئيسية']
  ];
  var WL_PHRASE = { working: 'بعدّل دلوقتي: ', removed: 'شلت: ', done: 'خلصت: ' };

  function wlTime(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function wlText(e) {
    var body = String(e.body || '');
    var pre = WL_PHRASE[e.kind] || '';
    if (pre && body.indexOf(pre.slice(0, -2)) === 0) pre = '';
    return pre + body;
  }
  function renderLog(list, err) {
    var ol = $('wlList'), em = $('wlEmpty');
    if (!ol || !em) return;
    var sig = err ? 'ERR' : JSON.stringify(list.slice(0, 5).map(function (e) {
      return [e.ts, e.actor, e.kind, e.body];
    }));
    if (sig === WL_SIG) return;
    WL_SIG = sig;
    if (err || !list.length) {
      em.hidden = false; ol.hidden = true; ol.innerHTML = '';
      em.textContent = err ? 'مش قادر أقرأ سجل الشغل دلوقتي' : 'مفيش شغل متسجل دلوقتي';
      return;
    }
    em.hidden = true; ol.hidden = false;
    ol.innerHTML = list.slice(0, 5).map(function (e, i) {
      return '<li class="wli' + (i === 0 ? ' cur' : '') + '">' +
        '<div class="wlb"><div class="wlt">' + (i === 0 ? '<span class="wdot" aria-hidden="true"></span>' : '') + '<bdi>' + esc(wlTime(e.ts)) + '</bdi><i>·</i><span>' + esc(e.actor || '') + '</span></div>' +
        '<p>' + esc(wlText(e)) + '</p></div></li>';
    }).join('');
  }
  async function loadLog() {
    var stamp = new Date().getTime();
    var parts = await Promise.all(WL_FILES.map(function (f) {
      return fetch(f[0] + '?v=' + stamp, { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .catch(function () { return null; });
    }));
    var rows = [], ok = 0;
    parts.forEach(function (d, i) {
      if (!d) return;
      ok++;
      var arr = Array.isArray(d) ? d : (d.log || d.entries || []);
      arr.forEach(function (e) {
        if (!e) return;
        rows.push({ ts: e.at || e.ts, actor: e.actor || WL_FILES[i][1], kind: e.kind || '', body: e.text || e.body || '' });
      });
    });
    var seen = {};
    rows = rows.filter(function (e) {
      if (!e.ts || !e.body) return false;
      var k = String(e.ts) + '|' + String(e.body);
      if (seen[k]) return false;
      seen[k] = 1;
      return true;
    });
    rows.sort(function (a, b) { return Date.parse(b.ts) - Date.parse(a.ts); });
    renderLog(rows, !ok);
  }

  /* ── الهيدر ──────────────────────────────────────────── */
  function pill() {
    if (!J) { $('upTxt').textContent = 'مفيش قراية'; return; }
    var t = Date.parse(J.updated_at || J.generated_at || '');
    if (!t) { $('upTxt').textContent = 'مفيش وقت'; return; }
    var d = Date.now() - t;
    $('upTxt').textContent = ago(d);
    $('upPill').classList.toggle('stale', d > 45 * 60e3);
    var lp = $('lp');
    if (d > 45 * 60e3) { $('lpT').textContent = 'البيانات قديمة'; lp.style.background = '#fff8ee'; lp.style.color = '#b45309'; lp.style.borderColor = '#fde3c0'; }
    else { $('lpT').textContent = 'مباشر'; lp.style.background = ''; lp.style.color = ''; lp.style.borderColor = ''; }
  }

  /* ── الرندر الكامل ───────────────────────────────────── */
  function render() {
    if (!J) return;
    var cf = conflicts();
    var changed = renderTable(rowsOf(cf));
    renderScore();
    renderConf(cf);
    pill();
    paintSel();
  }

  async function loadCoach() {
    try {
      var r = await fetch(`status-coach.json?v=${new Date().getTime()}`, { cache: 'no-store' });
      COACH = r.ok ? await r.json() : null;
    } catch (e) { COACH = null; }
  }

  async function load() {
    try {
      var r = await fetch(`status.json?v=${new Date().getTime()}`, { cache: 'no-store' });
      if (!r.ok) throw new Error('http ' + r.status);
      J = await r.json();
      await loadCoach();
      render();
    } catch (e) {
      if (!J) $('tb').innerHTML = '<tr><td colspan="4" class="tt" style="color:#b45309">status.json مش بيتقرأ دلوقتي، بحاول تاني تلقائيًا.</td></tr>';
    }
  }

  /* ── زر حل التضارب: يعرض الخطة الأول، ومفيش أي تطبيق غير بعد تأكيده ── */
  var PENDING = null;
  function plan() {
    var cf = conflicts(); if (!cf.length) return null;
    var items = cf.map(function (c) {
      var r = c.raw;
      if (r && typeof r === 'object' && r.from && r.to) {
        return { key: c.key, id: r.id || '', title: r.task || r.title || c.text, from: r.from, to: r.to };
      }
      return { key: c.key, id: '', title: c.text, from: '', to: '' };
    });
    return { items: items, cf: cf };
  }
  function showPreview() {
    var p = plan(); if (!p) return;
    PENDING = p;
    $('prevList').innerHTML = p.items.map(function (it) {
      return it.to
        ? '<li>«' + esc(it.title) + '» من <bdi>' + esc(it.from) + '</bdi> لـ <bdi>' + esc(it.to) + '</bdi></li>'
        : '<li>«' + esc(it.title) + '» <span class="tag">هيتسجل كمحلول</span></li>';
    }).join('');
    $('prevNote').textContent = 'مفيش حاجة هتتغير لحد لما تأكد، ومفيش أي إشعار هيتبعت لحد.';
    $('prev').hidden = false;
    $('bSolve').hidden = true;
  }
  function cancelPlan() {
    PENDING = null;
    $('prev').hidden = true;
    $('bSolve').hidden = false;
  }
  function confirmPlan() {
    if (!PENDING) return;
    var yes = $('bYes');
    yes.disabled = true; yes.textContent = 'بيسجل…';
    var added = 0;
    PENDING.items.forEach(function (it) {
      SOLVED[it.key] = Date.now();
      if (it.to) { FIXES.push({ id: it.id, from: it.from, to: it.to, at: Date.now() }); added++; }
    });
    lsw(LS_S, SOLVED); lsw(LS_F, FIXES);
    setTimeout(function () {
      yes.disabled = false; yes.textContent = 'تأكيد الحل';
      PENDING = null;
      $('prev').hidden = true;
      $('bSolve').hidden = false;
      LAST = ''; KNOWN = {}; PREV = {};
      render();
      toast(added ? ('اتسجل حل التضارب: ' + added + ' مهمة اتأجلت لوقت فاضي') : 'اتسجل حل التضارب');
    }, 420);
  }

  /* ── مراقبة قاعدة البيانات (Supabase Realtime) ────────── */
  var TNAME = { messages: 'رسالة شات', diet_logs: 'تسجيل تغذية', set_logs: 'تسجيل تمرين', checkins: 'متابعة أسبوعية', weight_logs: 'تسجيل وزن', diet_water: 'تسجيل مياه' };
  function dbLive() {
    try {
      var ch = sb.channel('instinct-db');
      ['messages', 'diet_logs', 'set_logs', 'checkins', 'weight_logs', 'diet_water'].forEach(function (t) {
        ch.on('postgres_changes', { event: 'INSERT', schema: 'public', table: t }, function () {
          var w = $('dbw'); w.classList.add('hot');
          $('dbT').textContent = 'نشاط جديد: ' + (TNAME[t] || t) + ' · ' + new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
          setTimeout(function () { w.classList.remove('hot'); }, 6000);
        });
      });
      ch.subscribe(function (s) {
        if (s === 'SUBSCRIBED') $('dbT').textContent = 'قاعدة البيانات: متصلة لايف';
        else if (s === 'CHANNEL_ERROR' || s === 'TIMED_OUT') $('dbT').textContent = 'قاعدة البيانات: المراقبة مش متاحة';
      });
    } catch (e) { $('dbT').textContent = 'قاعدة البيانات: المراقبة مش متاحة'; }
  }

  /* ── زرار التحديث في الهيدر ─────────────────────────── */
  async function refreshAll() {
    var p = $('upPill');
    if (!p || p.classList.contains('busy')) return;
    p.classList.add('busy'); p.disabled = true;
    try { await Promise.all([load(), loadLog()]); } catch (e) { }
    LAST = ''; render();
    p.classList.remove('busy'); p.disabled = false;
    toast('اتحدثت البيانات دلوقتي');
  }

  /* ── تشغيل ───────────────────────────────────────────── */
  function start() {
    SOLVED = ls(LS_S, {}); FIXES = ls(LS_F, []);
    FIXES = FIXES.filter(function (f) { return f && f.id && f.to; });
    load(); dbLive(); loadLog();
    setInterval(load, 3000);
    setInterval(loadLog, 4000);
    setInterval(pill, 1000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
    $('bSolve').addEventListener('click', showPreview);
    $('bYes').addEventListener('click', confirmPlan);
    $('bNo').addEventListener('click', cancelPlan);
    $('bReload').addEventListener('click', function () { LAST = ''; load(); toast('بنقرأ status.json من جديد'); });
    $('upPill').addEventListener('click', refreshAll);
    [['bsOk', 'ok'], ['bsGo', 'go'], ['bsWt', 'wt'], ['rLeft', 'open'], ['rWait', 'reply']].forEach(function (p) {
      var el = $(p[0]);
      if (el) el.addEventListener('click', function () { setFilter(p[1]); });
    });
    $('fClear').addEventListener('click', function () { FILTER = ''; LAST = ''; render(); paintFilter(); });
    if ($('bShowAll')) $('bShowAll').addEventListener('click', function () { SHOWALL = true; LAST = ''; render(); });
    LASTMOB = isMob();
    window.addEventListener('resize', function () {
      var m = isMob();
      if (m !== LASTMOB) { LASTMOB = m; if (!m) SHOWALL = false; LAST = ''; render(); }
    });
    $('gDo').addEventListener('click', function () { GMODE = 'doable'; lsw('inst.gauge.v1', GMODE); renderScore(); });
    $('gTasks').addEventListener('click', function () { GMODE = 'tasks'; lsw('inst.gauge.v1', GMODE); renderScore(); });
    $('gDays').addEventListener('click', function () { GMODE = 'days'; lsw('inst.gauge.v1', GMODE); renderScore(); });
    $('tb').addEventListener('change', function (ev) {
      var c = ev.target;
      if (!c || c.type !== 'checkbox' || !c.getAttribute('data-k')) return;
      SEL[c.getAttribute('data-k')] = !!c.checked;
      paintSel();
    });
    $('selAll').addEventListener('click', function () {
      [].slice.call(document.querySelectorAll('#tb tr[data-k]')).forEach(function (tr) { SEL[tr.getAttribute('data-k')] = true; });
      LAST = ''; render();
    });
    $('selNone').addEventListener('click', function () { SEL = {}; LAST = ''; render(); });
    $('tb').addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null;
      if (!b) return;
      var k = b.getAttribute('data-k');
      if (!k) return;
      if (b.classList.contains('askb')) { OPENASK[k] = !OPENASK[k]; LAST = ''; render(); }
    });
    $('bMore').addEventListener('click', function (e) { e.stopPropagation(); $('menu').classList.toggle('open'); });
    document.addEventListener('click', function () { $('menu').classList.remove('open'); });
    $('bBell').addEventListener('click', function () {
      var cf = conflicts();
      if (!cf.length) return toast('مفيش تنبيهات · مفيش تضارب نشط');
      document.querySelector('.cf').scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast(cf.length === 1 ? 'فيه تضارب واحد محتاج حل' : 'فيه ' + cf.length + ' تضاربات محتاجة حل');
    });
  }
})();
