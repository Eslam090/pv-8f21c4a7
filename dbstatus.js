/* dbstatus.js — داتا لوحة المتابعة من الجدول المحمي public.live_status (صف واحد: id='live').
   القراءة بجلسة كوتش/مالك بس. بيرجع نفس شكل الـJSON القديم اللي الصفحات بتفهمه. */
(function () {
  function cli() {
    if (window.__sb) return window.__sb;
    if (window.supabase && window.SB) { window.__sb = supabase.createClient(SB.url, SB.key); return window.__sb; }
    return null;
  }
  function gated() { return Object.assign(new Error('gated'), { gated: true }); }
  window.DBGET = function (kind) {
    return (async function () {
      var sb = cli();
      if (!sb) throw gated();
      var s = await sb.auth.getSession();
      var ses = s && s.data && s.data.session;
      if (!ses) throw gated();
      var r = await fetch(SB.url + '/rest/v1/live_status?id=eq.live&select=payload,updated_at',
        { headers: { apikey: SB.key, Authorization: 'Bearer ' + ses.access_token }, cache: 'no-store' });
      if (r.status === 401 || r.status === 403) throw gated();
      if (!r.ok) throw new Error('http ' + r.status);
      var rows = await r.json();
      if (!rows || !rows.length) throw new Error('empty');
      var p = rows[0].payload || {};
      if (kind === 'coach') return (p.coach && Array.isArray(p.coach.tasks)) ? p.coach : { tasks: [] };
      if (kind === 'tests') {
        var t = p.tested || {};
        var pages = Array.isArray(t) ? t : Object.keys(t).map(function (k) { var v = t[k] || {}; if (!v.path) v.path = k; return v; });
        return { generated_at: p.tests_generated_at || p.generated_at || rows[0].updated_at, pages: pages,
                 errors: p.tests_errors || [], console_total: p.tests_console_total || 0, note: p.tests_note || '' };
      }
      var tasks = p.tasks || [];
      if (!Array.isArray(tasks)) {
        tasks = Object.keys(tasks).map(function (k) { var v = tasks[k] || {}; if (!v.id) v.id = k; return v; });
        tasks.sort(function (a, b) {
          var oa = (a.order == null ? 999 : a.order), ob = (b.order == null ? 999 : b.order);
          if (oa !== ob) return oa - ob;
          return String(a.id) < String(b.id) ? -1 : 1;
        });
      }
      var out = {}; for (var k in p) out[k] = p[k];
      out.tasks = tasks;
      out.updated_at = out.updated_at || rows[0].updated_at;
      return out;
    })();
  };
})();
