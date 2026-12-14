window.SB_OPTS={global:{fetch:function(u,o){o=o||{};if(window.AbortController&&!o.signal){var c=new AbortController();o.signal=c.signal;var t=setTimeout(function(){try{c.abort()}catch(e){}},15000);return fetch(u,o).then(function(r){clearTimeout(t);return r},function(e){clearTimeout(t);throw e})}return fetch(u,o)}}};
window.SB={url:"https://lgutkwkezliikzqmibih.supabase.co",key:"sb_publishable_pU-sCjWPajc9SvobgXzoQg_hRx1SIHO"};
/* keep ?client= on internal page links so nav never falls back to the signed-in user */
(function(){
  function add(a){try{
    var c=new URLSearchParams(location.search).get('client'); if(!c||window.TG_CLIENT_OK===false)return;
    var h=a.getAttribute('href'); if(!h)return;
    if(/^(https?:|mailto:|tel:|#|javascript:)/i.test(h))return;
    if(!/\.html(\?|#|$)/i.test(h))return;
    var i=h.indexOf('#'), hash=i>=0?h.slice(i):'', base=i>=0?h.slice(0,i):h;
    if(/(^|[?&])client=/.test(base))return;
    if(/^(login|logout)\.html/i.test(base))return;
    a.setAttribute('href', base + (base.indexOf('?')>=0?'&':'?') + 'client=' + encodeURIComponent(c) + hash);
  }catch(e){}}
  function all(){var n=document.querySelectorAll('a[href]');for(var i=0;i<n.length;i++)add(n[i]);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',all);else all();
  document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(t)add(t);},true);
})();

/* bottom nav safety: flip only if the markup starts with المزيد (older order) */
(function(){try{
  function fix(){var n=document.querySelector('nav.bn');if(!n||!n.children.length)return;
    var f=(n.children[0].textContent||'').trim();
    if(f!=='المزيد')return;
    var st=document.createElement('style');
    st.textContent='nav.bn{flex-direction:row-reverse!important}';
    document.head.appendChild(st);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
}catch(e){}})();

/* PWA icon by profile gender: male character for men, female character for girls.
   Swaps manifest + apple-touch-icon + favicon; cached per account id so a shared
   device never shows the previous account's icon. */
(function(){try{
  function apply(g){
    var fem=(g==='female');
    var m=document.querySelector('link[rel="manifest"]');
    if(m&&/manifest-trainee/.test(m.getAttribute('href')||''))
      m.setAttribute('href',fem?'manifest-trainee-female.json?v=face4':'manifest-trainee.json?v=face4');
    function swap(sel,femHref,maleHref){
      var el=document.querySelector(sel); if(!el)return;
      if(/icon-(face|trainee|female)/.test(el.getAttribute('href')||''))
        el.setAttribute('href',fem?femHref:maleHref);
    }
    swap('link[rel="apple-touch-icon"]','icon-face-180.png?v=face3','icon-face-male-180.png?v=face4');
    swap('link[rel="icon"][sizes="192x192"]','icon-face-192.png?v=face3','icon-face-male-192.png?v=face4');
    swap('link[rel="icon"][sizes="32x32"]','icon-face-32.png?v=face3','icon-face-male-32.png?v=face4');
    var sc=document.querySelector('link[rel="shortcut icon"]');
    if(sc)sc.setAttribute('href',fem?'icon-face-32.png?v=face3':'icon-face-male-32.png?v=face4');
  }
  var sess=null;
  for(var k=0;k<localStorage.length;k++){var key=localStorage.key(k);
    if(key&&/^sb-.*-auth-token$/.test(key)){try{sess=JSON.parse(localStorage.getItem(key))}catch(e){}break}}
  var uid=((window.TG_CLIENT_OK===false?null:new URLSearchParams(location.search).get('client')))||(sess&&sess.user&&sess.user.id);
  if(!uid||!sess||!sess.access_token)return;
  var cached=null;
  try{cached=JSON.parse(localStorage.getItem('drfit-gender')||'null');
    if(cached&&cached.id===uid&&cached.g)apply(cached.g);}catch(e){}
  if(cached&&cached.id===uid&&cached.g&&cached.ts&&Date.now()-cached.ts<86400000)return;
  var ctl=window.AbortController?new AbortController():null;
  var tim=ctl?setTimeout(function(){try{ctl.abort()}catch(e){}},8000):null;
  fetch(window.SB.url+'/rest/v1/profiles?select=gender&id=eq.'+encodeURIComponent(uid),
    {headers:{'apikey':window.SB.key,'Authorization':'Bearer '+sess.access_token},
     signal:ctl?ctl.signal:undefined})
    .then(function(r){return r.ok?r.json():null})
    .then(function(j){var g=j&&j[0]&&j[0].gender;if(!g)return;
      try{localStorage.setItem('drfit-gender',JSON.stringify({id:uid,g:g,ts:Date.now()}))}catch(e){}
      apply(g);})
    .catch(function(){})
    .then(function(){if(tim)clearTimeout(tim)});
}catch(e){}})();
