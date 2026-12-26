/* trainee-guard.js v1 — shared data-isolation + theme lock for trainee pages.
   Loaded in <head> right after config.js, BEFORE any page script, so a
   ?client= value is never honoured before it is authorised:
   - no session            -> login.html (except login/welcome/signup)
   - ?client= === me       -> own view, writes allowed (TG_OWN=true)
   - ?client= !== me       -> honoured ONLY if profiles.role==='coach'
                              (verified synchronously, cached per account in
                              sessionStorage); otherwise the parameter is
                              stripped and the page reloads as the owner.
   - coach preview         -> read-only: TG_OWN=false, write controls are
                              disabled/blocked (links + image toggles stay).
   NOTE: this is a UI gate only. Real isolation depends on Supabase RLS,
   which must be verified separately (not changed here). */
/* TG_WAIT_SB: defined at top level so every trainee page can await it.
   Waits for supabase-v180.js + config.js instead of failing on a load race.
   Shows a small loading pill; never hides page content. */
/* Wait for supabase-v180.js + config.js instead of failing on a load race.
   Shows a small loading pill; never hides page content. */
window.TG_WAIT_SB=function(){
  if(window.supabase&&window.SB)return Promise.resolve(true);
  return new Promise(function(resolve){
    var done=false,pill=null,tries=0;
    function show(){
      if(pill||!document.body)return;
      pill=document.createElement('div');
      pill.id='tgLoading';pill.setAttribute('role','status');
      pill.textContent='بنحمّل بياناتك…';
      pill.style.cssText='position:fixed;inset-inline:0;bottom:96px;margin:auto;width:fit-content;max-width:80vw;padding:8px 16px;border-radius:999px;background:#ECEAE5;color:#2E2F34;font-size:13px;font-weight:600;line-height:1.5;box-shadow:0 8px 20px rgba(0,0,0,.08);z-index:9999';
      document.body.appendChild(pill);
    }
    function finish(ok){
      if(done)return;done=true;clearInterval(iv);
      if(pill)pill.remove();
      resolve(ok);
    }
    show();
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);
    var iv=setInterval(function(){
      tries++;show();
      if(window.supabase&&window.SB)finish(true);
      else if(tries>=100)finish(false);
    },100);
    window.addEventListener('load',function(){
      if(window.supabase&&window.SB)finish(true);
    });
  });
};

