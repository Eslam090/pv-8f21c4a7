/* cta-v313: on a female session the primary action button was being painted
   white-on-white by the male rule that also matches her page, which left the
   workout CTA as an empty pill. This puts the theme's own fill and a white
   label back on it, inline, so nothing later can strip it again. */
(function(){
  var FILL='linear-gradient(217deg,#D98BA6,#C97390)';
  function female(){ return document.documentElement.classList.contains('gender-female'); }
  function fix(b){
    if(!b || !b.style) return;
    b.style.setProperty('background',FILL,'important');
    b.style.setProperty('border-color','#C97390','important');
    b.style.setProperty('color','#fff','important');
    b.style.setProperty('-webkit-text-fill-color','#fff','important');
  }
  function sweep(){
    if(!female()) return;
    document.querySelectorAll('.tg-btn-primary,button.tg-btn-primary,a.tg-btn-primary').forEach(fix);
  }
  function boot(){
    sweep();
    [200,600,1500,3000,6000,10000].forEach(function(t){ setTimeout(sweep,t); });
    var n=0; var iv=setInterval(function(){ sweep(); if(++n>25) clearInterval(iv); },1000);
    try{ new MutationObserver(function(){ sweep(); }).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class']}); }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
