/* ex900.js — رسومات التمارين 900x506 (webp) + بديل محايد */
(function(){
  if(window.__ex900) return; window.__ex900=1;
  window.EX900=window.EX900||{};
  window.EX900_PH='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 101"><rect width="180" height="101" fill="#EEF1F6"/><g fill="none" stroke="#B4BCC8" stroke-width="6" stroke-linecap="round"><path d="M42 50.5h96"/><rect x="30" y="33" width="13" height="35" rx="5"/><rect x="137" y="33" width="13" height="35" rx="5"/></g></svg>');
  window.EX900_SLUG=function(src){
    return String(src||'').split('/').pop().replace(/\.(png|jpe?g|webp)$/i,'').replace(/-(start|end)$/i,'');
  };
  window.EX900_URL=function(src){
    var s=window.EX900_SLUG(src);
    return (s&&window.EX900&&window.EX900[s])||'';
  };
  window.EX900_THUMB=function(src){
    var s=window.EX900_SLUG(src);
    return (s&&window.EX900T&&window.EX900T[s])||'';
  };
  window.EX900_START=function(src){
    var s=window.EX900_SLUG(src);
    return (s&&window.EX900S&&window.EX900S[s])||'';
  };
  window.EX900_FILL=function(){
    var l=document.querySelectorAll('img[data-ex900]');
    for(var i=0;i<l.length;i++){
      var a=l[i].getAttribute('data-ex900');
      var u=window.EX900_THUMB(a)||window.EX900_URL(a);
      if(u){ l[i].src=u; l[i].removeAttribute('data-ph'); l[i].removeAttribute('data-ex900'); }
    }
  };
  if(window.MutationObserver){
    var t=0;
    new MutationObserver(function(){
      if(t) return;
      t=setTimeout(function(){t=0;window.EX900_FILL();},60);
    }).observe(document.documentElement,{childList:true,subtree:true});
  }
  /* the data files (ex900-1..14) arrive after this one; their load is not a DOM mutation,
     so the observer never sees it. Fill again once everything is in. */
  window.addEventListener('load',function(){window.EX900_FILL();setTimeout(window.EX900_FILL,400);setTimeout(window.EX900_FILL,1500);});
  if(document.readyState!=='loading') setTimeout(window.EX900_FILL,0);
  else document.addEventListener('DOMContentLoaded',window.EX900_FILL);
})();