(function(){
  'use strict';
  var page=(location.pathname.split('/').pop()||'').toLowerCase();
  var EXEMPT={'login.html':1,'signup.html':1};
  /* theme lock: approved dark colourful everywhere, no light toggle */
  try{localStorage.setItem('tvtheme','dark')}catch(e){}
  document.documentElement.removeAttribute('data-theme');
  document.documentElement.setAttribute('data-tg-theme','dark');
  window.tvTheme=function(){document.documentElement.removeAttribute('data-theme')};
  window.tvThemeSet=window.tvTheme;
  function session(){
    try{
      for(var k=0;k<localStorage.length;k++){
        var key=localStorage.key(k);
        if(key&&/^sb-.*-auth-token$/.test(key)){
          var s=JSON.parse(localStorage.getItem(key));
          if(s&&s.user&&s.user.id&&s.access_token){
            if(s.expires_at&&s.expires_at*1000<Date.now())return null;
            return s;
          }
        }
      }
    }catch(e){}
    return null;
  }
  var sess=session();
  var me=sess&&sess.user.id;
  var cid=new URLSearchParams(location.search).get('client');
  window.TG_ME=me||null;
  window.TG_CID=cid||me||null;
  window.TG_OWN=!!me&&(!cid||cid===me);
  window.TG_COACH=false;
  window.TG_CLIENT_OK=window.TG_OWN;
  if(EXEMPT[page])return;
  if(!me){location.replace('login.html');return;}
  if(cid&&cid!==me){
    var role=null;
    try{role=sessionStorage.getItem('drfit-role:'+me)}catch(e){}
    if(role===null&&window.SB){
      try{
        var x=new XMLHttpRequest();
        x.open('GET',window.SB.url+'/rest/v1/profiles?select=role&id=eq.'+encodeURIComponent(me),false);
        x.setRequestHeader('apikey',window.SB.key);
        x.setRequestHeader('Authorization','Bearer '+sess.access_token);
        x.send();
        if(x.status>=200&&x.status<300){
          var j=JSON.parse(x.responseText||'[]');
          role=(j&&j[0]&&j[0].role)||'trainee';
          try{sessionStorage.setItem('drfit-role:'+me,role)}catch(e){}
        }
      }catch(e){role=null}
    }
    if(role!=='coach'){
      var u=new URL(location.href);u.searchParams.delete('client');
      location.replace(u.pathname+u.search+u.hash);return;
    }
    window.TG_COACH=true;window.TG_CLIENT_OK=true;window.TG_OWN=false;
  }
  function ready(fn){
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn);
    else fn();
  }
  ready(function(){
    /* lock/remove any light-theme toggle */
    document.querySelectorAll('#bSet,.thm,[data-theme-toggle]').forEach(function(b){
      b.style.display='none';b.setAttribute('aria-hidden','true');b.tabIndex=-1;
    });
    /* legacy routes -> current routes (preserve query/hash) */
    var MAP={'plan.html':'plan4.html','progress.html':'progress4.html',
             'track.html':'week4.html','home.html':'gold-home.html',
             'home-v2.html':'gold-home.html','home-lite.html':'gold-home.html',
             'plan-lite.html':'plan4.html','diet-lite.html':'diet.html',
             'gold-day.html':'day4.html'};
    document.querySelectorAll('a[href]').forEach(function(a){
      var h=a.getAttribute('href')||'';
      var m=h.match(/^([a-z0-9-]+\.html)(\?[^#]*)?(#.*)?$/i);
      if(m&&MAP[m[1].toLowerCase()]&&m[1].toLowerCase()!==page)
        a.setAttribute('href',MAP[m[1].toLowerCase()]+(m[2]||'')+(m[3]||''));
    });
    /* bell -> notifications, share stays share */
    document.querySelectorAll('#bBell,.tg-bell,[data-bell]').forEach(function(b){
      var lbl=(b.getAttribute('aria-label')||'')+' '+(b.textContent||'');
      var href=b.getAttribute('href')||'';
      var isBell=/إشعار|notifications/.test(lbl)||/notifications\.html/.test(href);
      if(!isBell)return; /* back/home links keep their own destination */
      if(b.tagName==='A'){b.setAttribute('href','notifications.html'+(window.TG_COACH&&cid?'?client='+encodeURIComponent(cid):''));return;}
      b.addEventListener('click',function(e){
        e.preventDefault();e.stopPropagation();
        location.href='notifications.html'+(window.TG_COACH&&cid?'?client='+encodeURIComponent(cid):'');
      },true);
    });
    /* correct active nav (more/account false-active fix) */
    document.querySelectorAll('nav a[href]').forEach(function(a){
      var h=(a.getAttribute('href')||'').split('?')[0].split('#')[0].toLowerCase();
      var on=(h===page);
      a.classList.toggle('on',on);
      if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    /* coach preview: keep ?client= on internal trainee links */
    if(window.TG_COACH&&cid){
      document.querySelectorAll('a[href]').forEach(function(a){
        var h=a.getAttribute('href')||'';
        if(!/^[a-z0-9-]+\.html(\?[^#]*)?(#.*)?$/i.test(h))return;
        if(/^(login|signup|index|coach-)/i.test(h))return;
        try{var u=new URL(h,location.href);if(!u.searchParams.get('client'))u.searchParams.set('client',cid);
        a.setAttribute('href',u.pathname.split('/').pop()+u.search+u.hash);}catch(e){}
      });
      /* account settings are the trainee's own: hide in preview */
      document.querySelectorAll('a[href^="account.html"],#rPw,#pwGo,.tg-acc-settings').forEach(function(el){
        var row=el.closest('.tg-menu-row,section,li')||el;
        if(el.id==='rPw'||el.id==='pwGo')row=el;
        row.style.display='none';row.setAttribute('aria-hidden','true');
      });
    }
    /* coach preview = read-only */
    if(window.TG_COACH&&!window.TG_OWN){
      document.documentElement.classList.add('tg-readonly');
      var bar=document.createElement('div');
      bar.className='tg-readonly-bar';
      bar.textContent='عرض المدرّب — قراءة فقط';
      document.body.appendChild(bar);
      document.addEventListener('click',function(e){
        var t=e.target;
        if(t.closest('a[href],.tg-ex-fig,[data-imgtoggle],nav'))return;
        var ctl=t.closest('button,input,select,textarea,label');
        if(ctl){e.preventDefault();e.stopPropagation();}
      },true);
      document.addEventListener('change',function(e){
        if(e.target.closest('input,select,textarea')){
          e.preventDefault();e.stopPropagation();
        }
      },true);
    }
  });
})();
