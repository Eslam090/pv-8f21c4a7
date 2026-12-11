window.SB={url:"https://lgutkwkezliikzqmibih.supabase.co",key:"sb_publishable_pU-sCjWPajc9SvobgXzoQg_hRx1SIHO"};
/* keep ?client= on internal page links so nav never falls back to the signed-in user */
(function(){
  function add(a){try{
    var c=new URLSearchParams(location.search).get('client'); if(!c)return;
    var h=a.getAttribute('href'); if(!h)return;
    if(/^(https?:|mailto:|tel:|#|javascript:)/i.test(h))return;
    if(!/\.html(\?|#|$)/i.test(h))return;
    if(/(^|[?&])client=/.test(h))return;
    if(/^(login|logout)\.html/i.test(h))return;
    a.setAttribute('href', h + (h.indexOf('?')>=0?'&':'?') + 'client=' + encodeURIComponent(c));
  }catch(e){}}
  function all(){var n=document.querySelectorAll('a[href]');for(var i=0;i<n.length;i++)add(n[i]);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',all);else all();
  document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(t)add(t);},true);
})();
