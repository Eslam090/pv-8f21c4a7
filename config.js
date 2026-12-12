window.SB={url:"https://lgutkwkezliikzqmibih.supabase.co",key:"sb_publishable_pU-sCjWPajc9SvobgXzoQg_hRx1SIHO"};
/* keep ?client= on internal page links so nav never falls back to the signed-in user */
(function(){
  function add(a){try{
    var c=new URLSearchParams(location.search).get('client'); if(!c)return;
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
