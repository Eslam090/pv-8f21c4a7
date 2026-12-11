/* dbstatus.js — داتا لوحة المتابعة بقت في جدول محمي (public.dashboard_data).
   مفيش أي قراءة من غير جلسة كوتش/مالك. بيرجع نفس شكل الـJSON القديم بالظبط. */
(function () {
  function cli() {
    if (window.__sb) return window.__sb;
    if (window.supabase && window.SB) { window.__sb = supabase.createClient(SB.url, SB.key); return window.__sb; }
    return null;
  }
  window.DBGET = function (kind) {
    return (async function () {
      var sb = cli();
      if (!sb) throw Object.assign(new Error('no-client'), { gated: true });
      var s = await sb.auth.getSession();
      var ses = s && s.data && s.data.session;
      if (!ses) throw Object.assign(new Error('gated'), { gated: true });
      var r = await fetch(SB.url + '/rest/v1/dashboard_data?kind=eq.' + encodeURIComponent(kind) + '&select=payload&limit=1',
        { headers: { apikey: SB.key, Authorization: 'Bearer ' + ses.access_token }, cache: 'no-store' });
      if (r.status === 401 || r.status === 403) throw Object.assign(new Error('gated'), { gated: true });
      if (!r.ok) throw new Error('http ' + r.status);
      var rows = await r.json();
      if (!rows || !rows.length) throw new Error('empty');
      return rows[0].payload;
    })();
  };
})();
